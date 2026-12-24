import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_CONFIG, BRAND_WORDMARK_CONFIG } from '../../config/designSystem';
import { MOTION_DURATIONS, MOTION_EASING } from '../../config/motion';
import { useMotionProfile } from './motionContext';

/**
 * Original luxury brand introduction preloader (F02.R2).
 *
 * Guarantees:
 * - Zero artificial delay: finishes as soon as fonts/paint are ready within a short cap (<= 850ms).
 * - Never blocks content indefinitely (hard timeout safety valve).
 * - Skipped on reduced-motion, repeated navigation, and non-home routes.
 * - Uses temporary typographic wordmark (isOfficialLogo: false).
 */
export function BrandPreloader() {
  const { profile, preloaderDone, completePreloader } = useMotionProfile();
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  const active = profile.enablePreloader && !preloaderDone;

  useEffect(() => {
    if (!active) return;

    let cancelled = false;
    const startTime = performance.now();
    let rafId = 0;

    const tickProgress = (now: number) => {
      if (cancelled) return;
      const elapsed = now - startTime;
      const normalized = Math.min(1, elapsed / MOTION_DURATIONS.preloaderMaxMs);
      setProgress(normalized);
      if (normalized < 1) {
        rafId = window.requestAnimationFrame(tickProgress);
      }
    };
    rafId = window.requestAnimationFrame(tickProgress);

    const finish = () => {
      if (cancelled) return;
      setProgress(1);
      setExiting(true);
    };

    const maxTimer = window.setTimeout(finish, MOTION_DURATIONS.preloaderMaxMs);
    const minTimer = window.setTimeout(() => {
      if (typeof document !== 'undefined' && document.fonts && 'ready' in document.fonts) {
        document.fonts.ready.then(finish, finish);
      } else {
        finish();
      }
    }, MOTION_DURATIONS.preloaderMinMs);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(maxTimer);
      window.clearTimeout(minTimer);
    };
  }, [active]);

  useEffect(() => {
    if (!exiting) return;
    const timer = window.setTimeout(() => {
      setExiting(false);
      completePreloader();
    }, 480);
    return () => window.clearTimeout(timer);
  }, [exiting, completePreloader]);

  if (!active && !exiting) return null;

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="brand-preloader"
          aria-hidden="true"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.48, ease: MOTION_EASING.curtainTuple },
          }}
          className="fixed inset-0 z-[90] bg-obsidian text-ivory flex flex-col items-center justify-center px-6 pointer-events-none select-none"
        >
          <div className="w-full max-w-sm text-center space-y-5">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: MOTION_EASING.editorialTuple }}
              className="text-[11px] font-medium uppercase tracking-[0.26em] text-champagne"
            >
              {BRAND_WORDMARK_CONFIG.monogram} · {BRAND_CONFIG.location.split(',')[0]}
            </motion.p>

            <div className="overflow-hidden">
              <motion.p
                initial={{ opacity: 0, y: '100%' }}
                animate={{ opacity: 1, y: '0%' }}
                transition={{ duration: 0.45, ease: MOTION_EASING.editorialTuple }}
                className="font-serif-display text-4xl sm:text-5xl tracking-[0.02em] text-ivory"
              >
                {BRAND_WORDMARK_CONFIG.text}
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.72 }}
              transition={{ delay: 0.12, duration: 0.35 }}
              className="text-xs tracking-[0.14em] uppercase text-ivory/72"
            >
              {BRAND_CONFIG.tagline}
            </motion.p>

            <div className="pt-4">
              <div className="h-px w-full bg-white/15 overflow-hidden">
                <div
                  className="h-full bg-champagne origin-left transition-transform duration-100 ease-linear"
                  style={{ transform: `scaleX(${Math.max(0.08, progress)})` }}
                />
              </div>
              <p className="mt-2.5 text-[10px] tracking-[0.18em] uppercase text-champagne-soft tabular-nums">
                {Math.round(progress * 100)}%
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
