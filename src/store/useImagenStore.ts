import { create } from 'zustand';
import { DEMO_DB_STORAGE_KEY, DEMO_SESSION_STORAGE_KEY } from '../config/demoConfig';
import {
  getCanonicalServiceName,
  isAllowedEnquiryDate,
  isAllowedEnquiryNote,
  isAllowedEnquiryVenue,
  isAllowedStudioNote,
} from '../config/demoFixtures';
import { hasDemoPermission, isGuestGalleryRole, isValidRoleId } from '../config/roles';
import { createSeedMockDatabase } from '../data/mockDatabaseSeed';
import {
  EDITING_STAGES,
  generateUniqueId,
  generateUniqueReferenceCode,
  isValidProgressPercent,
  isValidServiceId,
  validateDatabaseSchema,
} from '../services/mock/dbValidation';
import { mockDbRepository } from '../services/mock/mockDbRepository';
import {
  ApiResult,
  BookingWorkflowStatus,
  DemoSession,
  EditingTaskRecord,
  EnquiryRecord,
  EnquiryStatus,
  MockDatabaseSchema,
  PhotographyProjectRecord,
  ProjectStatus,
  RoleId,
  UserRecord,
} from '../types/database';
import { readStorageJson, removeStorageKey, writeStorageJson } from '../utils/safeStorage';

interface InitialDbResult {
  db: MockDatabaseSchema;
  storageWarning: string | null;
  memoryOnlyMode: boolean;
}

function loadInitialDb(): InitialDbResult {
  const result = readStorageJson<unknown>(DEMO_DB_STORAGE_KEY);
  if (!result.ok) {
    const seed = createSeedMockDatabase();
    if (result.code === 'UNAVAILABLE') {
      return {
        db: seed,
        storageWarning: result.error,
        memoryOnlyMode: true,
      };
    }
    const writeRes = writeStorageJson(DEMO_DB_STORAGE_KEY, seed);
    return {
      db: seed,
      storageWarning: writeRes.ok
        ? `${result.error} Restored fresh fictional seed data.`
        : `${result.error} Running in memory-only mode: ${writeRes.error}`,
      memoryOnlyMode: !writeRes.ok,
    };
  }

  if (result.value === null) {
    const seed = createSeedMockDatabase();
    const writeRes = writeStorageJson(DEMO_DB_STORAGE_KEY, seed);
    return {
      db: seed,
      storageWarning: writeRes.ok ? null : writeRes.error,
      memoryOnlyMode: !writeRes.ok,
    };
  }

  const validation = validateDatabaseSchema(result.value);
  if (!validation.valid) {
    const seed = createSeedMockDatabase();
    const writeRes = writeStorageJson(DEMO_DB_STORAGE_KEY, seed);
    return {
      db: seed,
      storageWarning: writeRes.ok
        ? `${validation.error} Restored fresh fictional seed data.`
        : `${validation.error} Running in memory-only mode: ${writeRes.error}`,
      memoryOnlyMode: !writeRes.ok,
    };
  }

  return {
    db: result.value as MockDatabaseSchema,
    storageWarning: null,
    memoryOnlyMode: false,
  };
}

function purgeLegacyStoredSession(): {
  detected: boolean;
  cleared: boolean;
  warning: string | null;
} {
  const result = readStorageJson<unknown>(DEMO_SESSION_STORAGE_KEY);
  const hasLegacyEntry =
    (result.ok && result.value !== null) || (!result.ok && result.code === 'CORRUPTED');

  if (!hasLegacyEntry) {
    return { detected: false, cleared: true, warning: null };
  }

  const rem = removeStorageKey(DEMO_SESSION_STORAGE_KEY);
  if (rem.ok) {
    return {
      detected: true,
      cleared: true,
      warning:
        'A legacy stored demo session was ignored and cleared. Demo sessions are memory-only and reset on page refresh.',
    };
  }

  const overwriteRes = writeStorageJson(DEMO_SESSION_STORAGE_KEY, null);
  if (overwriteRes.ok) {
    return {
      detected: true,
      cleared: true,
      warning:
        'A legacy stored demo session was ignored and overwritten. Demo sessions are memory-only and reset on page refresh.',
    };
  }

  return {
    detected: true,
    cleared: false,
    warning: `${rem.error} Legacy stored demo session was ignored and will never be restored; demo sessions are memory-only.`,
  };
}

