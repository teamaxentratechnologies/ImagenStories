export const DEMO_DB_STORAGE_KEY = 'imagen_stories_demo_db_v1';
/**
 * Legacy key retained solely for best-effort cleanup on boot and logout.
 * Demonstration identity sessions are memory-only and are never written or restored.
 */
export const DEMO_SESSION_STORAGE_KEY = 'imagen_stories_demo_session_v1';
export const DEMO_DB_SCHEMA_VERSION = 1;

/**
 * Approved studio timezone and currency conventions from Master Project Specification v1.0.
 * Production / Stage-2 payment records must store INR amounts as integer paise alongside
 * UTC ISO 8601 instants and event-local IANA timezones.
 */
export const DEFAULT_STUDIO_TIMEZONE = 'Asia/Kolkata';

export const CURRENCY_CONVENTION = {
  code: 'INR',
  symbol: '₹',
  storageUnit: 'integer_paise',
  minorUnitsPerMajor: 100,
  f01SeedNote:
    'Phase F01 illustrative *Inr fields hold whole-rupee demo integers for UI preview only and must migrate to integer paise before live billing (F11/B25).',
} as const;

export const LIVE_INTEGRATIONS_CONFIG = {
  liveDatabase: false,
  liveAuthentication: false,
  livePayments: false,
  liveCloudStorage: false,
  liveExternalAI: false,
  liveMessaging: false,
} as const;

/**
 * Approved future default payment schedule configuration (30% / 40% / 30%).
 * Configuration metadata only — no payment processing is active in Phase F01.
 */
export const DEFAULT_PAYMENT_SCHEDULE_CONFIG = {
  label: 'Standard 30 / 40 / 30 Milestone Schedule',
  milestones: [
    { key: 'advance', label: 'Booking Advance', percentage: 30 },
    { key: 'second_milestone', label: 'Second Milestone (Pre-Event)', percentage: 40 },
    { key: 'final_delivery', label: 'Final Delivery Balance', percentage: 30 },
  ],
} as const;

export const DEMO_SAFETY_NOTICE =
  'Frontend demonstration only. Demonstration identity sessions are memory-only (cleared on refresh), fictional business records persist locally in browser storage, and access guards do not provide production security or live services.';

export interface EffectiveDemoSafetyStatus {
  allowed: boolean;
  demoModeValue: string;
  isDefaulted: boolean;
  reason?: string;
}

/**
 * Evaluates VITE_DEMO_MODE meaningfully without blocking local `vite build` /
 * `vite preview` (where Vite sets MODE="production" for bundled output).
 * Fails closed if VITE_DEMO_MODE is explicitly set to anything other than "true",
 * or if any live integration flag is enabled.
 */
export function evaluateDemoSafetyConfig(
  rawDemoMode: unknown = typeof import.meta !== 'undefined' && import.meta.env
    ? import.meta.env.VITE_DEMO_MODE
    : undefined
): EffectiveDemoSafetyStatus {
  const anyLiveEnabled = Object.values(LIVE_INTEGRATIONS_CONFIG).some(Boolean);
  if (anyLiveEnabled) {
    return {
      allowed: false,
      demoModeValue: String(rawDemoMode ?? ''),
      isDefaulted: false,
      reason:
        'A live integration adapter flag is enabled in Phase F01. All live services must remain disabled in the frontend demo build.',
    };
  }

  if (rawDemoMode === undefined || rawDemoMode === null || String(rawDemoMode).trim() === '') {
    return {
      allowed: true,
      demoModeValue: 'true',
      isDefaulted: true,
    };
  }

  const normalized = String(rawDemoMode).trim().toLowerCase();
  if (normalized === 'true') {
    return {
      allowed: true,
      demoModeValue: 'true',
      isDefaulted: false,
    };
  }

  return {
    allowed: false,
    demoModeValue: String(rawDemoMode),
    isDefaulted: false,
    reason: `VITE_DEMO_MODE is set to "${String(rawDemoMode)}". Non-demo / production mode is blocked in Phase F01 because no live backend, authentication, or payment services are approved.`,
  };
}
