/**
 * Phase F01 Final Targeted Closure — Automated Regression Suite (node:test)
 *
 * Run with:
 *   node --import tsx --test tests/f01-c2-regression.test.ts
 *   (or `bun run test` / `npm test`)
 *
 * Uses an in-memory mock localStorage bound to BOTH globalThis.localStorage and
 * globalThis.window so safeStorage.ts and useImagenStore.ts execute deterministically
 * in Node.js without any browser or network dependencies.
 */

import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, test } from 'node:test';

type MockStorageMode = 'normal' | 'quota_on_set' | 'remove_throws' | 'remove_and_set_throw';

class InMemoryStorage {
  private map = new Map<string, string>();
  public mode: MockStorageMode = 'normal';

  get length() {
    return this.map.size;
  }

  clear() {
    this.map.clear();
  }

  getItem(key: string): string | null {
    return this.map.has(key) ? this.map.get(key)! : null;
  }

  key(index: number): string | null {
    return Array.from(this.map.keys())[index] ?? null;
  }

  removeItem(key: string) {
    if (this.mode === 'remove_throws' || this.mode === 'remove_and_set_throw') {
      throw new Error('Simulated storage removeItem failure');
    }
    this.map.delete(key);
  }

  setItem(key: string, value: string) {
    if (this.mode === 'quota_on_set' || this.mode === 'remove_and_set_throw') {
      const err = new Error('Simulated storage quota exceeded');
      err.name = 'QuotaExceededError';
      throw err;
    }
    this.map.set(key, String(value));
  }
}

const mockStorage = new InMemoryStorage();
(globalThis as Record<string, unknown>).localStorage = mockStorage;
(globalThis as Record<string, unknown>).window = { localStorage: mockStorage };

const [
  { PHOTOGRAPHY_SERVICES },
  {
    ROLE_REGISTRY,
    canAccessAdminPortal,
    canAccessClientGalleryRoute,
    canAccessClientPortal,
    isValidRoleId,
  },
  {
    CURRENCY_CONVENTION,
    DEFAULT_PAYMENT_SCHEDULE_CONFIG,
    DEFAULT_STUDIO_TIMEZONE,
    DEMO_DB_STORAGE_KEY,
    DEMO_SESSION_STORAGE_KEY,
    evaluateDemoSafetyConfig,
  },
  {
    SYNTHETIC_ENQUIRY_DATES,
    SYNTHETIC_ENQUIRY_NOTES,
    SYNTHETIC_ENQUIRY_VENUES,
    SYNTHETIC_STUDIO_PROJECT_NOTES,
  },
  { LEGACY_ROUTE_ALIASES, PLANNED_ROUTE_REGISTRY },
  { createSeedMockDatabase },
  { validateDatabaseSchema },
  { mockDbRepository },
  { mockStudioService },
  {
    selectScopedDeliverables,
    selectScopedEnquiries,
    selectScopedFavourites,
    selectScopedGalleries,
    selectScopedMediaAssets,
    selectScopedNotifications,
    selectScopedPaymentSchedules,
    selectScopedProjects,
    selectScopedTimeline,
    selectStudioClients,
    selectStudioDeliveries,
  },
  { useImagenStore },
] = await Promise.all([
  import('../src/data/servicesCatalogue'),
  import('../src/config/roles'),
  import('../src/config/demoConfig'),
  import('../src/config/demoFixtures'),
  import('../src/config/routes'),
  import('../src/data/mockDatabaseSeed'),
  import('../src/services/mock/dbValidation'),
  import('../src/services/mock/mockDbRepository'),
  import('../src/services/mock/mockStudioService'),
  import('../src/store/selectors'),
  import('../src/store/useImagenStore'),
]);

beforeEach(() => {
  mockStorage.mode = 'normal';
  mockStorage.clear();
  useImagenStore.getState().rehydrateFromStorageForTest();
});

/* ---- 8 Preserved Baseline Checks ---- */

test('[01] Exactly 11 unique photography services', () => {
  assert.equal(PHOTOGRAPHY_SERVICES.length, 11);
  const ids = new Set(PHOTOGRAPHY_SERVICES.map((s) => s.id));
  const slugs = new Set(PHOTOGRAPHY_SERVICES.map((s) => s.slug));
  assert.equal(ids.size, 11);
  assert.equal(slugs.size, 11);
});

test('[02] Exactly 14 approved user roles', () => {
  assert.equal(ROLE_REGISTRY.length, 14);
  const ids = new Set(ROLE_REGISTRY.map((r) => r.id));
  assert.equal(ids.size, 14);
});

test('[03] Correct 30 / 40 / 30 payment milestone configuration', () => {
  const pcts = DEFAULT_PAYMENT_SCHEDULE_CONFIG.milestones.map((m) => m.percentage);
  assert.deepEqual(pcts, [30, 40, 30]);
  const total = pcts.reduce((a, b) => a + b, 0);
  assert.equal(total, 100);
});

test('[04] Repository list, getById, and missing-record NOT_FOUND handling', () => {
  const db = createSeedMockDatabase();
  const listRes = mockDbRepository.list(db, 'projects');
  assert.equal(listRes.ok, true);
  assert.equal(listRes.data?.length, 2);

  const foundRes = mockDbRepository.getById(db, 'projects', 'prj-a-01');
  assert.equal(foundRes.ok, true);
  assert.equal(foundRes.data?.ownerCustomerId, 'usr-cust-a');

  const missRes = mockDbRepository.getById(db, 'projects', 'prj-missing-999');
  assert.equal(missRes.ok, false);
  assert.equal(missRes.errorCode, 'NOT_FOUND');
});

test('[05] Valid fictional owner login creates memory-only demo session', () => {
  const res = useImagenStore.getState().loginAsUserId('usr-owner-01');
  assert.equal(res.ok, true);
  assert.equal(res.persisted, false);
  assert.equal(res.data?.roleId, 'super_admin_owner');
  assert.equal(res.data?.isDemoSession, true);
  assert.equal(useImagenStore.getState().session?.userId, 'usr-owner-01');
  assert.equal(mockStorage.getItem(DEMO_SESSION_STORAGE_KEY), null);
});

test('[06] Fictional enquiry create, update, and delete operations', () => {
  const store = useImagenStore.getState();
  assert.equal(store.loginAsUserId('usr-owner-01').ok, true);

  const created = store.createEnquiry({
    ownerCustomerId: 'usr-cust-a',
    customerName: 'Demo Customer A (Fictional)',
    customerEmail: 'customer.a@example.local',
    serviceId: PHOTOGRAPHY_SERVICES[0].id,
    serviceName: PHOTOGRAPHY_SERVICES[0].name,
    preferredDate: SYNTHETIC_ENQUIRY_DATES[0],
    venueLabel: SYNTHETIC_ENQUIRY_VENUES[0],
    notes: SYNTHETIC_ENQUIRY_NOTES[0],
  });
  assert.equal(created.ok, true);
  assert.equal(created.persisted, true);
  assert.ok(created.data?.id);

  const updated = useImagenStore.getState().updateEnquiryStatus(created.data!.id, 'quoted');
  assert.equal(updated.ok, true);
  assert.equal(updated.persisted, true);
  assert.equal(updated.data?.status, 'quoted');

  const deleted = useImagenStore.getState().deleteEnquiry(created.data!.id);
  assert.equal(deleted.ok, true);
  assert.equal(deleted.persisted, true);
  assert.equal(
    useImagenStore.getState().db.enquiries.some((e) => e.id === created.data!.id),
    false
  );
});

test('[07] Scoped demo reset preserves unrelated localStorage keys', () => {
  mockStorage.setItem('unrelated_app_key', 'preserve_me_123');
  const store = useImagenStore.getState();
  store.loginAsUserId('usr-owner-01');
  const created = store.createEnquiry({
    ownerCustomerId: 'usr-cust-a',
    customerName: 'Demo Customer A (Fictional)',
    customerEmail: 'customer.a@example.local',
    serviceId: PHOTOGRAPHY_SERVICES[0].id,
    serviceName: PHOTOGRAPHY_SERVICES[0].name,
    preferredDate: SYNTHETIC_ENQUIRY_DATES[1],
    venueLabel: SYNTHETIC_ENQUIRY_VENUES[1],
    notes: SYNTHETIC_ENQUIRY_NOTES[1],
  });
  assert.equal(created.ok, true);

  const resetRes = useImagenStore.getState().resetDemoData({ confirmed: true });
  assert.equal(resetRes.ok, true);
  assert.equal(resetRes.persisted, true);
  assert.equal(mockStorage.getItem('unrelated_app_key'), 'preserve_me_123');
  assert.equal(
    useImagenStore.getState().db.enquiries.some((e) => e.id === created.data!.id),
    false
  );
});

test('[08] Corrupted JSON in localStorage safely restores fictional seed data', () => {
  mockStorage.setItem(DEMO_DB_STORAGE_KEY, '{corrupted:json!!!');
  useImagenStore.getState().rehydrateFromStorageForTest();
  const state = useImagenStore.getState();
  assert.equal(state.db.projects.length, 2);
  assert.ok(state.storageWarning && state.storageWarning.length > 0);
});

/* ---- 10 Previously Failed Audit Checks ---- */

test('[09] Invalid/unknown collection handling returns controlled error', () => {
  const db = createSeedMockDatabase();
  for (const badCol of ['nonexistent', '__proto__', 'constructor', 'toString']) {
    const res = mockDbRepository.list(db, badCol as never);
    assert.equal(res.ok, false, `Expected failure for collection "${badCol}"`);
    assert.equal(res.errorCode, 'VALIDATION_ERROR');
  }
});

test('[10] Inherited prototype role identifiers rejected safely', () => {
  for (const badRole of ['constructor', '__proto__', 'toString', 'valueOf', 'hasOwnProperty', '']) {
    assert.equal(isValidRoleId(badRole), false, `Expected false for role "${badRole}"`);
    assert.equal(canAccessAdminPortal(badRole), false);
    assert.equal(canAccessClientPortal(badRole), false);
    assert.equal(canAccessClientGalleryRoute(badRole), false);
  }
});

