/**
 * Centralized Route Registry — Imagen Stories
 *
 * `ROUTES` holds the active, implemented Phase F01 frontend routes.
 * `LEGACY_ROUTE_ALIASES` enumerates the explicitly supported redirect aliases.
 * `PLANNED_ROUTE_REGISTRY` documents the full logical sitemap proposed in
 * Master Project Specification v1.0 (Section B2 / Q20) with explicit access
 * scopes so future phases can implement routes incrementally without duplicating
 * definitions or misrepresenting unimplemented screens as active.
 */
export const ROUTES = {
  home: '/',
  services: '/services',
  serviceDetail: (slug: string) => `/services/${slug}`,
  portfolio: '/portfolio',
  stories: '/stories',
  films: '/films',
  packages: '/packages',
  booking: '/booking',
  about: '/about',
  contact: '/contact',
  clientLogin: '/client/login',
  clientHome: '/client',
  clientGallery: '/client/gallery',
  clientDeliverables: '/client/deliverables',
  clientTimeline: '/client/timeline',
  adminLogin: '/admin/login',
  adminHome: '/admin',
  adminBookings: '/admin/bookings',
  adminClients: '/admin/clients',
  adminDeliveries: '/admin/deliveries',
} as const;

export type RouteLifecycleStatus = 'active_f01' | 'planned_future';

export type RouteAccessScope =
  | 'public'
  | 'client_auth'
  | 'client_only'
  | 'client_or_guest_gallery'
  | 'admin_auth'
  | 'admin_staff';

export interface LegacyRouteAlias {
  from: string;
  to: string;
  accessScope: RouteAccessScope;
  note: string;
}

/**
 * Explicitly supported legacy redirect aliases.
 * No wildcard /studio/* redirect is used so unknown paths render NotFoundPage (404).
 */
export const LEGACY_ROUTE_ALIASES: readonly LegacyRouteAlias[] = [
  {
    from: '/inquire',
    to: ROUTES.booking,
    accessScope: 'public',
    note: 'Legacy enquiry URL redirected to booking page.',
  },
  {
    from: '/studio',
    to: ROUTES.adminHome,
    accessScope: 'admin_staff',
    note: 'Legacy Studio Manager root alias.',
  },
  {
    from: '/studio/login',
    to: ROUTES.adminLogin,
    accessScope: 'admin_auth',
    note: 'Legacy Studio Manager sign-in alias.',
  },
  {
    from: '/studio/bookings',
    to: ROUTES.adminBookings,
    accessScope: 'admin_staff',
    note: 'Legacy Studio Manager bookings alias.',
  },
  {
    from: '/studio/clients',
    to: ROUTES.adminClients,
    accessScope: 'admin_staff',
    note: 'Legacy Studio Manager clients alias.',
  },
  {
    from: '/studio/deliveries',
    to: ROUTES.adminDeliveries,
    accessScope: 'admin_staff',
    note: 'Legacy Studio Manager deliveries alias.',
  },
] as const;

export interface LogicalRouteEntry {
  area: string;
  path: string;
  status: RouteLifecycleStatus;
  plannedPhase: string;
  accessScope: RouteAccessScope;
  note?: string;
}

/**
 * Full logical route scheme mapped from Master Project Specification v1.0 (B2 / Q20).
 * Real production domain, redirects, and canonical URLs remain undecided.
 */
