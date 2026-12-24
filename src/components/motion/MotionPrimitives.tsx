import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { MOTION_DURATIONS, MOTION_EASING, parseNumericMetric } from '../../config/motion';
import { useMotionProfile } from './motionContext';

gsap.registerPlugin(ScrollTrigger);

/* -------------------------------------------------------------------------- */
/* SplitTextReveal — Word-staggered editorial heading reveal (SR-safe)        */
/* -------------------------------------------------------------------------- */

interface SplitTextRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
  trigger?: 'mount' | 'scroll';
}

export function SplitTextReveal({
  text,
  as = 'h1',
  className = '',
  delay = 0,
  trigger = 'mount',
}: SplitTextRevealProps) {
  const { profile, preloaderDone } = useMotionProfile();
  const rootRef = useRef<HTMLElement>(null);
  const words = text.split(' ');
  const shouldAnimate = profile.id !== 'reduced-motion' && (trigger === 'scroll' || preloaderDone);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || !shouldAnimate) return;

    const wordEls = el.querySelectorAll<HTMLElement>('[data-split-word]');
    if (wordEls.length === 0) return;

    const ctx = gsap.context(() => {
      const vars: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        duration: MOTION_DURATIONS.heroSec * profile.durationScale,
        stagger: profile.staggerSec * 0.65,
        delay,
        ease: MOTION_EASING.gsapEditorial,
        clearProps: 'transform,opacity',
      };

      if (trigger === 'scroll') {
        gsap.fromTo(
          wordEls,
          { yPercent: 60, opacity: 0 },
          {
            ...vars,
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      } else {
        gsap.fromTo(wordEls, { yPercent: 55, opacity: 0 }, vars);
      }
    }, rootRef);

    return () => {
      ctx.revert();
    };
  }, [shouldAnimate, trigger, delay, profile.durationScale, profile.staggerSec, text]);

  const Tag = as;

  return (
    <Tag ref={rootRef as React.RefObject<never>} aria-label={text} className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0"
        >
          <span data-split-word className="inline-block">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/* -------------------------------------------------------------------------- */
/* EditorialReveal — Calm GPU section/card reveal via GSAP ScrollTrigger      */
/* -------------------------------------------------------------------------- */

interface EditorialRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  staggerChildren?: boolean;
}

export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  y = 22,
  staggerChildren = false,
}: EditorialRevealProps) {
  const { profile } = useMotionProfile();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || profile.id === 'reduced-motion') return;

    const distance = profile.id === 'mobile' ? Math.min(12, y) : y;
    const duration = MOTION_DURATIONS.editorialSec * profile.durationScale;

    const ctx = gsap.context(() => {
      if (staggerChildren) {
        const items = Array.from(el.children) as HTMLElement[];
        if (items.length === 0) return;
        gsap.fromTo(
          items,
          { opacity: 0, y: distance },
          {
            opacity: 1,
            y: 0,
            duration,
            delay,
            stagger: profile.staggerSec,
            ease: MOTION_EASING.gsapEditorial,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      } else {
        gsap.fromTo(
          el,
          { opacity: 0, y: distance },
          {
            opacity: 1,
            y: 0,
            duration,
            delay,
            ease: MOTION_EASING.gsapEditorial,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }
    }, ref);

    return () => {
      ctx.revert();
    };
  }, [profile.id, profile.durationScale, profile.staggerSec, delay, y, staggerChildren]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* MaskImageReveal — Clip-path wipe + slow photographic zoom settle           */
/* -------------------------------------------------------------------------- */

interface MaskImageRevealProps {
  children: React.ReactNode;
  className?: string;
  trigger?: 'mount' | 'scroll';
  delay?: number;
  direction?: 'up' | 'left';
}

export function MaskImageReveal({
  children,
  className = '',
  trigger = 'scroll',
  delay = 0,
  direction = 'up',
}: MaskImageRevealProps) {
  const { profile, preloaderDone } = useMotionProfile();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const shouldRun = profile.id !== 'reduced-motion' && (trigger === 'scroll' || preloaderDone);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || !shouldRun) return;

    const fromClip = direction === 'left' ? 'inset(0% 100% 0% 0%)' : 'inset(10% 0% 0% 0%)';

    const ctx = gsap.context(() => {
      const inner = el.firstElementChild;
      const baseVars: gsap.TweenVars = {
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
        duration: MOTION_DURATIONS.heroSec * profile.durationScale,
        delay,
        ease: MOTION_EASING.gsapEditorial,
        clearProps: 'clip-path,opacity',
      };

      if (trigger === 'scroll') {
        gsap.fromTo(
          el,
          { clipPath: fromClip, opacity: 0.72 },
          {
            ...baseVars,
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      } else {
        gsap.fromTo(el, { clipPath: fromClip, opacity: 0.75 }, baseVars);
      }

      if (inner instanceof HTMLElement && profile.id !== 'mobile') {
        gsap.fromTo(
          inner,
          { scale: 1.07 },
          {
            scale: 1,
            duration: (MOTION_DURATIONS.heroSec + 0.45) * profile.durationScale,
            delay,
            ease: MOTION_EASING.gsapGentle,
            clearProps: 'transform',
            ...(trigger === 'scroll'
              ? {
                  scrollTrigger: {
                    trigger: el,
                    start: 'top 90%',
                    once: true,
                  },
                }
              : {}),
          }
        );
      }
    }, wrapperRef);

    return () => {
      ctx.revert();
    };
  }, [shouldRun, trigger, delay, direction, profile.id, profile.durationScale]);

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ParallaxLayer — Controlled depth drift via GSAP ScrollTrigger              */
/* -------------------------------------------------------------------------- */

interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}

export function ParallaxLayer({ children, className = '', speed = 1 }: ParallaxLayerProps) {
  const { profile } = useMotionProfile();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !profile.enableParallax || profile.parallaxDistancePx === 0) return;

    const drift = profile.parallaxDistancePx * speed;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -drift * 0.45 },
        {
          y: drift * 0.55,
          ease: MOTION_EASING.gsapParallax,
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.35,
          },
        }
      );
    }, ref);

    return () => {
      ctx.revert();
    };
  }, [profile.enableParallax, profile.parallaxDistancePx, speed]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* AnimatedCounter — Tabular achievement counter preserving exact display     */
