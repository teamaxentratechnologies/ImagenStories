import {
  ClientDeliverable,
  ClientGalleryPhoto,
  ClientTimelineEntry,
  CollectionPackage,
  FilmItem,
  StoryItem,
  StudioBooking,
  StudioClientRecord,
  StudioDeliveryTask,
  TeamMember,
  TestimonialItem,
} from '../types';
import { BRAND_CONFIG } from '../config/designSystem';

/**
 * Generated demo assets bundled locally in src/assets/images/.
 * All assets are replaceable neutral demo placeholders — NOT actual client work
 * and NOT photographs of Dalvi Yash Vilas or confirmed staff.
 */
export const BRAND_IMAGES = {
  heroCourtyard: '/src/assets/images/hero_royal_wedding_1797834008747.jpg',
  editorialBride: '/src/assets/images/portfolio_editorial_bride_1797834008433.jpg',
  cinemaFilm: '/src/assets/images/portfolio_cinema_film_1797834008053.jpg',
  sahyadriPrewedding: '/src/assets/images/portfolio_prewedding_sahyadri_1797834007951.jpg',
  receptionNight: '/src/assets/images/portfolio_reception_night_1797834010357.jpg',
  neutralDemoPortrait: '/src/assets/images/studio_founder_portrait_1797834008120.jpg',
} as const;

export const STUDIO_METRICS = [
  { value: '11', label: 'Service Disciplines', detail: 'Centralized catalogue (demo)' },
  { value: '3', label: 'Connected Layouts', detail: 'Public, Client Lounge & Manager' },
  { value: '14', label: 'Role Definitions', detail: 'Simulated frontend registry' },
  { value: 'Pune', label: 'Maharashtra Context', detail: 'Official address pending' },
];

export const FEATURED_STORIES: StoryItem[] = [
  {
    id: 'story-sample-01',
    title: 'Sample Story 01 — Courtyard Ceremony',
    coupleOrSubject: 'Fictional Couple A (Placeholder)',
    category: 'Weddings',
    location: 'Placeholder Venue, Pune',
    date: 'Demo Date · Nov 2026',
    season: 'Winter Sample',
    imageUrl: BRAND_IMAGES.heroCourtyard,
    aspect: '16/9',
    featured: true,
    cameraSpec: 'Sample Technical Field (Demo)',
    lensSpec: 'Replaceable Metadata',
    excerpt:
      'Replaceable placeholder copy illustrating how an editorial wedding story card and detail preview will appear in Phase F05.',
    credits: 'Credits: Fictional Demo Placeholder (not real staff)',
  },
  {
    id: 'story-sample-02',
    title: 'Sample Story 02 — Studio Portrait Study',
    coupleOrSubject: 'Fictional Subject B (Placeholder)',
    category: 'Editorial',
    location: 'Placeholder Studio, Pune',
    date: 'Demo Date · Oct 2026',
    season: 'Autumn Sample',
    imageUrl: BRAND_IMAGES.editorialBride,
    aspect: '3/4',
    cameraSpec: 'Sample Technical Field (Demo)',
    lensSpec: 'Replaceable Metadata',
    excerpt:
      'Replaceable placeholder copy demonstrating portrait monograph layout and caption hierarchy. Not actual client work.',
    credits: 'Credits: Fictional Demo Placeholder (not real staff)',
  },
  {
    id: 'story-sample-03',
    title: 'Sample Story 03 — Dawn Ridge Essay',
    coupleOrSubject: 'Fictional Couple C (Placeholder)',
    category: 'Pre-Wedding',
    location: 'Placeholder Outdoor Location, Maharashtra',
    date: 'Demo Date · Sep 2026',
    season: 'Seasonal Sample',
    imageUrl: BRAND_IMAGES.sahyadriPrewedding,
    aspect: '4/3',
    cameraSpec: 'Sample Technical Field (Demo)',
    lensSpec: 'Replaceable Metadata',
    excerpt:
      'Replaceable placeholder narrative illustrating a pre-wedding outdoor story card. Real case studies are planned for Phase F05.',
    credits: 'Credits: Fictional Demo Placeholder (not real staff)',
  },
  {
    id: 'story-sample-04',
    title: 'Sample Story 04 — Evening Reception',
    coupleOrSubject: 'Fictional Couple D (Placeholder)',
    category: 'Reception',
    location: 'Placeholder Banquet Venue, Pune',
    date: 'Demo Date · Aug 2026',
    season: 'Evening Sample',
    imageUrl: BRAND_IMAGES.receptionNight,
    aspect: '4/3',
    cameraSpec: 'Sample Technical Field (Demo)',
    lensSpec: 'Replaceable Metadata',
    excerpt:
      'Replaceable placeholder copy for an evening reception gallery card. Not actual client work or confirmed venue.',
    credits: 'Credits: Fictional Demo Placeholder (not real staff)',
  },
  {
    id: 'story-sample-05',
    title: 'Sample Story 05 — Cinema Unit Still',
    coupleOrSubject: 'Fictional Production Concept (Demo)',
    category: 'Weddings',
    location: 'Placeholder Location, Maharashtra',
    date: 'Demo Date · Jul 2026',
    season: 'Twilight Sample',
    imageUrl: BRAND_IMAGES.cinemaFilm,
    aspect: '16/9',
    cameraSpec: 'Sample Technical Field (Demo)',
    lensSpec: 'Replaceable Metadata',
    excerpt:
      'Replaceable placeholder still illustrating the editorial journal layout prior to verified studio assets.',
    credits: 'Credits: Fictional Demo Placeholder (not real staff)',
  },
];

