/**
 * Reference-counted body scroll lock, ordered overlay stack manager, and
 * reversible background interaction isolation (`inert` + `aria-hidden`).
 *
 * Guarantees:
 * - Nested modal overlays keep body scroll locked until every overlay closes.
 * - Topmost-only Escape handling via ordered overlay stack.
 * - Non-topmost siblings (and background app root) are isolated without ever
 *   marking an ancestor that contains the active overlay as inert.
 * - Pre-existing `inert` and `aria-hidden` attributes are preserved and
 *   restored verbatim when isolation is released.
 */

export interface OverlayEntry {
  id: string;
  rootElement: HTMLElement | null;
}

interface SavedIsolationState {
  hadInert: boolean;
  prevAriaHidden: string | null;
}

const NON_ISOLATED_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'LINK', 'META']);

let lockCount = 0;
let savedOverflow = '';
const overlayStack: OverlayEntry[] = [];
const isolatedElements = new Map<Element, SavedIsolationState>();
const lockListeners = new Set<(locked: boolean) => void>();

function notifyLockListeners(): void {
  const locked = lockCount > 0;
  lockListeners.forEach((listener) => {
    listener(locked);
  });
}

export function subscribeBodyScrollLock(listener: (locked: boolean) => void): () => void {
  lockListeners.add(listener);
  return () => {
    lockListeners.delete(listener);
  };
}

export function getBodyScrollLockCount(): number {
  return lockCount;
}

export function getTopOverlayId(): string | null {
  return overlayStack.length > 0 ? overlayStack[overlayStack.length - 1].id : null;
}

export function getActiveOverlayRoot(): HTMLElement | null {
  return overlayStack.length > 0 ? overlayStack[overlayStack.length - 1].rootElement : null;
}

export function getOverlayStackSize(): number {
  return overlayStack.length;
}

export function getIsolatedBackgroundCount(): number {
  return isolatedElements.size;
}

function getDocument(): Document | undefined {
  return typeof document !== 'undefined' ? document : undefined;
}

function restoreElementIsolation(el: Element, saved: SavedIsolationState): void {
  if (saved.hadInert) {
    el.setAttribute('inert', '');
  } else {
    el.removeAttribute('inert');
  }
  if (saved.prevAriaHidden === null) {
    el.removeAttribute('aria-hidden');
  } else {
    el.setAttribute('aria-hidden', saved.prevAriaHidden);
  }
}

function releaseAllBackgroundIsolation(): void {
  isolatedElements.forEach((saved, el) => {
    restoreElementIsolation(el, saved);
  });
  isolatedElements.clear();
}

/**
 * Reconciles `document.body` direct element children so only the branch
 * containing the topmost overlay root remains interactive to keyboard,
 * pointer, and assistive technology users.
 */
export function reconcileBackgroundIsolation(
  doc: Pick<Document, 'body'> | undefined = getDocument()
): void {
  const body = doc?.body;
  if (!body || typeof body.children === 'undefined') return;

  const activeEntry = overlayStack.length > 0 ? overlayStack[overlayStack.length - 1] : null;
  if (!activeEntry) {
    releaseAllBackgroundIsolation();
    return;
  }

  const activeRoot = activeEntry.rootElement;
  // Without a known overlay DOM root, do not risk isolating an ancestor of the dialog.
  if (!activeRoot) {
    releaseAllBackgroundIsolation();
    return;
  }

  const shouldStayIsolated = new Set<Element>();
  const children = Array.from(body.children);

  for (const child of children) {
    const tag = child.tagName ? child.tagName.toUpperCase() : '';
    if (NON_ISOLATED_TAGS.has(tag)) continue;

    // Never mark the active overlay root or any ancestor containing it as inert.
    if (child === activeRoot || child.contains(activeRoot)) continue;

    shouldStayIsolated.add(child);
    if (!isolatedElements.has(child)) {
      isolatedElements.set(child, {
        hadInert: child.hasAttribute('inert'),
        prevAriaHidden: child.getAttribute('aria-hidden'),
      });
    }
    child.setAttribute('inert', '');
    child.setAttribute('aria-hidden', 'true');
  }

  // Restore any previously isolated element that is now active or detached.
  for (const [el, saved] of Array.from(isolatedElements.entries())) {
    if (!shouldStayIsolated.has(el)) {
      restoreElementIsolation(el, saved);
      isolatedElements.delete(el);
    }
  }
}

export function pushOverlay(
  id: string,
  rootElement: HTMLElement | null = null,
  doc: Pick<Document, 'body'> | undefined = getDocument()
): void {
  const existingIndex = overlayStack.findIndex((entry) => entry.id === id);
  if (existingIndex !== -1) {
    if (overlayStack[existingIndex].rootElement !== rootElement) {
      overlayStack[existingIndex] = { id, rootElement };
      reconcileBackgroundIsolation(doc);
    }
    return;
  }
  overlayStack.push({ id, rootElement });
  reconcileBackgroundIsolation(doc);
}

export function removeOverlay(
  id: string,
  doc: Pick<Document, 'body'> | undefined = getDocument()
): void {
  const index = overlayStack.findIndex((entry) => entry.id === id);
  if (index !== -1) {
    overlayStack.splice(index, 1);
    reconcileBackgroundIsolation(doc);
  }
}

export function lockBodyScroll(doc: Pick<Document, 'body'> | undefined = getDocument()): void {
  const wasUnlocked = lockCount === 0;
  if (wasUnlocked && doc?.body) {
    savedOverflow = doc.body.style.overflow;
    doc.body.style.overflow = 'hidden';
  }
  lockCount += 1;
  if (wasUnlocked) {
    notifyLockListeners();
  }
}

export function unlockBodyScroll(doc: Pick<Document, 'body'> | undefined = getDocument()): void {
  if (lockCount === 0) return;
  lockCount -= 1;
  if (lockCount === 0) {
    if (doc?.body) {
      doc.body.style.overflow = savedOverflow;
      savedOverflow = '';
    }
    notifyLockListeners();
  }
}

/**
 * Checks whether a saved focus trigger can safely receive focus on overlay close
 * (connected, visible, enabled, and not inside an inert or aria-hidden subtree).
 */
export function isElementSafelyFocusable(el: HTMLElement | null | undefined): el is HTMLElement {
  if (!el || !el.isConnected) return false;
  if (el.hasAttribute('disabled')) return false;
  if (el.closest('[inert]') !== null) return false;
  if (el.closest('[aria-hidden="true"]') !== null) return false;
  if (el.offsetParent === null) {
    const computed =
      typeof window !== 'undefined' && typeof window.getComputedStyle === 'function'
        ? window.getComputedStyle(el)
        : null;
    if (!computed || computed.position !== 'fixed' || computed.visibility === 'hidden') {
      return false;
    }
  }
  return true;
}

export function resetOverlayManagerForTests(
  doc: Pick<Document, 'body'> | undefined = getDocument()
): void {
  const hadLock = lockCount > 0;
  lockCount = 0;
  overlayStack.length = 0;
  releaseAllBackgroundIsolation();
  if (doc?.body) {
    doc.body.style.overflow = '';
  }
  savedOverflow = '';
  if (hadLock) {
    notifyLockListeners();
  }
}
