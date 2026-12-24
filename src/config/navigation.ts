import { PHOTOGRAPHY_SERVICES } from '../data/servicesCatalogue';
import { PhotographyService } from '../types';
import { ROUTES } from './routes';

export interface NavLinkItem {
  to: string;
  label: string;
  end?: boolean;
}

export interface ServiceNavGroupConfig {
  id: string;
  label: string;
  slugs: readonly string[];
}

export interface ServiceNavGroup {
  id: string;
  label: string;
  services: PhotographyService[];
}

/**
 * Presentation-only navigation groupings for the Services Mega Menu and
 * Full-Screen Cinematic Navigation Overlay. All service names and destinations
 * derive strictly from `PHOTOGRAPHY_SERVICES` and `ROUTES.serviceDetail(slug)`.
 */
export const SERVICE_NAV_GROUPS: readonly ServiceNavGroupConfig[] = [
  {
    id: 'weddings-celebrations',
    label: 'Weddings & Celebrations',
    slugs: [
      'wedding-photography',
      'pre-wedding-photography',
      'engagement-photography',
      'birthday-photography',
      'event-photography',
    ],
  },
  {
    id: 'portraits-lifestyle',
    label: 'Portraits & Lifestyle',
    slugs: [
      'maternity-photography',
      'newborn-baby-photography',
      'fashion-model-photography',
      'portrait-photography',
    ],
  },
  {
    id: 'cinematic-aerial',
    label: 'Cinematic & Aerial',
    slugs: ['cinematic-videography', 'drone-photography'],
  },
] as const;

export function getGroupedPhotographyServices(): ServiceNavGroup[] {
  const bySlug = new Map(PHOTOGRAPHY_SERVICES.map((service) => [service.slug, service]));
  return SERVICE_NAV_GROUPS.map((group) => ({
    id: group.id,
    label: group.label,
    services: group.slugs
      .map((slug) => bySlug.get(slug))
      .filter((service): service is PhotographyService => Boolean(service)),
  }));
}

export function getServiceNavLink(slug: string): string {
  return ROUTES.serviceDetail(slug);
}

export const PUBLIC_PRIMARY_NAV: NavLinkItem[] = [
  { to: ROUTES.services, label: 'Services' },
  { to: ROUTES.portfolio, label: 'Portfolio' },
  { to: ROUTES.stories, label: 'Stories' },
  { to: ROUTES.films, label: 'Cinematic Films' },
  { to: ROUTES.packages, label: 'Packages' },
];

export const PUBLIC_SECONDARY_NAV: NavLinkItem[] = [
  { to: ROUTES.home, label: 'Home', end: true },
  { to: ROUTES.about, label: 'About' },
  { to: ROUTES.services, label: 'Services' },
  { to: ROUTES.portfolio, label: 'Portfolio' },
  { to: ROUTES.stories, label: 'Stories' },
  { to: ROUTES.films, label: 'Cinematic Films' },
  { to: ROUTES.packages, label: 'Packages' },
  { to: ROUTES.contact, label: 'Contact' },
];

export const FULLSCREEN_OVERLAY_NAV: NavLinkItem[] = [
  { to: ROUTES.home, label: 'Home', end: true },
  { to: ROUTES.services, label: 'Services' },
  { to: ROUTES.portfolio, label: 'Portfolio' },
  { to: ROUTES.stories, label: 'Stories' },
  { to: ROUTES.films, label: 'Cinematic Films' },
  { to: ROUTES.packages, label: 'Packages' },
  { to: ROUTES.about, label: 'About' },
  { to: ROUTES.contact, label: 'Contact' },
];

export const WORKSPACE_LINKS: NavLinkItem[] = [
  { to: ROUTES.clientLogin, label: 'Client Lounge' },
  { to: ROUTES.adminLogin, label: 'Studio Manager (Demo Portal)' },
];

/**
 * Planned policy routes listed in Master Project Specification v1.0.
 * Rendered as non-interactive labels only until legal policies are finalized.
 */
export const FUTURE_POLICY_LABELS: readonly { label: string; plannedPath: string }[] = [
  { label: 'Privacy Policy', plannedPath: '/privacy' },
  { label: 'Terms of Service', plannedPath: '/terms' },
  { label: 'Cancellation & Refund', plannedPath: '/cancellation-refund' },
  { label: 'Booking Policy', plannedPath: '/booking-policy' },
  { label: 'Media Consent', plannedPath: '/media-consent' },
  { label: 'Cookies', plannedPath: '/cookies' },
  { label: 'Accessibility', plannedPath: '/accessibility' },
] as const;

export const CLIENT_NAV_ITEMS: NavLinkItem[] = [
  { to: ROUTES.clientHome, end: true, label: 'Overview' },
  { to: ROUTES.clientGallery, label: 'Proofing Gallery' },
  { to: ROUTES.clientDeliverables, label: 'Deliverables' },
  { to: ROUTES.clientTimeline, label: 'Shoot Timeline' },
];

export const ADMIN_NAV_ITEMS: NavLinkItem[] = [
  { to: ROUTES.adminHome, end: true, label: 'Overview' },
  { to: ROUTES.adminBookings, label: 'Bookings' },
  { to: ROUTES.adminClients, label: 'Clients' },
  { to: ROUTES.adminDeliveries, label: 'Deliveries' },
];
