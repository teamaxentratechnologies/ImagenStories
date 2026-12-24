Imagen Stories — Master Project Specification v1.0

Every Frame, A Timeless Story.

Status: Draft for master requirement approval | Date: 21 December 2026

Client: Imagen Stories, Pune, Maharashtra | Founder: Dalvi Yash Vilas | Proposed development partner: Axentra Technologies

Source: Confirmed requirement-analysis answers Q1–Q24 in this project conversation. This is the consolidated working baseline, not a commercial contract, production security certification or implementation report. Q-numbered sections trace back to the confirmed answers. Proposed implementation details and open decisions are identified separately. Approval freezes this baseline for the frontend demo; it does not authorize paid services, publication, production deployment or backend development.

Executive decision and scope

Approve the complete integrated frontend demonstration of three products: Imagen Stories (public website), Imagen Stories Client Lounge (customer portal), and Imagen Stories Studio Manager (owner and team application). The experience is an English-language premium photography platform, with a cinematic video-first homepage, editorial portfolio, 11 service pages, an enquiry-to-delivery journey, advanced studio operations, marketing, reporting and AI interfaces. Use Google AI Studio, React + TypeScript + Vite and phase-wise reviews. All external integrations are simulated or disabled in the demo until explicitly approved.

The initial target is a coherent, interactive, private demonstration, not a live business platform. The full-stack integration and production launch stages are in roadmap scope but not authorized to start. No commercial fee, operating budget, support duration, source code ownership arrangement, production domain or provider has been finalized.

A. Confirmed requirement catalogue (Q1–Q24)

Q1 — Photography services (11)

Wedding Photography; Pre-Wedding Photography; Engagement Photography; Birthday Photography; Maternity Photography; Newborn & Baby Photography; Fashion & Model Photography; Portrait Photography; Event Photography; Cinematic Videography; Drone Photography.

Each service has a dedicated landing page and service-specific editorial showcase and booking entry. Services are selectable singly or in combinations. Actual prices, packages, coverage, deliverables and availability depend on approved business data.

Q2 — Design theme

Cinematic Luxury Hybrid: immersive dark cinematic sections combined with elegant light editorial sections. Photography is the primary visual subject; prioritize visual hierarchy, clear actions, generous whitespace and carefully selected motion.

Q3 — Website architecture

Hybrid premium website: immersive homepage plus dedicated services, galleries, stories, films, packages, booking, content and other pages (Q20). The two authenticated experiences share business models and common design primitives but have separate layouts.

Q4 — Brand identity

Brand: Imagen Stories. Founder: Dalvi Yash Vilas. Base: Pune, Maharashtra. Experience: 8 years (user-provided; confirm before publication). Instagram: https://www.instagram.com/imagenstories/ (user-provided). Final tagline and logo strategy established in Q21. YouTube and other official details are obtainable but exact URLs are not yet supplied.

Q5 — Colour palette

Black & Champagne Gold:

Primary black: #0B0B0B

Champagne gold: #C6A66B

Warm ivory: #F7F3EB

Dark charcoal: #292929

White: #FFFFFF

Use readable color contrast and semantic status colors in dashboards; do not rely on color alone. Exact component spacing, sizes and accessible contrast combinations are proposed design refinements for review.

Q6 — Homepage sections (19)

Premium navigation

Cinematic hero

Brand introduction

Founder introduction

Photography services

Featured portfolio

Featured stories

Cinematic films

Achievements & statistics

Why choose us

Photography process

Packages & pricing

Client testimonials

Behind the scenes

Instagram showcase

Frequently asked questions

Booking & enquiry

Contact & location

Premium footer

Q7 — Hero experience

Full-screen cinematic video. Use approved hero media or a labelled licensed placeholder, muted autoplay when supported, static poster/fallback when playback fails, optimized mobile media and reduced-motion alternatives. Overlay readable brand/tagline text and portfolio/booking actions. Do not silently replace the selected video-first concept with a slideshow.

Q8 — Typography

Artistic Storytelling: DM Serif Display for headings and DM Sans for body, navigation, controls and dashboard text. Provide appropriate fallbacks, responsive hierarchy and readable labels.

Q9 — Portfolio and gallery

Editorial storytelling gallery: curated story-led compositions, contextual descriptions, coherent image sequencing, category galleries, individual stories and cinematic films. Provide the media viewer and interaction features selected elsewhere. Avoid representing stock or generated photos as genuine client work.

Q10 — Animation and interactions (19)

Premium brand preloader; Smooth scrolling; Cinematic page transitions; Animated hero typography; Scroll-triggered text reveals; Editorial image reveal animations; Subtle parallax scrolling; Slow cinematic image zoom; Staggered service card animations; Animated navigation menu; Interactive gallery transitions; Magnetic button effects; Custom desktop cursor; Animated achievement counters; Scroll progress indicator; Smooth lightbox transitions; Video fade-in transitions; Mobile-optimized animations; Reduced-motion accessibility.

Use normal cursor and keyboard/focus states where necessary. Custom cursor must be desktop-only and must never obscure interactions. Preload cannot block the site indefinitely; preserve browser navigation, accessibility and responsive motion budgets.

Q11 — Premium hybrid enquiry and booking system (23)

Multi-step booking enquiry form; Photography service selection; Multiple service selection; Preferred event date selection; Event location and venue details; Photography package selection; Estimated budget selection; Custom quotation request; Additional service selection; Special requirements field; Customer contact information; WhatsApp booking integration; Floating WhatsApp button; Direct phone call button; Email enquiry integration; Enquiry reference number; Enquiry acknowledgement message; Booking availability request; Real-time availability calendar; Online advance payment; Automatic booking confirmation; Customer booking status tracking; Admin enquiry management dashboard.

The frontend demonstrates conditional booking confirmation after quotation acceptance, availability and mock verified advance; availability may be simulated but must respond consistently to booking changes. Inquiries alone do not guarantee booking. Production confirmation requires authoritative backend availability and payment checks.

Q12 — Studio Manager: advanced photography business management (51)

Dashboard & analytics (7): Business overview dashboard; Enquiry analytics; Booking analytics; Revenue and payment analytics; Monthly business reports; Service-wise performance analysis; Website visitor analytics.

Customer & booking management (9): Customer database; Enquiry management; Lead status management; Booking management; Availability calendar management; Quotation management; Booking approval and cancellation; Customer communication history; Follow-up management.

Website content management (11): Homepage content management; Hero video management; Photography service management; Portfolio and gallery management; Photography story management; Cinematic film management; Packages and pricing management; Testimonial management; FAQ management; Contact and social links management; SEO settings management.