test('[11] Guest Gallery Viewer strictly isolated to assigned active gallery (read-only)', () => {
  assert.equal(canAccessClientPortal('guest_gallery_viewer'), false);
  assert.equal(canAccessClientGalleryRoute('guest_gallery_viewer'), true);
  assert.equal(canAccessAdminPortal('guest_gallery_viewer'), false);

  const store = useImagenStore.getState();
  assert.equal(store.loginAsUserId('usr-guest-01').ok, true);
  const { db, session } = useImagenStore.getState();

  const galleries = selectScopedGalleries(db, session);
  assert.deepEqual(
    galleries.map((g) => g.id),
    ['gal-a-01']
  );
  const assets = selectScopedMediaAssets(db, session);
  assert.ok(assets.length > 0);
  assert.ok(assets.every((a) => a.projectId === 'prj-a-01'));

  assert.equal(selectScopedProjects(db, session).length, 0);
  assert.equal(selectScopedEnquiries(db, session).length, 0);
  assert.equal(selectScopedPaymentSchedules(db, session).length, 0);
  assert.equal(selectScopedFavourites(db, session).length, 0);
  assert.equal(selectScopedNotifications(db, session).length, 0);
  assert.equal(selectScopedTimeline(db, session).length, 0);
  assert.deepEqual(selectScopedDeliverables(db, session), {
    galleries: [],
    albums: [],
    editingTasks: [],
  });
  assert.equal(selectStudioClients(db, session).length, 0);
  assert.equal(selectStudioDeliveries(db, session).length, 0);

  assert.equal(store.toggleFavouritePhoto('gal-a-01', 'ast-a-01').errorCode, 'UNAUTHORIZED');
  assert.equal(store.markNotificationRead('ntf-a-01').errorCode, 'UNAUTHORIZED');
  assert.equal(
    store.createEnquiry({
      ownerCustomerId: 'usr-cust-a',
      customerName: 'Demo Customer A (Fictional)',
      customerEmail: 'customer.a@example.local',
      serviceId: PHOTOGRAPHY_SERVICES[0].id,
      serviceName: PHOTOGRAPHY_SERVICES[0].name,
      preferredDate: SYNTHETIC_ENQUIRY_DATES[0],
      venueLabel: SYNTHETIC_ENQUIRY_VENUES[0],
      notes: SYNTHETIC_ENQUIRY_NOTES[0],
    }).errorCode,
    'UNAUTHORIZED'
  );

  const expiredDb = createSeedMockDatabase();
  expiredDb.galleryAccess = expiredDb.galleryAccess.map((acc) =>
    acc.userId === 'usr-guest-01' ? { ...acc, expiresAt: '2020-01-01T00:00:00.000Z' } : acc
  );
  assert.equal(selectScopedGalleries(expiredDb, session).length, 0);
});

test('[12] Invalid role switching rejected without mutating valid active session', () => {
  const store = useImagenStore.getState();
  assert.equal(store.loginAsUserId('usr-cust-a').ok, true);

  const res1 = store.switchDemoRole('invalid_demo_role');
  assert.equal(res1.ok, false);
  assert.equal(res1.errorCode, 'VALIDATION_ERROR');

  const res2 = store.switchDemoRole('constructor');
  assert.equal(res2.ok, false);
  assert.equal(res2.errorCode, 'VALIDATION_ERROR');

  const active = useImagenStore.getState().session;
  assert.equal(active?.userId, 'usr-cust-a');
  assert.equal(active?.roleId, 'customer');
});

test('[13] Invalid enquiry customer/service relationship rejected', () => {
  const store = useImagenStore.getState();
  assert.equal(store.loginAsUserId('usr-owner-01').ok, true);

  const badOwner = store.createEnquiry({
    ownerCustomerId: 'usr-does-not-exist',
    customerName: 'Demo Customer A (Fictional)',
    customerEmail: 'customer.a@example.local',
    serviceId: PHOTOGRAPHY_SERVICES[0].id,
    serviceName: PHOTOGRAPHY_SERVICES[0].name,
    preferredDate: SYNTHETIC_ENQUIRY_DATES[0],
    venueLabel: SYNTHETIC_ENQUIRY_VENUES[0],
    notes: SYNTHETIC_ENQUIRY_NOTES[0],
  });
  assert.equal(badOwner.ok, false);
  assert.equal(badOwner.errorCode, 'VALIDATION_ERROR');

  const badService = store.createEnquiry({
    ownerCustomerId: 'usr-cust-a',
    customerName: 'Demo Customer A (Fictional)',
    customerEmail: 'customer.a@example.local',
    serviceId: 'srv-999',
    serviceName: 'Invented Service',
    preferredDate: SYNTHETIC_ENQUIRY_DATES[0],
    venueLabel: SYNTHETIC_ENQUIRY_VENUES[0],
    notes: SYNTHETIC_ENQUIRY_NOTES[0],
  });
  assert.equal(badService.ok, false);
  assert.equal(badService.errorCode, 'VALIDATION_ERROR');
});

test('[14] Cross-customer project, favourite, and notification modification prevented', () => {
  const store = useImagenStore.getState();
  assert.equal(store.loginAsUserId('usr-cust-a').ok, true);

  assert.equal(
    store.updateProjectDetails('prj-b-01', { sharedStudioNote: 'tampered' }).errorCode,
    'UNAUTHORIZED'
  );
  assert.equal(
    store.updateProjectDetails('prj-a-01', { sharedStudioNote: 'tampered' }).errorCode,
    'UNAUTHORIZED'
  );
  assert.equal(store.toggleFavouritePhoto('gal-b-01', 'ast-b-01').errorCode, 'UNAUTHORIZED');
  assert.equal(store.markNotificationRead('ntf-b-01').errorCode, 'UNAUTHORIZED');
  assert.equal(store.updateEditingTaskStage('et-b-01', 'ready').errorCode, 'UNAUTHORIZED');
  assert.equal(store.updateBookingStatus('bk-b-01', 'cancelled').errorCode, 'UNAUTHORIZED');

  const favRes = store.toggleFavouritePhoto('gal-a-01', 'ast-a-01');
  assert.equal(favRes.ok, true);
  assert.equal(favRes.data, true);
});

test('[15] Non-fictional customer email and mismatched name rejected', () => {
  const store = useImagenStore.getState();
  assert.equal(store.loginAsUserId('usr-owner-01').ok, true);

  const badEmail = store.createEnquiry({
    ownerCustomerId: 'usr-cust-a',
    customerName: 'Demo Customer A (Fictional)',
    customerEmail: 'real.person@gmail.com',
    serviceId: PHOTOGRAPHY_SERVICES[0].id,
    serviceName: PHOTOGRAPHY_SERVICES[0].name,
    preferredDate: SYNTHETIC_ENQUIRY_DATES[0],
    venueLabel: SYNTHETIC_ENQUIRY_VENUES[0],
    notes: SYNTHETIC_ENQUIRY_NOTES[0],
  });
  assert.equal(badEmail.ok, false);
  assert.equal(badEmail.errorCode, 'VALIDATION_ERROR');

  const mismatchName = store.createEnquiry({
    ownerCustomerId: 'usr-cust-a',
    customerName: 'Some Real Name',
    customerEmail: 'customer.a@example.local',
    serviceId: PHOTOGRAPHY_SERVICES[0].id,
    serviceName: PHOTOGRAPHY_SERVICES[0].name,
    preferredDate: SYNTHETIC_ENQUIRY_DATES[0],
    venueLabel: SYNTHETIC_ENQUIRY_VENUES[0],
    notes: SYNTHETIC_ENQUIRY_NOTES[0],
  });
  assert.equal(mismatchName.ok, false);
  assert.equal(mismatchName.errorCode, 'VALIDATION_ERROR');
});

test('[16] Storage failure triggers honest memoryOnlyMode and storageWarning', () => {
  useImagenStore.getState().loginAsUserId('usr-owner-01');
  mockStorage.mode = 'quota_on_set';
  const created = useImagenStore.getState().createEnquiry({
    ownerCustomerId: 'usr-cust-a',
    customerName: 'Demo Customer A (Fictional)',
    customerEmail: 'customer.a@example.local',
    serviceId: PHOTOGRAPHY_SERVICES[0].id,
    serviceName: PHOTOGRAPHY_SERVICES[0].name,
    preferredDate: SYNTHETIC_ENQUIRY_DATES[2],
    venueLabel: SYNTHETIC_ENQUIRY_VENUES[2],
    notes: SYNTHETIC_ENQUIRY_NOTES[2],
  });
  assert.equal(created.ok, true);
  assert.equal(created.persisted, false);
  assert.ok(created.storageWarning && created.storageWarning.length > 0);
  const after = useImagenStore.getState();
  assert.equal(after.memoryOnlyMode, true);
  assert.ok(after.storageWarning && after.storageWarning.length > 0);
});

test('[17] Malformed same-version database safely recovered with warning', () => {
  const broken = createSeedMockDatabase() as unknown as Record<string, unknown>;
  delete broken.editingTasks;
  mockStorage.setItem(DEMO_DB_STORAGE_KEY, JSON.stringify(broken));
  useImagenStore.getState().rehydrateFromStorageForTest();
  const state = useImagenStore.getState();
  assert.ok(Array.isArray(state.db.editingTasks));
  assert.ok(state.db.editingTasks.length > 0);
  assert.ok(state.storageWarning && state.storageWarning.length > 0);

  const brokenFk = createSeedMockDatabase();
  brokenFk.projects[0].ownerCustomerId = 'missing-cust-999';
  mockStorage.setItem(DEMO_DB_STORAGE_KEY, JSON.stringify(brokenFk));
  useImagenStore.getState().rehydrateFromStorageForTest();
  const stateFk = useImagenStore.getState();
  assert.equal(stateFk.db.projects[0].ownerCustomerId, 'usr-cust-a');
  assert.ok(stateFk.storageWarning && stateFk.storageWarning.length > 0);
});

