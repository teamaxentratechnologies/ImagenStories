/**
 * Imagen Stories — Centralized Brand Identity & Design System Configuration
 *
 * Phase F02.4 Preview (Baseline v0.1.0)
 * Single source of truth for brand identity, temporary wordmark config,
 * approved core palette, WCAG AA semantic colours, fluid typography scale,
 * spacing, radius, surface, elevation, interaction tokens, and UI variants.
 *
 * NOTE: Temporary wordmark and demo photography are replaceable placeholders,
 * not the officially approved company logo or real client commissions.
 */

export const BRAND_CONFIG = {
  name: 'Imagen Stories',
  tagline: 'Every Frame, A Timeless Story.',
  location: 'Pune, Maharashtra, India',
  themeName: 'Cinematic Luxury Hybrid',
  founder: {
    name: 'Dalvi Yash Vilas',
    role: 'Founder & Owner',
    experienceLabel: '8 years of experience',
    provenanceNote: 'User-provided; confirm before publication',
    portraitPlaceholderNotice:
      'Neutral demo placeholder frame — not an actual photograph of Dalvi Yash Vilas.',
  },
  social: {
    instagramUrl: 'https://www.instagram.com/imagenstories/',
    instagramHandle: '@imagenstories',
    otherSocialsStatus: 'Other official social / YouTube URLs pending confirmation',
  },
  contact: {
    emailLabel: 'Official email pending confirmation',
    phoneLabel: 'Official phone pending confirmation',
    addressLabel: 'Pune, Maharashtra, India (studio address pending confirmation)',
    hoursLabel: 'Appointment hours pending confirmation',
    logoStatus: 'Official logo pending confirmation (temporary typographic wordmark active)',
  },
  artDirection: [
    'Luxury editorial photography',
    'Cinematic storytelling',
    'Warm romantic photography',
    'Natural candid photography',
    'Traditional Indian celebrations',
    'Fine art photography',
  ],
} as const;

/**
 * Replaceable configuration for the temporary typographic wordmark.
 * Treated strictly as a demonstration identity until an official logo is supplied.
 */
export const BRAND_WORDMARK_CONFIG = {
  text: 'Imagen Stories',
  monogram: 'IS',
  isOfficialLogo: false,
  replacementNote:
    'Temporary serif typography-based wordmark active for F02.R2 Preview. Replace via BrandWordmark and BRAND_WORDMARK_CONFIG once the official SVG logo is approved.',
  accessibleLabel: 'Imagen Stories',
} as const;

export const CONTENT_PROVENANCE = {
  demoNoticeLabel: 'Fictional Demo Content',
  mediaDisclaimer:
    'Replaceable demo media placeholder — not actual client work or confirmed studio personnel.',
  pricingDisclaimer:
    'Illustrative fictional demo pricing only — official packages and quotes are planned for Phase F06.',
  storiesDisclaimer:
    'Fictional placeholder stories, sample venues, camera notes, and credits for demo preview only.',
  filmsDisclaimer:
    'Placeholder film stills and sample metadata only — hosted video streaming is not active in this preview.',
  testimonialsDisclaimer:
    'Placeholder quote frames illustrating layout only — no real client endorsement is implied.',
  bookingPlannedNotice:
    'Booking & Enquiry is planned for Phase F07. This preview uses predefined fictional fixtures only and does not collect personal details, confirm bookings, or process payments.',
  contactPlannedNotice:
    'Direct contact, email, WhatsApp, and phone actions are planned for later phases. Official contact details remain pending confirmation.',
} as const;

export const DEMO_MODE_CONFIG = {
  enabled: true,
  appVersion: 'Imagen Stories v0.1.0',
  phaseLabel: 'F02.R2 Preview',
  disclaimer:
    'Frontend demonstration preview using fictional placeholder content, memory-only demo identity sessions, and local browser storage for mock records only. No real authentication, payments, messaging, or booking submissions are active.',
  mediaNotice: CONTENT_PROVENANCE.mediaDisclaimer,
} as const;

