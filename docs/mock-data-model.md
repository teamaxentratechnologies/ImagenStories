# Mock Data Model — Imagen Stories (`v0.1` / Phase F01)

This document describes the centralized TypeScript mock database defined in `src/types/database.ts`, validated by `src/services/mock/dbValidation.ts`, seeded by `src/data/mockDatabaseSeed.ts`, queried via `src/store/selectors.ts`, and persisted via `src/store/useImagenStore.ts`.

## Persistence & Storage Keys

Configured in `src/config/demoConfig.ts`:

- **Database key:** `imagen_stories_demo_db_v1` — persists fictional business records in `localStorage`.
- **Legacy session key:** `imagen_stories_demo_session_v1` — **never written or restored**. Demonstration identity sessions are **strictly memory-only** (reset on every page reload / fresh runtime). On boot and logout, `purgeLegacyStoredSession()` ignores any legacy entry and performs best-effort removal (with `null` overwrite fallback), surfacing an honest `sessionWarning` if storage rejects cleanup.
- **Schema version:** `1`

All reads/writes pass through `src/utils/safeStorage.ts`, returning structured `{ ok, code, error }` results (`UNAVAILABLE`, `CORRUPTED`, `QUOTA`). On corrupted JSON, outdated schema version, missing collections, duplicate IDs, non-demo records, or broken foreign keys on the same `schemaVersion`, `loadInitialDb()` restores a fresh fictional seed and sets `storageWarning` (and `memoryOnlyMode: true` if writing fails).

**Scoped Reset Rule:** `resetDemoData({ confirmed: true })` requires an active session holding `admin.demo.reset` (`super_admin_owner`) and explicit confirmation. It removes and re-seeds only `imagen_stories_demo_db_v1`, never calls `localStorage.clear()`, and never alters unrelated keys.

**Persistence Result Envelope:** Mutations return `ApiResult<T>` with `persisted?: boolean` and `storageWarning?: string` so the UI distinguishes persisted writes, temporary in-memory updates, and rejected/failed operations accurately. Memory-only session logins/logouts always return `persisted: false` without forcing `memoryOnlyMode` on business records.

## Financial & Timezone Conventions (`Master Project Specification v1.0`, Section B5)

Defined as config metadata in `src/config/demoConfig.ts`:

- **Currency (`CURRENCY_CONVENTION`):** Indian Rupee (**`INR`**, symbol `₹`). Canonical production / Stage-2 storage uses **integer paise** (`minorUnitsPerMajor: 100`, zero floating-point arithmetic; formatted only at display time).
  - **Honest Phase F01 note:** Illustrative seed fields suffixed `*Inr` (e.g., `totalAmountInr`, `amountInr`) hold whole-rupee demo integers strictly for UI preview and **must** be migrated to integer-paise fields before any live quotation, invoicing, or payment gateway integration (`F11` / `B25`).
- **Default payment split (`DEFAULT_PAYMENT_SCHEDULE_CONFIG`):** `30%` Booking Advance / `40%` Second Milestone (Pre-Event) / `30%` Final Delivery Balance (configuration metadata only; no payment processing is active in Phase F01).
- **Studio timezone (`DEFAULT_STUDIO_TIMEZONE`):** **`Asia/Kolkata`** (IST, UTC+05:30), **configurable** per destination shoot/event. Date-time instants are stored as ISO 8601 UTC strings (`createdAt`, `updatedAt`, `startedAt`, `expiresAt`); future scheduling/calendar phases (`F07` / `F10` / `B23`) must store event-local IANA timezone identifiers alongside UTC instants for destination weddings and international shoots.

## Live Integration Flags (`LIVE_INTEGRATIONS_CONFIG`)

All flags are locked to `false` in Phase F01 (`evaluateDemoSafetyConfig()` fails closed if any flag becomes `true` or `VITE_DEMO_MODE` is explicitly non-`"true"`):

- `liveDatabase`: `false`
- `liveAuthentication`: `false`
- `livePayments`: `false`
- `liveCloudStorage`: `false`
- `liveExternalAI`: `false`
- `liveMessaging`: `false`

## Common Base Fields (`BaseRecord`)

Every database collection record extends:

