# Design System — Imagen Stories (`F02.R1 Preview` / Baseline `v0.1.0`)

Single source of truth in code: `src/config/designSystem.ts` and `src/styles/index.css`.

## 1. Brand Identity & Art Direction

- **Brand Name:** Imagen Stories
- **Tagline:** _Every Frame, A Timeless Story._
- **Founder:** Dalvi Yash Vilas (`8 years of experience` — user-provided; pending verification before publication)
- **Location:** Pune, Maharashtra, India
- **Official Instagram:** `https://www.instagram.com/imagenstories/` (`@imagenstories`)
- **Theme:** Cinematic Luxury Hybrid (alternating obsidian dark editorial bands with warm ivory light editorial bands; calm readability in Client Lounge; efficient operational surfaces in Studio Manager)
- **Art Direction:** Luxury editorial photography, cinematic storytelling, warm romantic photography, natural candid photography, traditional Indian celebrations, fine art photography.
- **Restraint Rules:** Generous whitespace, single-level hairline borders, restrained champagne-gold accents, zero decorative pulsing dots, zero neon gradients, zero heavy shadows, zero thick left-edge accent stripes, zero fabricated testimonials or contact details.

## 2. Colour System & Verified WCAG Contrast Matrix

### Approved Core Brand Palette (Preserved Exact)

| Token Name     | Hex       | Role                                              |
| -------------- | --------- | ------------------------------------------------- |
| `obsidian`     | `#0B0B0B` | Primary dark background & high-contrast ink       |
| `champagne`    | `#C6A66B` | Primary accent on dark surfaces, CTAs & hairlines |
| `ivory`        | `#F7F3EB` | Primary warm light editorial background           |
| `charcoal`     | `#292929` | Primary body ink on light & secondary dark canvas |
| `studio-white` | `#FFFFFF` | Crisp operational & card surface                  |

### Extended Semantic & Contrast-Safe Tokens

| Token Name              | Hex / Value           | Purpose                                                       |
| ----------------------- | --------------------- | ------------------------------------------------------------- |
| `champagne-soft`        | `#E5D3AE`             | Hover state for gold CTAs & soft highlights on obsidian       |
| `champagne-dark`        | `#A5864D`             | Borders & active-state gold accents (non-small-text on light) |
| `champagne-text`        | `#7E6435`             | WCAG AA small text, kickers & links on ivory/white surfaces   |
| `ivory-deep`            | `#EFE9DC`             | Secondary warm light surface & subtle callout fills           |
| `charcoal-soft`         | `#4A4A4A`             | Secondary/supporting text on light surfaces                   |
| `surface-dark-elevated` | `#161616`             | Subtle elevated dark card/feedback surface                    |
| `surface-operational`   | `#FAF8F4`             | Calm operational canvas inside Studio Manager                 |
| `feedback.success`      | `#065F46` / `#ECFDF5` | Completed / confirmed state (paired with explicit text label) |
| `feedback.warning`      | `#78350F` / `#FFFBEB` | Demo notice / storage warning (paired with explicit label)    |
| `feedback.error`        | `#991B1B` / `#FEF2F2` | Error / rejected state (paired with explicit text label)      |

### Verified WCAG 2.1 Contrast Ratios