/**
 * Exact approved core palette plus contrast-safe semantic shades.
 * Core brand colors: Obsidian Black #0B0B0B, Champagne Gold #C6A66B,
 * Warm Ivory #F7F3EB, Charcoal #292929, Pure White #FFFFFF.
 */
export const COLOR_PALETTE = {
  black: '#0B0B0B',
  champagneGold: '#C6A66B',
  champagneDark: '#A5864D',
  champagneText: '#7E6435',
  champagneSoft: '#E5D3AE',
  ivory: '#F7F3EB',
  ivoryDeep: '#EFE9DC',
  charcoal: '#292929',
  charcoalSoft: '#4A4A4A',
  white: '#FFFFFF',
} as const;

/**
 * Semantic colour mapping across Public Website, Client Lounge, and Studio Manager.
 * Champagne Gold (#C6A66B) is restrained to dark-surface accents, borders, and primary buttons;
 * small text on light ivory/white surfaces uses champagneText (#7E6435) for WCAG AA contrast.
 */
export const SEMANTIC_COLORS = {
  backgrounds: {
    darkPrimary: COLOR_PALETTE.black,
    darkSecondary: COLOR_PALETTE.charcoal,
    lightPrimary: COLOR_PALETTE.ivory,
    lightSecondary: COLOR_PALETTE.ivoryDeep,
    operational: COLOR_PALETTE.white,
    operationalCanvas: '#FAF8F4',
  },
  surfaces: {
    darkElevated: '#161616',
    darkSubtle: 'rgba(255, 255, 255, 0.05)',
    lightCard: COLOR_PALETTE.white,
    lightSubtle: COLOR_PALETTE.ivoryDeep,
  },
  text: {
    onDarkPrimary: COLOR_PALETTE.ivory,
    onDarkSecondary: 'rgba(247, 243, 235, 0.78)',
    onDarkMuted: 'rgba(247, 243, 235, 0.62)',
    onLightPrimary: COLOR_PALETTE.black,
    onLightBody: COLOR_PALETTE.charcoal,
    onLightSecondary: COLOR_PALETTE.charcoalSoft,
    accentOnDark: COLOR_PALETTE.champagneGold,
    accentOnLightText: COLOR_PALETTE.champagneText,
    accentOnLightLarge: COLOR_PALETTE.champagneDark,
  },
  accent: {
    primary: COLOR_PALETTE.champagneGold,
    hoverOnDark: COLOR_PALETTE.champagneSoft,
    borderOnLight: COLOR_PALETTE.champagneDark,
    textOnLight: COLOR_PALETTE.champagneText,
  },
  borders: {
    onDarkHairline: 'rgba(255, 255, 255, 0.12)',
    onDarkStrong: 'rgba(255, 255, 255, 0.24)',
    onLightHairline: 'rgba(41, 41, 41, 0.12)',
    onLightStrong: 'rgba(41, 41, 41, 0.24)',
    accentDark: 'rgba(198, 166, 107, 0.42)',
    accentLight: 'rgba(126, 100, 53, 0.45)',
  },
  states: {
    focusRing: COLOR_PALETTE.champagneGold,
    focusRingLight: COLOR_PALETTE.champagneText,
    hoverDarkSurface: 'rgba(255, 255, 255, 0.08)',
    hoverLightSurface: 'rgba(41, 41, 41, 0.05)',
    activeAccent: COLOR_PALETTE.champagneGold,
    disabledOpacity: '0.5',
  },
  feedback: {
    successText: '#065F46',
    successSurface: '#ECFDF5',
    successBorder: '#A7F3D0',
    warningText: '#78350F',
    warningSurface: '#FFFBEB',
    warningBorder: '#FDE68A',
    errorText: '#991B1B',
    errorSurface: '#FEF2F2',
    errorBorder: '#FECACA',
    infoText: COLOR_PALETTE.charcoal,
    infoSurface: COLOR_PALETTE.ivoryDeep,
    infoBorder: 'rgba(41, 41, 41, 0.16)',
  },
} as const;

