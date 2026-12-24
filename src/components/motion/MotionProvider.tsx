import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import {
  PRELOADER_SESSION_KEY,
  readBrowserMotionEnvironment,
  resolveMotionProfile,
  MotionProfile,
} from '../../config/motion';
import { getBodyScrollLockCount, subscribeBodyScrollLock } from '../../utils/bodyScrollLock';
import { MotionContext } from './motionContext';

gsap.registerPlugin(ScrollTrigger);

function isOperationalPortalPath(pathname: string): boolean {
  return (
    pathname === '/client' ||
    pathname.startsWith('/client/') ||
    pathname === '/admin' ||
    pathname.startsWith('/admin/') ||
    pathname === '/studio' ||
    pathname.startsWith('/studio/')
  );
}

function readPreloaderAlreadySeen(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return window.sessionStorage.getItem(PRELOADER_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function markPreloaderSeen(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(PRELOADER_SESSION_KEY, '1');
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
}

/**
 * Centralized motion coordinator for Imagen Stories (F02.R2).
 *
 * Architectural guarantees:
 * - Single Lenis smooth-scroll instance driven inside GSAP's ticker (zero duplicate rAF loops).
 * - Lenis is active ONLY on non-reduced-motion desktop public routes (never inside Client Lounge
 *   or Studio Manager, never on mobile/touch, never when an overlay locks body scroll).
 * - Every listener, ticker callback, ScrollTrigger, and Lenis instance is cleaned up on unmount.
 * - Wraps the application in Motion's `<MotionConfig reducedMotion="user">`.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isPublicRoute = !isOperationalPortalPath(location.pathname);

  const [profile, setProfile] = useState<MotionProfile>(() =>
    resolveMotionProfile(readBrowserMotionEnvironment())
  );

  const [preloaderDone, setPreloaderDone] = useState<boolean>(() => {
    const initial = resolveMotionProfile(readBrowserMotionEnvironment());
    if (!initial.enablePreloader) return true;
    if (typeof window !== 'undefined' && window.location.pathname !== '/') return true;
    return readPreloaderAlreadySeen();
  });

  const lenisRef = useRef<Lenis | null>(null);

  // Track viewport, pointer, and reduced-motion changes reactively
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const update = () => {
      setProfile(resolveMotionProfile(readBrowserMotionEnvironment()));
    };

    const reducedMq =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    const pointerMq =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(hover: hover) and (pointer: fine)')
        : null;

    window.addEventListener('resize', update, { passive: true });
    reducedMq?.addEventListener('change', update);
    pointerMq?.addEventListener('change', update);

    return () => {
      window.removeEventListener('resize', update);
      reducedMq?.removeEventListener('change', update);
      pointerMq?.removeEventListener('change', update);
    };
  }, []);

  // Single unified Lenis + GSAP ScrollTrigger loop (public desktop non-reduced-motion only)
  const shouldRunLenis = isPublicRoute && profile.enableSmoothScroll;

  useEffect(() => {
    if (!shouldRunLenis || typeof window === 'undefined') {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
      prevent: (node: HTMLElement) =>
        node.closest('[data-lenis-prevent], [role="dialog"], [aria-modal="true"]') !== null,
    });

    lenisRef.current = lenis;

    const onLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', onLenisScroll);

    const onGsapTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onGsapTick);
    gsap.ticker.lagSmoothing(0);

    // Pause Lenis automatically whenever any modal/drawer locks body scroll
    if (getBodyScrollLockCount() > 0) {
      lenis.stop();
    }
    const unsubscribeLock = subscribeBodyScrollLock((locked) => {
      if (locked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    });

    return () => {
      unsubscribeLock();
      gsap.ticker.remove(onGsapTick);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [shouldRunLenis]);

  // Refresh ScrollTrigger measurements whenever route changes settle
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [location.pathname, profile.id]);

  // Keep preloader bypassed automatically if user enables reduced motion mid-session
  const effectivePreloaderDone = preloaderDone || !profile.enablePreloader || !isPublicRoute;

  const completePreloader = useCallback(() => {
    markPreloaderSeen();
    setPreloaderDone(true);
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  const scrollToTop = useCallback((immediate = true) => {
    if (typeof window === 'undefined') return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate });
    } else {
      const prefersReduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: 0,
        behavior: immediate || prefersReduced ? 'auto' : 'smooth',
      });
    }
  }, []);

  const refreshScrollTriggers = useCallback(() => {
    ScrollTrigger.refresh();
  }, []);

  const contextValue = useMemo(
    () => ({
      profile,
      isPublicRoute,
      preloaderDone: effectivePreloaderDone,
      completePreloader,
      scrollToTop,
      refreshScrollTriggers,
    }),
    [
      profile,
      isPublicRoute,
      effectivePreloaderDone,
      completePreloader,
      scrollToTop,
      refreshScrollTriggers,
    ]
  );

  return (
    <MotionConfig reducedMotion="user">
      <MotionContext.Provider value={contextValue}>{children}</MotionContext.Provider>
    </MotionConfig>
  );
}
