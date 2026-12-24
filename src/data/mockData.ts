import { CollectionPackage, FilmItem, StoryItem, TeamMember } from '../types';
import { BRAND_CONFIG } from '../config/designSystem';

/**
 * Local visual assets bundled in src/assets/images/.
 * Representative imagery only — not published client commissions or
 * confirmed photographs of Dalvi Yash Vilas / studio staff.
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
  { value: '11', label: 'Service Disciplines', detail: 'Photography & filmmaking' },
  { value: '8+', label: 'Years Experience', detail: 'Founder-led direction (confirm)' },
  { value: '4K', label: 'Cinema Capture', detail: 'Narrative & aerial options' },
  { value: 'Pune', label: 'Maharashtra Base', detail: 'Available across India' },
];

export const FEATURED_STORIES: StoryItem[] = [
  {
    id: 'story-study-01',
    title: 'Heritage Courtyard Study',
    coupleOrSubject: 'Editorial Study',
    category: 'Weddings',
    location: 'Pune & Maharashtra',
    date: 'Autumn / Winter',
    season: 'Wedding Concept',
    imageUrl: BRAND_IMAGES.heroCourtyard,
    aspect: '16/9',
    featured: true,
    cameraSpec: 'Full-frame editorial coverage',
    lensSpec: 'Natural & golden-hour direction',
    excerpt:
      'Representative study illustrating architectural courtyard framing, warm tones, and unhurried ceremony pacing.',
    credits: 'Representative visual study',
  },
  {
    id: 'story-study-02',
    title: 'Bridal Portrait Study',
    coupleOrSubject: 'Editorial Study',
    category: 'Editorial',
    location: 'Pune Studio Setting',
    date: 'Studio Series',
    season: 'Portrait Concept',
    imageUrl: BRAND_IMAGES.editorialBride,
    aspect: '3/4',
    cameraSpec: 'Directional natural light',
    lensSpec: 'Fine-art portrait finish',
    excerpt:
      'Representative portrait study focusing on soft window illumination, quiet poise, and restrained color grading.',
    credits: 'Representative visual study',
  },
  {
    id: 'story-study-03',
    title: 'Sahyadri Ridge Study',
    coupleOrSubject: 'Editorial Study',
    category: 'Pre-Wedding',
    location: 'Sahyadri Hills, Maharashtra',
    date: 'Dawn Session',
    season: 'Pre-Wedding Concept',
    imageUrl: BRAND_IMAGES.sahyadriPrewedding,
    aspect: '4/3',
    cameraSpec: 'Outdoor golden-hour light',
    lensSpec: 'Natural candid direction',
    excerpt:
      'Representative outdoor study illustrating calm landscape scale and intimate pre-wedding movement at sunrise.',
    credits: 'Representative visual study',
  },
  {
    id: 'story-study-04',
    title: 'Evening Reception Study',
    coupleOrSubject: 'Editorial Study',
    category: 'Reception',
    location: 'Pune & Destination Venues',
    date: 'Evening Series',
    season: 'Reception Concept',
    imageUrl: BRAND_IMAGES.receptionNight,
    aspect: '4/3',
    cameraSpec: 'Low-light documentary approach',
    lensSpec: 'Warm ambient grading',
    excerpt:
      'Representative candlelit reception study highlighting table atmosphere, warm light falloff, and candid celebration.',
    credits: 'Representative visual study',
  },
  {
    id: 'story-study-05',
    title: 'Cinema Unit Study',
    coupleOrSubject: 'Production Study',
    category: 'Weddings',
    location: 'Maharashtra Locations',
    date: 'Twilight Session',
    season: 'Film Concept',
    imageUrl: BRAND_IMAGES.cinemaFilm,
    aspect: '16/9',
    cameraSpec: 'Motion & sound production',
    lensSpec: 'Cinematic aspect framing',
    excerpt:
      'Representative behind-the-frame still illustrating our visual language for wedding films and evening coverage.',
    credits: 'Representative visual study',
  },
];

export const SHOWREEL_FILMS: FilmItem[] = [
  {
    id: 'film-concept-01',
    title: 'Wedding Feature Film',
    subtitle: 'Narrative Ceremony & Celebration Cut',
    location: 'Pune & Maharashtra',
    duration: 'Custom runtime',
    year: 'Showreel Concept',
    format: '4K Cinema Format',
    thumbnailUrl: BRAND_IMAGES.cinemaFilm,
    synopsis:
      'Slow-paced wedding films rooted in natural soundscapes, vows, and warm theatrical grading. Private client film links are available on request via WhatsApp.',
    director: 'Directed by Imagen Stories',
  },
  {
    id: 'film-concept-02',
    title: 'Pre-Wedding Motion Essay',
    subtitle: 'Outdoor Sunrise & Twilight Reel',
    location: 'Sahyadri & Heritage Estates',
    duration: 'Custom runtime',
    year: 'Showreel Concept',
    format: '4K Cinema Format',
    thumbnailUrl: BRAND_IMAGES.sahyadriPrewedding,
    synopsis:
      'Intimate short films shaped around natural landscapes, calm movement, and tailored location planning before wedding week.',
    director: 'Directed by Imagen Stories',
  },
  {
    id: 'film-concept-03',
    title: 'Evening Reception Film',
    subtitle: 'Sangeet, Toast & Atmosphere Cut',
    location: 'Pune & Destination Venues',
    duration: 'Custom runtime',
    year: 'Showreel Concept',
    format: '4K Cinema Format',
    thumbnailUrl: BRAND_IMAGES.receptionNight,
    synopsis:
      'Rich low-light coverage preserving speeches, live performances, and candlelit ambiance without intrusive rigs.',
    director: 'Directed by Imagen Stories',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-founder',
    name: BRAND_CONFIG.founder.name,
    role: BRAND_CONFIG.founder.role,
    specialty: 'Photography & Cinematic Direction',
    experience: BRAND_CONFIG.founder.experienceLabel,
    bio: 'Leading Imagen Stories in Pune, Maharashtra. Full verified biography, official credentials, and portrait are pending confirmation before publication.',
    initials: 'DY',
  },
  {
    id: 'team-cinema',
    name: 'Cinematography Unit',
    role: 'Film & Motion Discipline',
    specialty: 'Narrative Films & Sound Capture',
    experience: 'Profile pending',
    bio: 'Dedicated cinematography role for multi-day weddings, receptions, and editorial reels. Individual team credits will be published once confirmed.',
    initials: 'CM',
  },
  {
    id: 'team-post',
    name: 'Post-Production Desk',
    role: 'Editing, Color & Albums',
    specialty: 'Grading, Retouching & Print Layout',
    experience: 'Profile pending',
    bio: 'Handles tonal consistency, film editing, and heirloom print design across every commission. Individual team credits will be published once confirmed.',
    initials: 'PP',
  },
];

export const COLLECTION_PACKAGES: CollectionPackage[] = [
  {
    id: 'pkg-signature',
    name: 'Signature Wedding Coverage',
    audience: 'Single-day & intimate ceremonies',
    investment: 'Custom Quote',
    coverage: 'Tailored to event hours & location',
    highlights: [
      'Editorial still photography coverage',
      'Optional highlight film pairing',
      'Digital preview & curated final gallery',
      'Optional archival album design',
    ],
  },
  {
    id: 'pkg-heritage',
    name: 'Multi-Day Celebration',
    audience: 'Complete wedding weekend coverage',
    investment: 'Custom Quote',
    coverage: 'Multi-event photography & cinema',
    highlights: [
      'Dedicated photo and cinema units across events',
      'Feature narrative film & teaser options',
      'Optional pre-wedding session pairing',
      'Aerial drone coverage where airspace permits',
    ],
  },
  {
    id: 'pkg-editorial',
    name: 'Pre-Wedding & Editorial',
    audience: 'Couples, portraits & studio sessions',
    investment: 'Custom Quote',
    coverage: 'Half-day or full-day scheduling',
    highlights: [
      'Location guidance across Pune & Maharashtra',
      'Natural-light & studio direction',
      'Fine-art retouched high-resolution frames',
      'Web-ready exports for announcements',
    ],
  },
];