Finance & payments (8): Advance payment tracking; Outstanding payment tracking; Payment transaction history; Invoice generation; Receipt generation; Refund management; Expense tracking; Profit and revenue reporting.

Photography project management (8): Photography project tracking; Shoot schedule management; Photographer and team assignment; Editing progress tracking; Photo and video delivery tracking; Private client galleries; Client photo selection and approval; Project completion management.

Administration & security (8): Secure admin login; Role-based access control; Multiple admin accounts; Activity logs; Notification management; Data export; Backup and recovery management; Business settings.

Q13 — Client Lounge: advanced premium client experience (50)

Account & authentication (6): Customer registration; Secure customer login; Email or mobile OTP verification; Forgot password; Customer profile management; Personalized customer dashboard.

Booking & quotations (10): View submitted enquiries; Track enquiry status; View personalized quotations; Accept or decline quotations; View confirmed bookings; Request booking rescheduling; Request booking cancellation; View event schedule; View photography package details; Request additional services.

Payments & documents (7): Online advance payment; Online balance payment; Payment history; Outstanding payment details; Download invoices; Download payment receipts; Refund status tracking.

Project tracking (7): Photography project timeline; Shoot completion status; Editing progress status; Album design progress; Estimated delivery date; Project milestone notifications; Assigned photography team details.

Private photography gallery (13): Password-protected private galleries; Full-screen photo viewer; Favourite photo selection; Album photo selection; Photo approval and feedback; Album design approval; Request editing revisions; High-resolution photo downloads; Cinematic video streaming; Video downloads; Bulk photo downloads; Secure gallery sharing with family and friends; Gallery access expiry management.

Communication & support (7): In-app notifications; Email notifications; WhatsApp notifications; Customer support requests; Direct photographer contact; Submit reviews and testimonials; Repeat booking requests.

Q14 — Advanced hybrid media architecture (26 selected features)

Upload & organization (9): Drag-and-drop media upload; Bulk photo upload; Bulk video upload; Resumable large file uploads; Folder and album management; Category-wise media organization; Media tagging and search; Upload progress tracking; Duplicate file detection.

Optimization (9): Automatic image compression; WebP and AVIF image generation; Responsive image sizes; Automatic thumbnail generation; Lazy loading; CDN-based media delivery; Adaptive video streaming; Automatic video poster generation; Preserve original high-resolution files.

Private media security (8): Private client media storage; Expiring signed download URLs; Password-protected galleries; Customer-specific access permissions; Optional visible watermarking; Gallery access expiry; Secure media sharing; Download activity tracking.

Separate optimized public assets from private originals, delivery variants and videos; retain a backend-ready media interface. Exact storage, streaming and archiving providers are undecided. The nine additional Q14 checklist entries were not selected there: High-resolution photo downloads; Bulk ZIP album downloads; Video streaming and downloads; Storage usage dashboard; Client-wise storage tracking; Automatic media archival; Backup and recovery; Configurable media retention policies; Storage cost monitoring. High-resolution photo downloads, bulk photo downloads, video streaming/downloads, backup/recovery and configurable retention are nevertheless in confirmed scope through Q13, Q12 and Q24; ZIP as the bulk export format is not yet confirmed. No automatic archival or client-wise storage monitoring is assumed from Q14; maintenance monitoring in Q24 is a separate operational requirement to be agreed.

Q15 — Advanced hybrid pricing & payment system (36 features)

Packages and quotations (16): Category-wise photography packages; Multiple package tiers; Custom package builder; Starting-from price display; Option to hide package prices; Additional service pricing; Hourly and daily pricing; Multi-day event pricing; Travel and accommodation charges; Seasonal pricing; Discount and promotional offers; Custom quotation generation; Quotation PDF download; Quotation validity period; Online quotation approval; Tax and GST configuration.

Payments (20): Online advance payment; Online balance payment; Configurable advance percentage; Milestone-based instalments; Custom payment schedules; UPI payments; Debit and credit card payments; Net banking payments; Payment links; Manual payment recording; Automatic payment verification; Payment confirmation notifications; Payment reminders; Outstanding balance tracking; Automatic receipt generation; Invoice PDF generation; Full and partial refund management; Failed payment handling; Secure payment webhook verification; Payment reconciliation.

Default configurable schedule: 30% booking advance, 40% second milestone, 30% final delivery. Ensure installments add to 100%; display exact rounded amounts with residual adjustment in final installment. Example only: ₹50,000 → ₹15,000, ₹20,000, ₹15,000. Package rates and the trigger for the second milestone remain pending. Gateway: decide later. Demo must not collect money, card details or real payment credentials. Real payment verification and webhook handling belong to backend integration.

Q16 — Advanced role-based access system (14 roles, 22 features)

Roles (14): Super Admin / Owner; Administrator; Studio Manager; Photographer; Videographer; Drone Operator; Photo Editor; Video Editor; Album Designer; Sales & Enquiry Executive; Finance & Accounts Manager; Content & Marketing Manager; Customer; Guest Gallery Viewer.

Authentication and authorization (22): Separate admin and customer login interfaces; Role-based access control (RBAC); Custom role creation; Module-wise access permissions; View, create, edit and delete permissions; Multiple roles per employee; Project-specific access permissions; Customer-specific data isolation; Email and password authentication; Email OTP verification; Mobile OTP verification; Google sign-in; Two-factor authentication for administrators; Password reset; Session management; Login activity history; Account activation and deactivation; Employee invitation system; Permission audit logs; Automatic session timeout; Guest gallery access tokens; Demo role switcher for frontend testing.

A person may hold multiple roles; roles are supported capabilities, not verified staffing numbers. Use role and object-level checks. The demo role switcher and client-side route guards illustrate permissions but are not a security boundary; production must enforce independent backend authentication, ownership and resource permissions.

Q17 — Advanced omnichannel communication

Channels (8): WhatsApp Business; Email; SMS; In-app notifications; Browser push notifications; Direct phone calls; Internal team messaging; Instagram contact integration.

Enquiry and sales workflows (7): New enquiry acknowledgement; New enquiry alert to admin; Consultation scheduling notification; Lead follow-up reminders; Quotation sent notification; Quotation expiry reminder; Quotation approval notification.

Booking and scheduling workflows (7): Booking confirmation; Booking cancellation notification; Booking rescheduling notification; Upcoming event reminder; Shoot schedule reminder; Team assignment notification; Schedule change notification.