test('[18] Legacy stored sessions (valid or tampered) are never restored and are purged on boot', () => {
  // Valid-looking legacy owner session must NOT be restored
  mockStorage.setItem(
    DEMO_SESSION_STORAGE_KEY,
    JSON.stringify({
      sessionId: 'legacy-owner',
      userId: 'usr-owner-01',
      roleId: 'super_admin_owner',
      email: 'owner@example.local',
      displayName: 'Demo Studio Owner',
      startedAt: new Date().toISOString(),
      isDemoSession: true,
    })
  );
  useImagenStore.getState().rehydrateFromStorageForTest();
  assert.equal(useImagenStore.getState().session, null);
  assert.ok(useImagenStore.getState().sessionWarning);
  assert.equal(mockStorage.getItem(DEMO_SESSION_STORAGE_KEY), null);

  // Tampered legacy session must NOT be restored
  mockStorage.setItem(
    DEMO_SESSION_STORAGE_KEY,
    JSON.stringify({
      sessionId: 'tampered',
      userId: 'usr-cust-a',
      roleId: 'super_admin_owner',
      email: 'customer.a@example.local',
      displayName: 'Demo Customer A (Fictional)',
      startedAt: new Date().toISOString(),
      isDemoSession: false,
    })
  );
  useImagenStore.getState().rehydrateFromStorageForTest();
  assert.equal(useImagenStore.getState().session, null);
  assert.ok(useImagenStore.getState().sessionWarning);
  assert.equal(mockStorage.getItem(DEMO_SESSION_STORAGE_KEY), null);

  // Corrupted legacy JSON must NOT be restored and is purged
  mockStorage.setItem(DEMO_SESSION_STORAGE_KEY, '{corrupt');
  useImagenStore.getState().rehydrateFromStorageForTest();
  assert.equal(useImagenStore.getState().session, null);
  assert.ok(useImagenStore.getState().sessionWarning);
  assert.equal(mockStorage.getItem(DEMO_SESSION_STORAGE_KEY), null);
});

/* ---- Additional F01.C2 Verification: A vs B Isolation & Promise Facade ---- */

test('[19] Strict Customer A vs Customer B selector isolation across all private slices', () => {
  const store = useImagenStore.getState();
  store.loginAsUserId('usr-cust-a');
  const sessA = useImagenStore.getState().session;
  const db = useImagenStore.getState().db;
  assert.ok(selectScopedProjects(db, sessA).every((p) => p.ownerCustomerId === 'usr-cust-a'));
  assert.ok(selectScopedGalleries(db, sessA).every((g) => g.ownerCustomerId === 'usr-cust-a'));
  assert.ok(selectScopedMediaAssets(db, sessA).every((m) => m.ownerCustomerId === 'usr-cust-a'));
  assert.ok(selectScopedTimeline(db, sessA).every((s) => s.ownerCustomerId === 'usr-cust-a'));
  assert.ok(selectScopedNotifications(db, sessA).every((n) => n.recipientUserId === 'usr-cust-a'));
  const delA = selectScopedDeliverables(db, sessA);
  assert.ok(delA.albums.every((a) => a.ownerCustomerId === 'usr-cust-a'));
  assert.ok(delA.editingTasks.every((t) => t.ownerCustomerId === 'usr-cust-a'));

  store.loginAsUserId('usr-cust-b');
  const sessB = useImagenStore.getState().session;
  assert.ok(selectScopedProjects(db, sessB).every((p) => p.ownerCustomerId === 'usr-cust-b'));
  assert.ok(selectScopedGalleries(db, sessB).every((g) => g.ownerCustomerId === 'usr-cust-b'));
  assert.ok(selectScopedMediaAssets(db, sessB).every((m) => m.ownerCustomerId === 'usr-cust-b'));
  assert.ok(selectScopedTimeline(db, sessB).every((s) => s.ownerCustomerId === 'usr-cust-b'));
  assert.ok(selectScopedNotifications(db, sessB).every((n) => n.recipientUserId === 'usr-cust-b'));
  const delB = selectScopedDeliverables(db, sessB);
  assert.ok(delB.albums.every((a) => a.ownerCustomerId === 'usr-cust-b'));
  assert.ok(delB.editingTasks.every((t) => t.ownerCustomerId === 'usr-cust-b'));
});

test('[20] Promise-based mockStudioService supports deterministic latency and simulated errors', async () => {
  const db = createSeedMockDatabase();
  const start = Date.now();
  const okRes = await mockStudioService.list(db, 'projects', { latencyMs: 15 });
  const elapsed = Date.now() - start;
  assert.equal(okRes.ok, true);
  assert.equal(okRes.data?.length, 2);
  assert.ok(elapsed >= 10, `Expected simulated delay >=10ms, got ${elapsed}ms`);

  const errRes = await mockStudioService.list(db, 'projects', {
    simulateError: 'Injected failure for retry flow',
  });
  assert.equal(errRes.ok, false);
  assert.equal(errRes.errorCode, 'SIMULATED_ERROR');
});

/* ---- F01.C3R2 Independent Audit Checks & Closure ---- */

test('[21] Demo-mode safety configuration fails closed for non-demo values', () => {
  assert.equal(evaluateDemoSafetyConfig('true').allowed, true);
  assert.equal(evaluateDemoSafetyConfig(undefined).allowed, true);
  assert.equal(evaluateDemoSafetyConfig(undefined).isDefaulted, true);
  assert.equal(evaluateDemoSafetyConfig('false').allowed, false);
  assert.equal(evaluateDemoSafetyConfig('production').allowed, false);
});

test('[22] Fresh seed passes strict relational and fixture schema validation', () => {
  const seed = createSeedMockDatabase();
  const result = validateDatabaseSchema(seed);
  assert.equal(result.valid, true, result.error);
});

test('[23] Cross-owner relational mismatches rejected in schema and repository', () => {
  const badGallery = createSeedMockDatabase();
  badGallery.galleries[0].ownerCustomerId = 'usr-cust-b';
  assert.equal(validateDatabaseSchema(badGallery).valid, false);

  const badBooking = createSeedMockDatabase();
  badBooking.bookings[0].ownerCustomerId = 'usr-cust-b';
  assert.equal(validateDatabaseSchema(badBooking).valid, false);

  const badProject = createSeedMockDatabase();
  badProject.projects[0].ownerCustomerId = 'usr-cust-b';
  assert.equal(validateDatabaseSchema(badProject).valid, false);

  const badAsset = createSeedMockDatabase();
  badAsset.mediaAssets[0].ownerCustomerId = 'usr-cust-b';
  assert.equal(validateDatabaseSchema(badAsset).valid, false);

  const badPayment = createSeedMockDatabase();
  badPayment.paymentSchedules[0].ownerCustomerId = 'usr-cust-b';
  assert.equal(validateDatabaseSchema(badPayment).valid, false);

  const badNotification = createSeedMockDatabase();
  badNotification.notifications[0].recipientUserId = 'usr-cust-b';
  assert.equal(validateDatabaseSchema(badNotification).valid, false);

  const seed = createSeedMockDatabase();
  assert.equal(
    mockDbRepository.update(seed, 'galleries', 'gal-a-01', { ownerCustomerId: 'usr-cust-b' })
      .errorCode,
    'VALIDATION_ERROR'
  );
  assert.equal(
    mockDbRepository.update(seed, 'mediaAssets', 'ast-a-01', { ownerCustomerId: 'usr-cust-b' })
      .errorCode,
    'VALIDATION_ERROR'
  );
  assert.equal(
    mockDbRepository.update(seed, 'paymentSchedules', 'ps-a-01', {
      ownerCustomerId: 'usr-cust-b',
    }).errorCode,
    'VALIDATION_ERROR'
  );
});

test('[24] Guest cannot view unassigned or mismatched-owner private media assets', () => {
  const store = useImagenStore.getState();
  assert.equal(store.loginAsUserId('usr-guest-01').ok, true);
  const session = useImagenStore.getState().session;

  const db = createSeedMockDatabase();
  db.mediaAssets.push({
    id: 'ast-unassigned',
    filename: 'UNASSIGNED_PRIVATE.jpg',
    mediaType: 'image',
    demoUrl: '/placeholder.jpg',
    altText: 'Unassigned asset',
    isPlaceholder: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isDemoData: true,
  });
  db.mediaAssets.push({
    id: 'ast-mismatch',
    projectId: 'prj-a-01',
    ownerCustomerId: 'usr-cust-b',
    filename: 'MISMATCH_OWNER.jpg',
    mediaType: 'image',
    demoUrl: '/placeholder.jpg',
    altText: 'Mismatched owner asset',
    isPlaceholder: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isDemoData: true,
  });

  const visibleIds = selectScopedMediaAssets(db, session).map((a) => a.id);
  assert.equal(visibleIds.includes('ast-unassigned'), false);
  assert.equal(visibleIds.includes('ast-mismatch'), false);
  assert.equal(visibleIds.includes('ast-a-01'), true);
});

test('[25] Unauthorized or unconfirmed resetDemoData is rejected at store boundary', () => {
  const store = useImagenStore.getState();

  store.logout();
  assert.equal(store.resetDemoData({ confirmed: true }).errorCode, 'UNAUTHORIZED');

  store.loginAsUserId('usr-guest-01');
  assert.equal(store.resetDemoData({ confirmed: true }).errorCode, 'UNAUTHORIZED');

  store.loginAsUserId('usr-cust-a');
  assert.equal(store.resetDemoData({ confirmed: true }).errorCode, 'UNAUTHORIZED');

  store.loginAsUserId('usr-staff-01');
  assert.equal(store.resetDemoData({ confirmed: true }).errorCode, 'UNAUTHORIZED');

  store.loginAsUserId('usr-owner-01');
  assert.equal(store.resetDemoData().errorCode, 'VALIDATION_ERROR');
  assert.equal(store.resetDemoData({ confirmed: false }).errorCode, 'VALIDATION_ERROR');

  const okReset = store.resetDemoData({ confirmed: true });
  assert.equal(okReset.ok, true);
  assert.equal(okReset.persisted, true);
});

