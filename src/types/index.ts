export type ServiceCategory =
  'Weddings & Milestones' | 'Family & Maternity' | 'Editorial & Portraits' | 'Events & Cinema';

export interface PhotographyService {
  id: string;
  name: string;
  slug: string;
  category: ServiceCategory;
  shortDescription: string;
  editorialOverview: string;
  displayOrder: number;
  mediaRef: {
    type: 'photo' | 'editorial-plate';
    imageUrl?: string;
    alt: string;
    caption: string;
    plateCode: string;
  };
  seo: {
    title: string;
    description: string;
  };
  typicalDeliverables: string[];
  planningLeadTime: string;
}

export type StoryCategory = 'Weddings' | 'Pre-Wedding' | 'Editorial' | 'Reception';

export interface StoryItem {
  id: string;
  title: string;
  coupleOrSubject: string;
  category: StoryCategory;
  location: string;
  date: string;
  season: string;
  imageUrl: string;
  aspect: '16/9' | '4/3' | '3/4' | '1/1';
  featured?: boolean;
  cameraSpec: string;
  lensSpec: string;
  excerpt: string;
  credits: string;
}

export interface FilmItem {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  duration: string;
  year: string;
  format: string;
  thumbnailUrl: string;
  synopsis: string;
  director: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  bio: string;
  imageUrl?: string;
  initials: string;
}

export interface CollectionPackage {
  id: string;
  name: string;
  audience: string;
  investment: string;
  coverage: string;
  highlights: string[];
}