Payment workflows (7): Advance payment confirmation; Balance payment reminder; Payment due date reminder; Payment overdue notification; Payment failure notification; Invoice and receipt delivery; Refund status notification.

Project workflows (7): Photography session completion; Editing started notification; Editing progress updates; Photo selection request; Album approval request; Revision request notification; Project completion notification.

Delivery and retention workflows (8): Private gallery access invitation; Photo delivery notification; Cinematic film delivery notification; Gallery expiry reminder; Download availability notification; Customer feedback request; Anniversary and birthday greetings; Repeat booking promotions.

Account and security workflows (6): Welcome message; OTP verification messages; Password reset notification; New login alert; Account status notification; Employee invitation notification.

Communication management (18): Centralized communication dashboard; Customer-wise communication history; Custom message templates; Dynamic message placeholders; Scheduled messages; Automated event-triggered notifications; Manual message sending; Bulk promotional messaging; Notification preferences; Customer marketing consent management; Unsubscribe and opt-out management; Message delivery status tracking; Failed message retry management; Unread notification counters; Notification search and filtering; Communication analytics; Multilingual message templates; Quiet hours for non-urgent notifications.

Website and default demo UI remain English. Multilingual templates are a distinct optional content capability. All messages, OTPs, scheduling, retries, delivery indicators and logs in the demo are simulated. No live marketing messages, notifications or account invitations without approved providers, valid recipient permissions and verified templates.

Q18 — Advanced digital growth ecosystem (68 features)

Technical SEO (14): Dynamic page titles and meta descriptions; Service-specific SEO optimization; SEO-friendly URLs; Canonical URLs; XML sitemap generation; Robots.txt configuration; Structured data and schema markup; Image alt text management; Open Graph metadata; Social sharing previews; Breadcrumb navigation; Core Web Vitals optimization; 301 redirect management; Broken link monitoring.

Local SEO (8): Google Business Profile integration; Google Maps integration; Location-specific landing pages; Local business structured data; Service area management; Consistent business contact information; Google review integration; Local keyword optimization.

Content marketing (9): Photography blog; Photography tips and guides; Wedding and event stories; Blog category management; Blog tag management; Related article recommendations; Content scheduling; Social sharing functionality; SEO settings for individual articles.

Social media and advertising (10): Instagram profile integration; Instagram portfolio showcase; YouTube channel integration; Facebook page integration; Meta Pixel integration; Google Ads conversion tracking; UTM campaign tracking; Social media campaign landing pages; Promotional banner management; Referral campaign management.

Web and conversion analytics (14): Website visitor analytics; Traffic source analysis; Device and browser analytics; Geographical visitor analytics; Page performance analysis; Service page engagement tracking; Booking funnel analytics; Enquiry conversion tracking; WhatsApp click tracking; Phone call click tracking; Gallery engagement analytics; Marketing campaign performance; Lead source attribution; Cookie consent management.

Business intelligence and reports (13): Revenue analytics; Service-wise profitability analysis; Monthly booking trends; Customer acquisition analysis; Lead-to-booking conversion rate; Average booking value; Repeat customer analysis; Team performance analytics; Marketing return on investment; Date range filtering; Excel and CSV report export; PDF business report export; Custom analytics dashboard.

Target service markets (13 selections): Pune, Pimpri-Chinchwad, Mumbai, Navi Mumbai, Thane, Ahilyanagar (Ahmednagar), Akole, Nashik, Lonavala, Mahabaleshwar, Entire Maharashtra, Pan India, International destination photography. These include overlapping regional markets; do not present them as 13 physical branch offices. Verify real service availability and geographies before publishing location-specific claims.

Language: English only. Prepare SEO-ready structures but no public indexing of the demonstration. Use plausible local draft metadata, no fabricated addresses, reviews, ratings or business identifiers; marketing trackers remain disabled in demo.

Q19 — Advanced AI-powered photography ecosystem (52)

AI customer concierge (9): AI photography chatbot; 24/7 automated customer assistance; Photography service recommendations; Personalized package recommendations; Budget-based package suggestions; Conversational booking assistance; Intelligent FAQ responses; Customer requirement summarization; Human support handover.

Photography and media AI (10): Automatic photograph tagging; AI-generated image descriptions; Natural language gallery search; Similar photograph detection; Blurred photograph detection; Photograph quality assessment; Automatic highlight photograph suggestions; Intelligent album layout suggestions; Automatic video transcription; Cinematic video highlight suggestions.

AI sales and lead management (8): Intelligent lead scoring; Customer enquiry classification; Lead priority recommendations; AI-generated quotation drafts; Personalized follow-up message drafts; Customer requirement analysis; Additional service recommendations; Follow-up timing suggestions.

Content and marketing AI (8): Instagram caption generation; Social media hashtag suggestions; Photography blog draft generation; SEO title and description generation; Image alt text generation; Photography story description generation; Marketing campaign ideas; Personalized promotional content drafts.

Business intelligence AI (8): Natural language business analytics; Automated monthly business summaries; Revenue forecasting; Booking demand forecasting; Seasonal photography trend analysis; Business performance recommendations; Unusual expense detection; Customer feedback sentiment analysis.

Workflow automation and governance (9): Intelligent task assignment suggestions; Project deadline risk alerts; Editing workload recommendations; Automated project progress summaries; AI-generated customer update drafts; Human approval before external AI actions; AI activity and usage logs; AI usage cost monitoring; Configurable AI feature controls.

Provider: decide later. Authority: human-in-the-loop automation. Demo results are explicitly synthetic or deterministic mock responses. No real AI processing of client media or customer data is authorized, no AI-generated quotation or financial decision takes effect without human approval, and no message is externally sent from the demo. Future implementation requires provider testing, consent, usage limits and audit controls.

Q20 — Navigation and page architecture (59 page types; 18 features)

Navigation: Cinematic hybrid navigation with premium mega menu and immersive experience.

Core website pages (13): Home; About Imagen Stories; Founder profile; Our team; All photography services; Portfolio; Photography stories; Cinematic films; Packages and pricing; Testimonials; Frequently asked questions; Contact us; Booking and enquiry.

Dedicated service pages (11): all eleven named services in Q1.

Portfolio and storytelling (7): Category-wise portfolio galleries; Individual photography story pages; Individual cinematic film pages; Featured projects; Behind the scenes; Destination photography; Full-screen media viewer.

Marketing and content (7): Photography blog; Individual blog article pages; Blog category pages; Location-specific landing pages; Special offers and promotions; Referral program; Campaign landing pages.

