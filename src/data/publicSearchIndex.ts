import { PUBLIC_ROUTE_LIST, ROUTES } from '../config/routes';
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
    category: 'Website',
    description: 'Imagen Stories overview, featured frames, films, and photography services.',
    keywords: ['home', 'imagen stories', 'pune', 'photography', 'cinematography'],
  },
  [ROUTES.about]: {
    title: 'About Imagen Stories',
    category: 'Studio',
    description: 'About Imagen Stories, founder Dalvi Yash Vilas, and our photography ethos.',
    keywords: ['about', 'founder', 'dalvi yash vilas', 'pune', 'studio'],
  },
  [ROUTES.services]: {
    title: 'All Photography Services',
    category: 'Services',
    description: 'Browse all 11 photography and cinematic filmmaking disciplines.',
    keywords: ['services', 'catalogue', 'all services', 'photography', 'videography'],
  },
  [ROUTES.portfolio]: {
    title: 'Portfolio Showcase',
    category: 'Archive',
    description: 'Filterable photography showcase across weddings, pre-weddings, and editorials.',
    keywords: ['portfolio', 'gallery', 'archive', 'weddings', 'showcase'],
  },
  [ROUTES.stories]: {
    title: 'Visual Stories',
    category: 'Journal',
    description: 'Long-form visual storytelling essays and celebration frames.',
    keywords: ['stories', 'journal', 'editorial', 'chapters'],
  },
  [ROUTES.films]: {
    title: 'Cinematic Films',
    category: 'Cinema & Motion',
    description: 'Narrative wedding films and cinematic showreel concepts.',
    keywords: ['films', 'showreel', 'cinema', 'video', 'videography'],
  },
  [ROUTES.packages]: {
    title: 'Packages & Collections',
    category: 'Collections',
    description: 'Tailored photography and filmmaking collection structures.',
    keywords: ['packages', 'pricing', 'collections', 'quote', 'investment'],
  },
  [ROUTES.booking]: {
    title: 'Enquiry Form',
    category: 'Booking',
    description: 'Submit your event details to enquire with Imagen Stories on WhatsApp.',
    keywords: ['booking', 'enquiry', 'inquire', 'whatsapp', 'book now', 'availability'],
  },
  [ROUTES.contact]: {
    title: 'Contact',
    category: 'Studio',
    description: 'Pune location details, WhatsApp contact, Instagram link, and enquiry form.',
    keywords: ['contact', 'instagram', 'pune', 'whatsapp', 'location'],
  },
};

export function buildPublicSearchIndex(): PublicSearchItem[] {
  const seenPaths = new Set<string>();
  const items: PublicSearchItem[] = [];

  for (const entry of PUBLIC_ROUTE_LIST) {
    if (entry.path.includes(':')) continue;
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