| Foreground                     | Background            | Ratio        | WCAG Status                        |
| ------------------------------ | --------------------- | ------------ | ---------------------------------- |
| Ivory (`#F7F3EB`)              | Obsidian (`#0B0B0B`)  | `17.78:1`    | AAA                                |
| Obsidian (`#0B0B0B`)           | Ivory (`#F7F3EB`)     | `17.78:1`    | AAA                                |
| Obsidian (`#0B0B0B`)           | White (`#FFFFFF`)     | `19.68:1`    | AAA                                |
| Champagne (`#C6A66B`)          | Obsidian (`#0B0B0B`)  | `8.50:1`     | AAA                                |
| Obsidian (`#0B0B0B`)           | Champagne (`#C6A66B`) | `8.50:1`     | AAA (primary CTA button)           |
| Champagne (`#C6A66B`)          | Charcoal (`#292929`)  | `6.28:1`     | AA                                 |
| Champagne Soft (`#E5D3AE`)     | Obsidian (`#0B0B0B`)  | `13.37:1`    | AAA                                |
| Charcoal (`#292929`)           | Ivory (`#F7F3EB`)     | `13.15:1`    | AAA                                |
| Charcoal Soft (`#4A4A4A`)      | Ivory (`#F7F3EB`)     | `8.01:1`     | AAA                                |
| Charcoal Soft (`#4A4A4A`)      | White (`#FFFFFF`)     | `8.86:1`     | AAA                                |
| **Champagne Text (`#7E6435`)** | **Ivory (`#F7F3EB`)** | **`5.04:1`** | **AA (small text fixed in F02.1)** |
| **Champagne Text (`#7E6435`)** | **White (`#FFFFFF`)** | **`5.58:1`** | **AA (small text fixed in F02.1)** |
| Emerald 800 (`#065F46`)        | White (`#FFFFFF`)     | `7.68:1`     | AAA                                |
| Amber 900 (`#78350F`)          | White (`#FFFFFF`)     | `9.07:1`     | AAA                                |
| Red 800 (`#991B1B`)            | White (`#FFFFFF`)     | `8.31:1`     | AAA                                |
| _Champagne Dark (`#A5864D`)_   | _Ivory (`#F7F3EB`)_   | _`3.10:1`_   | _Borders & large accents only_     |
| _Champagne (`#C6A66B`)_        | _White (`#FFFFFF`)_   | _`2.32:1`_   | _Decorative borders only_          |

Gold is never used as low-contrast small body text on light backgrounds. All critical state colors are paired with explicit text labels (never hue alone).

## 3. Typography System & Local Font Availability