Customer access (9): Client Lounge login; Customer registration; Forgot password; OTP verification; Customer dashboard; Private gallery access; Shared guest gallery; Booking status tracking; Customer support.

Legal and utility (12): Privacy policy; Terms and conditions; Cancellation and refund policy; Photography booking policy; Media usage and consent policy; Cookie policy; Accessibility statement; 404 error page; Maintenance page; Enquiry success page; Payment success page; Payment failure page.

Navigation features (18): Transparent navigation over cinematic hero; Sticky navigation on scroll; Dynamic navigation background; Premium mega menu; Full-screen cinematic menu; Animated menu transitions; Mobile hamburger menu; Active page highlighting; Breadcrumb navigation; Global website search; Quick booking button; Client Lounge access button; Floating WhatsApp button; Back-to-top button; Keyboard-accessible navigation; Role-specific dashboard sidebar; Collapsible dashboard sidebar; Dashboard quick-action shortcuts.

Names: Imagen Stories (public website); Imagen Stories Client Lounge (customer portal); Imagen Stories Studio Manager (staff and admin). Production URL/domain architecture: decide after frontend demo. Routes listed later are a proposed logical route scheme only. The 59 types do not count every record-driven gallery, article, location, film, story or internal admin/client sub-screen.

Q21 — Brand assets, art direction and content

Media: Hybrid media approach, approved original imagery first, temporary licensed or generated placeholders when unavailable. Art direction (6): Luxury editorial; Cinematic storytelling; Warm romantic; Natural candid; Traditional Indian celebrations; Fine art photography.

Logo: Temporary logo for demo, official logo later. Tagline: Every Frame, A Timeless Story. Voice: Hybrid luxury, emotional, cinematic and professional.

Available or obtainable assets (26, not yet received/verified as files): Official brand logo; Transparent PNG or SVG logo; Founder professional photograph; Founder biography; Wedding photography collection; Pre-wedding photography collection; Engagement photography collection; Birthday photography collection; Maternity photography collection; Newborn and baby photography collection; Fashion and model photography collection; Portrait photography collection; Cinematic wedding films; Drone photography and footage; Hero background video; Original client testimonials; Awards and achievements; Verified business statistics; Photography package details; Official business phone number; WhatsApp business number; Official business email address; Instagram profile; YouTube channel; Facebook business page; Google Business Profile.

Missing content handling: Replaceable demo content with centralized content configuration. Keep a verified-content flag, media rights/consent status and attribution where required. Do not invent team details, real project counts, customer reviews, awards, phone numbers, prices or exact addresses. The event photo collection, team details/photos, BTS assets, studio address/Maps and Drive folders were not selected as available assets: request them if needed rather than assuming availability. Hide unavailable real contact actions or make demos clearly non-sending.

Q22 — Technical architecture and quality standards

Frontend: React + TypeScript + Vite. Architecture: Scalable modular architecture with service abstraction. Development libraries (17): Tailwind CSS; Lucide React; React Router; GSAP + ScrollTrigger; Lenis; Motion; Zustand; React Hook Form; Zod; Recharts; Swiper; PhotoSwipe; TanStack Table; date-fns; Sonner; jsPDF; ExcelJS. Candidate packages should be introduced per phase, version-pinned and compatibility-tested; avoid overlapping implementations and unnecessary bundle cost.

Demo data: Advanced interactive demo with mock APIs. Demo features (18): Centralized mock database; Local storage persistence for non-sensitive demo records; Add, edit, update and delete demo records; Simulated API services; Simulated authentication; Demo user role switching; Simulated booking workflows; Simulated quotation approval; Simulated payment transactions; Simulated notifications; Simulated AI responses; Simulated media upload workflows; Loading and skeleton states; Empty states; Error states and retry functionality; Demo data reset functionality; Preconfigured fictional demo accounts; Clearly labelled demo mode.

Code quality (12): Strict TypeScript configuration; Reusable UI components; Feature-based folder structure; Centralized design tokens; Centralized content configuration; Environment variable configuration; Consistent naming conventions; ESLint code quality checks; Prettier code formatting; Avoid duplicate code; Developer documentation; Remove unused dependencies.

Performance and responsiveness (10): Mobile-first responsive development; Desktop and tablet optimization; Route-based code splitting; Lazy-loaded components; Optimized image loading; Optimized video loading; Animation performance optimization; Reduced-motion support; Bundle size optimization; Cross-browser compatibility.

Security and privacy (9): No hardcoded API keys or secrets; Input validation; Safe rendering of user-provided content; Backend-ready authorization interfaces; Customer data isolation design; Secure payment integration architecture; Privacy-by-design principles; Dependency vulnerability checks; Demo and production environment separation.

Testing and reliability (10): Component testing; Form validation testing; Booking workflow testing; Navigation and route testing; Responsive layout testing; Accessibility testing; End-to-end workflow testing; Error boundary implementation; Production build verification; Regression testing after each development phase.

Development workflow (8): Git version control; Phase-wise development checkpoints; Preserve existing functionality; Document major code changes; Review code after each major phase; Maintain project README; Maintain implementation progress tracker; No deployment without approval.

Future backend: Decide after frontend demo. Environment: Google AI Studio. Approach: Frontend Demo First. No package compatibility or current environment capabilities have yet been verified in a generated application.

Q23 — Development roadmap and implementation methodology

Controlled phase-wise development. Roadmap: 20 frontend phases, 10 full-stack integration phases, 6 production phases. Initial scope: complete integrated frontend ecosystem. Review after every development phase. Milestone-based versioning. No deployment without approval.

Prompt categories (16): Master project instruction prompt; Master business requirement specification; Master design system instructions; Technical architecture instructions; Individual phase development prompts; Module-specific implementation prompts; Existing functionality preservation instructions; Code quality and security instructions; Responsive design instructions; Animation and interaction instructions; Testing and verification prompts; Bug-fixing and troubleshooting prompts; Phase completion reporting instructions; Code audit and optimization prompts; Final frontend demonstration checklist; Future backend integration prompts.

Selected documentation deliverables (18): Master Project Requirement Document; Software Requirements Specification (SRS); Complete feature inventory; Website sitemap and route architecture; Brand identity and UI/UX design system; Technical architecture blueprint; Project folder structure; Mock database schema; Role and permission matrix; Business workflow documentation; Development roadmap; Phase-wise Google AI Studio prompts; Implementation progress tracker; Testing and quality assurance checklist; Client demonstration checklist; Backend integration roadmap; Production deployment checklist; Project handover documentation.

