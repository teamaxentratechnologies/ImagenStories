import { RefObject, useEffect, useId, useRef } from 'react';
import {
  getTopOverlayId,
  isElementSafelyFocusable,
  lockBodyScroll,
  pushOverlay,
  removeOverlay,
  unlockBodyScroll,
} from '../utils/bodyScrollLock';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter((el) => {
    if (el.hasAttribute('disabled')) return false;
    if (el.getAttribute('aria-hidden') === 'true') return false;
    if (el.closest('[inert]') !== null) return false;
    // Skip elements hidden via CSS display:none when layout metrics exist
    return el.offsetParent !== null || el === document.activeElement;
  });
}

interface UseAccessibleOverlayOptions {
  open: boolean;
  onClose: () => void;
  containerRef: RefObject<HTMLElement | null>;
  /**
   * Outer portal wrapper element mounted directly under `document.body`.
   * Passed to the overlay stack so background isolation never marks an
   * ancestor containing this dialog as inert. Defaults to `containerRef`.
   */
  rootRef?: RefObject<HTMLElement | null>;
  initialFocusRef?: RefObject<HTMLElement | null>;
}

/**
 * Coordinates accessible modal dialogs and mobile/fullscreen drawers:
 * - Reference-counted body scroll locking
 * - Reversible `inert` + `aria-hidden` background interaction isolation
 * - Topmost-only Escape key dismissal
 * - Initial focus movement inside the overlay
 * - Keyboard Tab / Shift+Tab focus trapping
 * - Safe focus restoration to the trigger (falling back to #main-content)
 */
export function useAccessibleOverlay({
  open,
  onClose,
  containerRef,
  rootRef,
  initialFocusRef,
}: UseAccessibleOverlayOptions): void {
  const overlayId = useId();
  const onCloseRef = useRef(onClose);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const getRootEl = () => rootRef?.current ?? containerRef.current;

    pushOverlay(overlayId, getRootEl());
    lockBodyScroll();

    const frameId = window.requestAnimationFrame(() => {
      // Re-sync root element once the portal node has settled in the DOM
      const rootEl = getRootEl();
      if (rootEl) {
        pushOverlay(overlayId, rootEl);
      }

      const container = containerRef.current;
      if (!container) return;

      const preferred = initialFocusRef?.current;
      if (preferred && !preferred.hasAttribute('disabled')) {
        preferred.focus({ preventScroll: true });
        return;
      }

      const focusable = getFocusableElements(container);
      if (focusable.length > 0) {
        focusable[0].focus({ preventScroll: true });
      } else {
        container.focus({ preventScroll: true });
      }
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (getTopOverlayId() !== overlayId) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab') return;
      const container = containerRef.current;
      if (!container) return;

      const focusable = getFocusableElements(container);
      if (focusable.length === 0) {
        event.preventDefault();
        container.focus({ preventScroll: true });
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (!active || active === first || !container.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !container.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(frameId);
      document.removeEventListener('keydown', handleKeyDown);
      removeOverlay(overlayId);
      unlockBodyScroll();

      const previous = previousFocusRef.current;
      previousFocusRef.current = null;
      if (isElementSafelyFocusable(previous)) {
        previous.focus({ preventScroll: true });
        return;
      }

      // Sensible fallback when original trigger was unmounted, hidden, or inert
      const mainTarget = document.getElementById('main-content');
      if (mainTarget instanceof HTMLElement && mainTarget.isConnected) {
        mainTarget.focus({ preventScroll: true });
      }
    };
  }, [open, overlayId, containerRef, rootRef, initialFocusRef]);
}