export const SHOWREEL_FILMS: FilmItem[] = [
  {
    id: 'film-sample-01',
    title: 'Sample Film Concept 01',
    subtitle: 'Fictional Preview Entry · Demo Only',
    location: 'Placeholder Venue, Pune',
    duration: 'TBD (Demo)',
    year: 'Preview',
    format: 'Planned 4K Showcase (F05)',
    thumbnailUrl: BRAND_IMAGES.cinemaFilm,
    synopsis:
      'Placeholder synopsis demonstrating the Cinema & Motion showcase layout. Hosted video playback and verified film credits are planned for Phase F05.',
    director: 'Pending verified credit',
  },
  {
    id: 'film-sample-02',
    title: 'Sample Film Concept 02',
    subtitle: 'Fictional Pre-Wedding Reel · Demo Only',
    location: 'Placeholder Outdoor Location',
    duration: 'TBD (Demo)',
    year: 'Preview',
    format: 'Planned Showcase (F05)',
    thumbnailUrl: BRAND_IMAGES.sahyadriPrewedding,
    synopsis:
      'Replaceable placeholder reel card. No video streaming integration is active in Phase F01.',
    director: 'Pending verified credit',
  },
  {
    id: 'film-sample-03',
    title: 'Sample Film Concept 03',
    subtitle: 'Fictional Reception Film · Demo Only',
    location: 'Placeholder Venue, Pune',
    duration: 'TBD (Demo)',
    year: 'Preview',
    format: 'Planned Showcase (F05)',
    thumbnailUrl: BRAND_IMAGES.receptionNight,
    synopsis:
      'Replaceable placeholder film entry illustrating dark-theme editorial media sequencing.',
    director: 'Pending verified credit',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-founder',
    name: BRAND_CONFIG.founder.name,
    role: BRAND_CONFIG.founder.role,
    specialty: 'Photography & Cinematic Direction (Pending bio confirmation)',
    experience: `${BRAND_CONFIG.founder.experienceLabel} (${BRAND_CONFIG.founder.provenanceNote})`,
    bio: 'Owner profile based on user-provided details: Dalvi Yash Vilas, 8 years of experience, Pune, Maharashtra. Full verified biography, official credentials, and portrait remain pending confirmation before publication.',
    initials: 'DY',
  },
  {
    id: 'team-placeholder-cinema',
    name: 'Cinematography Lead (Pending)',
    role: 'Placeholder Role Slot',
    specialty: 'Narrative Film Unit — Planned Profile',
    experience: 'Not confirmed',
    bio: 'Placeholder slot illustrating how additional verified studio collaborators may be listed once confirmed. No real person is represented here.',
    initials: 'CL',
  },
  {
    id: 'team-placeholder-post',
    name: 'Post-Production Lead (Pending)',
    role: 'Placeholder Role Slot',
    specialty: 'Editing, Color & Albums — Planned Profile',
    experience: 'Not confirmed',
    bio: 'Placeholder slot illustrating the three-column collective layout. Official team roster is pending confirmation.',
    initials: 'PP',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'Placeholder client quote illustrating the editorial review block. Real verified customer testimonials will replace this copy before launch.',
    clientName: 'Fictional Sample Couple A',
    eventTitle: 'Demo Wedding Sample',
    venue: 'Placeholder Venue, Pune',
  },
  {
    id: 'test-2',
    quote:
      'Placeholder review illustrating layout rhythm only. No real client endorsement is implied in Phase F01.',
    clientName: 'Fictional Sample Couple B',
    eventTitle: 'Demo Reception Sample',
    venue: 'Placeholder Venue, Pune',
  },
];