test('[26] Memory-only login & logout stay cleared even when storage removeItem and setItem fail', () => {
  const store = useImagenStore.getState();
  const loginRes = store.loginAsUserId('usr-owner-01');
  assert.equal(loginRes.ok, true);
  assert.equal(loginRes.persisted, false);
  assert.equal(mockStorage.getItem(DEMO_SESSION_STORAGE_KEY), null);

  // Pre-seed a legacy session entry and simulate BOTH removeItem and setItem failing
  mockStorage.setItem(
    DEMO_SESSION_STORAGE_KEY,
    JSON.stringify({
      sessionId: 'stale-legacy-sess',
      userId: 'usr-owner-01',
      roleId: 'super_admin_owner',
      email: 'owner@example.local',
      displayName: 'Demo Studio Owner',
      startedAt: new Date().toISOString(),
      isDemoSession: true,
    })
  );
  mockStorage.mode = 'remove_and_set_throw';
  const out = store.logout();
  assert.equal(out.ok, true);
  assert.equal(out.persisted, false);
  assert.ok(out.storageWarning && out.storageWarning.length > 0);
  assert.equal(useImagenStore.getState().session, null);

  // Rehydration still never restores legacy session
  useImagenStore.getState().rehydrateFromStorageForTest();
  assert.equal(useImagenStore.getState().session, null);
  assert.ok(useImagenStore.getState().sessionWarning);

  // Fresh login succeeds cleanly without writing/overwriting the session storage key
  mockStorage.mode = 'normal';
  const beforeLoginRaw = mockStorage.getItem(DEMO_SESSION_STORAGE_KEY);
  assert.equal(store.loginAsUserId('usr-cust-a').ok, true);
  assert.equal(useImagenStore.getState().session?.userId, 'usr-cust-a');
  assert.equal(mockStorage.getItem(DEMO_SESSION_STORAGE_KEY), beforeLoginRaw);

  // Logout clears memory-only session and best-effort purges legacy key when storage works
  const cleanOut = store.logout();
  assert.equal(cleanOut.ok, true);
  assert.equal(cleanOut.persisted, false);
  assert.equal(cleanOut.storageWarning, undefined);
  assert.equal(mockStorage.getItem(DEMO_SESSION_STORAGE_KEY), null);
});

test('[27] Unrestricted studio notes rejected in store and repository', () => {
  const store = useImagenStore.getState();
  assert.equal(store.loginAsUserId('usr-owner-01').ok, true);

  const badStoreUpdate = store.updateProjectDetails('prj-a-01', {
    sharedStudioNote: 'Arbitrary free-text phone 9999999999',
  });
  assert.equal(badStoreUpdate.ok, false);
  assert.equal(badStoreUpdate.errorCode, 'VALIDATION_ERROR');

  const seed = createSeedMockDatabase();
  const badRepoUpdate = mockDbRepository.update(seed, 'projects', 'prj-a-01', {
    sharedStudioNote: 'Unapproved arbitrary note',
  });
  assert.equal(badRepoUpdate.ok, false);
  assert.equal(badRepoUpdate.errorCode, 'VALIDATION_ERROR');

  const validUpdate = store.updateProjectDetails('prj-a-01', {
    sharedStudioNote: SYNTHETIC_STUDIO_PROJECT_NOTES[2],
  });
  assert.equal(validUpdate.ok, true);
  assert.equal(validUpdate.persisted, true);
});

test('[28] Invalid enquiry presets and mismatched serviceName rejected', () => {
  const store = useImagenStore.getState();
  assert.equal(store.loginAsUserId('usr-owner-01').ok, true);

  const base = {
    ownerCustomerId: 'usr-cust-a',
    customerName: 'Demo Customer A (Fictional)',
    customerEmail: 'customer.a@example.local',
    serviceId: PHOTOGRAPHY_SERVICES[0].id,
    serviceName: PHOTOGRAPHY_SERVICES[0].name,
    preferredDate: SYNTHETIC_ENQUIRY_DATES[0],
    venueLabel: SYNTHETIC_ENQUIRY_VENUES[0],
    notes: SYNTHETIC_ENQUIRY_NOTES[0],
  };

  assert.equal(
    store.createEnquiry({ ...base, preferredDate: 'not-a-date' }).errorCode,
    'VALIDATION_ERROR'
  );
  assert.equal(
    store.createEnquiry({ ...base, venueLabel: 'Private Home Address' }).errorCode,
    'VALIDATION_ERROR'
  );
  assert.equal(
    store.createEnquiry({ ...base, notes: 'Free text note with personal info' }).errorCode,
    'VALIDATION_ERROR'
  );
  assert.equal(
    store.createEnquiry({ ...base, serviceName: 'Tampered Service Name' }).errorCode,
    'VALIDATION_ERROR'
  );

  const seed = createSeedMockDatabase();
  assert.equal(
    mockDbRepository.update(seed, 'enquiries', 'enq-a-01', { preferredDate: '1999-01-01' })
      .errorCode,
    'VALIDATION_ERROR'
  );
  assert.equal(
    mockDbRepository.update(seed, 'enquiries', 'enq-a-01', { serviceName: 'Wrong Name' }).errorCode,
    'VALIDATION_ERROR'
  );
});

test('[29] Accurate persistence-result reporting under storage failure', () => {
  const store = useImagenStore.getState();
  assert.equal(store.loginAsUserId('usr-owner-01').ok, true);
  mockStorage.mode = 'quota_on_set';

  const projRes = store.updateProjectDetails('prj-a-01', {
    sharedStudioNote: SYNTHETIC_STUDIO_PROJECT_NOTES[3],
  });
  assert.equal(projRes.ok, true);
  assert.equal(projRes.persisted, false);
  assert.ok(projRes.storageWarning);

  const resetRes = store.resetDemoData({ confirmed: true });
  assert.equal(resetRes.ok, true);
  assert.equal(resetRes.persisted, false);
  assert.ok(resetRes.storageWarning);
});

/* ---- F01 Final Targeted Closure Checks ---- */

test('[30] Fresh Node runtime never restores stale legacy session after failed logout while preserving fictional DB records', () => {
  const seededDb = createSeedMockDatabase();
  seededDb.projects[0].sharedStudioNote = SYNTHETIC_STUDIO_PROJECT_NOTES[2];
  const serializedDb = JSON.stringify(seededDb);
  const serializedLegacySession = JSON.stringify({
    sessionId: 'stale-owner-session-from-previous-runtime',
    userId: 'usr-owner-01',
    roleId: 'super_admin_owner',
    email: 'owner@example.local',
    displayName: 'Demo Studio Owner',
    startedAt: '2026-12-21T00:00:00.000Z',
    isDemoSession: true,
  });

  const probeScript = `
    import assert from 'node:assert/strict';
    const data = new Map([
      [${JSON.stringify(DEMO_DB_STORAGE_KEY)}, ${JSON.stringify(serializedDb)}],
      [${JSON.stringify(DEMO_SESSION_STORAGE_KEY)}, ${JSON.stringify(serializedLegacySession)}],
    ]);
    const failingStorage = {
      get length() { return data.size; },
      clear() { data.clear(); },
      getItem(k) { return data.has(k) ? data.get(k) : null; },
      key(i) { return Array.from(data.keys())[i] ?? null; },
      removeItem(k) {
        if (k === ${JSON.stringify(DEMO_SESSION_STORAGE_KEY)}) {
          throw new Error('Blocked removeItem on legacy session key');
        }
        data.delete(k);
      },
      setItem(k, v) {
        if (k === ${JSON.stringify(DEMO_SESSION_STORAGE_KEY)}) {
          throw new Error('Blocked setItem on legacy session key');
        }
        data.set(k, String(v));
      },
    };
    globalThis.localStorage = failingStorage;
    globalThis.window = { localStorage: failingStorage };

    const { useImagenStore } = await import('./src/store/useImagenStore.ts');
    const state = useImagenStore.getState();
    assert.equal(state.session, null, 'Legacy session MUST NOT restore in a fresh runtime');
    assert.ok(state.sessionWarning && state.sessionWarning.length > 0, 'Expected honest sessionWarning');
    assert.equal(
      state.db.projects[0].sharedStudioNote,
      ${JSON.stringify(SYNTHETIC_STUDIO_PROJECT_NOTES[2])},
      'Persisted fictional business records MUST remain intact'
    );
    // Verify a new login works in memory without attempting to write the session key
    const loginRes = state.loginAsUserId('usr-cust-a');
    assert.equal(loginRes.ok, true);
    assert.equal(loginRes.persisted, false);
    assert.equal(useImagenStore.getState().session?.userId, 'usr-cust-a');
    console.log('FRESH_RUNTIME_MEMORY_ONLY_OK');
  `;

  const output = execFileSync(
    process.execPath,
    ['--import', 'tsx', '--input-type=module', '-e', probeScript],
    {
      cwd: process.cwd(),
      encoding: 'utf8',
    }
  );
  assert.ok(output.includes('FRESH_RUNTIME_MEMORY_ONLY_OK'));
});

test('[31] Route registry includes accessScope metadata and no wildcard /studio/* redirect remains', () => {
  const validScopes = new Set([
    'public',
    'client_auth',
    'client_only',
    'client_or_guest_gallery',
    'admin_auth',
    'admin_staff',
  ]);
  for (const entry of PLANNED_ROUTE_REGISTRY) {
    assert.ok(
      validScopes.has(entry.accessScope),
      `Route "${entry.path}" missing valid accessScope`
    );
  }
  assert.ok(LEGACY_ROUTE_ALIASES.length >= 6);
  for (const alias of LEGACY_ROUTE_ALIASES) {
    assert.equal(alias.from.includes('*'), false, `Legacy alias "${alias.from}" uses wildcard`);
    assert.ok(validScopes.has(alias.accessScope));
  }
  const appRoutesSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/routes/AppRoutes.tsx'),
    'utf8'
  );
  assert.equal(
    appRoutesSrc.includes('path="/studio/*"'),
    false,
    'AppRoutes.tsx still defines a /studio/* wildcard route'
  );
  assert.ok(appRoutesSrc.includes('path="/studio"'));
  assert.ok(appRoutesSrc.includes('path="/studio/login"'));
  assert.ok(appRoutesSrc.includes('path="/studio/bookings"'));
  assert.ok(appRoutesSrc.includes('path="/studio/clients"'));
  assert.ok(appRoutesSrc.includes('path="/studio/deliveries"'));
});

test('[32] Duplicate master specification removed from public assets while verbatim docs copies match SHA-256', () => {
  const publicDir = path.join(process.cwd(), 'public');
  const walk = (dir: string): string[] =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? walk(full) : [full];
    });
  const publicFiles = walk(publicDir);
  assert.equal(
    publicFiles.some((f) => f.includes('Paste_December_21')),
    false,
    'Internal spec attachment must not remain under public/'
  );

  const hashFile = (rel: string) =>
    crypto
      .createHash('sha256')
      .update(fs.readFileSync(path.join(process.cwd(), rel)))
      .digest('hex');
  const expected = 'd4638d992dde1749cf4e114f653be32db5d5c15ef6c34d7c1b6b8f72d5d7abfb';
  assert.equal(hashFile('docs/master-project-specification.md'), expected);
  assert.equal(hashFile('docs/Imagen_Stories_Master_Project_Specification_v1.0.md'), expected);
});