This master specification establishes the initial reference for all deliverables. The detailed standalone SRS, diagrams, data model, implementation tracker, prompts, test pack, production checklist and handover documents are progressively authored and refined after baseline approval; they are not claimed as completed separately now.

Q24 — Commercial model, ownership, maintenance and approvals

Commercial model: Frontend demonstration first, commercial agreement later.

Monthly operating budget, development fee, source code ownership, technical support: decide after frontend approval; no binding fee, support period or IP transfer agreed.

Infrastructure: client-owned production accounts with authorized developer access.

Upgrade policy: separate maintenance and feature development; future features need separate scope/quotation. Selected maintenance requirements are not a free support promise.

Potential maintenance services (18): Website bug fixes; Frontend compatibility updates; Backend maintenance; Database maintenance; Security updates; Dependency updates; Cloud infrastructure monitoring; Website uptime monitoring; Performance monitoring; Database backup monitoring; Media storage monitoring; Payment integration monitoring; Communication integration monitoring; AI usage and cost monitoring; Minor content updates; Technical troubleshooting; Periodic maintenance reports; Disaster recovery assistance.

Privacy and business policies (18): Client ownership of business data; Client ownership of original photography media; Customer consent for photography publication; Separate consent for marketing use of photographs; Parental or guardian consent for child photography publication; Customer consent for external AI processing; Private gallery access restrictions; Configurable media retention policy; Customer data deletion request process; Data export and portability; Secure business data backups; Payment data protection; Marketing communication consent; Privacy policy approval before launch; Terms and conditions approval before launch; Cancellation and refund policy approval; Incident response procedure; Production access and credential handover.

Approval checkpoints (16): Master project requirement approval; Brand identity and design system approval; Technical architecture approval; Individual development phase approval; Public website demonstration approval; Client Lounge demonstration approval; Studio Manager demonstration approval; Complete frontend demo approval; Commercial agreement approval; Backend technology approval; Paid infrastructure and API approval; Original content approval; Security and privacy review; Client acceptance testing approval; Production deployment approval; Final project handover approval.

Selected next step: Prepare complete master project specification for approval. No paid integrations or deployment without approval.

B. Proposed implementation blueprint for approval

The following translates confirmed features into testable implementation decisions. Route strings, data fields, permission assignments, status names, and verification thresholds are proposals, not additional confirmed requirements.

B1 — Product and layout design system

Public: dark hero with cinematic full-bleed video, editorial warm ivory content, dark gold-accented films, responsive gallery and minimal calls to action. Use original photos with permission or explicitly marked demo visuals. Use DM Serif Display for editorial headings, DM Sans for controls and body.

Client Lounge: same brand identity, calmer practical dashboard with bookings, quotation/payment cards, progress timeline, gallery access, accessible status indicators and support.

Studio Manager: practical modular workspace, clear sidebar, search/filter, calendar, sortable tables, forms, charts, accessible status and alert feedback. Prefer information density and clarity to cinematic animation within operations.

Shared tokens: five confirmed palette colors, semantic accessible colors, type scales, spacing, transitions, focus rings, interaction states, skeletons, empty/error states and responsive containers. Avoid hard-coded values repeated across components.

Use mobile navigation, accessible modal/lightbox focus trapping, meaningful alt text, visible keyboard focus and reduced motion. On touch devices, avoid magnetic cursor-based controls. Media carries the story; microcopy is purposeful.

B2 — Logical sitemap & route plan

This is a proposed frontend route convention. A real domain, public URL structure, permanent redirects and canonical production host are undecided.

Area

Example logical routes / destination

Home and identity

/, /about, /founder, /team

Services

/services, /services/:serviceSlug (all eleven)

Portfolio

/portfolio, /portfolio/:category, /featured, /behind-the-scenes, /destination, /viewer/:id (or accessible modal nested in route)

Stories / films

/stories, /stories/:slug, /films, /films/:slug

Packages / feedback

/packages, /testimonials, /faq, /contact

New booking

/booking, /booking/success, /booking/status

Content / marketing

/blog, /blog/:slug, /blog/category/:slug, /locations/:slug, /offers, /referral, /campaigns/:slug

Policies

/privacy, /terms, /cancellation-refund, /booking-policy, /media-consent, /cookies, /accessibility

Utility

/maintenance, /payment/success, /payment/failure, not-found fallback

Shared gallery

/gallery/share/:token (demo token only)

Client authentication

/client/login, /client/register, /client/forgot-password, /client/verify

Client Lounge

/client, /client/enquiries, /client/bookings/:id, /client/quotations/:id, /client/payments, /client/projects/:id, /client/galleries/:id, /client/support, /client/profile, /client/notifications

Studio authentication

/admin/login

Studio Manager

/admin, /admin/enquiries, /admin/customers, /admin/bookings, /admin/calendar, /admin/quotations, /admin/projects, /admin/team, /admin/tasks

Studio content

/admin/content, /admin/services, /admin/portfolio, /admin/stories, /admin/films, /admin/media, /admin/packages, /admin/testimonials, /admin/faqs, /admin/seo

Studio finance

/admin/payments, /admin/invoices, /admin/refunds, /admin/expenses, /admin/reports

Studio growth and governance

/admin/marketing, /admin/analytics, /admin/communications, /admin/ai, /admin/roles, /admin/users, /admin/audit, /admin/settings, /admin/backup

Route parameters should validate valid identifiers; unknown records show clear not-found or access-denied states. The frontend uses client-side routes and mock session guards only. No secret or real guest access token is embedded.

B3 — Proposed service slug registry

Service

Slug

Wedding Photography

wedding-photography

Pre-Wedding Photography

pre-wedding-photography

Engagement Photography

engagement-photography

Birthday Photography

birthday-photography

Maternity Photography

maternity-photography

Newborn & Baby Photography

newborn-baby-photography

Fashion & Model Photography

fashion-model-photography

Portrait Photography

portrait-photography

Event Photography

event-photography

Cinematic Videography

cinematic-videography

Drone Photography

drone-photography

All pages use common typed content records with independently editable content, media, excerpt, CTA and metadata. Filter/search should work against real demo data, not separate disconnected examples.

B4 — Application structure and data boundaries

Proposed top-level architecture: public/client/admin route layouts → shared UI and animation components → feature modules → typed service interfaces → mock adapters + non-sensitive local persistence. Future backend adapters replace mock implementations without changing core business UI. Shared source of truth links related records across all three products; avoid duplicate disconnected dashboards.

Suggested directory structure:

