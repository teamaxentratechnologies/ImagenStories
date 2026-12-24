import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotionProfile } from './motionContext';

gsap.registerPlugin(ScrollTrigger);

/**
 * Subtle Champagne Gold scroll progress hairline pinned to the top viewport edge.
 * Uses GPU-composited `scaleX` driven by GSAP ScrollTrigger on the public website.
 * Hidden automatically for reduced-motion users and operational portals.
 */
export function ScrollProgressBar() {
  const { profile, isPublicRoute } = useMotionProfile();
  const barRef = useRef<HTMLDivElement>(null);

  const visible = isPublicRoute && profile.id !== 'reduced-motion';

  useEffect(() => {
    const bar = barRef.current;
    if (!visible || !bar) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.12,
          },
        }
      );
    });

    return () => {
      ctx.revert();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full bg-champagne origin-left"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
