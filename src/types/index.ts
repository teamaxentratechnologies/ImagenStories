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
    isDemoPlaceholder: true;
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

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  eventTitle: string;
  venue: string;
}

export interface CollectionPackage {
  id: string;
  name: string;
  audience: string;
  investment: string;
  coverage: string;
  highlights: string[];
}

export interface ClientGalleryPhoto {
  id: string;
  filename: string;
  collection: 'Ceremony' | 'Portraits' | 'Reception' | 'Details';
  imageUrl: string;
  caption: string;
  capturedAt: string;
  cameraMeta: string;
  selected: boolean;
}

export interface ClientDeliverable {
  id: string;
  title: string;
  format: string;
  status: 'Ready' | 'In Grading' | 'Scheduled';
  updatedDate: string;
  sizeOrLength: string;
  notes: string;
}

export interface ClientTimelineEntry {
  id: string;
  dayLabel: string;
  time: string;
  title: string;
  venue: string;
  lead: string;
  notes: string;
}

export type BookingStatus = 'Confirmed' | 'Inquiry' | 'In Editing' | 'Delivered';

export interface StudioBooking {
  id: string;
  clientName: string;
  eventType: string;
  venue: string;
  eventDate: string;
  packageName: string;
  valueInr: number;
  status: BookingStatus;
  leadProducer: string;
}

export interface StudioClientRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  projectsCount: number;
  lastEventDate: string;
  lifetimeValueInr: number;
}

export type PipelineStage =
  'Culling' | 'Color Grading' | 'Sound Design' | 'Client Review' | 'Delivered';

export interface StudioDeliveryTask {
  id: string;
  projectTitle: string;
  clientName: string;
  deliverable: string;
  assignee: string;
  dueDate: string;
  stage: PipelineStage;
  progressPercent: number;
}

export interface InquiryRecord {
  fullName: string;
  email: string;
  phone: string;
  eventDate: string;
  venue: string;
  eventType: string;
  notes: string;
}