test('[33] Studio timezone and INR integer-paise convention metadata match specification', () => {
  assert.equal(DEFAULT_STUDIO_TIMEZONE, 'Asia/Kolkata');
  assert.equal(CURRENCY_CONVENTION.code, 'INR');
  assert.equal(CURRENCY_CONVENTION.storageUnit, 'integer_paise');
  assert.equal(CURRENCY_CONVENTION.minorUnitsPerMajor, 100);
});

/* ---- F02.1 Premium Brand Identity & Design System Checks ---- */

function hexToRelativeLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  const rgb = [0, 2, 4].map((i) => parseInt(clean.slice(i, i + 2), 16) / 255);
  const lin = rgb.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

function contrastRatio(hexA: string, hexB: string): number {
  const l1 = hexToRelativeLuminance(hexA);
  const l2 = hexToRelativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

test('[34] Exact route registry counts match verified F01/F02.1 baseline (95 total, 21 active, 74 planned, 6 legacy)', () => {
  const activeCount = PLANNED_ROUTE_REGISTRY.filter((r) => r.status === 'active_f01').length;
  const plannedCount = PLANNED_ROUTE_REGISTRY.filter((r) => r.status === 'planned_future').length;
  assert.equal(PLANNED_ROUTE_REGISTRY.length, 95);
  assert.equal(activeCount, 21);
  assert.equal(plannedCount, 74);
  assert.equal(LEGACY_ROUTE_ALIASES.length, 6);
});

test('[35] Core approved palette preserved and semantic gold text tokens pass WCAG AA (>= 4.5:1)', async () => {
  const { COLOR_PALETTE } = await import('../src/config/designSystem');
  assert.equal(COLOR_PALETTE.black, '#0B0B0B');
  assert.equal(COLOR_PALETTE.champagneGold, '#C6A66B');
  assert.equal(COLOR_PALETTE.ivory, '#F7F3EB');
  assert.equal(COLOR_PALETTE.charcoal, '#292929');
  assert.equal(COLOR_PALETTE.white, '#FFFFFF');

  // Small text contrast checks (WCAG AA >= 4.5:1)
  assert.ok(
    contrastRatio(COLOR_PALETTE.champagneGold, COLOR_PALETTE.black) >= 4.5,
    'Champagne Gold on Obsidian must pass WCAG AA'
  );
  assert.ok(
    contrastRatio(COLOR_PALETTE.champagneText, COLOR_PALETTE.ivory) >= 4.5,
    'champagneText on Ivory must pass WCAG AA'
  );
  assert.ok(
    contrastRatio(COLOR_PALETTE.champagneText, COLOR_PALETTE.white) >= 4.5,
    'champagneText on White must pass WCAG AA'
  );
  assert.ok(
    contrastRatio(COLOR_PALETTE.charcoalSoft, COLOR_PALETTE.ivory) >= 4.5,
    'charcoalSoft on Ivory must pass WCAG AA'
  );
  assert.ok(
    contrastRatio(COLOR_PALETTE.ivory, COLOR_PALETTE.black) >= 7,
    'Ivory on Obsidian must pass WCAG AAA'
  );
});

test('[36] F02.1 brand wordmark, preview label, live flags, and offline font safety', async () => {
  const { BRAND_CONFIG, BRAND_WORDMARK_CONFIG, DEMO_MODE_CONFIG, TYPOGRAPHY } =
    await import('../src/config/designSystem');
  const { LIVE_INTEGRATIONS_CONFIG } = await import('../src/config/demoConfig');

  assert.equal(BRAND_CONFIG.name, 'Imagen Stories');
  assert.equal(BRAND_CONFIG.tagline, 'Every Frame, A Timeless Story.');
  assert.equal(BRAND_WORDMARK_CONFIG.isOfficialLogo, false);
  assert.equal(BRAND_WORDMARK_CONFIG.monogram, 'IS');
  assert.equal(DEMO_MODE_CONFIG.phaseLabel, 'F02.R2 Preview');
  assert.equal(DEMO_MODE_CONFIG.appVersion, 'Imagen Stories v0.1.0');
  assert.equal(TYPOGRAPHY.fontAvailability.status, 'pending_local_assets');
  assert.equal(Object.values(LIVE_INTEGRATIONS_CONFIG).some(Boolean), false);

  const indexHtml = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf8');
  assert.equal(indexHtml.includes('fonts.googleapis.com'), false);
  assert.equal(indexHtml.includes('fonts.gstatic.com'), false);
  assert.ok(indexHtml.includes('noindex, nofollow'));
});

/* ---- F02.4 Responsive Design, Accessibility & UX Refinement Checks ---- */

test('[37] Reference-counted body scroll lock handles nested overlays without premature unlock', async () => {
  const { getBodyScrollLockCount, lockBodyScroll, resetOverlayManagerForTests, unlockBodyScroll } =
    await import('../src/utils/bodyScrollLock');

  const fakeDoc = { body: { style: { overflow: 'auto' } } } as Pick<Document, 'body'>;
  resetOverlayManagerForTests(fakeDoc);
  fakeDoc.body.style.overflow = 'auto';

  lockBodyScroll(fakeDoc);
  assert.equal(getBodyScrollLockCount(), 1);
  assert.equal(fakeDoc.body.style.overflow, 'hidden');

  // Opening a nested modal inside an open mobile drawer must keep scroll locked
  lockBodyScroll(fakeDoc);
  assert.equal(getBodyScrollLockCount(), 2);
  assert.equal(fakeDoc.body.style.overflow, 'hidden');

  // Closing the inner modal must NOT restore body overflow yet
  unlockBodyScroll(fakeDoc);
  assert.equal(getBodyScrollLockCount(), 1);
  assert.equal(fakeDoc.body.style.overflow, 'hidden');

  // Closing the outer drawer restores the original overflow value
  unlockBodyScroll(fakeDoc);
  assert.equal(getBodyScrollLockCount(), 0);
  assert.equal(fakeDoc.body.style.overflow, 'auto');

  // Extra unlocks are safe no-ops
  unlockBodyScroll(fakeDoc);
  assert.equal(getBodyScrollLockCount(), 0);
  assert.equal(fakeDoc.body.style.overflow, 'auto');

  resetOverlayManagerForTests(fakeDoc);
});

test('[38] Overlay stack enforces topmost-only tracking and ignores duplicate/unknown IDs', async () => {
  const {
    getOverlayStackSize,
    getTopOverlayId,
    pushOverlay,
    removeOverlay,
    resetOverlayManagerForTests,
  } = await import('../src/utils/bodyScrollLock');

  resetOverlayManagerForTests(undefined);
  assert.equal(getTopOverlayId(), null);
  assert.equal(getOverlayStackSize(), 0);

  pushOverlay('mobile-drawer');
  pushOverlay('reset-modal');
  pushOverlay('reset-modal'); // duplicate ignored
  assert.equal(getOverlayStackSize(), 2);
  assert.equal(getTopOverlayId(), 'reset-modal');

  removeOverlay('non-existent');
  assert.equal(getOverlayStackSize(), 2);

  // Removing inner overlay returns focus/Escape control to the outer drawer
  removeOverlay('reset-modal');
  assert.equal(getOverlayStackSize(), 1);
  assert.equal(getTopOverlayId(), 'mobile-drawer');

  removeOverlay('mobile-drawer');
  assert.equal(getOverlayStackSize(), 0);
  assert.equal(getTopOverlayId(), null);
});

test('[39] F02.R2 preview metadata, contrast hygiene, and approved animation architecture', async () => {
  const { DEMO_MODE_CONFIG } = await import('../src/config/designSystem');
  const { LIVE_INTEGRATIONS_CONFIG } = await import('../src/config/demoConfig');

  assert.equal(DEMO_MODE_CONFIG.phaseLabel, 'F02.R2 Preview');
  assert.equal(DEMO_MODE_CONFIG.appVersion, 'Imagen Stories v0.1.0');
  assert.equal(Object.values(LIVE_INTEGRATIONS_CONFIG).some(Boolean), false);

  const pkg = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'package.json'), 'utf8')) as {
    dependencies?: Record<string, string>;
    devDependencies?: Record<string, string>;
  };
  const allDeps = { ...(pkg.dependencies ?? {}), ...(pkg.devDependencies ?? {}) };
  for (const approved of ['gsap', 'lenis', 'motion']) {
    assert.equal(
      approved in allDeps,
      true,
      `Approved F02.R2 animation package "${approved}" must be installed in package.json`
    );
  }
  assert.equal(
    'framer-motion' in allDeps,
    false,
    'Use official "motion" package rather than duplicate legacy "framer-motion"'
  );

  const walkSrc = (dir: string): string[] =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? walkSrc(full) : [full];
    });
  const tsxFiles = walkSrc(path.join(process.cwd(), 'src')).filter(
    (f) => f.endsWith('.ts') || f.endsWith('.tsx')
  );
  for (const file of tsxFiles) {
    const content = fs.readFileSync(file, 'utf8');
    assert.equal(
      content.includes('text-ivory/45'),
      false,
      `${path.relative(process.cwd(), file)} contains failing text-ivory/45 contrast class`
    );
    assert.equal(
      content.includes('role="tablist"'),
      false,
      `${path.relative(process.cwd(), file)} uses incomplete role="tablist" on filter buttons`
    );
  }

  const indexCss = fs.readFileSync(path.join(process.cwd(), 'src/styles/index.css'), 'utf8');
  assert.ok(indexCss.includes('scroll-padding-top:'));
  assert.ok(indexCss.includes('prefers-reduced-motion: reduce'));
  const lightFocusIdx = indexCss.indexOf('.bg-surface-operational :focus-visible');
  const darkFocusIdx = indexCss.indexOf('.bg-obsidian :focus-visible');
  assert.ok(lightFocusIdx > -1 && darkFocusIdx > lightFocusIdx);

  const indexHtml = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf8');
  assert.ok(indexHtml.includes('viewport-fit=cover'));
  assert.ok(indexHtml.includes('F02.R2 Preview'));
});

