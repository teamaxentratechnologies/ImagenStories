import {
  getCanonicalServiceName,
  isAllowedEnquiryDate,
  isAllowedEnquiryNote,
  isAllowedEnquiryVenue,
  isAllowedStudioNote,
} from '../../config/demoFixtures';
import {
  AlbumRecord,
  ApiResult,
  BookingRecord,
  CollectionName,
  EditingTaskRecord,
  EnquiryRecord,
  FavouritePhotoRecord,
  GalleryAccessRecord,
  GalleryRecord,
  InvoiceRecord,
  MediaAssetRecord,
  MockDatabaseSchema,
  NotificationRecord,
  PaymentScheduleRecord,
  PaymentTransactionRecord,
  PhotographyProjectRecord,
  PhotoSelectionRecord,
  QuotationRecord,
  ReceiptRecord,
  RefundRecord,
  ShootRecord,
} from '../../types/database';
import { CollectionItem, IMockDbRepository } from '../interfaces/mockDbService';
import {
  BOOKING_STATUSES,
  EDITING_STAGES,
  ENQUIRY_STATUSES,
  isFictionalDemoEmail,
  isNonEmptyString,
  isValidCollectionName,
  isValidProgressPercent,
  isValidServiceId,
  PROJECT_STATUSES,
} from './dbValidation';

function validateId(id: unknown): string | null {
  if (!isNonEmptyString(id)) {
    return 'Record ID must be a non-empty string.';
  }
  return null;
}

function validateCollectionAccess(
  db: MockDatabaseSchema,
  collection: unknown
):
  | { ok: true; name: CollectionName; items: Array<{ id: string }> }
  | { ok: false; errorCode: ApiResult<never>['errorCode']; error: string } {
  if (!isValidCollectionName(collection)) {
    return {
      ok: false,
      errorCode: 'VALIDATION_ERROR',
      error: `Invalid or unknown collection "${String(collection)}".`,
    };
  }
  const items = db[collection];
  if (!Array.isArray(items)) {
    return {
      ok: false,
      errorCode: 'NOT_FOUND',
      error: `Collection "${collection}" is unavailable.`,
    };
  }
  return { ok: true, name: collection, items: items as Array<{ id: string }> };
}