imagen-stories/
  public/{brand,images,videos,fonts}/
  src/
    app/             # bootstrap and providers
    components/{ui,layout,animations,shared}/
    features/
      authentication/ services/ portfolio/ stories/ films/
      bookings/ quotations/ payments/ customers/ projects/
      media/ team/ finance/ marketing/ notifications/ ai/
    pages/{public,client,admin,utility}/
    services/{interfaces,mock,api}/
    config/          # tokens, brand content, flags, routes
    data/            # typed, fictional seed fixtures
    hooks/ store/ types/ utils/ routes/ styles/
    App.tsx
    main.tsx
  tests/
  docs/
  .env.example
  .gitignore
  package.json
  tsconfig.json
  vite.config.ts
  README.md

Use no production key in frontend code or local storage. Browser environment variables are not secret storage. Define a mock flag and explicit production configuration validation. Do not accidentally treat demo data as production; a future production build must refuse mock-auth or mock-payment configuration.

B5 — Proposed mock database model

Use typed stable IDs, created/updated timestamps, statuses, foreign-key-like references and seeded fictional records. Keep source media metadata separate from binary demo assets. Currency in INR, amounts in integer paise, display with formatting; store date instants with timezone information and event-local timezone where appropriate. Default studio timezone proposal: Asia/Kolkata, configurable for destination shoots. Avoid storing any real customer details, real credentials, card details or private originals in the mock store. Reset requires confirmation and only resets demo records.

Entity group

Representative records and relationships

Identity & access

User, Role, Permission, UserRole, SessionDemo, Invitation, AccessLog; customer or staff profile linked to user

Content catalogue

Service, Package, AddOn, PageContent, Story, Film, Testimonial, FAQ, BlogArticle, Location, Offer, SeoMetadata; approved/demo provenance

Sales & bookings

Customer, Enquiry (service IDs, event dates/venue, budget, source, status), Quotation, QuotationLine, Booking (customer, approved quote, dates, payment schedule, status), AvailabilitySlot, RescheduleRequest, CancellationRequest

Studio projects

Project (booking), Shoot, Assignment, TeamMember, Task, EditingMilestone, RevisionRequest, Delivery

Media and galleries

MediaAsset, Album, Gallery (project/customer), GalleryAccess, Favourite, AlbumSelection, Approval, MediaDownloadLog, UploadJob; public/private scope and consent status

Finance

PaymentSchedule, Installment, PaymentTransaction, Invoice, Receipt, Refund, Expense, Reconciliation; linked booking, status and consistent source totals

Communication

MessageTemplate, Notification, CommunicationLog, Preference, MarketingConsent, FollowUp, SupportTicket

Marketing and metrics

Campaign, LeadSource, AnalyticsEvent, ReportSnapshot, Referral, ConsentPreference

AI

AIRequestDemo, AIResponseDemo, AIDraft, ApprovalRequest, AIUsageLog, FeatureSetting

Governance

BusinessSetting, AuditEvent, RetentionSetting, DeletionRequest, BackupJobDemo, ExportJob

Detailed field constraints, indices and production database migrations are deferred; author full mock schema in Phase 1 and extend per feature. Use pseudonymous seed data and clearly labelled fictional examples.

B6 — Proposed role/permission baseline

All 14 roles are supported. Owner manages roles/configuration; administrators are delegated, not inherently unrestricted. Every operation is subject to module/action permission and record scope. The following roles are starting proposals for approval, not verified employee assignments.

Role

Default demo scope

Super Admin / Owner

Business-wide management, policy/configuration, permission grants, audit review and approvals

Administrator

Authorized business modules and delegated administration; no owner-only security controls by default

Studio Manager

Customer booking operations, scheduling, projects, team assignments and permitted approvals

Photographer

Assigned shoot records, schedule and approved photo uploads

Videographer

Assigned films/shoots and approved video uploads

Drone Operator

Assigned aerial shoots and related media

Photo Editor

Assigned photo editing tasks, revisions, approved deliverables

Video Editor

Assigned video editing tasks, revisions, approved deliverables

Album Designer

Assigned album layouts, customer feedback and approvals

Sales & Enquiry Executive

Enquiries, customer consultation, permitted quote drafts and follow-ups

Finance & Accounts Manager

Authorized transactions, invoices, receipts, reconciliation, expense reporting and refund requests/approval according to policy

Content & Marketing Manager

Approved public content, campaigns, SEO, media publication subject to consent

Customer

Own enquiries, quotations, bookings, payments, project, galleries, notifications and support

Guest Gallery Viewer

Token-authorized, unexpired shared gallery only; no access to customer files beyond granted scope

Guests cannot access personal details, payments or studio operations. Staff should see only necessary customer and assignment data. Restrict deletes, refunds, role changes, export, mass messaging and publishing to explicitly authorized roles. A production role matrix requires exact CRUD/action grants and approval thresholds; client-side demo role switching proves UI behavior only.

B7 — Proposed workflow state models and shared invariants

Enquiry: submitted → acknowledgement → review/consultation → qualified or declined → quote drafted → quote sent. Generate unique demo enquiry reference, record event details and contact consent, notify mock admin; no real message.

Quote: draft → sent → accepted / declined / expired / superseded. Acceptance creates a booking request only after required fields and authority. Quote should snapshot line items, amounts, discount, validity, tax configuration and requirements.

Booking: pending availability → available/held → awaiting advance → confirmed / cancelled / reschedule requested. Only confirmed eligible bookings block relevant resource/date slots. Handle overlapping dates, late payment and stale holds using explicit mock rules; actual allocation, capacity and hold expiry rules need owner decision.

Payments: pending → simulated success / simulated failure → verified demo → receipt/invoice as appropriate; partial refund / refunded branches. Pay only outstanding balances; track installments and adjustments. All demo receipts and PDFs clearly watermarked or marked DEMO, not valid accounting records.

Project: assigned → shoot scheduled → shoot complete → editing → selection / revisions → album approval → final delivery → complete. Show updates to own customer record and assigned staff. Cancellation and reschedule requests require authorized review.

Gallery: created → private → invitation/access granted → photo/album selection → approval → delivery/download → expired/revoked. Prevent public gallery listing for private assets; use sample media only and honor mock expiry and customer-specific view scope.

Communication: event → select template → validate consent/preference and audience → queued demo → simulated sent/failed → log/retry; no network sending. Distinguish transactional and promotional preferences.

AI: requested → draft/suggestion → authorized human review → accepted/rejected/edited → recorded mock result. Model outputs are not verified facts; no unsupported claims, autonomous payments, external messages or publication.