export const COLLECTION_PACKAGES: CollectionPackage[] = [
  {
    id: 'pkg-signature',
    name: 'Sample Collection A (Demo)',
    audience: 'Placeholder single-day tier — F06 planned',
    investment: 'Sample ₹2,85,000*',
    coverage: 'Illustrative demo estimate (not an offer)',
    highlights: [
      'Placeholder deliverable count — confirm in F06',
      'Planned highlight film option',
      'Planned Client Lounge proofing gallery (F08)',
      'Optional archival album add-on',
    ],
  },
  {
    id: 'pkg-heritage',
    name: 'Sample Collection B (Demo)',
    audience: 'Placeholder multi-day tier — F06 planned',
    investment: 'Sample ₹5,40,000*',
    coverage: 'Illustrative demo estimate (not an offer)',
    highlights: [
      'Placeholder multi-day coverage — confirm in F06',
      'Planned feature film + teaser structure',
      'Optional pre-wedding session pairing',
      'Future 30% / 40% / 30% milestone split config',
    ],
  },
  {
    id: 'pkg-editorial',
    name: 'Sample Collection C (Demo)',
    audience: 'Placeholder portrait/pre-wedding tier — F06 planned',
    investment: 'Sample ₹95,000*',
    coverage: 'Illustrative demo estimate (not an offer)',
    highlights: [
      'Placeholder location planning note',
      'Placeholder retouched frame count',
      'Planned digital preview workflow',
      'Official pricing pending Phase F06 approval',
    ],
  },
];

export const CLIENT_ACTIVE_PROJECT = {
  coupleName: 'Demo Customer A (Fictional)',
  projectCode: 'IS-DEMO-001',
  venue: 'Placeholder Venue, Pune',
  weddingDate: 'Demo Date · Nov 2026',
  nextMilestone: 'Album Selection Preview (Demo)',
  milestoneDue: 'Demo Target Date',
  progressPercent: 60,
  leadContact: 'Studio Owner (Demo)',
};

