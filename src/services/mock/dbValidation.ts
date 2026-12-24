import { DEMO_DB_SCHEMA_VERSION } from '../../config/demoConfig';
import {
  getCanonicalServiceName,
  isAllowedEnquiryDate,
  isAllowedEnquiryNote,
  isAllowedEnquiryVenue,
  isAllowedStudioNote,
} from '../../config/demoFixtures';
import { isValidRoleId } from '../../config/roles';
import { PHOTOGRAPHY_SERVICES } from '../../data/servicesCatalogue';
import {
  BookingWorkflowStatus,
  CollectionName,
  DemoSession,
  EnquiryStatus,
  MockDatabaseSchema,
  ProjectStatus,
} from '../../types/database';

export const REQUIRED_COLLECTIONS: readonly CollectionName[] = [
  'users',
  'customerProfiles',
  'staffProfiles',
  'packages',
  'additionalServices',
  'portfolioItems',
  'stories',
  'films',
  'enquiries',
  'quotations',
  'bookings',
  'availabilitySlots',
  'projects',
  'shoots',
  'teamAssignments',
  'editingTasks',
  'mediaAssets',
  'galleries',
  'albums',
  'favouritePhotos',
  'photoSelections',
  'galleryAccess',
  'paymentSchedules',
  'paymentTransactions',
  'invoices',
  'receipts',
  'refunds',
  'expenses',
  'notifications',
  'messageTemplates',
  'communicationHistory',
  'supportRequests',
  'campaigns',
  'analyticsEvents',
  'aiRequests',
  'aiResponses',
  'aiApprovalRequests',
  'businessSettings',
  'activityLogs',
  'demoDataConfig',
] as const;

const COLLECTION_NAME_SET = new Set<string>(REQUIRED_COLLECTIONS);
const VALID_SERVICE_IDS = new Set<string>(PHOTOGRAPHY_SERVICES.map((s) => s.id));

export const ENQUIRY_STATUSES: readonly EnquiryStatus[] = [
  'new',
  'reviewing',
  'quoted',
  'converted',
  'archived',
] as const;

export const BOOKING_STATUSES: readonly BookingWorkflowStatus[] = [
  'pending',
  'confirmed',
  'in_progress',
  'completed',
  'cancelled',
] as const;

export const PROJECT_STATUSES: readonly ProjectStatus[] = [
  'planning',
  'scheduled',
  'in_editing',
  'client_review',
  'delivered',
] as const;

export const EDITING_STAGES = [
  'culling',
  'color_grading',
  'sound_mix',
  'album_layout',
  'ready',
] as const;

let refSequence = 0;

export function generateUniqueId(prefix: string): string {
  refSequence += 1;
  return `${prefix}-${Date.now()}-${refSequence}-${Math.floor(Math.random() * 10000)}`;
}

export function generateUniqueReferenceCode(
  prefix: string,
  existingCodes: Iterable<string>
): string {
  const taken = new Set(existingCodes);
  for (let attempt = 0; attempt < 100; attempt += 1) {
    refSequence += 1;
    const candidate = `${prefix}-${String(100 + ((refSequence * 37 + attempt * 13) % 900))}`;
    if (!taken.has(candidate)) return candidate;
  }
  return `${prefix}-${Date.now()}`;
}

export function isValidCollectionName(value: unknown): value is CollectionName {
  if (typeof value !== 'string') return false;
  return COLLECTION_NAME_SET.has(value);
}

export function isValidServiceId(serviceId: unknown): boolean {
  return typeof serviceId === 'string' && VALID_SERVICE_IDS.has(serviceId);
}

export function isValidProgressPercent(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100;
}