/* -------------------------------------------------------------------------- */

interface AnimatedCounterProps {
  value: string;
  className?: string;
}

export function AnimatedCounter({ value, className = '' }: AnimatedCounterProps) {
  const { profile } = useMotionProfile();
  const ref = useRef<HTMLSpanElement>(null);
  const parsed = parseNumericMetric(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !parsed || profile.id === 'reduced-motion') return;

    const counter = { current: 0 };
    const ctx = gsap.context(() => {
      gsap.to(counter, {
        current: parsed.target,
        duration: MOTION_DURATIONS.counterSec * profile.durationScale,
        ease: MOTION_EASING.gsapEditorial,
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
        onUpdate: () => {
          const formatted =
            parsed.decimals > 0
              ? counter.current.toFixed(parsed.decimals)
              : String(Math.round(counter.current));
          el.textContent = `${parsed.prefix}${formatted}${parsed.suffix}`;
        },
        onComplete: () => {
          el.textContent = value;
        },
      });
    }, ref);

    return () => {
      ctx.revert();
    };
  }, [value, parsed, profile.id, profile.durationScale]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {value}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* MagneticButton — Subtle desktop-only pointer pull wrapper                  */
/* -------------------------------------------------------------------------- */

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticButton({ children, className = '', strength = 0.22 }: MagneticButtonProps) {
  const { profile } = useMotionProfile();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !profile.enableMagneticButtons) return;

    const moveX = gsap.quickTo(el, 'x', { duration: 0.32, ease: 'power3.out' });
    const moveY = gsap.quickTo(el, 'y', { duration: 0.32, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = el.getBoundingClientRect();
      const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
      moveX(Math.max(-10, Math.min(10, offsetX)));
      moveY(Math.max(-8, Math.min(8, offsetY)));
    };

    const onLeave = () => {
      moveX(0);
      moveY(0);
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);

    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      gsap.set(el, { x: 0, y: 0 });
    };
  }, [profile.enableMagneticButtons, strength]);

  return (
    <div ref={ref} className={`inline-flex ${className}`}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* PerspectiveTiltCard — Subtle desktop-only 3D tilt card wrapper             */
/* -------------------------------------------------------------------------- */

interface PerspectiveTiltCardProps {
  children: React.ReactNode;
  className?: string;
}

export function PerspectiveTiltCard({ children, className = '' }: PerspectiveTiltCardProps) {
  const { profile } = useMotionProfile();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !profile.enableCardTilt || profile.maxTiltDeg <= 0) return;

    const maxDeg = profile.maxTiltDeg;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = el.getBoundingClientRect();
      const normX = (e.clientX - rect.left) / rect.width - 0.5;
      const normY = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(el, {
        rotateY: normX * maxDeg * 2,
        rotateX: -normY * maxDeg * 2,
        transformPerspective: 900,
        duration: 0.32,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const onLeave = () => {
      gsap.to(el, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.45,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);

    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      gsap.set(el, { rotateX: 0, rotateY: 0, clearProps: 'transform' });
    };
  }, [profile.enableCardTilt, profile.maxTiltDeg]);

  return (
    <div ref={ref} className={`luxury-border-accent ${className}`}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* HorizontalShowcase — Selective pinned desktop storytelling strip           */
/* Degrades cleanly to a standard responsive grid on mobile/tablet/reduced.   */
/* -------------------------------------------------------------------------- */

interface HorizontalShowcaseProps {
  children: React.ReactNode;
  className?: string;
}

export function HorizontalShowcase({ children, className = '' }: HorizontalShowcaseProps) {
  const { profile } = useMotionProfile();
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const shouldPin = profile.enablePinnedSections;

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || !shouldPin) {
      section?.setAttribute('data-pinned-showcase', 'false');
      return;
    }

    const getScrollDistance = () => Math.max(0, track.scrollWidth - section.clientWidth);

    const ctx = gsap.context(() => {
      const distance = getScrollDistance();
      if (distance <= 40) {
        section.setAttribute('data-pinned-showcase', 'false');
        return;
      }

      section.setAttribute('data-pinned-showcase', 'true');
      gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 92px',
          end: () => `+=${Math.min(distance, 920)}`,
          pin: true,
          scrub: 0.45,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => {
      section.setAttribute('data-pinned-showcase', 'false');
      ctx.revert();
    };
  }, [shouldPin]);

  return (
    <div ref={sectionRef} data-pinned-showcase="false" className={`overflow-x-clip ${className}`}>
      <div
        ref={trackRef}
        className={
          shouldPin
            ? 'flex gap-6 md:gap-8 will-change-transform [&>*]:w-[360px] lg:[&>*]:w-[420px] [&>*]:shrink-0'
            : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8'
        }
      >
        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* PortalEntrance — Restrained motion for Client Lounge & Studio Manager      */
/* -------------------------------------------------------------------------- */

interface PortalEntranceProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function PortalEntrance({ children, className = '', delay = 0 }: PortalEntranceProps) {
  const { profile } = useMotionProfile();

  if (profile.id === 'reduced-motion') {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: MOTION_DURATIONS.portalEntranceSec,
        delay,
        ease: MOTION_EASING.editorialTuple,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
