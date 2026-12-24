/**
 * Imagen Stories — Centralized Motion & Animation Architecture Configuration
 *
 * Phase F02.R2 (Baseline v0.1.0)
 * Single source of truth for animation tokens, easing curves, durations,
 * stagger timings, scroll storytelling limits, and device/accessibility
 * motion intensity profiles.
 *
 * Strict rule: transform, opacity, and clip-path only where possible.
 * All expensive pointer/scroll effects degrade gracefully on touch devices,
 * small viewports, and prefers-reduced-motion: reduce.
 */

export type MotionProfileId =
  'high-desktop' | 'standard-desktop' | 'tablet' | 'mobile' | 'reduced-motion';

export interface MotionProfile {
  id: MotionProfileId;
  /** Enables Lenis smooth wheel scrolling (public website only). */
  enableSmoothScroll: boolean;
  /** Enables subtle multi-layer scroll parallax via GSAP ScrollTrigger. */
  enableParallax: boolean;
  /** Enables selective desktop horizontal pinned storytelling section. */
  enablePinnedSections: boolean;
  /** Enables desktop-only magnetic button hover offsets. */
  enableMagneticButtons: boolean;
  /** Enables desktop-only decorative cursor-following ring. */
  enableCustomCursor: boolean;
  /** Enables desktop-only subtle 3D perspective card tilt. */
  enableCardTilt: boolean;
  /** Enables the quick brand preloader on initial Home visit. */
  enablePreloader: boolean;
  /** Global multiplier for reveal durations (0 for reduced motion). */
  durationScale: number;
  /** Max vertical parallax drift in pixels. */
  parallaxDistancePx: number;
  /** Max stagger delay between sibling items in seconds. */
  staggerSec: number;
  /** Max tilt angle in degrees. */
  maxTiltDeg: number;
}

export interface MotionEnvironment {
  viewportWidth: number;
  prefersReducedMotion: boolean;
  hasFinePointer: boolean;
  hardwareConcurrency?: number;
  deviceMemoryGb?: number;
}

export const MOTION_EASING = {
  /** Primary editorial deceleration matching F02.1 `--ease-editorial`. */
  editorialCss: 'cubic-bezier(0.16, 1, 0.3, 1)',
  /** Motion/Framer cubic bezier tuple equivalent. */
  editorialTuple: [0.16, 1, 0.3, 1] as const,
  /** Calm luxury settle curve for curtains and overlays. */
  curtainTuple: [0.76, 0, 0.24, 1] as const,
  /** GSAP easing identifiers. */
  gsapEditorial: 'power3.out',
  gsapCurtain: 'power4.inOut',
  gsapGentle: 'power2.out',
  gsapParallax: 'none',
} as const;

export const MOTION_DURATIONS = {
  fastSec: 0.22,
  baseSec: 0.42,
  editorialSec: 0.72,
  heroSec: 0.9,
  curtainSec: 0.34,
  preloaderMinMs: 280,
  preloaderMaxMs: 850,
  portalEntranceSec: 0.24,
  megaMenuSec: 0.24,
  overlaySec: 0.32,
  counterSec: 1.05,
} as const;

export const MOTION_STAGGER = {
  wordsSec: 0.045,
  cardsSec: 0.075,
  navItemsSec: 0.035,
  portalCardsSec: 0.04,
} as const;