export function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function isFictionalDemoEmail(email: unknown): boolean {
  if (typeof email !== 'string') return false;
  const trimmed = email.trim().toLowerCase();
  return trimmed.endsWith('.local') || trimmed.endsWith('@example.local');
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export interface SchemaValidationResult {
  valid: boolean;
  error?: string;
}

/**
 * Validates the complete stored MockDatabaseSchema including schemaVersion,
 * all required collection arrays, unique record IDs, isDemoData flags, and
 * key relational references.
 */
export function validateDatabaseSchema(raw: unknown): SchemaValidationResult {
  if (!isPlainObject(raw)) {
    return { valid: false, error: 'Stored demo database is not an object.' };
  }

  if (raw.schemaVersion !== DEMO_DB_SCHEMA_VERSION) {
    return {
      valid: false,
      error: `Stored demo schema version "${String(raw.schemaVersion)}" does not match expected version ${DEMO_DB_SCHEMA_VERSION}.`,
    };
  }

  for (const collection of REQUIRED_COLLECTIONS) {
    const items = raw[collection];
    if (!Array.isArray(items)) {
      return {
        valid: false,
        error: `Malformed demo database: required collection "${collection}" is missing or not an array.`,
      };
    }

    const seenIds = new Set<string>();
    for (const item of items) {
      if (!isPlainObject(item)) {
        return {
          valid: false,
          error: `Malformed demo database: record in "${collection}" is not an object.`,
        };
      }
      if (!isNonEmptyString(item.id)) {
        return {
          valid: false,
          error: `Malformed demo database: record in "${collection}" is missing a valid string ID.`,
        };
      }
      if (seenIds.has(item.id)) {
        return {
          valid: false,
          error: `Malformed demo database: duplicate ID "${item.id}" found in "${collection}".`,
        };
      }
      seenIds.add(item.id);
      if (item.isDemoData !== true) {
        return {
          valid: false,
          error: `Malformed demo database: record "${item.id}" in "${collection}" lacks isDemoData: true.`,
        };
      }
    }
  }

  const db = raw as unknown as MockDatabaseSchema;
  const userById = new Map<string, (typeof db.users)[number]>();
  for (const user of db.users) {
    if (!isValidRoleId(user.roleId)) {
      return {
        valid: false,
        error: `Malformed demo database: user "${user.id}" holds invalid role "${String(user.roleId)}".`,
      };
    }
    userById.set(user.id, user);
  }

  const enquiryById = new Map(db.enquiries.map((e) => [e.id, e]));
  const bookingById = new Map(db.bookings.map((b) => [b.id, b]));
  const projectById = new Map(db.projects.map((p) => [p.id, p]));
  const galleryById = new Map(db.galleries.map((g) => [g.id, g]));
  const albumById = new Map(db.albums.map((a) => [a.id, a]));
  const assetById = new Map(db.mediaAssets.map((a) => [a.id, a]));
  const invoiceById = new Map(db.invoices.map((i) => [i.id, i]));
  const txById = new Map(db.paymentTransactions.map((t) => [t.id, t]));

  for (const enq of db.enquiries) {
    const owner = userById.get(enq.ownerCustomerId);
    if (!owner || owner.accountType !== 'customer') {
      return {
        valid: false,
        error: `Malformed enquiry "${enq.id}": ownerCustomerId "${enq.ownerCustomerId}" does not reference a seeded customer.`,
      };
    }
    if (!isValidServiceId(enq.serviceId)) {
      return {
        valid: false,
        error: `Malformed enquiry "${enq.id}": unknown serviceId "${enq.serviceId}".`,
      };
    }
    const canonicalService = getCanonicalServiceName(enq.serviceId);
    if (!canonicalService || enq.serviceName !== canonicalService) {
      return {
        valid: false,
        error: `Malformed enquiry "${enq.id}": serviceName "${String(enq.serviceName)}" does not match canonical catalogue name.`,
      };
    }
    if (!isFictionalDemoEmail(enq.customerEmail)) {
      return {
        valid: false,
        error: `Malformed enquiry "${enq.id}": customerEmail must use a fictional ".local" address.`,
      };
    }
    if (enq.customerEmail.trim().toLowerCase() !== owner.email.toLowerCase()) {
      return {
        valid: false,
        error: `Malformed enquiry "${enq.id}": customerEmail does not match owner "${owner.id}".`,
      };
    }
    if (enq.customerName.trim() !== owner.displayName) {
      return {
        valid: false,
        error: `Malformed enquiry "${enq.id}": customerName does not match owner "${owner.id}".`,
      };
    }
    if (!isAllowedEnquiryDate(enq.preferredDate)) {
      return {
        valid: false,
        error: `Malformed enquiry "${enq.id}": preferredDate "${String(enq.preferredDate)}" is not an approved synthetic preset.`,
      };
    }
    if (!isAllowedEnquiryVenue(enq.venueLabel)) {
      return {
        valid: false,
        error: `Malformed enquiry "${enq.id}": venueLabel is not an approved synthetic preset.`,
      };
    }
    if (!isAllowedEnquiryNote(enq.notes)) {
      return {
        valid: false,
        error: `Malformed enquiry "${enq.id}": notes value is not an approved synthetic preset.`,
      };
    }
    if (!ENQUIRY_STATUSES.includes(enq.status)) {
      return {
        valid: false,
        error: `Malformed enquiry "${enq.id}": invalid status "${String(enq.status)}".`,
      };
    }
  }

  for (const qt of db.quotations) {
    const enquiry = enquiryById.get(qt.enquiryId);
    if (!enquiry) {
      return {
        valid: false,
        error: `Malformed quotation "${qt.id}": unknown enquiryId "${qt.enquiryId}".`,
      };
    }
    if (qt.ownerCustomerId !== enquiry.ownerCustomerId) {
      return {
        valid: false,
        error: `Malformed quotation "${qt.id}": ownerCustomerId "${qt.ownerCustomerId}" does not match enquiry owner "${enquiry.ownerCustomerId}".`,
      };
    }
  }

  for (const bk of db.bookings) {
    const owner = userById.get(bk.ownerCustomerId);
    if (!owner || owner.accountType !== 'customer') {
      return {
        valid: false,
        error: `Malformed booking "${bk.id}": ownerCustomerId "${bk.ownerCustomerId}" does not reference a seeded customer.`,
      };
    }
    if (!isValidServiceId(bk.serviceId)) {
      return {
        valid: false,
        error: `Malformed booking "${bk.id}": unknown serviceId "${bk.serviceId}".`,
      };
    }
    const canonicalService = getCanonicalServiceName(bk.serviceId);
    if (!canonicalService || bk.serviceName !== canonicalService) {
      return {
        valid: false,
        error: `Malformed booking "${bk.id}": serviceName does not match canonical catalogue name.`,
      };
    }
    if (bk.enquiryId) {
      const enquiry = enquiryById.get(bk.enquiryId);
      if (!enquiry) {
        return {
          valid: false,
          error: `Malformed booking "${bk.id}": unknown enquiryId "${bk.enquiryId}".`,
        };
      }
      if (enquiry.ownerCustomerId !== bk.ownerCustomerId) {
        return {
          valid: false,
          error: `Malformed booking "${bk.id}": ownerCustomerId "${bk.ownerCustomerId}" does not match enquiry owner "${enquiry.ownerCustomerId}".`,
        };
      }
    }
    if (!BOOKING_STATUSES.includes(bk.status)) {
      return {
        valid: false,
        error: `Malformed booking "${bk.id}": invalid status "${String(bk.status)}".`,
      };
    }
  }

  for (const prj of db.projects) {
    const owner = userById.get(prj.ownerCustomerId);
    if (!owner || owner.accountType !== 'customer') {
      return {
        valid: false,
        error: `Malformed project "${prj.id}": ownerCustomerId "${prj.ownerCustomerId}" does not reference a seeded customer.`,
      };
    }
    if (!isValidServiceId(prj.serviceId)) {
      return {
        valid: false,
        error: `Malformed project "${prj.id}": unknown serviceId "${prj.serviceId}".`,
      };
    }
    const canonicalService = getCanonicalServiceName(prj.serviceId);
    if (!canonicalService || prj.serviceName !== canonicalService) {
      return {
        valid: false,
        error: `Malformed project "${prj.id}": serviceName does not match canonical catalogue name.`,
      };
    }
    if (prj.bookingId) {
      const booking = bookingById.get(prj.bookingId);
      if (!booking) {
        return {
          valid: false,
          error: `Malformed project "${prj.id}": unknown bookingId "${prj.bookingId}".`,
        };
      }
      if (booking.ownerCustomerId !== prj.ownerCustomerId) {
        return {
          valid: false,
          error: `Malformed project "${prj.id}": ownerCustomerId "${prj.ownerCustomerId}" does not match booking owner "${booking.ownerCustomerId}".`,
        };
      }
    }
    if (!PROJECT_STATUSES.includes(prj.status)) {
      return {
        valid: false,
        error: `Malformed project "${prj.id}": invalid status "${String(prj.status)}".`,
      };
    }
    if (!isValidProgressPercent(prj.progressPercent)) {
      return {
        valid: false,
        error: `Malformed project "${prj.id}": progressPercent must be between 0 and 100.`,
      };
    }
    if (!isAllowedStudioNote(prj.sharedStudioNote)) {
      return {
        valid: false,
        error: `Malformed project "${prj.id}": sharedStudioNote is not an approved synthetic preset.`,
      };
    }
  }

  for (const shoot of db.shoots) {
    const project = projectById.get(shoot.projectId);
    if (!project) {
      return {
        valid: false,
        error: `Malformed shoot "${shoot.id}": unknown projectId "${shoot.projectId}".`,
      };
    }
    if (shoot.ownerCustomerId !== project.ownerCustomerId) {
      return {
        valid: false,
        error: `Malformed shoot "${shoot.id}": ownerCustomerId does not match project "${project.id}".`,
      };
    }
  }

  for (const task of db.editingTasks) {
    const project = projectById.get(task.projectId);
    if (!project) {
      return {
        valid: false,
        error: `Malformed editingTask "${task.id}": unknown projectId "${task.projectId}".`,
      };
    }
    if (task.ownerCustomerId !== project.ownerCustomerId) {
      return {
        valid: false,
        error: `Malformed editingTask "${task.id}": ownerCustomerId does not match project "${project.id}".`,
      };
    }
    if (!(EDITING_STAGES as readonly string[]).includes(task.stage)) {
      return {
        valid: false,
        error: `Malformed editingTask "${task.id}": invalid stage "${String(task.stage)}".`,
      };
    }
  }

  for (const gal of db.galleries) {
    const project = projectById.get(gal.projectId);
    if (!project || !userById.has(gal.ownerCustomerId)) {
      return {
        valid: false,
        error: `Malformed gallery "${gal.id}": invalid projectId or ownerCustomerId reference.`,
      };
    }
    if (gal.ownerCustomerId !== project.ownerCustomerId) {
      return {
        valid: false,
        error: `Malformed gallery "${gal.id}": ownerCustomerId "${gal.ownerCustomerId}" does not match project owner "${project.ownerCustomerId}".`,
      };
    }
  }

  for (const album of db.albums) {
    const project = projectById.get(album.projectId);
    if (!project || !userById.has(album.ownerCustomerId)) {
      return {
        valid: false,
        error: `Malformed album "${album.id}": invalid projectId or ownerCustomerId reference.`,
      };
    }
    if (album.ownerCustomerId !== project.ownerCustomerId) {
      return {
        valid: false,
        error: `Malformed album "${album.id}": ownerCustomerId does not match project "${project.id}".`,
      };
    }
  }

  for (const asset of db.mediaAssets) {
    if (asset.projectId) {
      const project = projectById.get(asset.projectId);
      if (!project) {
        return {
          valid: false,
          error: `Malformed mediaAsset "${asset.id}": unknown projectId "${asset.projectId}".`,
        };
      }
      if (!asset.ownerCustomerId || asset.ownerCustomerId !== project.ownerCustomerId) {
        return {
          valid: false,
          error: `Malformed mediaAsset "${asset.id}": ownerCustomerId must match project "${project.id}" owner.`,
        };
      }
    } else if (asset.ownerCustomerId && !userById.has(asset.ownerCustomerId)) {
      return {
        valid: false,
        error: `Malformed mediaAsset "${asset.id}": unknown ownerCustomerId "${asset.ownerCustomerId}".`,
      };
    }
  }

  for (const fav of db.favouritePhotos) {
    const gallery = galleryById.get(fav.galleryId);
    const asset = assetById.get(fav.assetId);
    if (!gallery || !asset) {
      return {
        valid: false,
        error: `Malformed favouritePhoto "${fav.id}": invalid galleryId or assetId reference.`,
      };
    }
    if (fav.ownerCustomerId !== gallery.ownerCustomerId) {
      return {
        valid: false,
        error: `Malformed favouritePhoto "${fav.id}": ownerCustomerId does not match gallery owner.`,
      };
    }
    if (
      asset.projectId !== gallery.projectId ||
      asset.ownerCustomerId !== gallery.ownerCustomerId
    ) {
      return {
        valid: false,
        error: `Malformed favouritePhoto "${fav.id}": media asset does not belong to gallery owner/project.`,
      };
    }
  }

  for (const sel of db.photoSelections) {
    const gallery = galleryById.get(sel.galleryId);
    const album = albumById.get(sel.albumId);
    if (!gallery || !album) {
      return {
        valid: false,
        error: `Malformed photoSelection "${sel.id}": invalid galleryId or albumId reference.`,
      };
    }
    if (
      sel.ownerCustomerId !== gallery.ownerCustomerId ||
      album.ownerCustomerId !== gallery.ownerCustomerId ||
      album.projectId !== gallery.projectId
    ) {
      return {
        valid: false,
        error: `Malformed photoSelection "${sel.id}": gallery, album, and owner do not match.`,
      };
    }
    if (!Array.isArray(sel.selectedAssetIds)) {
      return {
        valid: false,
        error: `Malformed photoSelection "${sel.id}": selectedAssetIds must be an array.`,
      };
    }
    for (const assetId of sel.selectedAssetIds) {
      const asset = assetById.get(assetId);
      if (
        !asset ||
        asset.projectId !== gallery.projectId ||
        asset.ownerCustomerId !== gallery.ownerCustomerId
      ) {
        return {
          valid: false,
          error: `Malformed photoSelection "${sel.id}": asset "${assetId}" does not belong to gallery owner/project.`,
        };
      }
    }
  }

  for (const acc of db.galleryAccess) {
    const gallery = galleryById.get(acc.galleryId);
    const user = userById.get(acc.userId);
    if (!gallery || !user) {
      return {
        valid: false,
        error: `Malformed galleryAccess "${acc.id}": invalid galleryId or userId reference.`,
      };
    }
    if (acc.accessLevel === 'owner' && user.id !== gallery.ownerCustomerId) {
      return {
        valid: false,
        error: `Malformed galleryAccess "${acc.id}": owner access userId "${user.id}" does not match gallery owner "${gallery.ownerCustomerId}".`,
      };
    }
    if (acc.accessLevel === 'guest_view' && user.accountType !== 'guest') {
      return {
        valid: false,
        error: `Malformed galleryAccess "${acc.id}": guest_view access must reference a guest account.`,
      };
    }
  }

  for (const ps of db.paymentSchedules) {
    const booking = bookingById.get(ps.bookingId);
    if (!booking || !userById.has(ps.ownerCustomerId)) {
      return {
        valid: false,
        error: `Malformed paymentSchedule "${ps.id}": invalid bookingId or ownerCustomerId.`,
      };
    }
    if (ps.ownerCustomerId !== booking.ownerCustomerId) {
      return {
        valid: false,
        error: `Malformed paymentSchedule "${ps.id}": ownerCustomerId does not match booking "${booking.id}".`,
      };
    }
    if (!Array.isArray(ps.milestones)) {
      return {
        valid: false,
        error: `Malformed paymentSchedule "${ps.id}": milestones must be an array.`,
      };
    }
    const pctTotal = ps.milestones.reduce((sum, m) => sum + (m?.percentage ?? 0), 0);
    if (pctTotal !== 100) {
      return {
        valid: false,
        error: `Malformed paymentSchedule "${ps.id}": milestone percentages must total 100.`,
      };
    }
  }

  for (const tx of db.paymentTransactions) {
    const booking = bookingById.get(tx.bookingId);
    if (!booking) {
      return {
        valid: false,
        error: `Malformed paymentTransaction "${tx.id}": unknown bookingId "${tx.bookingId}".`,
      };
    }
    if (tx.ownerCustomerId !== booking.ownerCustomerId) {
      return {
        valid: false,
        error: `Malformed paymentTransaction "${tx.id}": ownerCustomerId does not match booking "${booking.id}".`,
      };
    }
  }

  for (const inv of db.invoices) {
    const booking = bookingById.get(inv.bookingId);
    if (!booking) {
      return {
        valid: false,
        error: `Malformed invoice "${inv.id}": unknown bookingId "${inv.bookingId}".`,
      };
    }
    if (inv.ownerCustomerId !== booking.ownerCustomerId) {
      return {
        valid: false,
        error: `Malformed invoice "${inv.id}": ownerCustomerId does not match booking "${booking.id}".`,
      };
    }
  }

  for (const rcpt of db.receipts) {
    const invoice = invoiceById.get(rcpt.invoiceId);
    if (!invoice) {
      return {
        valid: false,
        error: `Malformed receipt "${rcpt.id}": unknown invoiceId "${rcpt.invoiceId}".`,
      };
    }
    if (rcpt.ownerCustomerId !== invoice.ownerCustomerId) {
      return {
        valid: false,
        error: `Malformed receipt "${rcpt.id}": ownerCustomerId does not match invoice "${invoice.id}".`,
      };
    }
  }

  for (const refund of db.refunds) {
    const tx = txById.get(refund.transactionId);
    if (!tx) {
      return {
        valid: false,
        error: `Malformed refund "${refund.id}": unknown transactionId "${refund.transactionId}".`,
      };
    }
    if (refund.ownerCustomerId !== tx.ownerCustomerId) {
      return {
        valid: false,
        error: `Malformed refund "${refund.id}": ownerCustomerId does not match transaction "${tx.id}".`,
      };
    }
  }

  for (const ntf of db.notifications) {
    if (!userById.has(ntf.recipientUserId)) {
      return {
        valid: false,
        error: `Malformed notification "${ntf.id}": unknown recipientUserId "${ntf.recipientUserId}".`,
      };
    }
    if (ntf.audience === 'client' && ntf.relatedProjectId) {
      const project = projectById.get(ntf.relatedProjectId);
      if (!project) {
        return {
          valid: false,
          error: `Malformed notification "${ntf.id}": unknown relatedProjectId "${ntf.relatedProjectId}".`,
        };
      }
      if (ntf.recipientUserId !== project.ownerCustomerId) {
        return {
          valid: false,
          error: `Malformed notification "${ntf.id}": client recipient does not match related project owner.`,
        };
      }
    }
  }

  return { valid: true };
}

/**
 * Validates a persisted DemoSession against the active seeded database.
 * Rejects tampered sessions, unknown users, inherited prototype roles,
 * or sessions whose roleId disagrees with the seeded user record.
 */
export function validateSessionAgainstDb(
  rawSession: unknown,
  db: MockDatabaseSchema
): { valid: true; session: DemoSession } | { valid: false; error: string } {
  if (!isPlainObject(rawSession)) {
    return { valid: false, error: 'Persisted demo session is not a valid object.' };
  }
  if (rawSession.isDemoSession !== true) {
    return { valid: false, error: 'Persisted session lacks valid isDemoSession marker.' };
  }
  if (!isNonEmptyString(rawSession.sessionId) || !isNonEmptyString(rawSession.userId)) {
    return { valid: false, error: 'Persisted session is missing sessionId or userId.' };
  }
  if (!isValidRoleId(rawSession.roleId)) {
    return { valid: false, error: 'Persisted session holds an unrecognized role ID.' };
  }

  const seededUser = db.users.find((u) => u.id === rawSession.userId);
  if (!seededUser) {
    return {
      valid: false,
      error: `Persisted session user "${rawSession.userId}" does not exist in fictional user seed.`,
    };
  }
  if (seededUser.roleId !== rawSession.roleId) {
    return {
      valid: false,
      error: 'Persisted session role does not match the seeded user identity.',
    };
  }

  return {
    valid: true,
    session: {
      sessionId: rawSession.sessionId,
      userId: seededUser.id,
      roleId: seededUser.roleId,
      email: seededUser.email,
      displayName: seededUser.displayName,
      startedAt: isNonEmptyString(rawSession.startedAt)
        ? rawSession.startedAt
        : new Date().toISOString(),
      isDemoSession: true,
    },
  };
}