export const TYPOGRAPHY = {
  headingFont: 'DM Serif Display',
  bodyFont: 'DM Sans',
  fontAvailability: {
    status: 'pending_local_assets' as const,
    headingFallbackStack: "'DM Serif Display', Georgia, Cambria, serif",
    bodyFallbackStack: "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    note: 'Authorized local DM Serif Display and DM Sans font files are not yet bundled. System serif/sans fallbacks are active with zero external CDN requests.',
  },
  note: 'System serif/sans fallbacks active in offline demo (zero external font CDN requests; local font binaries pending).',
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
  },
  scale: {
    displayHero: 'clamp(2.25rem, 4.6vw, 4.25rem)',
    pageHeading: 'clamp(2rem, 3.6vw, 3.25rem)',
    sectionHeading: 'clamp(1.75rem, 3vw, 2.75rem)',
    cardHeading: 'clamp(1.25rem, 1.8vw, 1.5rem)',
    body: '0.9375rem',
    bodySmall: '0.875rem',
    supporting: '0.8125rem',
    label: '0.75rem',
    nav: '0.875rem',
    button: '0.875rem',
    caption: '0.75rem',
    tabularMetric: 'clamp(1.5rem, 2.4vw, 2rem)',
    meta: '0.75rem',
  },
  lineHeights: {
    display: 1.08,
    heading: 1.15,
    card: 1.25,
    body: 1.65,
    compact: 1.4,
  },
  letterSpacing: {
    display: '-0.015em',
    heading: '-0.01em',
    wordmark: '0.02em',
    kicker: '0.14em',
    button: '0.015em',
    body: '0em',
  },
} as const;

export const SPACING_TOKENS = {
  containerPaddingX: 'px-4 sm:px-5 md:px-10',
  sectionVertical: 'py-14 sm:py-16 md:py-24',
  sectionCompact: 'py-10 md:py-16',
  cardPadding: 'p-5 sm:p-6 md:p-7',
  dashboardPadding: 'px-4 sm:px-5 md:px-8 py-6 md:py-8',
  stackTight: 'space-y-2',
  stackBase: 'space-y-4',
  stackRelaxed: 'space-y-7',
} as const;

export const RADIUS_TOKENS = {
  none: '0px',
  subtle: '2px',
  control: '2px',
  modal: '2px',
} as const;

export const SURFACE_TOKENS = {
  darkCanvas: 'bg-obsidian text-ivory',
  darkElevated: 'bg-[#161616] text-ivory border border-white/12',
  ivoryCanvas: 'bg-ivory text-charcoal',
  lightCard: 'bg-white text-charcoal border border-charcoal/12',
  lightSubtle: 'bg-ivory-deep/60 text-charcoal border border-charcoal/12',
  operationalHeader: 'bg-white border-b border-charcoal/12',
} as const;

export const ELEVATION_TOKENS = {
  none: 'none',
  subtle: '0 1px 2px rgba(11, 11, 11, 0.06)',
  overlay: '0 14px 36px rgba(11, 11, 11, 0.28)',
} as const;

export const INTERACTION_TOKENS = {
  durationFastMs: 150,
  durationBaseMs: 200,
  easingEditorial: 'cubic-bezier(0.16, 1, 0.3, 1)',
  focusRingDark:
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne',
  focusRingLight:
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-text',
  transitionColors: 'transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]',
} as const;

export const LAYOUT_TOKENS = {
  breakpoints: {
    xs: '320px',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    wide: '1440px',
  },
  container: 'max-w-[1320px] mx-auto px-4 sm:px-5 md:px-10',
  sectionPadding: 'py-14 sm:py-16 md:py-24',
  dashboardPadding: 'px-4 sm:px-5 md:px-8 py-6 md:py-8',
} as const;