function validateDomainConstraints(
  db: MockDatabaseSchema,
  collection: CollectionName,
  candidate: Record<string, unknown>
): string | null {
  const userById = new Map(db.users.map((u) => [u.id, u]));
  const customerUserById = new Map(
    db.users.filter((u) => u.accountType === 'customer').map((u) => [u.id, u])
  );

  if (collection === 'enquiries') {
    const enq = candidate as unknown as EnquiryRecord;
    const owner = customerUserById.get(enq.ownerCustomerId);
    if (!owner) {
      return `Enquiry ownerCustomerId "${String(enq.ownerCustomerId)}" does not reference a seeded fictional customer.`;
    }
    if (!isValidServiceId(enq.serviceId)) {
      return `Enquiry serviceId "${String(enq.serviceId)}" does not reference any of the 11 catalogue services.`;
    }
    const canonicalService = getCanonicalServiceName(enq.serviceId);
    if (!canonicalService || enq.serviceName !== canonicalService) {
      return `Enquiry serviceName "${String(enq.serviceName)}" does not match the canonical service name for "${enq.serviceId}".`;
    }
    if (!ENQUIRY_STATUSES.includes(enq.status)) {
      return `Invalid enquiry status "${String(enq.status)}".`;
    }
    if (!isFictionalDemoEmail(enq.customerEmail)) {
      return 'Only fictional ".local" placeholder customer emails are permitted in Phase F01 demo mode.';
    }
    if (enq.customerEmail.trim().toLowerCase() !== owner.email.toLowerCase()) {
      return `Customer email must match the seeded fictional fixture for "${owner.id}".`;
    }
    if (enq.customerName.trim() !== owner.displayName) {
      return `Customer name must match the seeded fictional fixture for "${owner.id}".`;
    }
    if (!isAllowedEnquiryDate(enq.preferredDate)) {
      return 'Preferred date must match an approved synthetic demo date preset.';
    }
    if (!isAllowedEnquiryVenue(enq.venueLabel)) {
      return 'Venue label must match an approved synthetic demo venue preset.';
    }
    if (!isAllowedEnquiryNote(enq.notes)) {
      return 'Enquiry note must match an approved synthetic demo note preset.';
    }
  }

  if (collection === 'quotations') {
    const qt = candidate as unknown as QuotationRecord;
    const enquiry = db.enquiries.find((e) => e.id === qt.enquiryId);
    if (!enquiry) {
      return `Quotation enquiryId "${String(qt.enquiryId)}" does not exist.`;
    }
    if (qt.ownerCustomerId !== enquiry.ownerCustomerId) {
      return 'Quotation ownerCustomerId must match the owning customer of the enquiry.';
    }
  }

  if (collection === 'bookings') {
    const bk = candidate as unknown as BookingRecord;
    if (!customerUserById.has(bk.ownerCustomerId)) {
      return `Booking ownerCustomerId "${String(bk.ownerCustomerId)}" is not a seeded customer.`;
    }
    if (!isValidServiceId(bk.serviceId)) {
      return `Booking serviceId "${String(bk.serviceId)}" does not reference a valid catalogue service.`;
    }
    const canonicalService = getCanonicalServiceName(bk.serviceId);
    if (!canonicalService || bk.serviceName !== canonicalService) {
      return 'Booking serviceName must match the canonical catalogue service name.';
    }
    if (bk.enquiryId) {
      const enquiry = db.enquiries.find((e) => e.id === bk.enquiryId);
      if (!enquiry) {
        return `Booking enquiryId "${String(bk.enquiryId)}" does not exist.`;
      }
      if (enquiry.ownerCustomerId !== bk.ownerCustomerId) {
        return 'Booking ownerCustomerId must match the owning customer of the linked enquiry.';
      }
    }
    if (!BOOKING_STATUSES.includes(bk.status)) {
      return `Invalid booking status "${String(bk.status)}".`;
    }
  }

  if (collection === 'projects') {
    const prj = candidate as unknown as PhotographyProjectRecord;
    if (!customerUserById.has(prj.ownerCustomerId)) {
      return `Project ownerCustomerId "${String(prj.ownerCustomerId)}" is not a seeded customer.`;
    }
    if (!isValidServiceId(prj.serviceId)) {
      return `Project serviceId "${String(prj.serviceId)}" does not reference a valid catalogue service.`;
    }
    const canonicalService = getCanonicalServiceName(prj.serviceId);
    if (!canonicalService || prj.serviceName !== canonicalService) {
      return 'Project serviceName must match the canonical catalogue service name.';
    }
    if (prj.bookingId) {
      const booking = db.bookings.find((b) => b.id === prj.bookingId);
      if (!booking) {
        return `Project bookingId "${String(prj.bookingId)}" does not exist.`;
      }
      if (booking.ownerCustomerId !== prj.ownerCustomerId) {
        return 'Project ownerCustomerId must match the owning customer of the linked booking.';
      }
    }
    if (!PROJECT_STATUSES.includes(prj.status)) {
      return `Invalid project status "${String(prj.status)}".`;
    }
    if (!isValidProgressPercent(prj.progressPercent)) {
      return 'Project progressPercent must be a number between 0 and 100.';
    }
    if (!isAllowedStudioNote(prj.sharedStudioNote)) {
      return 'Studio note must match an approved fictional preset from demo fixtures.';
    }
  }

  if (collection === 'shoots') {
    const shoot = candidate as unknown as ShootRecord;
    const project = db.projects.find((p) => p.id === shoot.projectId);
    if (!project) {
      return `Shoot projectId "${String(shoot.projectId)}" does not exist.`;
    }
    if (shoot.ownerCustomerId !== project.ownerCustomerId) {
      return 'Shoot ownerCustomerId must match the owning customer of the project.';
    }
  }

  if (collection === 'editingTasks') {
    const task = candidate as unknown as EditingTaskRecord;
    if (!(EDITING_STAGES as readonly string[]).includes(task.stage)) {
      return `Invalid editing task stage "${String(task.stage)}".`;
    }
    const project = db.projects.find((p) => p.id === task.projectId);
    if (!project) {
      return `Editing task projectId "${String(task.projectId)}" does not exist.`;
    }
    if (task.ownerCustomerId !== project.ownerCustomerId) {
      return 'Editing task ownerCustomerId must match the owning customer of the project.';
    }
  }

  if (collection === 'galleries') {
    const gal = candidate as unknown as GalleryRecord;
    const project = db.projects.find((p) => p.id === gal.projectId);
    if (!project) {
      return `Gallery projectId "${String(gal.projectId)}" does not exist.`;
    }
    if (gal.ownerCustomerId !== project.ownerCustomerId) {
      return 'Gallery ownerCustomerId must match the owning customer of the project.';
    }
  }

  if (collection === 'albums') {
    const alb = candidate as unknown as AlbumRecord;
    const project = db.projects.find((p) => p.id === alb.projectId);
    if (!project) {
      return `Album projectId "${String(alb.projectId)}" does not exist.`;
    }
    if (alb.ownerCustomerId !== project.ownerCustomerId) {
      return 'Album ownerCustomerId must match the owning customer of the project.';
    }
  }

  if (collection === 'mediaAssets') {
    const asset = candidate as unknown as MediaAssetRecord;
    if (asset.projectId) {
      const project = db.projects.find((p) => p.id === asset.projectId);
      if (!project) {
        return `Media asset projectId "${String(asset.projectId)}" does not exist.`;
      }
      if (!asset.ownerCustomerId || asset.ownerCustomerId !== project.ownerCustomerId) {
        return 'Media asset ownerCustomerId must match the owning customer of the project.';
      }
    } else if (asset.ownerCustomerId && !userById.has(asset.ownerCustomerId)) {
      return `Media asset ownerCustomerId "${String(asset.ownerCustomerId)}" does not exist.`;
    }
  }

  if (collection === 'notifications') {
    const ntf = candidate as unknown as NotificationRecord;
    if (!userById.has(ntf.recipientUserId)) {
      return `Notification recipientUserId "${String(ntf.recipientUserId)}" does not exist.`;
    }
    if (ntf.audience === 'client' && ntf.relatedProjectId) {
      const project = db.projects.find((p) => p.id === ntf.relatedProjectId);
      if (!project) {
        return `Notification relatedProjectId "${String(ntf.relatedProjectId)}" does not exist.`;
      }
      if (ntf.recipientUserId !== project.ownerCustomerId) {
        return 'Client notification recipient must match the owning customer of the related project.';
      }
    }
  }

  if (collection === 'favouritePhotos') {
    const fav = candidate as unknown as FavouritePhotoRecord;
    const gallery = db.galleries.find((g) => g.id === fav.galleryId);
    if (!gallery) {
      return `Favourite galleryId "${String(fav.galleryId)}" does not exist.`;
    }
    if (gallery.ownerCustomerId !== fav.ownerCustomerId) {
      return 'Favourite photo owner does not match the owning customer of the gallery.';
    }
    const asset = db.mediaAssets.find((a) => a.id === fav.assetId);
    if (
      !asset ||
      asset.projectId !== gallery.projectId ||
      asset.ownerCustomerId !== gallery.ownerCustomerId
    ) {
      return `Media asset "${String(fav.assetId)}" does not belong to gallery "${gallery.id}".`;
    }
  }

  if (collection === 'photoSelections') {
    const sel = candidate as unknown as PhotoSelectionRecord;
    const gallery = db.galleries.find((g) => g.id === sel.galleryId);
    const album = db.albums.find((a) => a.id === sel.albumId);
    if (!gallery || !album) {
      return 'Photo selection must reference valid gallery and album records.';
    }
    if (
      sel.ownerCustomerId !== gallery.ownerCustomerId ||
      album.ownerCustomerId !== gallery.ownerCustomerId ||
      album.projectId !== gallery.projectId
    ) {
      return 'Photo selection owner, gallery, and album must belong to the same customer/project.';
    }
    if (!Array.isArray(sel.selectedAssetIds)) {
      return 'Photo selection selectedAssetIds must be an array.';
    }
    for (const assetId of sel.selectedAssetIds) {
      const asset = db.mediaAssets.find((a) => a.id === assetId);
      if (
        !asset ||
        asset.projectId !== gallery.projectId ||
        asset.ownerCustomerId !== gallery.ownerCustomerId
      ) {
        return `Selected asset "${String(assetId)}" does not belong to gallery "${gallery.id}".`;
      }
    }
  }

  if (collection === 'galleryAccess') {
    const acc = candidate as unknown as GalleryAccessRecord;
    const gallery = db.galleries.find((g) => g.id === acc.galleryId);
    const user = userById.get(acc.userId);
    if (!gallery || !user) {
      return 'Gallery access must reference existing gallery and user records.';
    }
    if (acc.accessLevel === 'owner' && user.id !== gallery.ownerCustomerId) {
      return 'Owner gallery access must reference the owning customer of the gallery.';
    }
    if (acc.accessLevel === 'guest_view' && user.accountType !== 'guest') {
      return 'Guest gallery access must reference a guest account.';
    }
  }

  if (collection === 'paymentSchedules') {
    const ps = candidate as unknown as PaymentScheduleRecord;
    const booking = db.bookings.find((b) => b.id === ps.bookingId);
    if (!booking) {
      return `Payment schedule bookingId "${String(ps.bookingId)}" does not exist.`;
    }
    if (ps.ownerCustomerId !== booking.ownerCustomerId) {
      return 'Payment schedule ownerCustomerId must match the owning customer of the booking.';
    }
  }

  if (collection === 'paymentTransactions') {
    const tx = candidate as unknown as PaymentTransactionRecord;
    const booking = db.bookings.find((b) => b.id === tx.bookingId);
    if (!booking) {
      return `Payment transaction bookingId "${String(tx.bookingId)}" does not exist.`;
    }
    if (tx.ownerCustomerId !== booking.ownerCustomerId) {
      return 'Payment transaction ownerCustomerId must match the owning customer of the booking.';
    }
  }

  if (collection === 'invoices') {
    const inv = candidate as unknown as InvoiceRecord;
    const booking = db.bookings.find((b) => b.id === inv.bookingId);
    if (!booking) {
      return `Invoice bookingId "${String(inv.bookingId)}" does not exist.`;
    }
    if (inv.ownerCustomerId !== booking.ownerCustomerId) {
      return 'Invoice ownerCustomerId must match the owning customer of the booking.';
    }
  }

  if (collection === 'receipts') {
    const rcpt = candidate as unknown as ReceiptRecord;
    const invoice = db.invoices.find((i) => i.id === rcpt.invoiceId);
    if (!invoice) {
      return `Receipt invoiceId "${String(rcpt.invoiceId)}" does not exist.`;
    }
    if (rcpt.ownerCustomerId !== invoice.ownerCustomerId) {
      return 'Receipt ownerCustomerId must match the owning customer of the invoice.';
    }
  }

  if (collection === 'refunds') {
    const refund = candidate as unknown as RefundRecord;
    const tx = db.paymentTransactions.find((t) => t.id === refund.transactionId);
    if (!tx) {
      return `Refund transactionId "${String(refund.transactionId)}" does not exist.`;
    }
    if (refund.ownerCustomerId !== tx.ownerCustomerId) {
      return 'Refund ownerCustomerId must match the owning customer of the transaction.';
    }
  }

  return null;
}