- **Approved Heading Face:** `DM Serif Display`
- **Approved Body Face:** `DM Sans`
- **Actual Font Availability (`pending_local_assets`):** Zero `.woff`/`.woff2`/`.ttf`/`.otf` font files exist in this workspace. To honor offline/no-CDN safety, **zero remote Google Fonts CDN requests** and zero fictitious font files are included. Active fallback stacks:
  - Headings: `'DM Serif Display', Georgia, Cambria, serif`
  - Body/UI: `'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
  - When authorized local font binaries are supplied, register them via `@font-face` with `font-display: swap`.

### Fluid Responsive Scale (`TYPOGRAPHY` & `.type-*` classes)

| Role            | Size Token                       | Line Height | Tracking   | Usage                                       |
| --------------- | -------------------------------- | ----------- | ---------- | ------------------------------------------- |
| Display Hero    | `clamp(2.25rem, 4.6vw, 4.25rem)` | `1.08`      | `-0.015em` | Public hero headline (`text-wrap: balance`) |
| Page Heading    | `clamp(2rem, 3.6vw, 3.25rem)`    | `1.12`      | `-0.015em` | Top-level page titles                       |
| Section Heading | `clamp(1.75rem, 3vw, 2.75rem)`   | `1.14`      | `-0.01em`  | Editorial section headers                   |
| Card Heading    | `clamp(1.25rem, 1.8vw, 1.5rem)`  | `1.25`      | `0`        | Service/story card titles                   |
| Body            | `0.9375rem` (15px)               | `1.65`      | `0`        | Reading prose (65–75ch measure)             |
| Body Small      | `0.875rem` (14px)                | `1.55`      | `0`        | Cards, controls, nav links                  |
| Supporting      | `0.8125rem` (13px)               | `1.5`       | `0`        | Helper notes, secondary descriptions        |
| Label / Kicker  | `0.75rem` (12px)                 | `1.3`       | `0.14em`   | Section kickers & field labels              |
| Button          | `0.875rem` (14px) / `0.75rem`    | `1`         | `0.015em`  | Single-line interactive CTAs                |
| Tabular Metric  | `clamp(1.5rem, 2.4vw, 2rem)`     | `1.2`       | `0`        | Studio Manager KPIs (`tabular-nums`)        |

Studio Manager tables and financial references always apply `tabular-nums` for vertical digit alignment and avoid theatrical display sizing.

## 4. Temporary Premium Wordmark (`BrandWordmark`)

Component: `src/components/shared/BrandWordmark.tsx`  
Configuration: `BRAND_WORDMARK_CONFIG` (`isOfficialLogo: false`)

- **Status:** Temporary typography-based demonstration wordmark — **NOT** the official approved Imagen Stories logo. Replaceable centrally via `BRAND_WORDMARK_CONFIG` and `BrandWordmark`.
- **Variants:**
  - `tone`: `'dark'` (ivory text on obsidian, champagne monogram border) | `'light'` (obsidian text on ivory/white, antique gold text/border)
  - `size`: `'sm'` (portal sidebars) | `'md'` (public top navigation) | `'lg'` (public footer & Studio Manager sign-in)
  - `showMonogram`: optional subtle bordered `IS` monogram (hidden from screen readers via `aria-hidden="true"` so the wordmark announces cleanly as `"Imagen Stories"`)
  - `showTagline`: footer/auth use **only** — never placed in the top bar header (preserving the clean 3-zone Top Bar Contract).

## 5. Shared UI Components & Interaction Patterns

| Component          | File                                         | F02.1 Capabilities                                                                                                                                                                                                                                                                                    |
| ------------------ | -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Button`           | `src/components/ui/Button.tsx`               | Preserves `gold`, `obsidian`, `ivory`, `outline-light`, `outline-dark`, `ghost-dark`, `ghost-light`; adds semantic aliases `primary`, `secondary`, `outline`, `text-dark`, `text-light`; adds `loading`, `loadingLabel`, `aria-busy`, touch-friendly min heights (`38/42/48px`), visible focus rings. |
| `SectionHeader`    | `src/components/ui/SectionHeader.tsx`        | Fluid `.type-section-heading`, WCAG AA `text-champagne-text` light kicker, optional hairline `divider`.                                                                                                                                                                                               |
| `EditorialDivider` | `src/components/ui/EditorialDivider.tsx`     | Restrained 1px dark/light hairline divider with optional centered label.                                                                                                                                                                                                                              |
| `FormField`        | `src/components/ui/FormField.tsx`            | Accessible label + helper/error wrapper using centralized `FORM_CONTROL_STYLES`.                                                                                                                                                                                                                      |
| `MediaFrame`       | `src/components/ui/MediaFrame.tsx`           | `referrerPolicy="no-referrer"`, `loading="lazy"`, accessible dark fallback frame, subtle 300ms transition respecting reduced motion.                                                                                                                                                                  |
| `Modal`            | `src/components/ui/Modal.tsx`                | Accessible `useAccessibleOverlay` focus trap, Escape & backdrop close, reference-counted scroll lock, focus restoration, `useId()` `aria-labelledby`/`aria-describedby`, `44×44px` touch close target, `max-h-[90dvh]`, safe-area bottom padding.                                                     |
| `Toast`            | `src/components/ui/Toast.tsx`                | Mobile-safe edge margins (`left-4 right-4 sm:left-auto`), safe-area bottom offset, `role="status"`, `aria-relevant="additions"`, `44×44px` dismiss button, timer cleanup on unmount.                                                                                                                  |
| `StatusText`       | `src/components/ui/StatusText.tsx`           | Inline unboxed status label using WCAG AA contrast pairs (`text-champagne-text` for active on light).                                                                                                                                                                                                 |
| `StateFeedback`    | `src/components/ui/StateFeedback.tsx`        | `LoadingState`, `EmptyState`, and `ErrorState` supporting `tone="light"                                                                                                                                                                                                                               | "dark"`. |
| `BrandWordmark`    | `src/components/shared/BrandWordmark.tsx`    | Replaceable temporary typographic wordmark + optional `IS` monogram.                                                                                                                                                                                                                                  |
| `DemoNoticeBanner` | `src/components/shared/DemoNoticeBanner.tsx` | WCAG AA label contrast on dark and light surfaces.                                                                                                                                                                                                                                                    |
| `DemoRoleSwitcher` | `src/components/shared/DemoRoleSwitcher.tsx` | Touch-friendly select styled with centralized focus-visible tokens.                                                                                                                                                                                                                                   |

## 6. Platform-Specific Visual Direction

