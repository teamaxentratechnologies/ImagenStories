import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useMotionProfile } from './motionContext';

/**
 * Desktop fine-pointer-only decorative Champagne Gold cursor ring (F02.R2).
 *
 * Accessibility & safety guarantees:
 * - NEVER hides or overrides the native OS cursor.
 * - Automatically disabled on touch devices, tablets/mobile, reduced-motion, and portals.
 * - Shrinks/fades gracefully over inputs, textareas, selects, and editable regions.
 * - Exposes optional micro-label on `[data-cursor-label]` media/gallery surfaces.
 */
export function CustomCursor() {
  const { profile, isPublicRoute } = useMotionProfile();
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [active, setActive] = useState(false);

  const enabled = isPublicRoute && profile.enableCustomCursor;

  useEffect(() => {
    if (!enabled || !ringRef.current || !dotRef.current) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    const quickRingX = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const quickRingY = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });
    const quickDotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2.out' });
    const quickDotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2.out' });

    const setHidden = (hidden: boolean) => {
      gsap.to([ring, dot], {
        opacity: hidden ? 0 : 1,
        duration: 0.18,
        overwrite: 'auto',
      });
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      quickRingX(event.clientX);
      quickRingY(event.clientY);
      quickDotX(event.clientX);
      quickDotY(event.clientY);

      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      const isTextControl =
        target.closest('input, textarea, select, [contenteditable="true"]') !== null;
      if (isTextControl) {
        setHidden(true);
        setActive(false);
        setLabel('');
        return;
      }

      setHidden(false);
      const labelledEl = target.closest<HTMLElement>('[data-cursor-label]');
      if (labelledEl) {
        setActive(true);
        setLabel(labelledEl.dataset.cursorLabel || '');
        return;
      }

      const interactiveEl = target.closest('a, button, [role="button"]');
      setActive(Boolean(interactiveEl));
      setLabel('');
    };

    const handleLeave = () => {
      setHidden(true);
      setActive(false);
      setLabel('');
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      gsap.killTweensOf([ring, dot]);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80] hidden lg:block">
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,background-color,border-color] duration-200 flex items-center justify-center opacity-0 ${
          label
            ? 'w-16 h-16 bg-obsidian/75 border-champagne text-[10px] font-medium uppercase tracking-[0.14em] text-champagne backdrop-blur-xs'
            : active
              ? 'w-11 h-11 border-champagne/80 bg-champagne/10'
              : 'w-8 h-8 border-champagne/55 bg-transparent'
        }`}
      >
        {label}
      </div>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne opacity-0"
      />
    </div>
  );
}