class MockDbRepository implements IMockDbRepository {
  list<K extends CollectionName>(
    db: MockDatabaseSchema,
    collection: K
  ): ApiResult<CollectionItem<K>[]> {
    const access = validateCollectionAccess(db, collection);
    if (!access.ok) return access as ApiResult<CollectionItem<K>[]>;
    return { ok: true, data: [...(access.items as unknown as CollectionItem<K>[])] };
  }

  getById<K extends CollectionName>(
    db: MockDatabaseSchema,
    collection: K,
    id: string
  ): ApiResult<CollectionItem<K>> {
    const access = validateCollectionAccess(db, collection);
    if (!access.ok) return access as ApiResult<CollectionItem<K>>;
    const idError = validateId(id);
    if (idError) {
      return { ok: false, errorCode: 'VALIDATION_ERROR', error: idError };
    }
    const match = (access.items as unknown as CollectionItem<K>[]).find((item) => item.id === id);
    if (!match) {
      return {
        ok: false,
        errorCode: 'NOT_FOUND',
        error: `No record found in "${access.name}" with ID "${id}".`,
      };
    }
    return { ok: true, data: match };
  }

  create<K extends CollectionName>(
    db: MockDatabaseSchema,
    collection: K,
    record: CollectionItem<K>
  ): ApiResult<{ db: MockDatabaseSchema; record: CollectionItem<K> }> {
    const access = validateCollectionAccess(db, collection);
    if (!access.ok)
      return access as ApiResult<{ db: MockDatabaseSchema; record: CollectionItem<K> }>;
    if (!record || typeof record !== 'object') {
      return {
        ok: false,
        errorCode: 'VALIDATION_ERROR',
        error: 'Record payload must be an object.',
      };
    }
    const idError = validateId(record.id);
    if (idError) {
      return { ok: false, errorCode: 'VALIDATION_ERROR', error: idError };
    }
    const items = access.items as unknown as CollectionItem<K>[];
    if (items.some((item) => item.id === record.id)) {
      return {
        ok: false,
        errorCode: 'DUPLICATE_ID',
        error: `Record ID "${record.id}" already exists in "${access.name}".`,
      };
    }

    const domainError = validateDomainConstraints(
      db,
      access.name,
      record as unknown as Record<string, unknown>
    );
    if (domainError) {
      return { ok: false, errorCode: 'VALIDATION_ERROR', error: domainError };
    }

    const now = new Date().toISOString();
    const stamped = {
      ...record,
      createdAt: record.createdAt || now,
      updatedAt: now,
      isDemoData: true as const,
    };
    const nextDb: MockDatabaseSchema = {
      ...db,
      updatedAt: now,
      [access.name]: [stamped, ...items],
    };
    return { ok: true, data: { db: nextDb, record: stamped } };
  }

