import { hasDemoPermission, isGuestGalleryRole, isValidRoleId } from '../config/roles';
import {
  AlbumRecord,
  BookingRecord,
  DemoSession,
  EditingTaskRecord,
  EnquiryRecord,
  FavouritePhotoRecord,
  GalleryRecord,
  MediaAssetRecord,
  MockDatabaseSchema,
  NotificationRecord,
  PaymentScheduleRecord,
  PhotographyProjectRecord,
  ShootRecord,
} from '../types/database';

function isActiveOwnerPreview(session: DemoSession | null): boolean {
  return Boolean(
    session && isValidRoleId(session.roleId) && session.roleId === 'super_admin_owner'
  );
}

function isActiveAdminViewer(session: DemoSession | null): boolean {
  return Boolean(session && hasDemoPermission(session.roleId, 'admin.portal.view'));
}

export function isGuestAccessRecordActive(expiresAt?: string): boolean {
  if (!expiresAt) return true;
  const expiryTime = Date.parse(expiresAt);
  if (Number.isNaN(expiryTime)) return false;
  return expiryTime > Date.now();
}

export function selectGuestAssignedGalleryIds(
  db: MockDatabaseSchema,
  session: DemoSession | null
): string[] {
  if (!session || !isGuestGalleryRole(session.roleId)) return [];
  return db.galleryAccess
    .filter(
      (acc) =>
        acc.userId === session.userId &&
        acc.accessLevel === 'guest_view' &&
        isActiveAccessEntry(acc.expiresAt)
    )
    .map((acc) => acc.galleryId);
}

function isActiveAccessEntry(expiresAt?: string): boolean {
  return isGuestAccessRecordActive(expiresAt);
}

export function selectScopedProjects(
  db: MockDatabaseSchema,
  session: DemoSession | null
): PhotographyProjectRecord[] {
  if (!session || !isValidRoleId(session.roleId) || isGuestGalleryRole(session.roleId)) {
    return [];
  }
  if (isActiveOwnerPreview(session)) return db.projects;
  if (session.roleId === 'customer') {
    return db.projects.filter((p) => p.ownerCustomerId === session.userId);
  }
  return [];
}

export function selectScopedEnquiries(
  db: MockDatabaseSchema,
  session: DemoSession | null
): EnquiryRecord[] {
  if (!session || !isValidRoleId(session.roleId) || isGuestGalleryRole(session.roleId)) {
    return [];
  }
  if (isActiveOwnerPreview(session)) return db.enquiries;
  if (session.roleId === 'customer') {
    return db.enquiries.filter((e) => e.ownerCustomerId === session.userId);
  }
  return [];
}

export function selectScopedBookings(
  db: MockDatabaseSchema,
  session: DemoSession | null
): BookingRecord[] {
  if (!session || !isValidRoleId(session.roleId) || isGuestGalleryRole(session.roleId)) {
    return [];
  }
  if (isActiveOwnerPreview(session)) return db.bookings;
  if (session.roleId === 'customer') {
    return db.bookings.filter((b) => b.ownerCustomerId === session.userId);
  }
  return [];
}

export function selectScopedPaymentSchedules(
  db: MockDatabaseSchema,
  session: DemoSession | null
): PaymentScheduleRecord[] {
  if (!session || !isValidRoleId(session.roleId) || isGuestGalleryRole(session.roleId)) {
    return [];
  }
  if (isActiveOwnerPreview(session)) return db.paymentSchedules;
  if (session.roleId === 'customer') {
    return db.paymentSchedules.filter((ps) => ps.ownerCustomerId === session.userId);
  }
  return [];
}

export function selectScopedGalleries(
  db: MockDatabaseSchema,
  session: DemoSession | null
): GalleryRecord[] {
  if (!session || !isValidRoleId(session.roleId)) return [];
  if (isGuestGalleryRole(session.roleId)) {
    const allowedIds = new Set(selectGuestAssignedGalleryIds(db, session));
    return db.galleries.filter((g) => allowedIds.has(g.id));
  }
  if (isActiveOwnerPreview(session)) return db.galleries;
  if (session.roleId === 'customer') {
    return db.galleries.filter((g) => g.ownerCustomerId === session.userId);
  }
  return [];
}

export function selectScopedMediaAssets(
  db: MockDatabaseSchema,
  session: DemoSession | null
): MediaAssetRecord[] {
  const galleries = selectScopedGalleries(db, session);
  if (galleries.length === 0) return [];
  const ownerByProjectId = new Map<string, string>();
  for (const gallery of galleries) {
    ownerByProjectId.set(gallery.projectId, gallery.ownerCustomerId);
  }
  return db.mediaAssets.filter((asset) => {
    if (!asset.projectId || !asset.ownerCustomerId) return false;
    return ownerByProjectId.get(asset.projectId) === asset.ownerCustomerId;
  });
}