export const CLIENT_GALLERY_PHOTOS: ClientGalleryPhoto[] = [
  {
    id: 'cg-01',
    filename: 'DEMO_SAMPLE_001.jpg',
    collection: 'Ceremony',
    imageUrl: BRAND_IMAGES.heroCourtyard,
    caption: 'Replaceable demo placeholder frame — ceremony concept.',
    capturedAt: 'Demo Slot 01',
    cameraMeta: 'Sample Metadata',
    selected: true,
  },
  {
    id: 'cg-02',
    filename: 'DEMO_SAMPLE_002.jpg',
    collection: 'Portraits',
    imageUrl: BRAND_IMAGES.editorialBride,
    caption: 'Replaceable demo placeholder frame — portrait concept.',
    capturedAt: 'Demo Slot 02',
    cameraMeta: 'Sample Metadata',
    selected: true,
  },
  {
    id: 'cg-03',
    filename: 'DEMO_SAMPLE_003.jpg',
    collection: 'Portraits',
    imageUrl: BRAND_IMAGES.sahyadriPrewedding,
    caption: 'Replaceable demo placeholder frame — outdoor concept.',
    capturedAt: 'Demo Slot 03',
    cameraMeta: 'Sample Metadata',
    selected: true,
  },
  {
    id: 'cg-04',
    filename: 'DEMO_SAMPLE_004.jpg',
    collection: 'Reception',
    imageUrl: BRAND_IMAGES.receptionNight,
    caption: 'Replaceable demo placeholder frame — reception concept.',
    capturedAt: 'Demo Slot 04',
    cameraMeta: 'Sample Metadata',
    selected: false,
  },
  {
    id: 'cg-05',
    filename: 'DEMO_SAMPLE_005.jpg',
    collection: 'Reception',
    imageUrl: BRAND_IMAGES.cinemaFilm,
    caption: 'Replaceable demo placeholder frame — cinema still concept.',
    capturedAt: 'Demo Slot 05',
    cameraMeta: 'Sample Metadata',
    selected: false,
  },
  {
    id: 'cg-06',
    filename: 'DEMO_SAMPLE_006.jpg',
    collection: 'Details',
    imageUrl: BRAND_IMAGES.neutralDemoPortrait,
    caption: 'Neutral demo placeholder portrait — NOT a photograph of Dalvi Yash Vilas.',
    capturedAt: 'Demo Slot 06',
    cameraMeta: 'Sample Metadata',
    selected: false,
  },
];

export const CLIENT_DELIVERABLES: ClientDeliverable[] = [
  {
    id: 'del-1',
    title: 'Sample Digital Teaser Set (Demo)',
    format: 'Placeholder Spec · High-Res Preview',
    status: 'Ready',
    updatedDate: 'Demo Date',
    sizeOrLength: 'Sample Size',
    notes: 'Placeholder ledger entry — live cloud downloads are planned for future phases.',
  },
  {
    id: 'del-2',
    title: 'Sample Full Proofing Gallery (Demo)',
    format: 'Placeholder Spec · Proofing Set',
    status: 'Ready',
    updatedDate: 'Demo Date',
    sizeOrLength: 'Sample Size',
    notes: 'Static fixture for Phase F01; owner-scoped wiring tracked for F01.C2.',
  },
  {
    id: 'del-3',
    title: 'Sample Feature Film Entry (Demo)',
    format: 'Placeholder Spec · 4K Planned',
    status: 'In Grading',
    updatedDate: 'Demo Date',
    sizeOrLength: 'TBD',
    notes: 'Placeholder post-production status entry.',
  },
  {
    id: 'del-4',
    title: 'Sample Heirloom Album (Demo)',
    format: 'Placeholder Spec · Print Option',
    status: 'Scheduled',
    updatedDate: 'Demo Date',
    sizeOrLength: 'TBD',
    notes: 'Placeholder print specification.',
  },
];