test('[40] All three platform shells wire skip link, #main-content, accessible drawers, and single sidebar', () => {
  // Public shell delegates modal overlay & trigger controls to extracted components (F02.R1)
  const publicLayoutSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/components/layout/PublicLayout.tsx'),
    'utf8'
  );
  const publicHeaderSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/components/layout/public/PublicHeader.tsx'),
    'utf8'
  );
  const navOverlaySrc = fs.readFileSync(
    path.join(process.cwd(), 'src/components/layout/public/NavigationOverlay.tsx'),
    'utf8'
  );
  const searchOverlaySrc = fs.readFileSync(
    path.join(process.cwd(), 'src/components/layout/public/LocalWebsiteSearch.tsx'),
    'utf8'
  );
  assert.ok(publicLayoutSrc.includes('href="#main-content"'));
  assert.ok(publicLayoutSrc.includes('id="main-content"'));
  assert.ok(publicLayoutSrc.includes('useMediaQuery'));
  assert.ok(publicHeaderSrc.includes('aria-controls='));
  assert.ok(publicHeaderSrc.includes('aria-expanded='));
  assert.ok(navOverlaySrc.includes('useAccessibleOverlay'));
  assert.ok(navOverlaySrc.includes('role="dialog"'));
  assert.ok(navOverlaySrc.includes('aria-modal="true"'));
  assert.ok(searchOverlaySrc.includes('useAccessibleOverlay'));
  assert.ok(searchOverlaySrc.includes('role="dialog"'));
  assert.ok(searchOverlaySrc.includes('aria-modal="true"'));

  // Portal layouts must conditionally mount only one sidebar tree to prevent duplicate focusable links
  for (const portalRel of [
    'src/components/layout/ClientLoungeLayout.tsx',
    'src/components/layout/StudioManagerLayout.tsx',
  ]) {
    const src = fs.readFileSync(path.join(process.cwd(), portalRel), 'utf8');
    assert.ok(src.includes('href="#main-content"'), `${portalRel} missing skip link`);
    assert.ok(src.includes('id="main-content"'), `${portalRel} missing #main-content target`);
    assert.ok(src.includes('useAccessibleOverlay'), `${portalRel} missing useAccessibleOverlay`);
    assert.ok(src.includes('useMediaQuery'), `${portalRel} missing useMediaQuery`);
    assert.ok(src.includes('role="dialog"'), `${portalRel} missing drawer dialog role`);
    assert.ok(src.includes('aria-modal="true"'), `${portalRel} missing drawer aria-modal`);
    assert.ok(src.includes('aria-controls='), `${portalRel} missing menu button aria-controls`);
    assert.ok(
      src.includes('isDesktop &&'),
      `${portalRel} must gate desktop sidebar mount with isDesktop`
    );
    assert.ok(
      /!isDesktop\s*&&\s*sidebarOpen/.test(src),
      `${portalRel} must gate mobile drawer mount with !isDesktop && sidebarOpen`
    );
  }
});

test('[41] Portal tables, row actions, and booking form controls meet semantic keyboard accessibility', () => {
  const tablePages = [
    'src/pages/admin/StudioOverviewPage.tsx',
    'src/pages/admin/StudioBookingsPage.tsx',
    'src/pages/admin/StudioClientsPage.tsx',
    'src/pages/admin/StudioDeliveriesPage.tsx',
    'src/pages/client/ClientDeliverablesPage.tsx',
  ];

  for (const rel of tablePages) {
    const src = fs.readFileSync(path.join(process.cwd(), rel), 'utf8');
    assert.ok(src.includes('role="region"'), `${rel} missing scrollable table region role`);
    assert.ok(src.includes('tabIndex={0}'), `${rel} missing keyboard focusable table wrapper`);
  }

  const bookingsSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/pages/admin/StudioBookingsPage.tsx'),
    'utf8'
  );
  assert.equal(
    /<tr[^>]*onClick=/.test(bookingsSrc),
    false,
    'StudioBookingsPage must not rely on mouse-only <tr onClick>'
  );
  assert.ok(bookingsSrc.includes('<button'), 'StudioBookingsPage row action must use a <button>');

  const bookingPageSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/pages/public/BookingPage.tsx'),
    'utf8'
  );
  assert.ok(bookingPageSrc.includes('htmlFor='));
  assert.ok(bookingPageSrc.includes('aria-describedby='));
  assert.ok(bookingPageSrc.includes('aria-invalid='));
});

/* ---- F02.R1 Recovered F02.2 Navigation & Corrective Checks (F02-R01/R03/R04) ---- */

test('[42] Services mega menu groups contain exactly 11 unique catalogue-derived services and valid routes', async () => {
  const { getGroupedPhotographyServices, getServiceNavLink } =
    await import('../src/config/navigation');
  const { PHOTOGRAPHY_SERVICES } = await import('../src/data/servicesCatalogue');

  const groups = getGroupedPhotographyServices();
  assert.equal(groups.length, 3);
  assert.deepEqual(
    groups.map((g) => g.label),
    ['Weddings & Celebrations', 'Portraits & Lifestyle', 'Cinematic & Aerial']
  );
  assert.deepEqual(
    groups.map((g) => g.services.length),
    [5, 4, 2]
  );

  const flattened = groups.flatMap((g) => g.services);
  assert.equal(flattened.length, 11);

  const seenSlugs = new Set<string>();
  const catalogueBySlug = new Map(PHOTOGRAPHY_SERVICES.map((s) => [s.slug, s]));
  for (const service of flattened) {
    assert.equal(seenSlugs.has(service.slug), false, `Duplicate slug "${service.slug}"`);
    seenSlugs.add(service.slug);
    const canonical = catalogueBySlug.get(service.slug);
    assert.ok(canonical, `Unknown service slug "${service.slug}"`);
    assert.equal(service.name, canonical.name);
    assert.equal(getServiceNavLink(service.slug), `/services/${service.slug}`);
  }
});

test('[43] Local public search index exposes only active public pages and 11 canonical service URLs', async () => {
  const { buildPublicSearchIndex, filterPublicSearchIndex } =
    await import('../src/data/publicSearchIndex');

  const index = buildPublicSearchIndex();
  const pages = index.filter((item) => item.kind === 'page');
  const services = index.filter((item) => item.kind === 'service');

  assert.equal(pages.length, 9);
  assert.equal(services.length, 11);
  assert.equal(index.length, 20);

  const seenUrls = new Set<string>();
  for (const item of index) {
    assert.equal(seenUrls.has(item.to), false, `Duplicate search URL "${item.to}"`);
    seenUrls.add(item.to);
    assert.equal(item.to.startsWith('/client'), false, `Private client route indexed: ${item.to}`);
    assert.equal(item.to.startsWith('/admin'), false, `Private admin route indexed: ${item.to}`);
    assert.equal(item.to.includes(':'), false, `Dynamic template indexed: ${item.to}`);
    assert.equal(item.to.includes('*'), false, `Wildcard route indexed: ${item.to}`);
    assert.equal(item.to.startsWith('/privacy'), false, 'Planned policy route must not be indexed');
    assert.equal(item.to.startsWith('/blog'), false, 'Planned blog route must not be indexed');
  }

  assert.ok(
    filterPublicSearchIndex('DRONE', index).some((r) => r.to === '/services/drone-photography')
  );
  assert.equal(filterPublicSearchIndex('client lounge', index).length, 0);
  assert.equal(filterPublicSearchIndex('studio manager', index).length, 0);
  assert.equal(filterPublicSearchIndex('zzzz-no-match', index).length, 0);
});

test('[44] Accessible Breadcrumbs are rendered on all nested public pages and omitted on HomePage', () => {
  const breadcrumbsSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/components/shared/Breadcrumbs.tsx'),
    'utf8'
  );
  assert.ok(breadcrumbsSrc.includes('aria-label="Breadcrumb"'));
  assert.ok(breadcrumbsSrc.includes("aria-current={isLast ? 'page' : undefined}"));

  const nestedPages = [
    'src/pages/public/ServicesPage.tsx',
    'src/pages/public/ServiceDetailPage.tsx',
    'src/pages/public/PortfolioPage.tsx',
    'src/pages/public/StoriesPage.tsx',
    'src/pages/public/FilmsPage.tsx',
    'src/pages/public/PackagesPage.tsx',
    'src/pages/public/AboutPage.tsx',
    'src/pages/public/ContactPage.tsx',
    'src/pages/public/BookingPage.tsx',
  ];
  for (const rel of nestedPages) {
    const src = fs.readFileSync(path.join(process.cwd(), rel), 'utf8');
    assert.ok(src.includes('<Breadcrumbs'), `${rel} missing <Breadcrumbs />`);
  }

  const serviceDetailSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/pages/public/ServiceDetailPage.tsx'),
    'utf8'
  );
  assert.ok(serviceDetailSrc.includes('Service Not Found'));

  const homeSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/pages/public/HomePage.tsx'),
    'utf8'
  );
  assert.equal(homeSrc.includes('<Breadcrumbs'), false, 'HomePage must not render breadcrumbs');
});

test('[45] F02-R03 stale responsive drawer state invalidates on route, history, breakpoint, and identity change', async () => {
  const { shouldInvalidateDrawerState } = await import('../src/hooks/useResponsiveDrawerState');

  const base = { routeKey: '/client:k1', isDesktop: false, identityKey: 'usr-cust-a:customer' };
  assert.equal(shouldInvalidateDrawerState(base, { ...base }), false);
  // Route A -> Route B or browser history change
  assert.equal(
    shouldInvalidateDrawerState(base, { ...base, routeKey: '/client/gallery:k2' }),
    true
  );
  assert.equal(shouldInvalidateDrawerState(base, { ...base, routeKey: '/client:k3' }), true);
  // Mobile -> Desktop -> Mobile breakpoint transition
  assert.equal(shouldInvalidateDrawerState(base, { ...base, isDesktop: true }), true);
  // Role / identity switch
  assert.equal(
    shouldInvalidateDrawerState(base, { ...base, identityKey: 'usr-cust-b:customer' }),
    true
  );
  assert.equal(
    shouldInvalidateDrawerState(base, {
      ...base,
      identityKey: 'usr-guest-01:guest_gallery_viewer',
    }),
    true
  );

  // Layouts must not retain legacy pathname/role-keyed drawer state maps
  for (const rel of [
    'src/components/layout/ClientLoungeLayout.tsx',
    'src/components/layout/StudioManagerLayout.tsx',
  ]) {
    const src = fs.readFileSync(path.join(process.cwd(), rel), 'utf8');
    assert.ok(src.includes('useResponsiveDrawerState'));
    assert.equal(src.includes('sidebarState'), false);
    assert.ok(src.includes('createPortal('), `${rel} should portal mobile drawer to document.body`);
  }

  const publicSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/components/layout/PublicLayout.tsx'),
    'utf8'
  );
  assert.equal(publicSrc.includes('mobileOpenPath'), false);
  assert.ok(publicSrc.includes('activeSurface'));
});