export function selectScopedFavourites(
  db: MockDatabaseSchema,
  session: DemoSession | null
): FavouritePhotoRecord[] {
  if (!session || !isValidRoleId(session.roleId) || isGuestGalleryRole(session.roleId)) {
    return [];
  }
  if (isActiveOwnerPreview(session)) return db.favouritePhotos;
  if (session.roleId === 'customer') {
    const ownGalleryIds = new Set(selectScopedGalleries(db, session).map((g) => g.id));
    return db.favouritePhotos.filter(
      (f) => f.ownerCustomerId === session.userId && ownGalleryIds.has(f.galleryId)
    );
  }
  return [];
}

export interface ScopedDeliverablesView {
  galleries: GalleryRecord[];
  albums: AlbumRecord[];
  editingTasks: EditingTaskRecord[];
}

export function selectScopedDeliverables(
  db: MockDatabaseSchema,
  session: DemoSession | null
): ScopedDeliverablesView {
  if (!session || !isValidRoleId(session.roleId) || isGuestGalleryRole(session.roleId)) {
    return { galleries: [], albums: [], editingTasks: [] };
  }
  if (isActiveOwnerPreview(session)) {
    return {
      galleries: db.galleries,
      albums: db.albums,
      editingTasks: db.editingTasks,
    };
  }
  if (session.roleId === 'customer') {
    return {
      galleries: db.galleries.filter((g) => g.ownerCustomerId === session.userId),
      albums: db.albums.filter((a) => a.ownerCustomerId === session.userId),
      editingTasks: db.editingTasks.filter((t) => t.ownerCustomerId === session.userId),
    };
  }
  return { galleries: [], albums: [], editingTasks: [] };
}

export function selectScopedTimeline(
  db: MockDatabaseSchema,
  session: DemoSession | null
): ShootRecord[] {
  if (!session || !isValidRoleId(session.roleId) || isGuestGalleryRole(session.roleId)) {
    return [];
  }
  if (isActiveOwnerPreview(session)) return db.shoots;
  if (session.roleId === 'customer') {
    return db.shoots.filter((s) => s.ownerCustomerId === session.userId);
  }
  return [];
}

export function selectScopedNotifications(
  db: MockDatabaseSchema,
  session: DemoSession | null
): NotificationRecord[] {
  if (!session || !isValidRoleId(session.roleId) || isGuestGalleryRole(session.roleId)) {
    return [];
  }
  if (isActiveOwnerPreview(session)) return db.notifications;
  return db.notifications.filter((n) => n.recipientUserId === session.userId);
}

/* -------------------------------------------------------------------------- */
/* Studio Manager Derived Selectors (no duplicate static arrays)              */
/* -------------------------------------------------------------------------- */

export interface StudioClientSummary {
  id: string;
  userId: string;
  name: string;
  email: string;
  city: string;
  contactLabel: string;
  projectsCount: number;
  enquiriesCount: number;
  totalBookedValueInr: number;
}

export function selectStudioClients(
  db: MockDatabaseSchema,
  session: DemoSession | null
): StudioClientSummary[] {
  if (!isActiveAdminViewer(session)) return [];
  return db.customerProfiles.map((profile) => {
    const user = db.users.find((u) => u.id === profile.userId);
    const projects = db.projects.filter((p) => p.ownerCustomerId === profile.userId);
    const enquiries = db.enquiries.filter((e) => e.ownerCustomerId === profile.userId);
    const bookings = db.bookings.filter((b) => b.ownerCustomerId === profile.userId);
    return {
      id: profile.id,
      userId: profile.userId,
      name: profile.fullName,
      email: user?.email || 'placeholder@example.local',
      city: profile.city,
      contactLabel: profile.contactLabel,
      projectsCount: projects.length,
      enquiriesCount: enquiries.length,
      totalBookedValueInr: bookings.reduce((sum, b) => sum + b.contractValueInr, 0),
    };
  });
}

export interface StudioDeliverySummary {
  id: string;
  projectId: string;
  projectTitle: string;
  customerName: string;
  title: string;
  assigneeName: string;
  dueDate: string;
  stage: EditingTaskRecord['stage'];
}

export function selectStudioDeliveries(
  db: MockDatabaseSchema,
  session: DemoSession | null
): StudioDeliverySummary[] {
  if (!isActiveAdminViewer(session)) return [];
  return db.editingTasks.map((task) => {
    const project = db.projects.find((p) => p.id === task.projectId);
    const assignee = db.users.find((u) => u.id === task.assigneeStaffId);
    return {
      id: task.id,
      projectId: task.projectId,
      projectTitle: project?.title || task.projectId,
      customerName: project?.customerName || task.ownerCustomerId,
      title: task.title,
      assigneeName: assignee?.displayName || task.assigneeStaffId,
      dueDate: task.dueDate,
      stage: task.stage,
    };
  });
}
