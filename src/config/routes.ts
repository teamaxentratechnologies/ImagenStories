/**
 * Centralized Route Registry — Imagen Stories Public Website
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
} as const;

export interface PublicRouteEntry {
  path: string;
  label: string;
}

export const PUBLIC_ROUTE_LIST: readonly PublicRouteEntry[] = [
  { path: ROUTES.home, label: 'Home' },
  { path: ROUTES.services, label: 'Services' },
  { path: '/services/:serviceSlug', label: 'Service Details' },
  { path: ROUTES.portfolio, label: 'Portfolio' },
  { path: ROUTES.stories, label: 'Stories' },
  { path: ROUTES.films, label: 'Cinematic Films' },
  { path: ROUTES.packages, label: 'Packages' },
  { path: ROUTES.booking, label: 'Enquiry' },
  { path: ROUTES.about, label: 'About' },
  { path: ROUTES.contact, label: 'Contact' },
] as const;