test('[46] F02-R04 overlay manager isolates background siblings reversibly without isolating active ancestors', async () => {
  const {
    getBodyScrollLockCount,
    getIsolatedBackgroundCount,
    lockBodyScroll,
    pushOverlay,
    removeOverlay,
    resetOverlayManagerForTests,
    unlockBodyScroll,
  } = await import('../src/utils/bodyScrollLock');

  interface FakeElement {
    tagName: string;
    children: FakeElement[];
    hasAttribute: (name: string) => boolean;
    getAttribute: (name: string) => string | null;
    setAttribute: (name: string, value: string) => void;
    removeAttribute: (name: string) => void;
    contains: (node: unknown) => boolean;
  }

  const createFakeEl = (
    tagName: string,
    attrs: Record<string, string> = {},
    children: FakeElement[] = []
  ): FakeElement => {
    const map = new Map<string, string>(Object.entries(attrs));
    const el: FakeElement = {
      tagName,
      children,
      hasAttribute: (name: string) => map.has(name),
      getAttribute: (name: string) => (map.has(name) ? map.get(name)! : null),
      setAttribute: (name: string, value: string) => {
        map.set(name, value);
      },
      removeAttribute: (name: string) => {
        map.delete(name);
      },
      contains: (node: unknown) => node === el || children.some((c) => c.contains(node)),
    };
    return el;
  };

  const scriptEl = createFakeEl('SCRIPT');
  const appRoot = createFakeEl('DIV', { id: 'root', 'aria-hidden': 'false' });
  const preInertBanner = createFakeEl('DIV', { id: 'pre-inert', inert: '' });
  const drawerDialog = createFakeEl('DIV', { id: 'drawer-dialog' });
  const drawerPortal = createFakeEl('DIV', { id: 'drawer-portal' }, [drawerDialog]);
  const modalPortal = createFakeEl('DIV', { id: 'modal-portal' });

  const fakeDoc = {
    body: {
      style: { overflow: '' },
      children: [scriptEl, appRoot, preInertBanner, drawerPortal, modalPortal],
    },
  } as unknown as Pick<Document, 'body'>;

  resetOverlayManagerForTests(fakeDoc);
  // Open drawer (topmost)
  pushOverlay('drawer', drawerDialog as unknown as HTMLElement, fakeDoc);
  lockBodyScroll(fakeDoc);
  assert.equal(getBodyScrollLockCount(), 1);
  assert.equal(fakeDoc.body.style.overflow, 'hidden');
  assert.equal(
    drawerPortal.hasAttribute('inert'),
    false,
    'Ancestor of active dialog MUST NOT be inert'
  );
  assert.equal(appRoot.hasAttribute('inert'), true);
  assert.equal(appRoot.getAttribute('aria-hidden'), 'true');
  assert.equal(scriptEl.hasAttribute('inert'), false);

  // Open nested modal on top of drawer
  pushOverlay('modal', modalPortal as unknown as HTMLElement, fakeDoc);
  lockBodyScroll(fakeDoc);
  assert.equal(getBodyScrollLockCount(), 2);
  assert.equal(modalPortal.hasAttribute('inert'), false);
  assert.equal(drawerPortal.hasAttribute('inert'), true);
  assert.equal(appRoot.hasAttribute('inert'), true);

  // Close inner modal: scroll stays locked and drawer becomes interactive again
  removeOverlay('modal', fakeDoc);
  unlockBodyScroll(fakeDoc);
  assert.equal(getBodyScrollLockCount(), 1);
  assert.equal(fakeDoc.body.style.overflow, 'hidden');
  assert.equal(drawerPortal.hasAttribute('inert'), false);
  assert.equal(appRoot.hasAttribute('inert'), true);

  // Close outer drawer: scroll unlocks and pre-existing attributes are restored verbatim
  removeOverlay('drawer', fakeDoc);
  unlockBodyScroll(fakeDoc);
  assert.equal(getBodyScrollLockCount(), 0);
  assert.equal(fakeDoc.body.style.overflow, '');
  assert.equal(getIsolatedBackgroundCount(), 0);
  assert.equal(appRoot.hasAttribute('inert'), false);
  assert.equal(appRoot.getAttribute('aria-hidden'), 'false');
  assert.equal(preInertBanner.hasAttribute('inert'), true, 'Pre-existing inert MUST be preserved');

  resetOverlayManagerForTests(fakeDoc);
});

test('[47] Mega menu stays nonmodal, BackToTop respects reduced motion, and footer avoids fake policies/contacts', () => {
  const megaSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/components/layout/public/ServicesMegaMenu.tsx'),
    'utf8'
  );
  assert.equal(
    megaSrc.includes('useAccessibleOverlay'),
    false,
    'Nonmodal desktop mega menu must not trap focus or lock body scroll'
  );
  assert.ok(megaSrc.includes('getGroupedPhotographyServices'));

  const backToTopSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/components/layout/public/BackToTop.tsx'),
    'utf8'
  );
  assert.ok(backToTopSrc.includes('prefers-reduced-motion: reduce'));
  assert.ok(backToTopSrc.includes('aria-label="Back to top"'));

  const footerSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/components/layout/public/PublicFooter.tsx'),
    'utf8'
  );
  assert.ok(footerSrc.includes('PHOTOGRAPHY_SERVICES.map'));
  assert.ok(footerSrc.includes('FUTURE_POLICY_LABELS.map'));
  assert.ok(
    footerSrc.includes('getWhatsAppLinkProps'),
    'Footer must use the centralized official WhatsApp booking utility'
  );
  assert.equal(footerSrc.includes('tel:'), false, 'Footer must not include fake tel: links');
  assert.equal(footerSrc.includes('mailto:'), false, 'Footer must not include fake mailto: links');
});

/* ---- F02.R2 Advanced Cinematic Animation & Carry-Forward Audit Checks ---- */

test('[48] Five motion intensity profiles resolve accurately and numeric metric parser handles composites safely', async () => {
  const { parseNumericMetric, resolveMotionProfile } = await import('../src/config/motion');

  const reduced = resolveMotionProfile({
    viewportWidth: 1920,
    prefersReducedMotion: true,
    hasFinePointer: true,
    hardwareConcurrency: 16,
    deviceMemoryGb: 16,
  });
  assert.equal(reduced.id, 'reduced-motion');
  assert.equal(reduced.enableSmoothScroll, false);
  assert.equal(reduced.enableParallax, false);
  assert.equal(reduced.enablePinnedSections, false);
  assert.equal(reduced.enableCustomCursor, false);
  assert.equal(reduced.enableMagneticButtons, false);
  assert.equal(reduced.enablePreloader, false);

  const mobile = resolveMotionProfile({
    viewportWidth: 375,
    prefersReducedMotion: false,
    hasFinePointer: false,
    hardwareConcurrency: 8,
    deviceMemoryGb: 8,
  });
  assert.equal(mobile.id, 'mobile');
  assert.equal(mobile.enableSmoothScroll, false);
  assert.equal(mobile.enableParallax, false);
  assert.equal(mobile.enablePinnedSections, false);
  assert.equal(mobile.enableCustomCursor, false);
  assert.equal(mobile.enableMagneticButtons, false);

  const tablet = resolveMotionProfile({
    viewportWidth: 820,
    prefersReducedMotion: false,
    hasFinePointer: false,
  });
  assert.equal(tablet.id, 'tablet');
  assert.equal(tablet.enableCustomCursor, false);
  assert.equal(tablet.enablePinnedSections, false);

  const standard = resolveMotionProfile({
    viewportWidth: 1280,
    prefersReducedMotion: false,
    hasFinePointer: true,
    hardwareConcurrency: 4,
    deviceMemoryGb: 4,
  });
  assert.equal(standard.id, 'standard-desktop');
  assert.equal(standard.enableSmoothScroll, true);
  assert.equal(standard.enablePinnedSections, false);

  const high = resolveMotionProfile({
    viewportWidth: 1440,
    prefersReducedMotion: false,
    hasFinePointer: true,
    hardwareConcurrency: 8,
    deviceMemoryGb: 8,
  });
  assert.equal(high.id, 'high-desktop');
  assert.equal(high.enableSmoothScroll, true);
  assert.equal(high.enablePinnedSections, true);
  assert.equal(high.enableCustomCursor, true);

  assert.deepEqual(parseNumericMetric('8+'), { prefix: '', target: 8, suffix: '+', decimals: 0 });
  assert.deepEqual(parseNumericMetric('11'), { prefix: '', target: 11, suffix: '', decimals: 0 });
  assert.equal(parseNumericMetric('30/40/30'), null);
  assert.equal(parseNumericMetric('Pune'), null);
});

test('[49] MotionProvider unifies Lenis inside GSAP ticker with full lifecycle cleanup and portal exclusion', () => {
  const src = fs.readFileSync(
    path.join(process.cwd(), 'src/components/motion/MotionProvider.tsx'),
    'utf8'
  );
  assert.ok(src.includes('<MotionConfig reducedMotion="user">'));
  assert.ok(src.includes('gsap.ticker.add'));
  assert.ok(src.includes('gsap.ticker.remove'));
  assert.ok(src.includes('lenis.destroy()'));
  assert.ok(src.includes('subscribeBodyScrollLock'));
  assert.ok(src.includes('ScrollTrigger.update()'));
  assert.ok(src.includes('isOperationalPortalPath'));
  assert.equal(
    src.includes('requestAnimationFrame(raf'),
    false,
    'Lenis must not spin a competing standalone rAF loop alongside gsap.ticker'
  );
});

