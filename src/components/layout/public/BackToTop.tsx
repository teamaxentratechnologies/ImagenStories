import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/**
 * Refined native-scroll back-to-top control for longer public pages.
 * Respects `prefers-reduced-motion` and avoids obstructing footer actions.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  const handleClick = () => {
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      className="fixed z-30 right-4 sm:right-6 bottom-[max(1.25rem,env(safe-area-inset-bottom))] min-w-[44px] min-h-[44px] inline-flex items-center justify-center bg-obsidian/92 text-champagne border border-champagne/45 hover:bg-champagne hover:text-obsidian transition-colors duration-200 cursor-pointer shadow-[0_8px_24px_rgba(11,11,11,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
    >
      <ArrowUp className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}