export const PLANNED_ROUTE_REGISTRY: LogicalRouteEntry[] = [
  // Home & identity
  {
    area: 'Home and identity',
    path: '/',
    status: 'active_f01',
    plannedPhase: 'F01 / F03',
    accessScope: 'public',
  },
  {
    area: 'Home and identity',
    path: '/about',
    status: 'active_f01',
    plannedPhase: 'F01 / F02',
    accessScope: 'public',
  },
  {
    area: 'Home and identity',
    path: '/founder',
    status: 'planned_future',
    plannedPhase: 'F02',
    accessScope: 'public',
  },
  {
    area: 'Home and identity',
    path: '/team',
    status: 'planned_future',
    plannedPhase: 'F02',
    accessScope: 'public',
    note: 'Pending verified team assets',
  },

  // Services (11)
  {
    area: 'Services',
    path: '/services',
    status: 'active_f01',
    plannedPhase: 'F01 / F04',
    accessScope: 'public',
  },
  {
    area: 'Services',
    path: '/services/:serviceSlug',
    status: 'active_f01',
    plannedPhase: 'F01 / F04',
    accessScope: 'public',
    note: 'Covers all 11 Q1/B3 services',
  },

  // Portfolio
  {
    area: 'Portfolio',
    path: '/portfolio',
    status: 'active_f01',
    plannedPhase: 'F01 / F05',
    accessScope: 'public',
  },
  {
    area: 'Portfolio',
    path: '/portfolio/:category',
    status: 'planned_future',
    plannedPhase: 'F05',
    accessScope: 'public',
  },
  {
    area: 'Portfolio',
    path: '/featured',
    status: 'planned_future',
    plannedPhase: 'F05',
    accessScope: 'public',
  },
  {
    area: 'Portfolio',
    path: '/behind-the-scenes',
    status: 'planned_future',
    plannedPhase: 'F05',
    accessScope: 'public',
    note: 'Pending BTS assets',
  },
  {
    area: 'Portfolio',
    path: '/destination',
    status: 'planned_future',
    plannedPhase: 'F05',
    accessScope: 'public',
  },
  {
    area: 'Portfolio',
    path: '/viewer/:id',
    status: 'planned_future',
    plannedPhase: 'F05',
    accessScope: 'public',
    note: 'Accessible full-screen modal viewer',
  },

  // Stories / films
  {
    area: 'Stories / films',
    path: '/stories',
    status: 'active_f01',
    plannedPhase: 'F01 / F05',
    accessScope: 'public',
  },
  {
    area: 'Stories / films',
    path: '/stories/:slug',
    status: 'planned_future',
    plannedPhase: 'F05',
    accessScope: 'public',
  },
  {
    area: 'Stories / films',
    path: '/films',
    status: 'active_f01',
    plannedPhase: 'F01 / F05',
    accessScope: 'public',
  },
  {
    area: 'Stories / films',
    path: '/films/:slug',
    status: 'planned_future',
    plannedPhase: 'F05',
    accessScope: 'public',
  },

  // Packages / feedback
  {
    area: 'Packages / feedback',
    path: '/packages',
    status: 'active_f01',
    plannedPhase: 'F01 / F06',
    accessScope: 'public',
  },
  {
    area: 'Packages / feedback',
    path: '/testimonials',
    status: 'planned_future',
    plannedPhase: 'F03 / F05',
    accessScope: 'public',
    note: 'Pending original client reviews',
  },
  {
    area: 'Packages / feedback',
    path: '/faq',
    status: 'planned_future',
    plannedPhase: 'F03',
    accessScope: 'public',
  },
  {
    area: 'Packages / feedback',
    path: '/contact',
    status: 'active_f01',
    plannedPhase: 'F01 / F07',
    accessScope: 'public',
  },

  // Booking
  {
    area: 'New booking',
    path: '/booking',
    status: 'active_f01',
    plannedPhase: 'F01 / F07',
    accessScope: 'public',
    note: 'Synthetic fixtures only in F01',
  },
  {
    area: 'New booking',
    path: '/booking/success',
    status: 'planned_future',
    plannedPhase: 'F07',
    accessScope: 'public',
  },
  {
    area: 'New booking',
    path: '/booking/status',
    status: 'planned_future',
    plannedPhase: 'F07',
    accessScope: 'public',
  },

  // Content / marketing
  {
    area: 'Content / marketing',
    path: '/blog',
    status: 'planned_future',
    plannedPhase: 'F15',
    accessScope: 'public',
  },
  {
    area: 'Content / marketing',
    path: '/blog/:slug',
    status: 'planned_future',
    plannedPhase: 'F15',
    accessScope: 'public',
  },
  {
    area: 'Content / marketing',
    path: '/blog/category/:slug',
    status: 'planned_future',
    plannedPhase: 'F15',
    accessScope: 'public',
  },
  {
    area: 'Content / marketing',
    path: '/locations/:slug',
    status: 'planned_future',
    plannedPhase: 'F15',
    accessScope: 'public',
    note: 'Covers 13 Q18 target markets; not branch offices',
  },
  {
    area: 'Content / marketing',
    path: '/offers',
    status: 'planned_future',
    plannedPhase: 'F15',
    accessScope: 'public',
  },
  {
    area: 'Content / marketing',
    path: '/referral',
    status: 'planned_future',
    plannedPhase: 'F15',
    accessScope: 'public',
  },
  {
    area: 'Content / marketing',
    path: '/campaigns/:slug',
    status: 'planned_future',
    plannedPhase: 'F15',
    accessScope: 'public',
  },

  // Policies
  {
    area: 'Policies',
    path: '/privacy',
    status: 'planned_future',
    plannedPhase: 'F15 / P33',
    accessScope: 'public',
  },
  {
    area: 'Policies',
    path: '/terms',
    status: 'planned_future',
    plannedPhase: 'F15 / P33',
    accessScope: 'public',
  },
  {
    area: 'Policies',
    path: '/cancellation-refund',
    status: 'planned_future',
    plannedPhase: 'F15 / P33',
    accessScope: 'public',
  },
  {
    area: 'Policies',
    path: '/booking-policy',
    status: 'planned_future',
    plannedPhase: 'F15 / P33',
    accessScope: 'public',
  },
  {
    area: 'Policies',
    path: '/media-consent',
    status: 'planned_future',
    plannedPhase: 'F15 / P33',
    accessScope: 'public',
  },
  {
    area: 'Policies',
    path: '/cookies',
    status: 'planned_future',
    plannedPhase: 'F15 / P33',
    accessScope: 'public',
  },
  {
    area: 'Policies',
    path: '/accessibility',
    status: 'planned_future',
    plannedPhase: 'F15 / P33',
    accessScope: 'public',
  },

  // Utility
  {
    area: 'Utility',
    path: '/maintenance',
    status: 'planned_future',
    plannedPhase: 'F18',
    accessScope: 'public',
  },
  {
    area: 'Utility',
    path: '/payment/success',
    status: 'planned_future',
    plannedPhase: 'F07 / F11',
    accessScope: 'public',
  },
  {
    area: 'Utility',
    path: '/payment/failure',
    status: 'planned_future',
    plannedPhase: 'F07 / F11',
    accessScope: 'public',
  },
  {
    area: 'Utility',
    path: '*',
    status: 'active_f01',
    plannedPhase: 'F01',
    accessScope: 'public',
    note: 'Custom NotFoundPage',
  },

  // Shared gallery
  {
    area: 'Shared gallery',
    path: '/gallery/share/:token',
    status: 'planned_future',
    plannedPhase: 'F08',
    accessScope: 'public',
    note: 'Demo token only; F01 uses /client/gallery',
  },

  // Client auth
  {
    area: 'Client authentication',
    path: '/client/login',
    status: 'active_f01',
    plannedPhase: 'F01 / F13',
    accessScope: 'client_auth',
  },
  {
    area: 'Client authentication',
    path: '/client/register',
    status: 'planned_future',
    plannedPhase: 'F13',
    accessScope: 'client_auth',
  },
  {
    area: 'Client authentication',
    path: '/client/forgot-password',
    status: 'planned_future',
    plannedPhase: 'F13',
    accessScope: 'client_auth',
  },
  {
    area: 'Client authentication',
    path: '/client/verify',
    status: 'planned_future',
    plannedPhase: 'F13',
    accessScope: 'client_auth',
  },

  // Client Lounge
  {
    area: 'Client Lounge',
    path: '/client',
    status: 'active_f01',
    plannedPhase: 'F01 / F08',
    accessScope: 'client_only',
  },
  {
    area: 'Client Lounge',
    path: '/client/gallery',
    status: 'active_f01',
    plannedPhase: 'F01 / F08',
    accessScope: 'client_or_guest_gallery',
    note: 'Read-only guest viewer allowed here only',
  },
  {
    area: 'Client Lounge',
    path: '/client/deliverables',
    status: 'active_f01',
    plannedPhase: 'F01 / F08',
    accessScope: 'client_only',
  },
  {
    area: 'Client Lounge',
    path: '/client/timeline',
    status: 'active_f01',
    plannedPhase: 'F01 / F08',
    accessScope: 'client_only',
  },
  {
    area: 'Client Lounge',
    path: '/client/enquiries',
    status: 'planned_future',
    plannedPhase: 'F08',
    accessScope: 'client_only',
  },
  {
    area: 'Client Lounge',
    path: '/client/bookings/:id',
    status: 'planned_future',
    plannedPhase: 'F08',
    accessScope: 'client_only',
  },
  {
    area: 'Client Lounge',
    path: '/client/quotations/:id',
    status: 'planned_future',
    plannedPhase: 'F08',
    accessScope: 'client_only',
  },
  {
    area: 'Client Lounge',
    path: '/client/payments',
    status: 'planned_future',
    plannedPhase: 'F08 / F11',
    accessScope: 'client_only',
  },
  {
    area: 'Client Lounge',
    path: '/client/projects/:id',
    status: 'planned_future',
    plannedPhase: 'F08 / F10',
    accessScope: 'client_only',
  },
  {
    area: 'Client Lounge',
    path: '/client/galleries/:id',
    status: 'planned_future',
    plannedPhase: 'F08',
    accessScope: 'client_only',
  },
  {
    area: 'Client Lounge',
    path: '/client/support',
    status: 'planned_future',
    plannedPhase: 'F08 / F14',
    accessScope: 'client_only',
  },
  {
    area: 'Client Lounge',
    path: '/client/profile',
    status: 'planned_future',
    plannedPhase: 'F08',
    accessScope: 'client_only',
  },
  {
    area: 'Client Lounge',
    path: '/client/notifications',
    status: 'planned_future',
    plannedPhase: 'F08 / F14',
    accessScope: 'client_only',
  },

  // Studio auth
  {
    area: 'Studio authentication',
    path: '/admin/login',
    status: 'active_f01',
    plannedPhase: 'F01 / F13',
    accessScope: 'admin_auth',
  },

  // Studio Manager
  {
    area: 'Studio Manager',
    path: '/admin',
    status: 'active_f01',
    plannedPhase: 'F01 / F09',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio Manager',
    path: '/admin/bookings',
    status: 'active_f01',
    plannedPhase: 'F01 / F09',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio Manager',
    path: '/admin/clients',
    status: 'active_f01',
    plannedPhase: 'F01 / F09',
    accessScope: 'admin_staff',
    note: 'Planned route alias: /admin/customers',
  },
  {
    area: 'Studio Manager',
    path: '/admin/deliveries',
    status: 'active_f01',
    plannedPhase: 'F01 / F10',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio Manager',
    path: '/admin/enquiries',
    status: 'planned_future',
    plannedPhase: 'F09',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio Manager',
    path: '/admin/customers',
    status: 'planned_future',
    plannedPhase: 'F09',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio Manager',
    path: '/admin/calendar',
    status: 'planned_future',
    plannedPhase: 'F10',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio Manager',
    path: '/admin/quotations',
    status: 'planned_future',
    plannedPhase: 'F09',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio Manager',
    path: '/admin/projects',
    status: 'planned_future',
    plannedPhase: 'F10',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio Manager',
    path: '/admin/team',
    status: 'planned_future',
    plannedPhase: 'F10',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio Manager',
    path: '/admin/tasks',
    status: 'planned_future',
    plannedPhase: 'F10',
    accessScope: 'admin_staff',
  },

  // Studio content
  {
    area: 'Studio content',
    path: '/admin/content',
    status: 'planned_future',
    plannedPhase: 'F12',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio content',
    path: '/admin/services',
    status: 'planned_future',
    plannedPhase: 'F12',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio content',
    path: '/admin/portfolio',
    status: 'planned_future',
    plannedPhase: 'F12',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio content',
    path: '/admin/stories',
    status: 'planned_future',
    plannedPhase: 'F12',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio content',
    path: '/admin/films',
    status: 'planned_future',
    plannedPhase: 'F12',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio content',
    path: '/admin/media',
    status: 'planned_future',
    plannedPhase: 'F12',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio content',
    path: '/admin/packages',
    status: 'planned_future',
    plannedPhase: 'F12',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio content',
    path: '/admin/testimonials',
    status: 'planned_future',
    plannedPhase: 'F12',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio content',
    path: '/admin/faqs',
    status: 'planned_future',
    plannedPhase: 'F12',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio content',
    path: '/admin/seo',
    status: 'planned_future',
    plannedPhase: 'F15',
    accessScope: 'admin_staff',
  },

  // Studio finance
  {
    area: 'Studio finance',
    path: '/admin/payments',
    status: 'planned_future',
    plannedPhase: 'F11',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio finance',
    path: '/admin/invoices',
    status: 'planned_future',
    plannedPhase: 'F11',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio finance',
    path: '/admin/refunds',
    status: 'planned_future',
    plannedPhase: 'F11',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio finance',
    path: '/admin/expenses',
    status: 'planned_future',
    plannedPhase: 'F11',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio finance',
    path: '/admin/reports',
    status: 'planned_future',
    plannedPhase: 'F11 / F15',
    accessScope: 'admin_staff',
  },

  // Studio growth & governance
  {
    area: 'Studio growth and governance',
    path: '/admin/marketing',
    status: 'planned_future',
    plannedPhase: 'F15',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio growth and governance',
    path: '/admin/analytics',
    status: 'planned_future',
    plannedPhase: 'F15',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio growth and governance',
    path: '/admin/communications',
    status: 'planned_future',
    plannedPhase: 'F14',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio growth and governance',
    path: '/admin/ai',
    status: 'planned_future',
    plannedPhase: 'F16',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio growth and governance',
    path: '/admin/roles',
    status: 'planned_future',
    plannedPhase: 'F13',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio growth and governance',
    path: '/admin/users',
    status: 'planned_future',
    plannedPhase: 'F13',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio growth and governance',
    path: '/admin/audit',
    status: 'planned_future',
    plannedPhase: 'F13',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio growth and governance',
    path: '/admin/settings',
    status: 'planned_future',
    plannedPhase: 'F13',
    accessScope: 'admin_staff',
  },
  {
    area: 'Studio growth and governance',
    path: '/admin/backup',
    status: 'planned_future',
    plannedPhase: 'F13',
    accessScope: 'admin_staff',
  },
];