export const FORM_CONTROL_STYLES = {
  label: {
    light: 'block text-xs font-medium tracking-[0.04em] text-obsidian',
    dark: 'block text-xs font-medium tracking-[0.04em] text-ivory/90',
  },
  input: {
    light:
      'w-full min-h-[44px] px-3.5 py-2 text-sm bg-white text-obsidian border border-charcoal/25 placeholder:text-charcoal-soft/75 transition-colors duration-200 hover:border-charcoal/45 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-champagne-text focus-visible:border-obsidian disabled:bg-ivory-deep/60 disabled:text-charcoal-soft disabled:cursor-not-allowed',
    dark: 'w-full min-h-[44px] px-3.5 py-2 text-sm bg-obsidian text-ivory border border-white/25 placeholder:text-ivory/60 transition-colors duration-200 hover:border-white/45 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-champagne focus-visible:border-champagne disabled:opacity-50 disabled:cursor-not-allowed',
  },
  helper: {
    light: 'text-xs text-charcoal-soft leading-relaxed',
    dark: 'text-xs text-ivory/70 leading-relaxed',
  },
  error: {
    light: 'text-xs font-medium text-red-800 leading-relaxed',
    dark: 'text-xs font-medium text-red-300 leading-relaxed',
  },
} as const;

export const BUTTON_STYLES = {
  base: 'inline-flex items-center justify-center gap-2 font-medium tracking-[0.015em] whitespace-nowrap shrink-0 transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
  variants: {
    // Existing F01 variants preserved verbatim in API
    gold: 'bg-champagne text-obsidian hover:bg-champagne-soft active:bg-champagne-dark active:text-obsidian border border-transparent focus-visible:outline-champagne',
    obsidian:
      'bg-obsidian text-ivory hover:bg-charcoal active:bg-obsidian border border-transparent focus-visible:outline-champagne-text',
    ivory:
      'bg-ivory text-obsidian hover:bg-white active:bg-ivory-deep border border-transparent focus-visible:outline-champagne',
    'outline-light':
      'bg-transparent text-ivory border border-ivory/35 hover:border-champagne hover:text-champagne active:bg-white/10 focus-visible:outline-champagne',
    'outline-dark':
      'bg-transparent text-obsidian border border-charcoal/28 hover:border-obsidian hover:bg-ivory-deep/65 active:bg-ivory-deep focus-visible:outline-champagne-text',
    'ghost-dark':
      'bg-transparent text-charcoal hover:text-obsidian hover:bg-charcoal/6 active:bg-charcoal/10 border border-transparent focus-visible:outline-champagne-text',
    'ghost-light':
      'bg-transparent text-ivory/85 hover:text-ivory hover:bg-white/10 active:bg-white/15 border border-transparent focus-visible:outline-champagne',
    // F02.1 semantic aliases
    primary:
      'bg-champagne text-obsidian hover:bg-champagne-soft active:bg-champagne-dark border border-transparent focus-visible:outline-champagne',
    secondary:
      'bg-obsidian text-ivory hover:bg-charcoal active:bg-obsidian border border-transparent focus-visible:outline-champagne-text',
    outline:
      'bg-transparent text-obsidian border border-charcoal/28 hover:border-obsidian hover:bg-ivory-deep/65 active:bg-ivory-deep focus-visible:outline-champagne-text',
    'text-dark':
      'bg-transparent text-obsidian hover:text-champagne-text underline underline-offset-4 decoration-charcoal/35 hover:decoration-champagne-text border border-transparent px-0 py-1 focus-visible:outline-champagne-text',
    'text-light':
      'bg-transparent text-ivory hover:text-champagne underline underline-offset-4 decoration-ivory/35 hover:decoration-champagne border border-transparent px-0 py-1 focus-visible:outline-champagne',
  },
  sizes: {
    sm: 'min-h-[40px] sm:min-h-[38px] px-4 py-2 text-xs',
    md: 'min-h-[44px] px-5 py-2.5 text-sm',
    lg: 'min-h-[48px] px-7 py-3 text-sm',
  },
} as const;

export type StatusTone = 'success' | 'active' | 'warning' | 'neutral' | 'error';

export const STATUS_INDICATOR_STYLES: Record<StatusTone, string> = {
  success: 'text-emerald-800',
  active: 'text-champagne-text',
  warning: 'text-amber-900',
  neutral: 'text-charcoal-soft',
  error: 'text-red-800',
};

export const FEEDBACK_MESSAGES = {
  loading: 'Loading studio records…',
  emptyTitle: 'No matching items',
  emptyDescription: 'Adjust your filters or check back after new demonstration entries are added.',
  errorTitle: 'Unable to display content',
  errorDescription: 'Something unexpected interrupted this view. Please reload or return home.',
} as const;
