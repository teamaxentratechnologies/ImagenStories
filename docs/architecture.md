# Architecture — Imagen Stories (`v0.1` / Phase F01)

## Architectural Style

Imagen Stories uses a modular, feature-oriented **React + TypeScript (`~5.9.3`, `"strict": true`) + Vite 8** single-page application (SPA) with centralized design tokens, repository-style mock service interfaces, a Promise-based service facade, typed customer-scoped selectors, and a shared **Zustand** store. Fictional business records persist to scoped browser `localStorage` (`imagen_stories_demo_db_v1`), while demonstration identity sessions are **strictly memory-only** (never written or restored).

No backend server, database, payment gateway, cloud storage bucket, or live AI/messaging service is connected in Phase F01.

## Layered Module Map

```text
src/
├── main.tsx                 # React 19 entry point
├── app/
│   ├── App.tsx              # Fail-closed demo safety check + AppErrorBoundary + AppProviders + AppRoutes
│   └── providers.tsx        # BrowserRouter + ToastProvider
├── config/
│   ├── designSystem.ts      # BRAND_CONFIG, CONTENT_PROVENANCE, palette, type, spacing, button tokens
│   ├── demoConfig.ts        # Storage keys, schema v1, DEFAULT_STUDIO_TIMEZONE, CURRENCY_CONVENTION, LIVE_INTEGRATIONS_CONFIG (all false), evaluateDemoSafetyConfig(), 30/40/30 split
│   ├── demoFixtures.ts      # Approved synthetic enquiry/studio-note presets & validators
│   ├── navigation.ts        # Public, Client Lounge, and Studio Manager navigation definitions
│   ├── roles.ts             # Approved 14-role registry (null-prototype ROLE_BY_ID + own-property isValidRoleId)
│   └── routes.ts            # Active F01 ROUTES, explicit LEGACY_ROUTE_ALIASES, and full B2/Q20 PLANNED_ROUTE_REGISTRY with accessScope metadata
├── types/
│   ├── index.ts             # UI/editorial/catalogue types
│   └── database.ts          # Strongly typed mock database schema across 8 domain groups (40 collections)
├── data/
│   ├── servicesCatalogue.ts # Exact 11 photography & cinema services (single source of truth)
│   ├── mockDatabaseSeed.ts  # Internally consistent fictional seed (distinct Customer A & B records + guest access)
│   └── mockData.ts          # Public editorial showcase copy & local generated placeholder asset refs
├── services/
│   ├── interfaces/          # IPhotographyCatalogueService, IMockDbRepository
│   └── mock/                # dbValidation, mockCatalogueService, mockDbRepository, mockStudioService (Promise facade)
├── store/
│   ├── selectors.ts         # Centralized typed customer-scoped & Studio Manager derived selectors
│   └── useImagenStore.ts    # Zustand store: memory-only identity sessions + persisted fictional business DB + permission/ownership checks
├── routes/
│   ├── AppRoutes.tsx        # 21 active route registry entries (React.lazy() + Suspense), explicit legacy redirects (no wildcard redirect), guest-only /client/gallery guard
│   └── ProtectedRoute.tsx   # Simulated 'admin' | 'client' | 'client-gallery' guard validating seeded user/role
├── components/
│   ├── layout/              # 3 connected shells: PublicLayout, ClientLoungeLayout, StudioManagerLayout
│   ├── shared/              # AppErrorBoundary, DemoNoticeBanner, DemoRoleSwitcher, ErrorRetryPanel, ResetDemoDialog, ServiceMediaVisual
│   └── ui/                  # Button, MediaFrame, Modal, SectionHeader, StateFeedback, StatusText, Toast
├── features/
│   └── services/ServiceCard.tsx
├── hooks/
│   └── useDocumentMeta.ts   # Per-route document title & meta description updater
├── pages/
│   ├── public/              # 10 public pages (synthetic presets only on /booking; no contact form collection)
│   ├── client/              # 5 Client Lounge pages (all wired to selectors.ts)
│   ├── admin/               # 5 Studio Manager pages (all wired to selectors.ts / store)
│   └── utility/             # AccessDeniedPage, NotFoundPage
├── styles/
│   └── index.css            # Tailwind v4 @import + @theme tokens & editorial marquee utility
└── utils/
    ├── format.ts            # formatInr currency formatter (INR)
    └── safeStorage.ts       # Structured { ok, code, error } localStorage wrapper
tests/
└── f01-c2-regression.test.ts # 36 node:test checks incl. fresh-runtime memory-only session, route accessScope, public asset cleanup, & F02.1 design-system checks
docs/
├── master-project-specification.md                          # Canonical verbatim Master Spec (not copied to public/ or dist/)
└── Imagen_Stories_Master_Project_Specification_v1.0.md      # Identical verbatim archive (SHA-256 matched)
```

