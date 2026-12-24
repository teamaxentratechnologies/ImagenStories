import React from 'react';
import { motion } from 'motion/react';
import { MOTION_DURATIONS, MOTION_EASING } from '../../config/motion';
import { useMotionProfile } from './motionContext';

interface PageTransitionProps {
  routeKey: string;
  children: React.ReactNode;
}

/**
 * Seamless editorial route transition (F02.R2).
 *
 * - Subtle opacity + y + scale entrance with a momentary Champagne Gold curtain sweep.
 * - Zero blank screens and no blocking exit delay that breaks Back/Forward responsiveness.
 * - Simplifies instantly to static rendering for reduced-motion users.
 */
export function PageTransition({ routeKey, children }: PageTransitionProps) {
  const { profile } = useMotionProfile();

  if (profile.id === 'reduced-motion') {
    return <div>{children}</div>;
  }

  const duration = MOTION_DURATIONS.curtainSec * profile.durationScale;

  return (
    <motion.div
      key={routeKey}
      initial={{ opacity: 0.92, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, ease: MOTION_EASING.editorialTuple }}
      className="relative"
    >
      {/* Momentary non-blocking Champagne Gold accent curtain sweep */}
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0.9 }}
        animate={{ scaleX: [0, 1, 0], opacity: [0.9, 0.75, 0] }}
        transition={{ duration: Math.min(0.55, duration + 0.16), ease: MOTION_EASING.curtainTuple }}
        className="pointer-events-none fixed left-0 right-0 top-16 md:top-[72px] h-px z-30 bg-champagne origin-left"
      />
      {children}
    </motion.div>
  );
}
