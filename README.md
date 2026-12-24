# Imagen Stories — `F02.R1 Preview` (Baseline `v0.1.0`)

**Tagline:** _Every Frame, A Timeless Story._  
**Founder:** Dalvi Yash Vilas (`8 years of experience` — user-provided; pending verification before publication)  
**Location:** Pune, Maharashtra, India  
**Instagram:** [https://www.instagram.com/imagenstories/](https://www.instagram.com/imagenstories/)  
**Design Theme:** Cinematic Luxury Hybrid (`#0B0B0B`, `#C6A66B`, `#F7F3EB`, `#292929`, `#FFFFFF` + contrast-safe `#7E6435` text gold on light surfaces)  
**Status:** **F01 (`v0.1.0`) user-approved.** **F02.1** & **F02.4** present. **F02.2** cinematic navigation recovered in **`F02.R1 Preview`** (fixing `F02-R01`, `F02-R03`, `F02-R04`). **F02.R2 (`F02.3` animations), F02.5+, and Phase F03 have NOT been started.**

> **Demo Safety & Security Notice:** This repository is a **frontend-only demonstration**. Demonstration identity sessions are **strictly memory-only** (never written to or restored from browser storage; they reset on page refresh), while fictional business records persist locally under `imagen_stories_demo_db_v1`. Frontend guards, `noindex` meta tags, and `public/robots.txt` are **not** privacy or security controls and must not be relied upon to protect real data.

## Technology Stack (`package.json` — single lockfile `bun.lock`)

- **React** `^19.0.1` & **React DOM** `^19.0.1`
- **React Router DOM** `^7.18.8`
- **Zustand** `^5.1.0`
- **Lucide React** `^0.546.0`
- **Tailwind CSS** `^4.3.3` via **@tailwindcss/vite** `^4.3.3`
- **Vite** `^8.3.0` with **@vitejs/plugin-react** `^6.1.1`
- **TypeScript** `~5.9.3` (`"strict": true`) + **tsx** `^4.21.0`
- **ESLint** `^10.17.0` + **Prettier** `^3.10.3`

## Three Connected Layouts

1. **Public Website (`/`)** — Cinematic luxury editorial showcase with alternating obsidian & warm ivory surfaces, temporary `BrandWordmark`, 11-service catalogue and detail pages, portfolio, stories, films, packages, synthetic-fixture booking preview, about, and contact.
2. **Client Lounge (`/client`)** — Calm, welcoming simulated customer portal wired exclusively to customer-scoped selectors (`src/store/selectors.ts`). `Demo Customer A` and `Demo Customer B` see isolated records; `Demo Guest Viewer` is restricted strictly to read-only `/client/gallery`.
3. **Studio Manager (`/admin`)** — Clean operational dashboard with `tabular-nums` managing shared demo enquiries, bookings, derived client summaries, and post-production editing tasks synced live to the owning customer.

Route registry counts: **21 active** entries, **74 planned** entries (`95` total), and **6 explicit legacy route aliases** (`/inquire`, `/studio`, `/studio/login`, `/studio/bookings`, `/studio/clients`, `/studio/deliveries`). Unknown paths render the custom 404 page.

## Demo Identities (Fictional Only — Memory-Only Sessions)

| User ID        | Display Name                | Role ID                | Area / Purpose                                                                                            |
| -------------- | --------------------------- | ---------------------- | --------------------------------------------------------------------------------------------------------- |
| `usr-owner-01` | Demo Studio Owner           | `super_admin_owner`    | Full demo access across Studio Manager & Client Lounge                                                    |
| `usr-staff-01` | Demo Administrator          | `administrator`        | Operational Studio Manager access                                                                         |
| `usr-cust-a`   | Demo Customer A (Fictional) | `customer`             | Owns `enq-a-01`, `bk-a-01`, `prj-a-01`, `sh-a-*`, `et-a-*`, `gal-a-01`, `alb-a-01`, `ps-a-01`, `ntf-a-01` |
| `usr-cust-b`   | Demo Customer B (Fictional) | `customer`             | Owns `enq-b-01`, `bk-b-01`, `prj-b-01`, `sh-b-*`, `et-b-*`, `gal-b-01`, `alb-b-01`, `ps-b-01`, `ntf-b-01` |
| `usr-guest-01` | Demo Guest Viewer           | `guest_gallery_viewer` | Read-only gallery preview restricted to `gal-a-01` (`/client/gallery` only)                               |

Sessions are **never** written to or restored from `localStorage`. On boot and logout, any legacy `imagen_stories_demo_session_v1` entry is ignored and best-effort purged without affecting persisted fictional business records (`imagen_stories_demo_db_v1`).

## Local Development & Verification Commands

```bash
bun install --frozen-lockfile   # Install pinned dependencies from bun.lock
npm run dev                     # Start Vite dev server on port 3000
npm run typecheck               # Run strict TypeScript type check (tsc --noEmit)
npm run lint                    # Run ESLint flat config check
npm run format:check            # Verify Prettier formatting (spec files ignored)
npm run test                    # Run 47-test suite (node --import tsx --test tests/f01-c2-regression.test.ts)
npm run build                   # Create production bundle in dist/
npm run preview                 # Preview built bundle locally
```

## Known Limitations (`F02.R1 Preview` / `v0.1.0`)

- All backend integrations (database, auth, payments, cloud storage, AI, messaging, analytics) are **disabled**.
- **F02.3** advanced animation engine (GSAP, ScrollTrigger, Lenis, Motion, preloader, custom cursor, magnetic buttons) remains pending for **`F02.R2`** (`F02-R02` / `F02-R05`).
- Official contact details, SVG logo, founder photo, verified experience confirmation, local `DM Serif Display` / `DM Sans` font files (system fallbacks active; zero external CDN requests), original media collections, reviews, pricing, and legal policies remain pending before publication.
- 6 of 11 services use local generated demo photographs (`src/assets/images/`); the remaining 5 use architectural SVG concept plates.
- Interactive browser/Playwright and screen-reader checks (`320px`–`1920px`) were **Not Run** (`F02-R06`) because no headless browser is installed in this container.
- The two master specification copies in `docs/` match each other (`SHA-256 d4638d99...`) and preserve the approved substantive requirements, though the flattened AI Studio import is not byte-identical to the original formatted Markdown.

## Documentation Index

- [Phase F02.2 Recovery Report (`F02.R1 Preview`)](./docs/phase-reports/F02.2.md)
- [Phase F02.4 Completion Report & QA Matrix (Historical Preserved)](./docs/phase-reports/F02.4.md)
- [Design System (`F02.R1 Preview`)](./docs/design-system.md)
- [Phase F02.1 Completion Report](./docs/phase-reports/F02.1.md)
- [Master Project Specification v1.0 (Canonical Imported Copy)](./docs/master-project-specification.md)
- [Master Project Specification v1.0 (Duplicate Imported Archive)](./docs/Imagen_Stories_Master_Project_Specification_v1.0.md)
- [Requirements Traceability (Q1–Q24 + Individual Breakdown)](./docs/requirements-traceability.md)
- [Roadmap (F01–F20 / B21–B30 / P31–P36)](./docs/roadmap.md)
- [Approval & Decisions](./docs/approval-and-decisions.md)
- [Architecture](./docs/architecture.md)
- [Mock Data Model (incl. INR integer-paise & timezone conventions)](./docs/mock-data-model.md)
- [Test Plan](./docs/test-plan.md)
- [Phase F01 Completion Report (User-Approved)](./docs/phase-reports/F01.md)