export const CLIENT_TIMELINE: ClientTimelineEntry[] = [
  {
    id: 'tl-1',
    dayLabel: 'Completed (Demo)',
    time: 'Demo Milestone 01',
    title: 'Sample Pre-Event Session',
    venue: 'Placeholder Location, Maharashtra',
    lead: 'Demo Role Assignment',
    notes: 'Placeholder timeline entry for Phase F01 layout preview.',
  },
  {
    id: 'tl-2',
    dayLabel: 'Completed (Demo)',
    time: 'Demo Milestone 02',
    title: 'Sample Event Coverage',
    venue: 'Placeholder Venue, Pune',
    lead: 'Demo Role Assignment',
    notes: 'Placeholder timeline entry — live shoot scheduling planned for later phases.',
  },
  {
    id: 'tl-3',
    dayLabel: 'Active (Demo)',
    time: 'Demo Milestone 03',
    title: 'Sample Frame Selection Window',
    venue: 'Client Lounge Preview',
    lead: 'Demo Customer A',
    notes: 'Illustrative proofing milestone.',
  },
  {
    id: 'tl-4',
    dayLabel: 'Upcoming (Demo)',
    time: 'Demo Milestone 04',
    title: 'Sample Final Delivery Review',
    venue: 'Pune (Address Pending)',
    lead: 'Studio Owner (Demo)',
    notes: 'Placeholder closing milestone.',
  },
];

export const STUDIO_BOOKINGS: StudioBooking[] = [
  {
    id: 'IS-DEMO-001',
    clientName: 'Demo Customer A (Fictional)',
    eventType: 'Sample Wedding',
    venue: 'Placeholder Venue, Pune',
    eventDate: 'Demo Date A',
    packageName: 'Sample Collection B',
    valueInr: 500000,
    status: 'In Editing',
    leadProducer: 'Demo Owner Role',
  },
  {
    id: 'IS-DEMO-002',
    clientName: 'Demo Customer B (Fictional)',
    eventType: 'Sample Pre-Wedding',
    venue: 'Placeholder Outdoor Location',
    eventDate: 'Demo Date B',
    packageName: 'Sample Collection A',
    valueInr: 120000,
    status: 'Confirmed',
    leadProducer: 'Demo Staff Role',
  },
];

export const STUDIO_CLIENTS: StudioClientRecord[] = [
  {
    id: 'cl-demo-a',
    name: 'Demo Customer A (Fictional)',
    email: 'customer.a@example.local',
    phone: 'Pending / Not collected',
    city: 'Pune',
    projectsCount: 1,
    lastEventDate: 'Demo Date A',
    lifetimeValueInr: 500000,
  },
  {
    id: 'cl-demo-b',
    name: 'Demo Customer B (Fictional)',
    email: 'customer.b@example.local',
    phone: 'Pending / Not collected',
    city: 'Maharashtra',
    projectsCount: 1,
    lastEventDate: 'Demo Date B',
    lifetimeValueInr: 120000,
  },
];

export const STUDIO_DELIVERIES: StudioDeliveryTask[] = [
  {
    id: 'dlv-demo-01',
    projectTitle: 'Sample Project A (Fictional)',
    clientName: 'Demo Customer A (Fictional)',
    deliverable: 'Sample Film Cut (Demo)',
    assignee: 'Demo Video Editor Role',
    dueDate: 'Demo Due Date',
    stage: 'Color Grading',
    progressPercent: 60,
  },
  {
    id: 'dlv-demo-02',
    projectTitle: 'Sample Project A (Fictional)',
    clientName: 'Demo Customer A (Fictional)',
    deliverable: 'Sample Album Spread (Demo)',
    assignee: 'Demo Album Designer Role',
    dueDate: 'Demo Due Date',
    stage: 'Client Review',
    progressPercent: 80,
  },
  {
    id: 'dlv-demo-03',
    projectTitle: 'Sample Project B (Fictional)',
    clientName: 'Demo Customer B (Fictional)',
    deliverable: 'Sample Preview Gallery (Demo)',
    assignee: 'Demo Photo Editor Role',
    dueDate: 'Demo Due Date',
    stage: 'Culling',
    progressPercent: 35,
  },
];

export const MONTHLY_REVENUE_SERIES = [
  { month: 'M1', amountLakhs: 0 },
  { month: 'M2', amountLakhs: 0 },
  { month: 'M3', amountLakhs: 0 },
];
