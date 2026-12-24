# Test Plan & Verification Matrix — Imagen Stories (`v0.1` / Phase F01)

## Status Labels Used

- `Verified` — Executed and passed in this environment with recorded exit code.
- `Implemented (browser unverified)` — Implemented in code; requires an interactive browser / human visual check.
- `Planned` — Deferred to a future phase (`F02–P36`).
- `Not run` — Not executed (reason explicitly stated).

## 1. Automated & Static Verification Results (F01 Final Targeted Closure)

| Check                                                 | Exact Command / Method                                                      | Result                                                                          | Status   |
| ----------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | -------- |
| Reproducible regression suite (33 tests)              | `bun run test` (`node --import tsx --test tests/f01-c2-regression.test.ts`) | `33/33 passed, 0 failed` (confirmed in final closure run — see F01 report)      | Verified |
| Strict TypeScript type check (`"strict": true`)       | `bun run typecheck` (`tsc --noEmit`)                                        | 0 errors                                                                        | Verified |
| ESLint flat config                                    | `bun run lint` (`eslint .`)                                                 | 0 errors, 1 non-blocking warning (`Toast.tsx` react-refresh)                    | Verified |
| Prettier format check                                 | `bun run format:check` (`prettier --check .`)                               | All matched files use Prettier code style (verbatim specs ignored)              | Verified |
| Frozen Bun lockfile check                             | `bun install --frozen-lockfile`                                             | Exit 0, single lockfile `bun.lock`                                              | Verified |
| Production build                                      | `bun run build` (`vite build`)                                              | Exit 0 (`dist/` generated; no `Paste_December_21` spec files copied to `dist/`) | Verified |
| Interactive E2E / Playwright / visual viewport checks | No headless browser available in this container                             | Requires manual browser QA                                                      | Not run  |

## 2. Automated Assertions in `tests/f01-c2-regression.test.ts` (`node:test`, 33 checks)

1. Exactly 11 unique photography services (`id` & `slug`).
2. Exactly 14 approved user roles.
3. Correct `30 / 40 / 30` payment milestone configuration (sums to `100%`).
4. Repository `list`, `getById`, and missing-record `NOT_FOUND` handling.
5. Valid fictional owner login creates **memory-only** demo session (`persisted: false`, nothing written to `DEMO_SESSION_STORAGE_KEY`).
6. Fictional enquiry create, update, and delete operations (verifying `persisted: true`).
7. Scoped demo reset preserves unrelated `localStorage` keys (requiring owner role + `{ confirmed: true }`).
8. Corrupted JSON safely restores fictional seed data with warning.
9. Invalid/unknown collection handling (incl. `__proto__`, `constructor`, `toString`) returns `VALIDATION_ERROR`.
10. Inherited prototype role identifiers (`constructor`, `__proto__`, `toString`, `valueOf`, `hasOwnProperty`) rejected safely.
11. Guest Gallery Viewer strictly isolated to assigned active gallery (read-only; blocked from client overview, deliverables, timeline, payments, admin, and writes; expired `galleryAccess` yields `[]`).
12. Invalid role switching rejected without mutating an active valid session.
13. Invalid enquiry customer/service relationship rejected.
14. Cross-customer project, favourite, editing task, booking, and notification modification prevented.
15. Non-fictional customer email (`gmail.com`) and mismatched name rejected.
16. Storage failure (`QuotaExceededError`) triggers honest `memoryOnlyMode`, `persisted: false`, and `storageWarning`.
17. Malformed same-version database (missing collection or broken FK) safely recovered with warning.
18. Legacy stored sessions (valid-looking, tampered, or corrupted) are **never restored** and are best-effort purged on boot.
19. Strict Customer A vs Customer B selector isolation across all private slices.
20. Promise-based `mockStudioService` supports deterministic latency and simulated errors.
21. Demo-mode safety configuration (`evaluateDemoSafetyConfig`) fails closed for non-demo values.
22. Fresh seed passes strict relational and fixture schema validation (`validateDatabaseSchema`).
23. Cross-owner relational mismatches rejected in schema and repository across galleries, bookings, projects, media assets, payment schedules, and client notifications.
24. Guest cannot view unassigned or mismatched-owner private media assets.
25. Unauthorized (`guest`, `customer`, `administrator`, no session) or unconfirmed `resetDemoData` rejected at store boundary.
26. Memory-only login & logout stay cleared even when `localStorage.removeItem` and `setItem` both throw; login never writes to `DEMO_SESSION_STORAGE_KEY`.
27. Unrestricted studio notes rejected in both `useImagenStore.updateProjectDetails` and `mockDbRepository.update`.
28. Invalid enquiry presets and mismatched canonical `serviceName` rejected at store and repository boundaries.
29. Accurate persistence-result reporting (`ok: true, persisted: false, storageWarning`) across project updates and demo resets under storage failure.
30. **Fresh Node runtime test:** Spawns a brand-new `node --import tsx` child process with pre-populated valid legacy `DEMO_SESSION_STORAGE_KEY` (blocking `removeItem` + `setItem` on that key) AND modified persisted fictional business data in `DEMO_DB_STORAGE_KEY`; verifies `session === null`, `sessionWarning` is set, and fictional business records remain intact.
31. **Route registry & explicit legacy aliases:** Every entry in `PLANNED_ROUTE_REGISTRY` carries a valid `accessScope`; `LEGACY_ROUTE_ALIASES` has no wildcards; `AppRoutes.tsx` defines no `path="/studio/*"` wildcard route and explicitly maps all 5 `/studio*` aliases.
32. **Public asset cleanup & verbatim docs:** Verifies no `Paste_December_21` attachment remains under `public/`, and both verbatim copies in `docs/` match SHA-256 `d4638d992dde1749cf4e114f653be32db5d5c15ef6c34d7c1b6b8f72d5d7abfb`.
33. **Financial & timezone metadata:** Verifies `DEFAULT_STUDIO_TIMEZONE === 'Asia/Kolkata'` and `CURRENCY_CONVENTION` defines `INR` + `integer_paise` (`minorUnitsPerMajor: 100`).