1. **Public Website (`/`):** Alternating `#0B0B0B` obsidian and `#F7F3EB` warm ivory sections, fluid display serif typography, restrained champagne-gold accents, 3-zone sticky header (single-line wordmark, clean nav links, single `Book Now` primary button), media-focused composition.
2. **Client Lounge (`/client`):** Calm, welcoming warm ivory canvas paired with obsidian navigation rail, clear status text, accessible proofing controls, and restrained gold highlights.
3. **Studio Manager (`/admin`):** Clean white/warm-neutral (`#FAF8F4`) operational workspace emphasizing scannable tables, `tabular-nums`, explicit form labels, and fast status scanning without theatrical editorial headlines inside tables.

## 7. Responsive & Accessibility Foundations (`F02.4 Preview`)

- **Target Viewports:** `320px`, `375px`, `390px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px` (code-level responsive hardening; interactive headless browser verification remains `Not Run` in this container).
- **Overflow & Viewport Discipline:** `body` uses `overflow-x: clip`; layouts use `min-h-[100dvh]`, `viewport-fit=cover`, and `env(safe-area-inset-bottom)` padding on drawers, modals, toasts, footers, and main portal containers.
- **Focus Visibility & Nested Dark Surfaces:** `scroll-padding-top: 5.5rem` prevents sticky headers from obscuring focused targets (WCAG 2.2 SC 2.4.11). Global `:focus-visible` uses `#C6A66B` on dark surfaces and `#7E6435` on light surfaces (`.bg-ivory`, `.bg-ivory-deep`, `.bg-surface-operational`, `.bg-white`), with dark-surface rules re-scoped afterward so nested dark cards/sidebars keep high-contrast gold rings.
- **Accessible Overlays, Background Isolation & Single Sidebar (`F02.4` + `F02.R1`):** `src/utils/bodyScrollLock.ts` provides reference-counted body scroll locking, ordered overlay stack tracking, and reversible `inert` + `aria-hidden` background isolation (never isolating an ancestor containing the active overlay). `src/hooks/useAccessibleOverlay.ts` adds initial focus movement, Tab/Shift+Tab trapping, topmost-only Escape handling, and inert-aware focus restoration falling back to `#main-content`. `src/hooks/useResponsiveDrawerState.ts` invalidates drawer state during render on route, history, breakpoint, or identity/role transitions. Portals mount drawers/modals/overlays via `createPortal(..., document.body)` with `useMediaQuery` single-sidebar gating.
- **Public Navigation Shell (`F02.R1` / Recovered `F02.2`):** Dynamic sticky `PublicHeader`, nonmodal desktop `ServicesMegaMenu` (11 services across 3 presentation groups), portaled `NavigationOverlay`, strictly public-only `LocalWebsiteSearch`, reusable `Breadcrumbs` on nested public pages, complete `PublicFooter` (all 11 services + non-linked planned policies), and native-scroll `BackToTop`.
- **Touch Targets & Semantics:** Form inputs and primary buttons meet `min-h-[44px]` (`min-h-[40px] sm:min-h-[38px]` for compact secondary buttons); drawer/modal/toast icon triggers meet `44×44px`. Filter groups use `role="group"` + `aria-pressed` (no incomplete `role="tablist"`). Scrollable data tables expose `role="region"` + `tabIndex={0}` with keyboard-accessible `<button>` row actions.
- **Contrast Hygiene:** Removed failing `text-ivory/45` (`4.16:1`) on obsidian across `AdminLoginPage` and `PortfolioPage`, elevating supporting dark labels to `text-ivory/65`+. Decorative breadcrumb separators use `text-ivory/60`.
- **Motion & Scope Limit (`F02.R1`):** Foundational CSS color/opacity/transform transitions (`150ms`–`200ms`; `.animate-editorial-marquee`, `.nav-panel-enter`, `.nav-overlay-enter`) strictly honor `@media (prefers-reduced-motion: reduce)`. GSAP, ScrollTrigger, Lenis, Motion, preloader, custom cursor, magnetic buttons, scroll progress indicator, and parallax belong to **`F02.R2`** and are **not installed or implemented**.

## 8. Pending Official Brand Assets

Pending owner receipt before publication (tracked in `docs/approval-and-decisions.md`): official SVG logo, verified founder portrait & biography, confirmation of `8 years of experience`, authorized local `DM Serif Display` & `DM Sans` font binaries, verified email/phone/address/hours, YouTube/Facebook/Google Business URLs, genuine portfolio/BTS media, real client reviews, and official packages/GST pricing.