/**
 * Demonstration identity sessions are strictly memory-only.
 * Stored legacy session entries are never restored on boot or rehydration.
 */
function loadInitialSession(): {
  session: DemoSession | null;
  sessionWarning: string | null;
} {
  const purge = purgeLegacyStoredSession();
  return {
    session: null,
    sessionWarning: purge.warning,
  };
}

interface NewEnquiryInput {
  ownerCustomerId: string;
  customerName: string;
  customerEmail: string;
  serviceId: string;
  serviceName: string;
  preferredDate: string;
  venueLabel: string;
  notes: string;
}

interface ImagenStoreState {
  db: MockDatabaseSchema;
  session: DemoSession | null;
  deniedTestMode: boolean;
  isLoading: boolean;
  simulatedError: string | null;
  storageWarning: string | null;
  sessionWarning: string | null;
  memoryOnlyMode: boolean;

  /* Demo Auth */
  loginAsUserId: (userId: string) => ApiResult<DemoSession>;
  switchDemoRole: (roleId: RoleId | string) => ApiResult<DemoSession>;
  enterDeniedTestMode: () => void;
  exitDeniedTestMode: () => void;
  logout: () => ApiResult<boolean>;

  /* Shared Permission-Checked CRUD Actions */
  createEnquiry: (input: NewEnquiryInput) => ApiResult<EnquiryRecord>;
  updateEnquiryStatus: (id: string, status: EnquiryStatus) => ApiResult<EnquiryRecord>;
  deleteEnquiry: (id: string) => ApiResult<string>;
  updateProjectDetails: (
    id: string,
    patch: Partial<
      Pick<PhotographyProjectRecord, 'status' | 'progressPercent' | 'sharedStudioNote'>
    >
  ) => ApiResult<PhotographyProjectRecord>;
  updateBookingStatus: (id: string, status: BookingWorkflowStatus) => ApiResult<boolean>;
  updateEditingTaskStage: (
    id: string,
    stage: EditingTaskRecord['stage']
  ) => ApiResult<EditingTaskRecord>;
  toggleFavouritePhoto: (galleryId: string, assetId: string) => ApiResult<boolean>;
  markNotificationRead: (id: string) => ApiResult<boolean>;
  getRecordByIdTest: (
    collection: 'projects' | 'enquiries' | 'bookings',
    id: string
  ) => ApiResult<unknown>;

  /* Resilience & Reset */
  triggerSimulatedError: (message?: string) => void;
  clearSimulatedError: () => void;
  dismissStorageWarning: () => void;
  dismissSessionWarning: () => void;
  resetDemoData: (options?: { confirmed?: boolean }) => ApiResult<boolean>;
  rehydrateFromStorageForTest: () => void;
}

const initialDbLoad = loadInitialDb();
const initialSessionLoad = loadInitialSession();