## 3. Manual / Browser Routing & UX Checklist (`Implemented (browser unverified)`)

Verify manually after `bun run dev`:

- [ ] All public routes render cleanly: `/`, `/services`, `/services/wedding-photography`, `/services/drone-photography`, `/portfolio`, `/stories`, `/films`, `/packages`, `/booking`, `/about`, `/contact`.
- [ ] Explicit legacy redirects work: `/inquire` → `/booking`, `/studio` → `/admin`, `/studio/login` → `/admin/login`, `/studio/bookings` → `/admin/bookings`, `/studio/clients` → `/admin/clients`, `/studio/deliveries` → `/admin/deliveries`.
- [ ] Unknown paths (including `/studio/unknown-path`) and invalid service slugs render `NotFoundPage` (404) — **no** wildcard redirect to `/admin`.
- [ ] Direct access to `/client` and `/admin` without a session redirects to login.
- [ ] Page refresh clears the memory-only demo identity session (returns to login) while preserving fictional business record changes stored in `imagen_stories_demo_db_v1`.
- [ ] Signing in as `Demo Guest Viewer` lands directly on `/client/gallery` (read-only); navigating to `/client`, `/client/deliverables`, `/client/timeline`, or `/admin` shows `AccessDeniedPage`.
- [ ] Switching between `Demo Customer A` and `Demo Customer B` shows strictly isolated Overview, Gallery, Deliverables, and Timeline records and resets lightbox/filter state.
- [ ] Selecting `Simulate Access Denied (Guard Test)` shows `AccessDeniedPage` without mutating the underlying valid session.
- [ ] Updating a project note or editing task stage in Studio Manager reflects live in the owning Customer's Client Lounge view.
- [ ] Keyboard Tab focus reaches the `Skip to main content` link in `PublicLayout` and jumps to `#main-content`.

## 4. Responsive Viewport Matrix (`Implemented (browser unverified)`)

Target widths per Master Specification Section B8: `375px` mobile, `768px` tablet, `1440px` desktop (plus fluid `390px`, `430px`, `1024px`, `1920px`). Visual capture could **not** be executed because no headless browser is available in this environment.
