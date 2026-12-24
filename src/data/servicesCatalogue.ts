import { PhotographyService } from '../types';
import { BRAND_IMAGES } from './mockData';

/**
 * Centralized Phase F01.2 catalogue containing exactly 11 Imagen Stories services.
 * All visual assets and descriptions are replaceable demonstration references,
 * not actual published client commissions.
 */
export const PHOTOGRAPHY_SERVICES: PhotographyService[] = [
  {
    id: 'srv-01',
    name: 'Wedding Photography',
    slug: 'wedding-photography',
    category: 'Weddings & Milestones',
    shortDescription:
      'Editorial multi-day coverage honoring heritage rituals, unscripted emotion, and architectural atmosphere.',
    editorialOverview:
      'Designed for intimate ceremonies and grand heritage celebrations across Pune, Lonavala, and destination estates. Our documentary approach pairs medium-format portraits with quiet observational frames.',
    displayOrder: 1,
    mediaRef: {
      type: 'photo',
      imageUrl: BRAND_IMAGES.heroCourtyard,
      alt: 'Demo placeholder image for Wedding Photography service',
      caption: 'Replaceable demo reference — courtyard celebration concept',
      plateCode: 'IS-01',
      isDemoPlaceholder: true,
    },
    seo: {
      title: 'Wedding Photography in Pune | Imagen Stories',
      description:
        'Luxury editorial wedding photography in Pune and Maharashtra. Documenting heritage venues and multi-day celebrations with timeless color grading.',
    },
    typicalDeliverables: [
      'Curated high-resolution editorial gallery (planned online proofing)',
      'Digital preview selection within the first week',
      'Optional archival linen-bound album layout',
    ],
    planningLeadTime: 'Recommended 6–12 months before wedding dates',
  },
  {
    id: 'srv-02',
    name: 'Pre-Wedding Photography',
    slug: 'pre-wedding-photography',
    category: 'Weddings & Milestones',
    shortDescription:
      'Unhurried sunrise and twilight essays set along the Sahyadri hills, heritage bungalows, or studio spaces.',
    editorialOverview:
      'Crafted as a calm prelude before wedding week begins. We guide location scouting, natural wardrobe pairings, and soft golden-hour pacing tailored to each couple.',
    displayOrder: 2,
    mediaRef: {
      type: 'photo',
      imageUrl: BRAND_IMAGES.sahyadriPrewedding,
      alt: 'Demo placeholder image for Pre-Wedding Photography service',
      caption: 'Replaceable demo reference — Sahyadri ridge sunrise concept',
      plateCode: 'IS-02',
      isDemoPlaceholder: true,
    },
    seo: {
      title: 'Pre-Wedding Photography in Pune & Lonavala | Imagen Stories',
      description:
        'Editorial pre-wedding photo essays across Pune, Pawna Lake, Lonavala, and Mahabaleshwar with natural light direction.',
    },
    typicalDeliverables: [
      'Location planning and golden-hour scheduling guide',
      'Retouched high-resolution portrait series',
      'Web-ready save-the-date frames',
    ],
    planningLeadTime: 'Recommended 6–10 weeks before shoot date',
  },
  {
    id: 'srv-03',
    name: 'Engagement Photography',
    slug: 'engagement-photography',
    category: 'Weddings & Milestones',
    shortDescription:
      'Refined coverage of ring ceremonies, family blessings, and intimate couple portraits marking a new chapter.',
    editorialOverview:
      'Focused on luminous family warmth and candid exchanges between guests. Ideal for half-day courtyard gatherings, boutique hotel salons, and private home celebrations.',
    displayOrder: 3,
    mediaRef: {
      type: 'editorial-plate',
      alt: 'Placeholder concept plate for Engagement Photography service',
      caption: 'Editorial concept plate — replace with studio photography in later phase',
      plateCode: 'IS-03',
      isDemoPlaceholder: true,
    },
    seo: {
      title: 'Engagement Photography in Pune | Imagen Stories',
      description:
        'Timeless engagement and ring ceremony photography in Pune capturing candid family celebrations and couple portraits.',
    },
    typicalDeliverables: [
      'Full ceremony and cocktail coverage highlights',
      'Formal family portraits composed cleanly',
      'Private digital viewing archive (planned)',
    ],
    planningLeadTime: 'Recommended 4–8 weeks before ceremony',
  },
  {
    id: 'srv-04',
    name: 'Birthday Photography',
    slug: 'birthday-photography',
    category: 'Events & Cinema',
    shortDescription:
      'Natural, joyful documentary coverage for milestone birthdays, private dinners, and family gatherings.',
    editorialOverview:
      'From first-year family milestones to elegant fiftieth-birthday banquets, we keep camera presence unobtrusive while documenting laughter, table styling, and candid moments.',
    displayOrder: 4,
    mediaRef: {
      type: 'editorial-plate',
      alt: 'Placeholder concept plate for Birthday Photography service',
      caption: 'Editorial concept plate — replace with milestone event imagery in later phase',
      plateCode: 'IS-04',
      isDemoPlaceholder: true,
    },
    seo: {
      title: 'Birthday Photography in Pune | Imagen Stories',
      description:
        'Editorial birthday and milestone celebration photography in Pune crafted with warm natural light and candid storytelling.',
    },
    typicalDeliverables: [
      'Complete candid event storytelling coverage',
      'Decor, table setting, and cake-cutting details',
      'Edited digital delivery set for family sharing',
    ],
    planningLeadTime: 'Recommended 3–6 weeks in advance',
  },
  {
    id: 'srv-05',
    name: 'Maternity Photography',
    slug: 'maternity-photography',
    category: 'Family & Maternity',
    shortDescription:
      'Poetic, light-sculpted maternity portraits celebrating quiet anticipation in studio or outdoor calm.',
    editorialOverview:
      'Soft directional window lighting, timeless muted styling, and relaxed posing create dignified heirloom portraits you will revisit for decades.',
    displayOrder: 5,
    mediaRef: {
      type: 'editorial-plate',
      alt: 'Placeholder concept plate for Maternity Photography service',
      caption: 'Editorial concept plate — replace with atelier maternity study in later phase',
      plateCode: 'IS-05',
      isDemoPlaceholder: true,
    },
    seo: {
      title: 'Maternity Photography Studio in Pune | Imagen Stories',
      description:
        'Minimalist luxury maternity portraits in Pune, Maharashtra using natural window light and timeless editorial styling.',
    },
    typicalDeliverables: [
      'Private studio or home-comfort portrait session',
      'Styling tone guide for monochrome and ivory looks',
      'Fine-art retouched high-resolution portrait selection',
    ],
    planningLeadTime: 'Best photographed between weeks 28 and 34',
  },
  {
    id: 'srv-06',
    name: 'Newborn & Baby Photography',
    slug: 'newborn-baby-photography',
    category: 'Family & Maternity',
    shortDescription:
      'Gentle, unhurried newborn sessions conducted at baby’s pace with pure fabrics and natural daylight.',
    editorialOverview:
      'Every newborn session prioritizes comfort, warmth, and simplicity — skipping cluttered props in favor of organic textures, parent embraces, and soft natural light.',
    displayOrder: 6,
    mediaRef: {
      type: 'editorial-plate',
      alt: 'Placeholder concept plate for Newborn and Baby Photography service',
      caption: 'Editorial concept plate — replace with lifestyle newborn study in later phase',
      plateCode: 'IS-06',
      isDemoPlaceholder: true,
    },
    seo: {
      title: 'Newborn & Baby Photography in Pune | Imagen Stories',
      description:
        'Natural-light newborn and baby lifestyle photography in Pune designed around family comfort and minimalist aesthetics.',
    },
    typicalDeliverables: [
      'At-home or quiet studio session with flexible breaks',
      'Parent, sibling, and delicate detail frames',
      'Softly graded gallery suitable for fine-art prints',
    ],
    planningLeadTime: 'Tentative reservation recommended during third trimester',
  },
  {
    id: 'srv-07',
    name: 'Fashion & Model Photography',
    slug: 'fashion-model-photography',
    category: 'Editorial & Portraits',
    shortDescription:
      'High-contrast campaign lookbooks, designer collections, and editorial portfolios with controlled lighting.',
    editorialOverview:
      'Built for Indian designers, jewelry houses, stylists, and emerging talent seeking gallery-grade visual direction across Pune and Mumbai locations.',
    displayOrder: 7,
    mediaRef: {
      type: 'photo',
      imageUrl: BRAND_IMAGES.editorialBride,
      alt: 'Demo placeholder image for Fashion and Model Photography service',
      caption: 'Replaceable demo reference — studio silk & window light concept',
      plateCode: 'IS-07',
      isDemoPlaceholder: true,
    },
    seo: {
      title: 'Fashion & Model Photography in Pune | Imagen Stories',
      description:
        'Editorial fashion lookbooks, couture campaigns, and model portfolio photography produced in Pune, Maharashtra.',
    },
    typicalDeliverables: [
      'Art direction mood board and lighting plan',
      'Look-by-look high-resolution campaign plates',
      'Web and print aspect ratio exports',
    ],
    planningLeadTime: 'Recommended 2–5 weeks prior to campaign launch',
  },
  {
    id: 'srv-08',
    name: 'Portrait Photography',
    slug: 'portrait-photography',
    category: 'Editorial & Portraits',
    shortDescription:
      'Characterful individual, executive, artist, and family portraits grounded in honest light and poise.',
    editorialOverview:
      'Whether photographing founders in Pune or multi-generational family heirlooms, each sitting is guided calmly to draw out understated confidence.',
    displayOrder: 8,
    mediaRef: {
      type: 'photo',
      imageUrl: BRAND_IMAGES.neutralDemoPortrait,
      alt: 'Neutral demo placeholder portrait for Portrait Photography service — not an actual photograph of Dalvi Yash Vilas',
      caption:
        'Neutral demo placeholder portrait — replace with verified studio work in a later phase',
      plateCode: 'IS-08',
      isDemoPlaceholder: true,
    },
    seo: {
      title: 'Portrait Photography in Pune | Imagen Stories',
      description:
        'Bespoke studio and environmental portrait photography in Pune for executives, creatives, and families.',
    },
    typicalDeliverables: [
      'Guided lighting setup on charcoal or ivory backdrops',
      'Curated monochrome and color retouched finals',
      'Archival print-ready masters',
    ],
    planningLeadTime: 'Booking available 1–3 weeks ahead',
  },
  {
    id: 'srv-09',
    name: 'Event Photography',
    slug: 'event-photography',
    category: 'Events & Cinema',
    shortDescription:
      'Composed coverage of cultural evenings, luxury brand launches, private galas, and architectural spaces.',
    editorialOverview:
      'We translate atmosphere, hospitality design, and guest energy into crisp visual press kits and private archival galleries with dependable turnaround.',
    displayOrder: 9,
    mediaRef: {
      type: 'photo',
      imageUrl: BRAND_IMAGES.receptionNight,
      alt: 'Demo placeholder image for Event Photography service',
      caption: 'Replaceable demo reference — candlelit evening hospitality concept',
      plateCode: 'IS-09',
      isDemoPlaceholder: true,
    },
    seo: {
      title: 'Event Photography in Pune | Imagen Stories',
      description:
        'Luxury hospitality, cultural gala, and brand event photography across Pune and Maharashtra.',
    },
    typicalDeliverables: [
      'Dedicated venue, ambiance, and hospitality plates',
      'Speaker, performance, and candid guest sequences',
      'Rapid press preview delivery option',
    ],
    planningLeadTime: 'Recommended 3–8 weeks before event',
  },
  {
    id: 'srv-10',
    name: 'Cinematic Videography',
    slug: 'cinematic-videography',
    category: 'Events & Cinema',
    shortDescription:
      'Anamorphic narrative films blending natural soundscapes, restrained motion, and theatrical color grading.',
    editorialOverview:
      'Moving beyond highlight montages, our cinema unit crafts emotionally paced short films rooted in vows, ambient audio, and warm film-print tonal palettes.',
    displayOrder: 10,
    mediaRef: {
      type: 'photo',
      imageUrl: BRAND_IMAGES.cinemaFilm,
      alt: 'Demo placeholder image for Cinematic Videography service',
      caption: 'Replaceable demo reference — anamorphic evening film unit concept',
      plateCode: 'IS-10',
      isDemoPlaceholder: true,
    },
    seo: {
      title: 'Cinematic Videography in Pune | Imagen Stories',
      description:
        'Bespoke 4K cinematic wedding and brand filmmaking in Pune featuring anamorphic lenses and narrative sound design.',
    },
    typicalDeliverables: [
      '4K graded teaser and feature narrative cut',
      'Clean ambient sound capture and licensed score mix',
      'Vertical companion cut for social sharing (planned)',
    ],
    planningLeadTime: 'Recommended 4–9 months for peak wedding seasons',
  },
  {
    id: 'srv-11',
    name: 'Drone Photography',
    slug: 'drone-photography',
    category: 'Events & Cinema',
    shortDescription:
      'Sweeping aerial perspectives framing heritage courtyards, coastal venues, and Sahyadri landscape scale.',
    editorialOverview:
      'Operated strictly within regional airspace guidelines and weather windows, our aerial unit adds quiet architectural context to weddings, estates, and film productions.',
    displayOrder: 11,
    mediaRef: {
      type: 'editorial-plate',
      alt: 'Placeholder concept plate for Drone Photography service',
      caption: 'Editorial concept plate — replace with licensed aerial frame in later phase',
      plateCode: 'IS-11',
      isDemoPlaceholder: true,
    },
    seo: {
      title: 'Drone Photography & Aerial Film in Pune | Imagen Stories',
      description:
        'Architectural aerial stills and cinema drone coverage across Pune, Lonavala, and destination estates where airspace permits.',
    },
    typicalDeliverables: [
      'Pre-flight venue clearance and airspace checklist',
      'High-resolution aerial stills in RAW-graded finish',
      'Stabilized 4K establishing film sequences',
    ],
    planningLeadTime: 'Confirm venue permissions at least 3 weeks ahead',
  },
];

export const SERVICE_CATEGORIES = [
  'All',
  'Weddings & Milestones',
  'Family & Maternity',
  'Editorial & Portraits',
  'Events & Cinema',
] as const;