- `id: string` (unique non-empty identifier)
- `createdAt: string` (ISO 8601 timestamp)
- `updatedAt: string` (ISO 8601 timestamp)
- `isDemoData: true`

## Domain Model Groups (`MockDatabaseSchema` — 40 Collections)

1. **Identity & Access:** `users`, `customerProfiles`, `staffProfiles`
2. **Business Catalogue** _(linked to 11-service catalogue without duplication)_: `packages`, `additionalServices`, `portfolioItems`, `stories`, `films`
3. **Business Operations:** `enquiries`, `quotations`, `bookings`, `availabilitySlots`, `projects`, `shoots`, `teamAssignments`, `editingTasks`
4. **Media & Delivery:** `mediaAssets`, `galleries`, `albums`, `favouritePhotos`, `photoSelections`, `galleryAccess`
5. **Finance (Configuration & Fictional References Only):** `paymentSchedules`, `paymentTransactions`, `invoices`, `receipts`, `refunds`, `expenses` _(uses **30% / 40% / 30%** default split; no real payments)_
6. **Communication:** `notifications`, `messageTemplates`, `communicationHistory`, `supportRequests`
7. **Marketing & AI (Metadata Only — Disabled):** `campaigns`, `analyticsEvents`, `aiRequests`, `aiResponses`, `aiApprovalRequests`
8. **Administration:** `businessSettings`, `activityLogs`, `demoDataConfig`

## Validation & Service Facade

- **`src/config/demoFixtures.ts`**: Centralized synthetic presets (`SYNTHETIC_ENQUIRY_DATES`, `SYNTHETIC_ENQUIRY_VENUES`, `SYNTHETIC_ENQUIRY_NOTES`, `SYNTHETIC_STUDIO_PROJECT_NOTES`, `FIXTURE_CUSTOMERS`) and validators (`getCanonicalServiceName`, `isAllowedEnquiry*`, `isAllowedStudioNote`).
- **`src/services/mock/dbValidation.ts`**: Validates all 40 required collections, cross-customer relational `ownerCustomerId` consistency across operations/media/finance/notifications, `.local` synthetic emails, seeded customer name/email alignment, canonical service names, synthetic enquiry/studio-note presets, status allowlists, progress ranges (0–100), and collision-resistant IDs/reference codes. (Session validation on boot is no longer used because identity sessions are strictly memory-only.)
- **`src/services/mock/mockDbRepository.ts`**: Synchronous CRUD adapter enforcing collection allowlists (`isValidCollectionName`), cross-customer ownership checks, and preset domain rules on both `create` and `update`.
- **`src/services/mock/mockStudioService.ts`**: Typed Promise-based facade wrapping `mockDbRepository` with optional deterministic `latencyMs` and `simulateError`.

## Relationship & Isolation Example (Seeded Data)

- **Customer A (`usr-cust-a`)** owns `enq-a-01` → `qt-a-01` → `bk-a-01` → `prj-a-01` → `sh-a-01/02`, `et-a-01/02`, `gal-a-01` (`ast-a-01..03`), `alb-a-01`, `ps-a-01` (30/40/30 of `₹5,00,000` whole-rupee preview), `tx-a-01`, `inv-a-01`, and `ntf-a-01`.
- **Customer B (`usr-cust-b`)** owns `enq-b-01` → `bk-b-01` → `prj-b-01` → `sh-b-01`, `et-b-01`, `gal-b-01` (`ast-b-01..02`), `alb-b-01`, `ps-b-01` (30/40/30 of `₹1,20,000` whole-rupee preview), and `ntf-b-01`.
- **Guest Viewer (`usr-guest-01`)** holds a read-only `galleryAccess` record (`gacc-02`) pointing strictly to `gal-a-01`.

## All Client & Studio Views Wired to Store Selectors (`F01.C2`)

`ClientOverviewPage`, `ClientGalleryPage`, `ClientDeliverablesPage`, `ClientTimelinePage`, `StudioOverviewPage`, `StudioBookingsPage`, `StudioClientsPage`, and `StudioDeliveriesPage` all read exclusively from `src/store/selectors.ts` / `useImagenStore` — zero disconnected static customer arrays remain in any page component.