## Security & Demo Isolation Notes

- **Memory-Only Demo Sessions**: `useImagenStore` never writes `imagen_stories_demo_session_v1` and never restores any session from storage on page load or fresh runtime. Legacy stored entries are ignored and best-effort purged on boot and logout. Fictional business records (`imagen_stories_demo_db_v1`) remain persisted separately.
- **Simulated Auth Only**: `ProtectedRoute`, `src/config/roles.ts`, and `useImagenStore` permission checks execute strictly in the browser and **must not** be treated as production security. Real server-side authentication and RBAC enforcement are deferred to Stage 2 (`B22`).
- **Explicit Legacy Routing**: `/inquire`, `/studio`, `/studio/login`, `/studio/bookings`, `/studio/clients`, and `/studio/deliveries` redirect explicitly to active destinations. Unknown paths (e.g., `/studio/unknown`) fall through to `NotFoundPage` (404). Every entry in `PLANNED_ROUTE_REGISTRY` carries an explicit `accessScope`.
- **Fail-Closed Demo Gate**: `evaluateDemoSafetyConfig()` in `src/config/demoConfig.ts` blocks app rendering if `VITE_DEMO_MODE` is explicitly non-`"true"` or any live integration flag is `true`.
- **Guest Gallery Isolation**: `guest_gallery_viewer` may access **only** `/client/gallery` when holding an active, non-expired `galleryAccess` entry; Overview, Deliverables, Timeline, payments, favourites, and admin actions are blocked.
- **Indexing Disallow**: `index.html` includes `<meta name="robots" content="noindex, nofollow" />` and `public/robots.txt` disallows crawling. Internal master specification files live strictly in `docs/`, never in `public/` or `dist/`. Neither mechanism provides access control.
- **No External Network Calls or Fonts CDN**: External Google Fonts `<link>` tags were removed in **F01.C1**. Phase F01 makes zero `fetch`, `axios`, or third-party SDK calls.

## Package Management & Tooling

- Single package manager & lockfile: **Bun** (`bun.lock`).
- Unused starter template packages (`@google/genai`, `dotenv`, `express`, `@types/express`) and the conflicting direct `esbuild` override were removed; `typescript` is pinned to `~5.9.3` for clean `typescript-eslint` peer compatibility.
- `tsconfig.json` enables `"strict": true`.
- `eslint.config.js` configures ESLint v10 flat rules; `.prettierrc.json` / `.prettierignore` configure Prettier (ignoring verbatim spec files).
- `package.json` `"test"` runs `node --import tsx --test tests/f01-c2-regression.test.ts`.
- `vite.config.ts` uses ESM-compatible `fileURLToPath(import.meta.url)` with no `__dirname` warnings.
- Financial & timezone conventions (`CURRENCY_CONVENTION`, `DEFAULT_STUDIO_TIMEZONE = 'Asia/Kolkata'`) are centralized in `src/config/demoConfig.ts` and documented in `docs/mock-data-model.md`.
