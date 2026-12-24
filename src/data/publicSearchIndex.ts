import { PLANNED_ROUTE_REGISTRY, ROUTES } from '../config/routes';
import { PHOTOGRAPHY_SERVICES } from './servicesCatalogue';

export type PublicSearchItemKind = 'page' | 'service';

export interface PublicSearchItem {
  id: string;
  title: string;
  to: string;
  kind: PublicSearchItemKind;
  category: string;
  description: string;
  keywords: string[];
}

interface PublicPageMeta {
  title: string;
  category: string;
  description: string;
  keywords: string[];
}

const PUBLIC_PAGE_META: Record<string, PublicPageMeta> = {
  [ROUTES.home]: {
    title: 'Home',
    category: 'Public Website',
    description: 'Imagen Stories overview, editorial preview, and photography catalogue entry.',
    keywords: ['home', 'imagen stories', 'pune', 'photography', 'cinematography'],
  },
  [ROUTES.about]: {
    title: 'About Imagen Stories',
    category: 'Studio',
    description: 'Brand preview, founder Dalvi Yash Vilas profile placeholder, and studio ethos.',
    keywords: ['about', 'founder', 'dalvi yash vilas', 'pune', 'studio'],
  },
  [ROUTES.services]: {
    title: 'All Photography Services',
    category: 'Services Catalogue',
    description: 'Browse all 11 photography and cinematic filmmaking disciplines.',
    keywords: ['services', 'catalogue', 'all services', '11 disciplines', 'photography'],
  },
  [ROUTES.portfolio]: {
    title: 'Portfolio Showcase',
    category: 'Archive',
    description: 'Filterable still monographs and editorial showcase preview.',
    keywords: ['portfolio', 'gallery', 'archive', 'monographs', 'showcase'],
  },
  [ROUTES.stories]: {
    title: 'Visual Stories',
    category: 'Journal',
    description: 'Long-form visual storytelling chapters and celebration previews.',
    keywords: ['stories', 'journal', 'editorial', 'chapters'],
  },
  [ROUTES.films]: {
    title: 'Cinematic Films',
    category: 'Cinema & Motion',
    description: 'Narrative wedding films and showreel preview stills.',
    keywords: ['films', 'showreel', 'cinema', 'video', 'reels'],
  },
  [ROUTES.packages]: {
    title: 'Packages & Commissions',
    category: 'Pricing Preview',
    description: 'Illustrative demo packages and collection structures.',
    keywords: ['packages', 'pricing', 'collections', 'commissions', 'investment'],
  },
  [ROUTES.booking]: {
    title: 'Booking & Enquiry',
    category: 'Planning',
    description: 'Synthetic fixture-only booking and enquiry diagnostic preview.',
    keywords: ['booking', 'enquiry', 'inquire', 'reserve', 'book now'],
  },
  [ROUTES.contact]: {
    title: 'Contact',
    category: 'Studio',
    description: 'Pune location details, Instagram link, and pending official contact status.',
    keywords: ['contact', 'instagram', 'pune', 'location', 'email', 'phone'],
  },
};

/**
 * Builds a strictly public-only search index derived from:
 * - Active implemented public routes in `PLANNED_ROUTE_REGISTRY`
 * - Expanded canonical detail URLs for all 11 services in `PHOTOGRAPHY_SERVICES`
 *
 * Excludes all private portal routes (/client*, /admin*), auth routes,
 * planned/unimplemented routes, wildcards, and dynamic templates.
 */
export function buildPublicSearchIndex(): PublicSearchItem[] {
  const seenPaths = new Set<string>();
  const items: PublicSearchItem[] = [];

  for (const entry of PLANNED_ROUTE_REGISTRY) {
    if (entry.status !== 'active_f01') continue;
    if (entry.accessScope !== 'public') continue;
    if (entry.path === '*' || entry.path.includes(':')) continue;
    if (entry.path.startsWith('/client') || entry.path.startsWith('/admin')) continue;

    const meta = PUBLIC_PAGE_META[entry.path];
    if (!meta || seenPaths.has(entry.path)) continue;

    seenPaths.add(entry.path);
    items.push({
      id: `page:${entry.path}`,
      title: meta.title,
      to: entry.path,
      kind: 'page',
      category: meta.category,
      description: meta.description,
      keywords: meta.keywords,
    });
  }

  for (const service of PHOTOGRAPHY_SERVICES) {
    const canonicalPath = ROUTES.serviceDetail(service.slug);
    if (seenPaths.has(canonicalPath)) continue;

    seenPaths.add(canonicalPath);
    items.push({
      id: `service:${service.id}`,
      title: service.name,
      to: canonicalPath,
      kind: 'service',
      category: service.category,
      description: service.shortDescription,
      keywords: [service.name, service.slug, service.category, service.shortDescription],
    });
  }

  return items;
}

export function filterPublicSearchIndex(
  query: string,
  index: readonly PublicSearchItem[] = buildPublicSearchIndex()
): PublicSearchItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [...index];

  const terms = normalized.split(/\s+/).filter(Boolean);
  return index.filter((item) => {
    const haystack = [
      item.title,
      item.category,
      item.description,
      item.to,
      item.kind,
      ...item.keywords,
    ]
      .join(' ')
      .toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}