Analytics: derive demo revenue, booking count, enquiry conversion and outstanding balances from shared records; define metrics and date range; label hypothetical traffic and forecasts clearly. Only valid simulated verified payments contribute to collected revenue; booking value and revenue are separate metrics.

B8 — Demo acceptance and quality verification

Proposed minimum acceptance evidence by module (for review, not claims of completion):

Module

Acceptance evidence

Public website

Every selected homepage section and route resolves; all 11 service pages have distinct content and booking CTA; no missing media blocking navigation; visual consistency on desktop/tablet/mobile

Gallery

Filter/search, story navigation, full-screen viewer, keyboard and touch navigation, close/focus restore; no unauthorized private photos in public content

Booking and CRM

Validated multi-step form creates unique reference and matching admin record; quote acceptance, availability conflict, confirmation and failed/cancelled paths tested

Pricing and finance

Correct 30/40/30 default and custom schedules; totals reconcile across booking, payment history and reports; demo PDF export; failure/refund paths and rounding tested

Client Lounge

Fictional client can view only their own demo records, see linked quote/booking/project/payment updates, select photos and send support request

Studio Manager

Role-specific workspaces, working CRUD/search/filter, linked schedules and assignments, content changes, reports, permission UI test, logs and reset

Media

Upload progress/mock cancellation, metadata search, duplicate/error states, private gallery expiry, demo download authorization, fallback images/video

Communications

Event produces corresponding mock notification and log; preference/opt-out and error/retry preview; no actual outbound message

Marketing/AI

SEO draft controls, campaign screens, fictional data labels, human approval, no external tracking/AI calls; report exports contain demo labels

Technical quality

Type check, lint, tests and build succeed where environment supports them; no console errors for core workflows; keyboard access, focus visibility, reduced motion and responsive checks; no real secrets; no broken navigation; no production deployment

Proposed test viewports: 375px mobile, 768px tablet, 1440px desktop, plus fluid widths and orientation. Proposed acceptance performance targets to validate on real hardware: prioritize first paint/hero poster, test responsive interaction and page transitions, avoid excessive network media, use route splitting and lazy loading; numerical performance budgets to be approved after measurement. Do not report any test as passed unless it was executed and evidence is available.

Cross-product demo scenario: submit fictional enquiry from a wedding service page → Studio Manager sees it → create and send mock quote → Client Lounge accepts → mock availability and advance payment verified → admin confirms and assigns crew → progress update appears to client → create sample gallery → client selects favourites and approves album → mock final payment → delivery and feedback → analytics update. Include negative scenarios: invalid form, unavailable date, expired quote, failed payment, cross-customer view attempt, unauthorized staff action, expired gallery, upload failure and rejected AI draft.

C. Controlled development roadmap

Stages and count follow Q23. Exact prompts, estimates, dependency releases and backlog details are to be produced progressively; the sequence can be adjusted with approval without dropping confirmed requirements.

Stage 1 — Frontend demonstration (20 phases)

Phase

Scope and required checkpoint

F01 Project foundation

React/TypeScript/Vite, folder structure, routing, design tokens, shared components, mock adapters and README. Establish mock data and demo safety gates early.

F02 Premium brand experience

Typography, wordmark, cinematic hybrid navigation, preloader, global animation and responsive design system. Design approval.

F03 Complete cinematic homepage

All 19 sections; full-screen video, fallbacks, centralized content.

F04 Service landing pages

All 11 service routes, data-driven content, media and enquiry.

F05 Portfolio, stories and films

Editorial gallery, category views, individual stories/films, media viewer, featured/BTS/destination pages.

F06 Packages and pricing

Package tiers, configurable display, package builder, add-ons, quote model and PDF preview.

F07 Booking and enquiry

Multi-step form, mock availability/conflicts, reference, mock payment/confirmation and enquiry status.

F08 Client Lounge

Customer dashboard, quotations, booking, payment, timeline, gallery, sharing, support and mock access.

F09 Studio Manager foundation

Operational layout, CRM, enquiries, customers, booking and overview.

F10 Studio operations

Projects, shoots, calendar, team assignment, edit workflow, approvals, delivery.

F11 Finance and payments

Invoices, payment schedules, receipts, expenses, reconciliation and refund simulation.

F12 Content and media management

CMS content types, asset organization, upload simulation and gallery permissions UI.

F13 Authentication and permissions

14 role profiles, custom permission UI, mock authentication states, session/reset, login and logs. Extend mock guards created earlier; no real auth.

F14 Communication ecosystem

Notifications, template editor, preferences, simulated workflows and history.

F15 Digital marketing and analytics

SEO, blog, location/campaign pages, promotions, reporting, exports, consent UI.

F16 AI interfaces

Mock concierge, media intelligence, sales, content, forecasts, human approval and logs.

F17 Complete workflow integration

Shared state, coordinated scenario and negative paths across all three products.

F18 Premium visual refinement

Selected animation features, performance, mobile, accessibility, usability and media polish.

F19 Frontend tests and code audit

Test routes, workflows, build, lint, types, errors, dependencies and code cleanup.

F20 Client demonstration and approval

Present private/demo result, record gaps, approvals and client acceptance for frontend. Pause before backend.

Stage 2 — Full-stack integration (10 phases; NOT authorized)

Phase

Scope

B21

Backend/database architecture decision and setup

B22

Real authentication and authorization, object-level permissions

B23

Business APIs, persistence, transactions and data migration

B24

Cloud storage, transcoding, CDN, signed media access and retention

B25

Payment provider, verified webhooks, reconciliation and accounting checks

B26

Approved communication channels, consent, templates and workflows

B27

Approved AI provider, privacy, human review and cost controls

B28

Real analytics, marketing accounts, SEO/indexing readiness

B29

Security, privacy, incident response, backups and recovery

B30

Full-stack integration and security testing

Stage 3 — Production release (6 phases; NOT authorized)

Phase

Scope

P31

Migrate approved media/content, real package details and consent

P32

Final domain/hosting/accounts and authorized access

P33

Production security, privacy checks, performance and dependency audit

P34

Owner and client acceptance testing with documented outcomes

P35

Explicit deployment approval, launch plan, rollback, approved deployment

P36

Monitoring, documentation, handover and separately agreed support

Version milestones and delivery gates

Version

Planned milestone

v0.1

Project foundation

v0.2

Premium public website

v0.3

Booking experience

v0.4

Client Lounge

v0.5

Studio Manager

v0.6