  update<K extends CollectionName>(
    db: MockDatabaseSchema,
    collection: K,
    id: string,
    patch: Partial<Omit<CollectionItem<K>, 'id' | 'createdAt' | 'isDemoData'>>
  ): ApiResult<{ db: MockDatabaseSchema; record: CollectionItem<K> }> {
    const access = validateCollectionAccess(db, collection);
    if (!access.ok)
      return access as ApiResult<{ db: MockDatabaseSchema; record: CollectionItem<K> }>;
    const idError = validateId(id);
    if (idError) {
      return { ok: false, errorCode: 'VALIDATION_ERROR', error: idError };
    }
    const items = access.items as unknown as CollectionItem<K>[];
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) {
      return {
        ok: false,
        errorCode: 'NOT_FOUND',
        error: `Cannot update missing record "${id}" in "${access.name}".`,
      };
    }
    const now = new Date().toISOString();
    const updated = {
      ...items[index],
      ...patch,
      id: items[index].id,
      createdAt: items[index].createdAt,
      isDemoData: true as const,
      updatedAt: now,
    } as CollectionItem<K>;

    const domainError = validateDomainConstraints(
      db,
      access.name,
      updated as unknown as Record<string, unknown>
    );
    if (domainError) {
      return { ok: false, errorCode: 'VALIDATION_ERROR', error: domainError };
    }

