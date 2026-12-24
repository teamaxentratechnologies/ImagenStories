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
  { to: ROUTES.booking, label: 'Enquiry' },
  { to: ROUTES.contact, label: 'Contact' },
];

export const FULLSCREEN_OVERLAY_NAV: NavLinkItem[] = [
  { to: ROUTES.home, label: 'Home', end: true },
  { to: ROUTES.services, label: 'Services' },
  { to: ROUTES.portfolio, label: 'Portfolio' },
  { to: ROUTES.stories, label: 'Stories' },
  { to: ROUTES.films, label: 'Cinematic Films' },
  { to: ROUTES.packages, label: 'Packages' },
  { to: ROUTES.booking, label: 'Enquiry Form' },
  { to: ROUTES.about, label: 'About' },
  { to: ROUTES.contact, label: 'Contact' },
];