test('[50] Body scroll lock subscription notifies Lenis controller on lock/unlock/nested transitions', async () => {
  const { lockBodyScroll, resetOverlayManagerForTests, subscribeBodyScrollLock, unlockBodyScroll } =
    await import('../src/utils/bodyScrollLock');

  const fakeDoc = { body: { style: { overflow: '' } } } as Pick<Document, 'body'>;
  resetOverlayManagerForTests(fakeDoc);
  const events: boolean[] = [];
  const unsubscribe = subscribeBodyScrollLock((locked) => events.push(locked));

  lockBodyScroll(fakeDoc); // 0 -> 1 (true)
  lockBodyScroll(fakeDoc); // 1 -> 2 (no duplicate event)
  unlockBodyScroll(fakeDoc); // 2 -> 1 (still locked, no event)
  unlockBodyScroll(fakeDoc); // 1 -> 0 (false)
  assert.deepEqual(events, [true, false]);

  unsubscribe();
  lockBodyScroll(fakeDoc);
  unlockBodyScroll(fakeDoc);
  assert.deepEqual(events, [true, false]);
  resetOverlayManagerForTests(fakeDoc);
});

test('[51] Preloader, cursor, scroll progress bar, and transitions enforce accessibility and cleanup', () => {
  const cursorSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/components/motion/CustomCursor.tsx'),
    'utf8'
  );
  assert.equal(
    cursorSrc.includes('cursor: none'),
    false,
    'CustomCursor must never hide the native OS cursor'
  );
  assert.equal(
    cursorSrc.includes('cursor-none'),
    false,
    'CustomCursor must never apply Tailwind cursor-none'
  );
  assert.ok(cursorSrc.includes('aria-hidden="true"'));
  assert.ok(cursorSrc.includes('input, textarea, select'));
  assert.ok(cursorSrc.includes('gsap.killTweensOf'));

  const preloaderSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/components/motion/BrandPreloader.tsx'),
    'utf8'
  );
  assert.ok(preloaderSrc.includes('preloaderMaxMs'));
  assert.ok(preloaderSrc.includes('aria-hidden="true"'));
  assert.ok(preloaderSrc.includes('pointer-events-none'));

  const progressSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/components/motion/ScrollProgressBar.tsx'),
    'utf8'
  );
  assert.ok(progressSrc.includes('ctx.revert()'));
  assert.ok(progressSrc.includes("profile.id !== 'reduced-motion'"));

  const transitionSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/components/motion/PageTransition.tsx'),
    'utf8'
  );
  assert.ok(transitionSrc.includes("profile.id === 'reduced-motion'"));

  const primitivesSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/components/motion/MotionPrimitives.tsx'),
    'utf8'
  );
  assert.ok(primitivesSrc.includes('gsap.context('));
  assert.ok(primitivesSrc.includes('ctx.revert()'));
});

test('[52] Carry-forward audit findings F02.R1-A01, F02.R1-A02, and F02.R1-A03 are resolved', () => {
  // F02.R1-A01: Services parent button shows active state on /services and /services/*
  const headerSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/components/layout/public/PublicHeader.tsx'),
    'utf8'
  );
  assert.ok(headerSrc.includes('isServicesRouteActive'));
  assert.ok(headerSrc.includes('data-active='));

  // F02.R1-A02: Search clears query when closed externally and announces results via aria-live
  const searchSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/components/layout/public/LocalWebsiteSearch.tsx'),
    'utf8'
  );
  assert.ok(searchSrc.includes("if (!open && query !== '')"));
  assert.ok(searchSrc.includes('aria-live="polite"'));
  assert.ok(searchSrc.includes('role="status"'));

  // F02.R1-A03: Short-viewport scrollable mega menu + Escape-only trigger focus restoration
  const megaSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/components/layout/public/ServicesMegaMenu.tsx'),
    'utf8'
  );
  assert.ok(megaSrc.includes('max-h-[calc(100dvh-72px)]'));
  assert.ok(megaSrc.includes('overflow-y-auto'));
  assert.ok(headerSrc.includes('shouldRestoreTriggerFocusRef'));
});

test('[53] Operational portals keep restrained motion with zero pinning, parallax, or custom cursor', () => {
  for (const rel of [
    'src/components/layout/ClientLoungeLayout.tsx',
    'src/components/layout/StudioManagerLayout.tsx',
    'src/pages/client/ClientOverviewPage.tsx',
    'src/pages/admin/StudioOverviewPage.tsx',
  ]) {
    const src = fs.readFileSync(path.join(process.cwd(), rel), 'utf8');
    assert.equal(src.includes('HorizontalShowcase'), false, `${rel} must not use pinned sections`);
    assert.equal(src.includes('ParallaxLayer'), false, `${rel} must not use parallax`);
    assert.equal(src.includes('CustomCursor'), false, `${rel} must not mount custom cursor`);
    assert.equal(src.includes('MagneticButton'), false, `${rel} must not use magnetic buttons`);
  }
  const clientLayoutSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/components/layout/ClientLoungeLayout.tsx'),
    'utf8'
  );
  const adminLayoutSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/components/layout/StudioManagerLayout.tsx'),
    'utf8'
  );
  assert.ok(clientLayoutSrc.includes('data-lenis-prevent'));
  assert.ok(adminLayoutSrc.includes('data-lenis-prevent'));
});

/* ---- WhatsApp Click-to-Chat Booking Integration ---- */

test('[54] Centralized WhatsApp booking utility generates valid official click-to-chat links across all public pages', async () => {
  const {
    WHATSAPP_CONFIG,
    buildWhatsAppBookingMessage,
    getWhatsAppBookingUrl,
    getWhatsAppLinkProps,
  } = await import('../src/config/whatsapp');
  const { PHOTOGRAPHY_SERVICES } = await import('../src/data/servicesCatalogue');
  const { COLLECTION_PACKAGES } = await import('../src/data/mockData');

  assert.equal(WHATSAPP_CONFIG.phoneDisplay, '+91 90672 52264');
  assert.equal(WHATSAPP_CONFIG.phoneDigits, '919067252264');
  assert.equal(WHATSAPP_CONFIG.baseUrl, 'https://wa.me/919067252264');
  assert.equal(
    WHATSAPP_CONFIG.defaultMessage,
    'Hello Imagen Stories! I am interested in booking your photography services. Please share more details about your packages, pricing and availability. Thank you!'
  );

  const defaultProps = getWhatsAppLinkProps();
  assert.equal(defaultProps.target, '_blank');
  assert.equal(defaultProps.rel, 'noopener noreferrer');
  assert.equal(
    defaultProps.href,
    `https://wa.me/919067252264?text=${encodeURIComponent(WHATSAPP_CONFIG.defaultMessage)}`
  );

  // Validate service-specific encoding for all 11 photography services
  assert.equal(PHOTOGRAPHY_SERVICES.length, 11);
  for (const service of PHOTOGRAPHY_SERVICES) {
    const url = getWhatsAppBookingUrl({ serviceName: service.name });
    assert.ok(url.startsWith('https://wa.me/919067252264?text='));
    const decoded = decodeURIComponent(url.split('?text=')[1] ?? '');
    assert.ok(decoded.includes(service.name), `Missing service name: ${service.name}`);
  }

  // Validate package-specific encoding for all collection packages
  for (const pkg of COLLECTION_PACKAGES) {
    const msg = buildWhatsAppBookingMessage({ packageName: pkg.name });
    assert.ok(msg.includes(pkg.name), `Missing package name: ${pkg.name}`);
    const url = getWhatsAppBookingUrl({ packageName: pkg.name });
    assert.ok(url.startsWith('https://wa.me/919067252264?text='));
  }

  // Ensure every public booking entry point uses the centralized utility and avoids window.open
  for (const rel of [
    'src/components/layout/public/PublicHeader.tsx',
    'src/components/layout/public/NavigationOverlay.tsx',
    'src/components/layout/public/PublicFooter.tsx',
    'src/pages/public/HomePage.tsx',
    'src/pages/public/ServicesPage.tsx',
    'src/pages/public/ServiceDetailPage.tsx',
    'src/features/services/ServiceCard.tsx',
    'src/pages/public/PackagesPage.tsx',
    'src/pages/public/PortfolioPage.tsx',
    'src/pages/public/FilmsPage.tsx',
    'src/pages/public/StoriesPage.tsx',
    'src/pages/public/AboutPage.tsx',
    'src/pages/public/ContactPage.tsx',
  ]) {
    const src = fs.readFileSync(path.join(process.cwd(), rel), 'utf8');
    assert.ok(src.includes('getWhatsAppLinkProps'), `${rel} must use getWhatsAppLinkProps`);
    assert.equal(src.includes('window.open'), false, `${rel} must not use window.open`);
  }

  // Verify service-specific and package-specific wiring
  assert.ok(
    fs
      .readFileSync(path.join(process.cwd(), 'src/pages/public/ServiceDetailPage.tsx'), 'utf8')
      .includes('serviceName: service.name')
  );
  assert.ok(
    fs
      .readFileSync(path.join(process.cwd(), 'src/features/services/ServiceCard.tsx'), 'utf8')
      .includes('serviceName: service.name')
  );
  assert.ok(
    fs
      .readFileSync(path.join(process.cwd(), 'src/pages/public/PackagesPage.tsx'), 'utf8')
      .includes('packageName: pkg.name')
  );
  assert.ok(
    fs
      .readFileSync(path.join(process.cwd(), 'src/pages/public/HomePage.tsx'), 'utf8')
      .includes('packageName: pkg.name')
  );

  // Confirm internal booking page, routes, Client Lounge, and Studio Manager remain preserved
  const routesSrc = fs.readFileSync(path.join(process.cwd(), 'src/routes/AppRoutes.tsx'), 'utf8');
  assert.ok(routesSrc.includes('path="booking"'));
  assert.ok(fs.existsSync(path.join(process.cwd(), 'src/pages/public/BookingPage.tsx')));
  assert.ok(fs.existsSync(path.join(process.cwd(), 'src/pages/client/ClientOverviewPage.tsx')));
  assert.ok(fs.existsSync(path.join(process.cwd(), 'src/pages/admin/StudioOverviewPage.tsx')));
});