    const nextItems = [...items];
    nextItems[index] = updated;

    const nextDb: MockDatabaseSchema = {
      ...db,
      updatedAt: now,
      [access.name]: nextItems,
    };
    return { ok: true, data: { db: nextDb, record: updated } };
  }

  remove<K extends CollectionName>(
    db: MockDatabaseSchema,
    collection: K,
    id: string
  ): ApiResult<{ db: MockDatabaseSchema; removedId: string }> {
    const access = validateCollectionAccess(db, collection);
    if (!access.ok) return access as ApiResult<{ db: MockDatabaseSchema; removedId: string }>;
    const idError = validateId(id);
    if (idError) {
      return { ok: false, errorCode: 'VALIDATION_ERROR', error: idError };
    }
    const items = access.items as unknown as CollectionItem<K>[];
    if (!items.some((item) => item.id === id)) {
      return {
        ok: false,
        errorCode: 'NOT_FOUND',
        error: `Cannot delete missing record "${id}" from "${access.name}".`,
      };
    }
    const now = new Date().toISOString();
    const nextDb: MockDatabaseSchema = {
      ...db,
      updatedAt: now,
      [access.name]: items.filter((item) => item.id !== id),
    };
    return { ok: true, data: { db: nextDb, removedId: id } };
  }
}

export const mockDbRepository: IMockDbRepository = new MockDbRepository();