export const MOTION_PROFILES: Record<MotionProfileId, MotionProfile> = {
  'high-desktop': {
    id: 'high-desktop',
    enableSmoothScroll: true,
    enableParallax: true,
    enablePinnedSections: true,
    enableMagneticButtons: true,
    enableCustomCursor: true,
    enableCardTilt: true,
    enablePreloader: true,
    durationScale: 1,
    parallaxDistancePx: 44,
    staggerSec: 0.075,
    maxTiltDeg: 4.5,
  },
  'standard-desktop': {
    id: 'standard-desktop',
    enableSmoothScroll: true,
    enableParallax: true,
    enablePinnedSections: false,
    enableMagneticButtons: true,
    enableCustomCursor: true,
    enableCardTilt: true,
    enablePreloader: true,
    durationScale: 0.92,
    parallaxDistancePx: 28,
    staggerSec: 0.06,
    maxTiltDeg: 3,
  },
  tablet: {
    id: 'tablet',
    enableSmoothScroll: false,
    enableParallax: true,
    enablePinnedSections: false,
    enableMagneticButtons: false,
    enableCustomCursor: false,
    enableCardTilt: false,
    enablePreloader: true,
    durationScale: 0.85,
    parallaxDistancePx: 16,
    staggerSec: 0.05,
    maxTiltDeg: 0,
  },
  mobile: {
    id: 'mobile',
    enableSmoothScroll: false,
    enableParallax: false,
    enablePinnedSections: false,
    enableMagneticButtons: false,
    enableCustomCursor: false,
    enableCardTilt: false,
    enablePreloader: true,
    durationScale: 0.72,
    parallaxDistancePx: 0,
    staggerSec: 0.035,
    maxTiltDeg: 0,
  },
  'reduced-motion': {
    id: 'reduced-motion',
    enableSmoothScroll: false,
    enableParallax: false,
    enablePinnedSections: false,
    enableMagneticButtons: false,
    enableCustomCursor: false,
    enableCardTilt: false,
    enablePreloader: false,
    durationScale: 0,
    parallaxDistancePx: 0,
    staggerSec: 0,
    maxTiltDeg: 0,
  },
};

export const PRELOADER_SESSION_KEY = 'imagen_stories_preloader_seen_v1';

/**
 * Pure resolver mapping viewport, pointer capability, hardware hints, and
 * `prefers-reduced-motion` to one of the five approved motion profiles.
 */
export function resolveMotionProfile(env: MotionEnvironment): MotionProfile {
  if (env.prefersReducedMotion) {
    return MOTION_PROFILES['reduced-motion'];
  }

  if (env.viewportWidth < 768) {
    return MOTION_PROFILES.mobile;
  }

  if (env.viewportWidth < 1024 || !env.hasFinePointer) {
    return MOTION_PROFILES.tablet;
  }

  const cores = env.hardwareConcurrency ?? 4;
  const memory = env.deviceMemoryGb ?? 8;
  const isHighPerformance = cores >= 6 && memory >= 8;

  return isHighPerformance ? MOTION_PROFILES['high-desktop'] : MOTION_PROFILES['standard-desktop'];
}

/**
 * Detects the active browser motion environment safely (SSR/Node compatible).
 */
export function readBrowserMotionEnvironment(): MotionEnvironment {
  if (typeof window === 'undefined') {
    return {
      viewportWidth: 1280,
      prefersReducedMotion: false,
      hasFinePointer: true,
      hardwareConcurrency: 4,
      deviceMemoryGb: 8,
    };
  }

  const nav = navigator as Navigator & { deviceMemory?: number };
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  return {
    viewportWidth: window.innerWidth,
    prefersReducedMotion,
    hasFinePointer,
    hardwareConcurrency: nav.hardwareConcurrency,
    deviceMemoryGb: nav.deviceMemory,
  };
}

/**
 * Splits a display metric string (e.g., "8+", "11", "30/40/30") into animatable
 * numeric components. Returns null for non-simple strings so values stay exact.
 */
export function parseNumericMetric(
  raw: string
): { prefix: string; target: number; suffix: string; decimals: number } | null {
  const match = /^([^0-9-]*)(-?\d+(?:\.\d+)?)(.*)$/.exec(raw.trim());
  if (!match) return null;
  // Reject composite tokens such as "30/40/30" or "2026–2027"
  if (/\d/.test(match[3])) return null;
  const numStr = match[2];
  const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
  const target = Number(numStr);
  if (!Number.isFinite(target)) return null;
  return {
    prefix: match[1],
    target,
    suffix: match[3],
    decimals,
  };
}