export const useImagenStore = create<ImagenStoreState>((set, get) => {
  const persistDb = (
    nextDb: MockDatabaseSchema
  ): { persisted: boolean; storageWarning?: string } => {
    const writeRes = writeStorageJson(DEMO_DB_STORAGE_KEY, nextDb);
    if (!writeRes.ok) {
      set({
        db: nextDb,
        memoryOnlyMode: true,
        storageWarning: writeRes.error,
      });
      return { persisted: false, storageWarning: writeRes.error };
    }
    set({
      db: nextDb,
      memoryOnlyMode: false,
      storageWarning: null,
    });
    return { persisted: true };
  };

  const appendActivity = (
    db: MockDatabaseSchema,
    action: string,
    entityType: string,
    entityId: string,
    details: string
  ): MockDatabaseSchema => {
    const actor = get().session;
    const now = new Date().toISOString();
    const res = mockDbRepository.create(db, 'activityLogs', {
      id: generateUniqueId('log'),
      actorUserId: actor?.userId || 'public-visitor',
      actorName: actor?.displayName || 'Public Visitor',
      action,
      entityType,
      entityId,
      details,
      createdAt: now,
      updatedAt: now,
      isDemoData: true,
    });
    return res.ok && res.data ? res.data.db : db;
  };

  return {
    db: initialDbLoad.db,
    session: initialSessionLoad.session,
    deniedTestMode: false,
    isLoading: false,
    simulatedError: null,
    storageWarning: initialDbLoad.storageWarning,
    sessionWarning: initialSessionLoad.sessionWarning,
    memoryOnlyMode: initialDbLoad.memoryOnlyMode,

    loginAsUserId: (userId: string) => {
      const userRes = mockDbRepository.getById(get().db, 'users', userId);
      if (!userRes.ok || !userRes.data) {
        return {
          ok: false,
          errorCode: 'NOT_FOUND',
          error: `Demo user "${userId}" was not found.`,
        };
      }
      const user: UserRecord = userRes.data;
      if (!isValidRoleId(user.roleId)) {
        return {
          ok: false,
          errorCode: 'VALIDATION_ERROR',
          error: `Seeded user "${userId}" holds an invalid role.`,
        };
      }
      const session: DemoSession = {
        sessionId: generateUniqueId('demo-sess'),
        userId: user.id,
        roleId: user.roleId,
        email: user.email,
        displayName: user.displayName,
        startedAt: new Date().toISOString(),
        isDemoSession: true,
      };
      // Memory-only demonstration identity session: never persisted to browser storage.
      set({
        session,
        deniedTestMode: false,
        simulatedError: null,
        sessionWarning: null,
      });
      return {
        ok: true,
        data: session,
        persisted: false,
      };
    },

    switchDemoRole: (roleId: RoleId | string) => {
      // Never mutate an active valid session to an invalid or inherited prototype role.
      if (!isValidRoleId(roleId)) {
        return {
          ok: false,
          errorCode: 'VALIDATION_ERROR',
          error: `Rejected invalid role identifier "${String(roleId)}". Existing demo session was preserved.`,
        };
      }
      const matchingUser = get().db.users.find((u) => u.roleId === roleId);
      if (!matchingUser) {
        return {
          ok: false,
          errorCode: 'NOT_FOUND',
          error: `No seeded fictional user exists for role "${roleId}". Existing demo session was preserved.`,
        };
      }
      return get().loginAsUserId(matchingUser.id);
    },

    enterDeniedTestMode: () => set({ deniedTestMode: true }),
    exitDeniedTestMode: () => set({ deniedTestMode: false }),

    logout: () => {
      // Clear memory-only session immediately; best-effort cleanup of any legacy stored key.
      const purge = purgeLegacyStoredSession();
      const warning = purge.cleared ? undefined : (purge.warning ?? undefined);
      set({
        session: null,
        deniedTestMode: false,
        sessionWarning: warning ?? null,
      });
      return {
        ok: true,
        data: true,
        persisted: false,
        ...(warning ? { storageWarning: warning } : {}),
      };
    },

    createEnquiry: (input) => {
      const session = get().session;
      if (session && isGuestGalleryRole(session.roleId)) {
        return {
          ok: false,
          errorCode: 'UNAUTHORIZED',
          error: 'Guest Gallery Viewer is read-only and cannot create enquiries.',
        };
      }
      if (session?.roleId === 'customer' && input.ownerCustomerId !== session.userId) {
        return {
          ok: false,
          errorCode: 'UNAUTHORIZED',
          error: 'Customers may only create synthetic enquiries for their own fixture identity.',
        };
      }

      if (!isValidServiceId(input.serviceId)) {
        return {
          ok: false,
          errorCode: 'VALIDATION_ERROR',
          error: `Selected service "${String(input.serviceId)}" is not part of the approved 11-service catalogue.`,
        };
      }
      const canonicalServiceName = getCanonicalServiceName(input.serviceId);
      if (!canonicalServiceName || input.serviceName !== canonicalServiceName) {
        return {
          ok: false,
          errorCode: 'VALIDATION_ERROR',
          error: 'Service name must match the canonical catalogue service name.',
        };
      }
      if (!isAllowedEnquiryDate(input.preferredDate)) {
        return {
          ok: false,
          errorCode: 'VALIDATION_ERROR',
          error: 'Preferred date must match an approved synthetic demo date preset.',
        };
      }
      if (!isAllowedEnquiryVenue(input.venueLabel.trim())) {
        return {
          ok: false,
          errorCode: 'VALIDATION_ERROR',
          error: 'Venue label must match an approved synthetic demo venue preset.',
        };
      }
      if (!isAllowedEnquiryNote(input.notes.trim())) {
        return {
          ok: false,
          errorCode: 'VALIDATION_ERROR',
          error: 'Enquiry note must match an approved synthetic demo note preset.',
        };
      }

      const now = new Date().toISOString();
      const id = generateUniqueId('enq');
      const existingRefs = get().db.enquiries.map((e) => e.referenceCode);
      const record: EnquiryRecord = {
        id,
        referenceCode: generateUniqueReferenceCode('ENQ-DEMO', existingRefs),
        ownerCustomerId: input.ownerCustomerId,
        customerName: input.customerName.trim(),
        customerEmail: input.customerEmail.trim(),
        serviceId: input.serviceId,
        serviceName: canonicalServiceName,
        preferredDate: input.preferredDate,
        venueLabel: input.venueLabel.trim(),
        notes: input.notes.trim(),
        status: 'new',
        assignedStaffId: 'usr-owner-01',
        createdAt: now,
        updatedAt: now,
        isDemoData: true,
      };

      const res = mockDbRepository.create(get().db, 'enquiries', record);
      if (!res.ok || !res.data) return { ok: false, error: res.error, errorCode: res.errorCode };

      let nextDb = appendActivity(
        res.data.db,
        'ENQUIRY_CREATED',
        'enquiry',
        id,
        `Created synthetic enquiry ${record.referenceCode} for ${record.serviceName}.`
      );

      const notifRes = mockDbRepository.create(nextDb, 'notifications', {
        id: generateUniqueId('ntf'),
        recipientUserId: 'usr-owner-01',
        audience: 'admin',
        title: `New Synthetic Enquiry: ${record.referenceCode}`,
        message: `${record.customerName} selected ${record.serviceName}.`,
        read: false,
        createdAt: now,
        updatedAt: now,
        isDemoData: true,
      });
      if (notifRes.ok && notifRes.data) {
        nextDb = notifRes.data.db;
      }

      const persistRes = persistDb(nextDb);
      return {
        ok: true,
        data: res.data.record,
        persisted: persistRes.persisted,
        ...(persistRes.storageWarning ? { storageWarning: persistRes.storageWarning } : {}),
      };
    },

    updateEnquiryStatus: (id, status) => {
      const session = get().session;
      if (!session || !hasDemoPermission(session.roleId, 'admin.enquiries.manage')) {
        return {
          ok: false,
          errorCode: 'UNAUTHORIZED',
          error: 'Current demo role does not have permission to update enquiries.',
        };
      }
      const res = mockDbRepository.update(get().db, 'enquiries', id, { status });
      if (!res.ok || !res.data) return { ok: false, error: res.error, errorCode: res.errorCode };
      const nextDb = appendActivity(
        res.data.db,
        'ENQUIRY_UPDATED',
        'enquiry',
        id,
        `Updated enquiry status to "${status}".`
      );
      const persistRes = persistDb(nextDb);
      return {
        ok: true,
        data: res.data.record,
        persisted: persistRes.persisted,
        ...(persistRes.storageWarning ? { storageWarning: persistRes.storageWarning } : {}),
      };
    },

    deleteEnquiry: (id) => {
      const session = get().session;
      if (!session || !hasDemoPermission(session.roleId, 'admin.enquiries.manage')) {
        return {
          ok: false,
          errorCode: 'UNAUTHORIZED',
          error: 'Current demo role does not have permission to delete enquiries.',
        };
      }
      const res = mockDbRepository.remove(get().db, 'enquiries', id);
      if (!res.ok || !res.data) return { ok: false, error: res.error, errorCode: res.errorCode };
      const nextDb = appendActivity(
        res.data.db,
        'ENQUIRY_DELETED',
        'enquiry',
        id,
        `Removed demo enquiry ${id}.`
      );
      const persistRes = persistDb(nextDb);
      return {
        ok: true,
        data: res.data.removedId,
        persisted: persistRes.persisted,
        ...(persistRes.storageWarning ? { storageWarning: persistRes.storageWarning } : {}),
      };
    },

    updateProjectDetails: (id, patch) => {
      const session = get().session;
      if (!session || !hasDemoPermission(session.roleId, 'admin.projects.manage')) {
        return {
          ok: false,
          errorCode: 'UNAUTHORIZED',
          error: 'Current demo role cannot modify studio project records.',
        };
      }
      if (patch.progressPercent !== undefined && !isValidProgressPercent(patch.progressPercent)) {
        return {
          ok: false,
          errorCode: 'VALIDATION_ERROR',
          error: 'Project progress must be between 0 and 100.',
        };
      }
      if (patch.sharedStudioNote !== undefined && !isAllowedStudioNote(patch.sharedStudioNote)) {
        return {
          ok: false,
          errorCode: 'VALIDATION_ERROR',
          error: 'Studio note must match an approved fictional preset from demo fixtures.',
        };
      }

      const res = mockDbRepository.update(get().db, 'projects', id, patch);
      if (!res.ok || !res.data) return { ok: false, error: res.error, errorCode: res.errorCode };
      const updated = res.data.record;
      let nextDb = appendActivity(
        res.data.db,
        'PROJECT_UPDATED',
        'project',
        id,
        `Updated "${updated.title}" (${updated.status}, ${updated.progressPercent}%).`
      );

      const now = new Date().toISOString();
      const notifRes = mockDbRepository.create(nextDb, 'notifications', {
        id: generateUniqueId('ntf'),
        recipientUserId: updated.ownerCustomerId,
        audience: 'client',
        title: `Project Update: ${updated.projectCode}`,
        message: patch.sharedStudioNote
          ? `New note: "${patch.sharedStudioNote}"`
          : `Status updated to ${formatProjectStatus(updated.status)}.`,
        read: false,
        relatedProjectId: updated.id,
        createdAt: now,
        updatedAt: now,
        isDemoData: true,
      });
      if (notifRes.ok && notifRes.data) {
        nextDb = notifRes.data.db;
      }

      const persistRes = persistDb(nextDb);
      return {
        ok: true,
        data: updated,
        persisted: persistRes.persisted,
        ...(persistRes.storageWarning ? { storageWarning: persistRes.storageWarning } : {}),
      };
    },

    updateBookingStatus: (id, status) => {
      const session = get().session;
      if (!session || !hasDemoPermission(session.roleId, 'admin.bookings.manage')) {
        return {
          ok: false,
          errorCode: 'UNAUTHORIZED',
          error: 'Current demo role does not have permission to update bookings.',
        };
      }
      const res = mockDbRepository.update(get().db, 'bookings', id, { status });
      if (!res.ok || !res.data) return { ok: false, error: res.error, errorCode: res.errorCode };
      const nextDb = appendActivity(
        res.data.db,
        'BOOKING_UPDATED',
        'booking',
        id,
        `Updated booking ${id} status to "${status}".`
      );
      const persistRes = persistDb(nextDb);
      return {
        ok: true,
        data: true,
        persisted: persistRes.persisted,
        ...(persistRes.storageWarning ? { storageWarning: persistRes.storageWarning } : {}),
      };
    },

    updateEditingTaskStage: (id, stage) => {
      const session = get().session;
      if (!session || !hasDemoPermission(session.roleId, 'admin.projects.manage')) {
        return {
          ok: false,
          errorCode: 'UNAUTHORIZED',
          error: 'Current demo role does not have permission to update post-production tasks.',
        };
      }
      if (!(EDITING_STAGES as readonly string[]).includes(stage)) {
        return {
          ok: false,
          errorCode: 'VALIDATION_ERROR',
          error: `Invalid editing stage "${String(stage)}".`,
        };
      }
      const res = mockDbRepository.update(get().db, 'editingTasks', id, { stage });
      if (!res.ok || !res.data) return { ok: false, error: res.error, errorCode: res.errorCode };
      const nextDb = appendActivity(
        res.data.db,
        'EDITING_TASK_UPDATED',
        'editingTask',
        id,
        `Moved editing task "${res.data.record.title}" to "${stage}".`
      );
      const persistRes = persistDb(nextDb);
      return {
        ok: true,
        data: res.data.record,
        persisted: persistRes.persisted,
        ...(persistRes.storageWarning ? { storageWarning: persistRes.storageWarning } : {}),
      };
    },

    toggleFavouritePhoto: (galleryId, assetId) => {
      const session = get().session;
      if (!session || !isValidRoleId(session.roleId)) {
        return { ok: false, errorCode: 'UNAUTHORIZED', error: 'No active demo session.' };
      }
      if (isGuestGalleryRole(session.roleId)) {
        return {
          ok: false,
          errorCode: 'UNAUTHORIZED',
          error: 'Guest Gallery Viewer is read-only and cannot modify favourites.',
        };
      }
      if (!hasDemoPermission(session.roleId, 'client.own_records.update')) {
        return {
          ok: false,
          errorCode: 'UNAUTHORIZED',
          error: 'Only owning customer accounts may mark gallery favourites.',
        };
      }
      const gallery = get().db.galleries.find((g) => g.id === galleryId);
      if (!gallery || gallery.ownerCustomerId !== session.userId) {
        return {
          ok: false,
          errorCode: 'UNAUTHORIZED',
          error: 'Cannot modify favourites for another customer gallery.',
        };
      }

      const existing = get().db.favouritePhotos.find(
        (f) =>
          f.galleryId === galleryId && f.assetId === assetId && f.ownerCustomerId === session.userId
      );
      if (existing) {
        const rem = mockDbRepository.remove(get().db, 'favouritePhotos', existing.id);
        if (!rem.ok || !rem.data) return { ok: false, error: rem.error, errorCode: rem.errorCode };
        const persistRes = persistDb(rem.data.db);
        return {
          ok: true,
          data: false,
          persisted: persistRes.persisted,
          ...(persistRes.storageWarning ? { storageWarning: persistRes.storageWarning } : {}),
        };
      }

      const now = new Date().toISOString();
      const createRes = mockDbRepository.create(get().db, 'favouritePhotos', {
        id: generateUniqueId('fav'),
        galleryId,
        assetId,
        ownerCustomerId: session.userId,
        createdAt: now,
        updatedAt: now,
        isDemoData: true,
      });
      if (!createRes.ok || !createRes.data) {
        return { ok: false, error: createRes.error, errorCode: createRes.errorCode };
      }
      const persistRes = persistDb(createRes.data.db);
      return {
        ok: true,
        data: true,
        persisted: persistRes.persisted,
        ...(persistRes.storageWarning ? { storageWarning: persistRes.storageWarning } : {}),
      };
    },

    markNotificationRead: (id) => {
      const session = get().session;
      if (!session || !isValidRoleId(session.roleId)) {
        return { ok: false, errorCode: 'UNAUTHORIZED', error: 'No active demo session.' };
      }
      if (isGuestGalleryRole(session.roleId)) {
        return {
          ok: false,
          errorCode: 'UNAUTHORIZED',
          error: 'Guest Gallery Viewer cannot modify notifications.',
        };
      }
      const target = get().db.notifications.find((n) => n.id === id);
      if (!target) {
        return { ok: false, errorCode: 'NOT_FOUND', error: `Notification "${id}" not found.` };
      }
      if (session.roleId !== 'super_admin_owner' && target.recipientUserId !== session.userId) {
        return {
          ok: false,
          errorCode: 'UNAUTHORIZED',
          error: 'Cannot update another user notification.',
        };
      }
      const res = mockDbRepository.update(get().db, 'notifications', id, { read: true });
      if (!res.ok || !res.data) return { ok: false, error: res.error, errorCode: res.errorCode };
      const persistRes = persistDb(res.data.db);
      return {
        ok: true,
        data: true,
        persisted: persistRes.persisted,
        ...(persistRes.storageWarning ? { storageWarning: persistRes.storageWarning } : {}),
      };
    },

    getRecordByIdTest: (collection, id) => mockDbRepository.getById(get().db, collection, id),

    triggerSimulatedError: (message) =>
      set({
        simulatedError:
          message ||
          'Simulated API failure: unable to reach mock repository. Use Retry to recover.',
      }),

    clearSimulatedError: () => set({ simulatedError: null }),

    dismissStorageWarning: () => set({ storageWarning: null }),
    dismissSessionWarning: () => set({ sessionWarning: null }),

    resetDemoData: (options) => {
      const session = get().session;
      if (!session || !hasDemoPermission(session.roleId, 'admin.demo.reset')) {
        return {
          ok: false,
          errorCode: 'UNAUTHORIZED',
          error: 'Only Super Admin / Owner role may reset the shared demo database.',
        };
      }
      if (options?.confirmed !== true) {
        return {
          ok: false,
          errorCode: 'VALIDATION_ERROR',
          error: 'Explicit confirmation is required before resetting demo data.',
        };
      }

      const rem = removeStorageKey(DEMO_DB_STORAGE_KEY);
      const freshSeed = createSeedMockDatabase();
      freshSeed.demoDataConfig = freshSeed.demoDataConfig.map((cfg) => ({
        ...cfg,
        lastResetAt: new Date().toISOString(),
      }));
      const writeRes = writeStorageJson(DEMO_DB_STORAGE_KEY, freshSeed);
      const persisted = rem.ok && writeRes.ok;
      const warning = persisted
        ? undefined
        : !writeRes.ok
          ? writeRes.error
          : !rem.ok
            ? rem.error
            : undefined;
      set({
        db: freshSeed,
        simulatedError: null,
        deniedTestMode: false,
        memoryOnlyMode: !persisted,
        storageWarning: warning ?? null,
      });
      return {
        ok: true,
        data: true,
        persisted,
        ...(warning ? { storageWarning: warning } : {}),
      };
    },

    rehydrateFromStorageForTest: () => {
      const nextDbLoad = loadInitialDb();
      const nextSessLoad = loadInitialSession();
      set({
        db: nextDbLoad.db,
        session: nextSessLoad.session,
        storageWarning: nextDbLoad.storageWarning,
        sessionWarning: nextSessLoad.sessionWarning,
        memoryOnlyMode: nextDbLoad.memoryOnlyMode,
        deniedTestMode: false,
      });
    },
  };
});

export function formatProjectStatus(status: ProjectStatus): string {
  const labels: Record<ProjectStatus, string> = {
    planning: 'Planning',
    scheduled: 'Scheduled',
    in_editing: 'In Editing',
    client_review: 'Client Review',
    delivered: 'Delivered',
  };
  return labels[status] || status;
}