Marketing and AI interfaces

v0.9

Complete integrated frontend demo

v1.0

Approved frontend demo

v2.0

Functional full-stack platform

v3.0

Production-ready release

Version numbers are organizational release labels, not deadlines. Document version v1.0 here is the proposed specification version, not a claim that application v1.0 exists.

Each phase must read the approved specification and current code, define permitted changes, preserve working functionality, implement incrementally, verify, record files changed and known issues, and stop for approval. Obtain backup/export or version checkpoint before significant edits. Do not make unrequested architecture swaps, deploy, or provision paid services.

D. Requirement audit and decision register

Scope is broad: selected feature counts overlap; the same booking, quote, payment, gallery, notification and analytics objects must be shared rather than duplicated. Counts are requirement entries, not unique engineering tasks or commitments of effort. All Q1–Q24 items are carried forward above; the proposed solution details in B and C await approval.

Audit / open decision

Proposed treatment and approval point

Demo vs live payments, authentication, storage, AI, SMS and booking availability

Simulated/disabled throughout Stage 1; no real credentials, charge, uploads to external services, messages or payment handling. Real features are Stage 2, not removed from final scope.

Hybrid enquiries vs automatic confirmation

Confirm automatically only when valid quote and authoritative availability/payment preconditions are satisfied; manual override for authorized owner subject to business rules. Final holds/capacity rules before backend.

Q14 unselected features

Do not silently add storage dashboards, automatic archival or client-level cost features. Delivery, backups and retention selected in other questions remain. Review any production monitoring extension separately.

SEO vs non-public demo

Use draft metadata/router structure; do not publish or index demo. Production redirect, canonical, sitemap and public indexing actions require actual domain, hosting and content approval.

Placeholder media & claims

Original assets are obtainable, not yet received. Use appropriately licensed placeholders with disclosure, central configuration and replacements. Do not fabricate reviews/ratings, awards, team members, contact details or actual project counts.

Eight years of experience

User-provided, not independently verified; confirm before launch.

Consent, minors, private gallery

Obtain owner-approved consent workflow and policies. Publish only authorized media; no real private originals in demo. External AI use requires distinct authorization.

International shoots / location SEO

Verify actual service areas, travel fees and destination logistics; no fictional studio addresses.

Logo, founder and other brand content

Temporary wordmark; request official logo, biography, portrait, approved photos and videos before production.

Booking package detail / dates

Actual prices, package tiers/inclusions, discounts, travel charges, date/time/capacity, reschedule/cancel terms and quote validity pending.

Payment & tax

Gateway, merchant account, exact second milestone trigger, rounding policy, GST/tax applicability, invoices/refund rules and accounting policy pending owner/professional review.

Role grants & approvals

Exact role-by-action CRUD and permission rules, finance approvals, refund limits and staffing information pending; propose least privilege matrix with mock tests.

Communications

Official verified phone, WhatsApp, email, business identity, social URLs, providers, templates, recipient permissions and messaging preferences pending; demo must not send.

AI

Provider, approved use cases, data permissions, evaluation, forecasting quality and usage budgets pending. All outputs demo-only and human reviewed.

Cloud media

Provider(s), access model, image/video processing, real file volumes, retention/expiry, backup and recovery objectives, cost/download traffic pending; no storage purchase.

Technical architecture

React/TS/Vite and 17 libraries confirmed as candidates. Verify package versions and environment capabilities during F01; if incompatible, propose alternatives for approval.

Multiple animation libraries

GSAP/ScrollTrigger for complex cinematic timelines, Lenis for scroll smoothing only where useful, Motion for component transitions, CSS for simple transitions. Avoid duplicate orchestration; performance and reduced motion take priority.

Static SPA vs production SEO

Frontend route metadata are demo-ready only. Production prerendering/SSR/hosting and canonical/sitemap strategy are separate architecture decisions; do not promise ranking.

Legal and accessibility policies

Draft placeholders in demo; owner approval and appropriate review before launch. No claim of regulatory or accessibility compliance from mock screens.

Commercial arrangement

Development quotation, operating costs, ownership, license, maintenance period, support scope and new-feature quotation subject to separate agreement.

Documentation and readiness

This document is the master baseline draft. Standalone SRS, detailed technical schemas, implementation prompts, tracker, quality reports and handover artifacts follow as work proceeds.

D1 — Scope prioritization for the frontend demo

All confirmed requirements remain in the roadmap. Deliver foundation and the end-to-end business path before advanced feature polish; do not turn the first prompt into a request to implement all 59 page types and all features. In early phases, later modules may have clearly labelled routes or scaffold placeholders, not false success messages. An unfinished module must be tracked, never represented as implemented. A minimal demonstration is useful for reviewing layout early, but the approved initial scope remains the complete integrated frontend ecosystem.

D2 — Required asset and business information checklist

Before production, obtain: final logo and wordmark; approved founder photo and biography; team identities and photos if published; original hero film and category-specific photos/films (including event/BTS if used); actual customer-approved stories and testimonials; documentary evidence for awards and statistics; real package names, inclusions, coverage, price visibility and rates; verified contact/mobile/WhatsApp/email; exact studio address if applicable, map and business profile; verified Instagram, YouTube and Facebook links; service area/travel rules; booking capacity and policy; tax and payment rules; gallery access, downloads, retention and consent rules; content ownership/license/credit. These gaps do not block the demo, provided placeholders and simulated features are clearly marked.

E. Approval and change control

Current state: Q1–Q24 confirmed; consolidated specification prepared for approval. Implementation not started; no paid integration, deployment, production account or business data processing has been initiated.

Approval of this document confirms the requirements baseline and the proposed Stage 1 architecture/workflow assumptions as a working starting point, with unresolved decisions recorded explicitly. It authorizes preparation of the master Google AI Studio instructions and Phase F01 prompt only. It does not authorize spending, production setup, deployment, real customer data collection, external communications or completion of all later phases without review.

Review outcome options:

Approve Master Project Specification v1.0 and proceed to master Google AI Studio instructions and Phase F01.

Request specific revisions, retain confirmed choices not affected, issue a revised specification version, and request approval again.

Defer development and keep scope documented until ready.

Approver: Shubham Dalvi, project coordination (user); client approval from Dalvi Yash Vilas at relevant checkpoints. Actual source code ownership, development partner commitment and commercial terms remain pending. Each phase will have a plan, scope, acceptance tests, completion evidence, defects list and approval. Store changes with requirement IDs, rationale and version labels; no silent scope reduction.

End of master baseline draft.