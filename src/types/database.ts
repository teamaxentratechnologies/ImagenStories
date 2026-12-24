import { PhotographyService } from './index';

/* -------------------------------------------------------------------------- */
/* Identity & Access                                                          */
/* -------------------------------------------------------------------------- */

export type RoleId =
  | 'super_admin_owner'
  | 'administrator'
  | 'studio_manager'
  | 'photographer'
  | 'videographer'
  | 'drone_operator'
  | 'photo_editor'
  | 'video_editor'
  | 'album_designer'
  | 'sales_enquiry_executive'
  | 'finance_accounts_manager'
  | 'content_marketing_manager'
  | 'customer'
  | 'guest_gallery_viewer';

export type PermissionKey =
  | 'admin.portal.view'
  | 'admin.enquiries.manage'
  | 'admin.bookings.manage'
  | 'admin.projects.manage'
  | 'admin.galleries.manage'
  | 'admin.finance.view'
  | 'admin.demo.reset'
  | 'client.portal.view'
  | 'client.own_records.view'
  | 'client.own_records.update'
  | 'gallery.guest.view';

export type PortalArea = 'admin' | 'staff' | 'client' | 'guest';

export interface RoleDefinition {
  id: RoleId;
  order: number;
  name: string;
  area: PortalArea;
  summary: string;
  permissions: PermissionKey[];
  isSimulatedOnly: true;
}

export interface BaseRecord {
  id: string;
  createdAt: string;
  updatedAt: string;
  isDemoData: true;
}

export interface UserRecord extends BaseRecord {
  displayName: string;
  email: string;
  roleId: RoleId;
  accountType: 'staff' | 'customer' | 'guest';
  avatarInitials: string;
  demoLabel: string;
}

export interface DemoSession {
  sessionId: string;
  userId: string;
  roleId: RoleId | string; // Allows intentional invalid-role test simulation
  email: string;
  displayName: string;
  startedAt: string;
  isDemoSession: true;
}

export interface CustomerProfileRecord extends BaseRecord {
  userId: string;
  fullName: string;
  city: string;
  contactLabel: string;
  preferredServiceIds: string[];
  notes: string;
}

export interface StaffProfileRecord extends BaseRecord {
  userId: string;
  fullName: string;
  title: string;
  department: string;
  assignedProjectIds: string[];
}

/* -------------------------------------------------------------------------- */
/* Business Catalogue (linked to centralized 11-service catalogue)            */
/* -------------------------------------------------------------------------- */

export type ServiceCatalogRef = Pick<
  PhotographyService,
  'id' | 'name' | 'slug' | 'category' | 'displayOrder'
>;

export interface PackageRecord extends BaseRecord {
  name: string;
  audience: string;
  estimatedPriceInr: number;
  coverageSummary: string;
  includedServiceIds: string[];
  isActive: boolean;
}

export interface AdditionalServiceRecord extends BaseRecord {
  name: string;
  description: string;
  estimatedPriceInr: number;
  unitLabel: string;
}

export interface PortfolioItemRecord extends BaseRecord {
  title: string;
  serviceId: string;
  locationLabel: string;
  mediaAssetId: string;
  isPublished: boolean;
}

export interface PhotographyStoryRecord extends BaseRecord {
  title: string;
  serviceId: string;
  excerpt: string;
  status: 'draft' | 'published';
}

export interface CinematicFilmRecord extends BaseRecord {
  title: string;
  serviceId: string;
  durationLabel: string;
  formatLabel: string;
  status: 'draft' | 'published';
}

/* -------------------------------------------------------------------------- */
/* Business Operations                                                        */
/* -------------------------------------------------------------------------- */

export type EnquiryStatus = 'new' | 'reviewing' | 'quoted' | 'converted' | 'archived';
export type BookingWorkflowStatus =
  'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
export type ProjectStatus = 'planning' | 'scheduled' | 'in_editing' | 'client_review' | 'delivered';

export interface EnquiryRecord extends BaseRecord {
  referenceCode: string;
  ownerCustomerId: string;
  customerName: string;
  customerEmail: string;
  serviceId: string;
  serviceName: string;
  preferredDate: string;
  venueLabel: string;
  notes: string;
  status: EnquiryStatus;
  assignedStaffId?: string;
}

export interface QuotationRecord extends BaseRecord {
  enquiryId: string;
  ownerCustomerId: string;
  referenceCode: string;
  estimatedTotalInr: number;
  status: 'draft' | 'sent' | 'approved' | 'expired';
  validUntil: string;
}

export interface BookingRecord extends BaseRecord {
  referenceCode: string;
  enquiryId?: string;
  ownerCustomerId: string;
  customerName: string;
  serviceId: string;
  serviceName: string;
  eventDate: string;
  venueLabel: string;
  packageName: string;
  contractValueInr: number;
  status: BookingWorkflowStatus;
  assignedOwnerStaffId: string;
}

export interface AvailabilitySlotRecord extends BaseRecord {
  date: string;
  slotLabel: string;
  isReserved: boolean;
  bookingId?: string;
}

export interface PhotographyProjectRecord extends BaseRecord {
  projectCode: string;
  title: string;
  bookingId?: string;
  ownerCustomerId: string;
  customerName: string;
  serviceId: string;
  serviceName: string;
  eventDate: string;
  venueLabel: string;
  status: ProjectStatus;
  progressPercent: number;
  sharedStudioNote: string;
  assignedStaffIds: string[];
}

export interface ShootRecord extends BaseRecord {
  projectId: string;
  ownerCustomerId: string;
  title: string;
  shootDate: string;
  locationLabel: string;
  status: 'scheduled' | 'wrapped';
}

export interface TeamAssignmentRecord extends BaseRecord {
  projectId: string;
  staffUserId: string;
  roleId: RoleId;
  assignmentNote: string;
}

export interface EditingTaskRecord extends BaseRecord {
  projectId: string;
  ownerCustomerId: string;
  title: string;
  assigneeStaffId: string;
  stage: 'culling' | 'color_grading' | 'sound_mix' | 'album_layout' | 'ready';
  dueDate: string;
}

/* -------------------------------------------------------------------------- */
/* Media & Delivery                                                           */
/* -------------------------------------------------------------------------- */

export interface MediaAssetRecord extends BaseRecord {
  projectId?: string;
  ownerCustomerId?: string;
  filename: string;
  mediaType: 'image' | 'video' | 'document';
  demoUrl: string;
  altText: string;
  isPlaceholder: true;
}

export interface GalleryRecord extends BaseRecord {
  projectId: string;
  ownerCustomerId: string;
  title: string;
  assetCountLabel: number;
  status: 'preparing' | 'proofing_open' | 'approved' | 'delivered';
  accessCodeHint: string;
}

export interface AlbumRecord extends BaseRecord {
  projectId: string;
  ownerCustomerId: string;
  title: string;
  spreadCount: number;
  status: 'awaiting_selection' | 'layout_review' | 'approved';
}

export interface FavouritePhotoRecord extends BaseRecord {
  galleryId: string;
  assetId: string;
  ownerCustomerId: string;
}

export interface PhotoSelectionRecord extends BaseRecord {
  galleryId: string;
  albumId: string;
  ownerCustomerId: string;
  selectedAssetIds: string[];
  submitted: boolean;
}

export interface GalleryAccessRecord extends BaseRecord {
  galleryId: string;
  userId: string;
  accessLevel: 'owner' | 'guest_view';
  expiresAt?: string;
}

/* -------------------------------------------------------------------------- */
/* Finance (Configuration & Fictional References Only)                        */
/* -------------------------------------------------------------------------- */

export interface PaymentScheduleMilestone {
  key: 'advance' | 'second_milestone' | 'final_delivery';
  label: string;
  percentage: number;
  amountInr: number;
  status: 'planned' | 'recorded_demo' | 'pending_demo';
}

export interface PaymentScheduleRecord extends BaseRecord {
  bookingId: string;
  ownerCustomerId: string;
  totalAmountInr: number;
  milestones: PaymentScheduleMilestone[];
  note: string;
}

export interface PaymentTransactionRecord extends BaseRecord {
  bookingId: string;
  ownerCustomerId: string;
  referenceCode: string;
  amountInr: number;
  modeLabel: string;
  status: 'demo_placeholder';
}

export interface InvoiceRecord extends BaseRecord {
  bookingId: string;
  ownerCustomerId: string;
  invoiceNumber: string;
  totalInr: number;
  status: 'draft' | 'issued_demo' | 'settled_demo';
}

export interface ReceiptRecord extends BaseRecord {
  invoiceId: string;
  ownerCustomerId: string;
  receiptNumber: string;
  amountInr: number;
}

export interface RefundRecord extends BaseRecord {
  transactionId: string;
  ownerCustomerId: string;
  amountInr: number;
  reason: string;
  status: 'planned';
}

export interface ExpenseRecord extends BaseRecord {
  category: string;
  description: string;
  amountInr: number;
  recordedDate: string;
}

/* -------------------------------------------------------------------------- */
/* Communication                                                              */
/* -------------------------------------------------------------------------- */

export interface NotificationRecord extends BaseRecord {
  recipientUserId: string;
  audience: 'admin' | 'client';
  title: string;
  message: string;
  read: boolean;
  relatedProjectId?: string;
}

export interface MessageTemplateRecord extends BaseRecord {
  name: string;
  channel: 'email' | 'whatsapp' | 'portal';
  subject: string;
  previewText: string;
}

export interface CommunicationHistoryRecord extends BaseRecord {
  ownerCustomerId: string;
  channel: 'portal_note' | 'demo_email';
  summary: string;
  authorUserId: string;
}

export interface SupportRequestRecord extends BaseRecord {
  ownerCustomerId: string;
  subject: string;
  status: 'open' | 'resolved';
  message: string;
}

/* -------------------------------------------------------------------------- */
/* Marketing & AI (Metadata Models Only — No Live AI Calls)                   */
/* -------------------------------------------------------------------------- */

export interface CampaignRecord extends BaseRecord {
  name: string;
  channel: string;
  status: 'planned' | 'draft' | 'paused';
}

export interface AnalyticsEventRecord extends BaseRecord {
  eventName: string;
  routePath: string;
  actorRoleId?: RoleId;
}

export interface AIRequestRecord extends BaseRecord {
  requestedByUserId: string;
  featureArea: string;
  promptSummary: string;
  status: 'disabled_in_demo';
}

export interface AIResponseRecord extends BaseRecord {
  requestId: string;
  outputPreview: string;
}

export interface AIApprovalRequestRecord extends BaseRecord {
  requestId: string;
  reviewerUserId: string;
  status: 'pending' | 'approved' | 'rejected';
}

/* -------------------------------------------------------------------------- */
/* Administration                                                             */
/* -------------------------------------------------------------------------- */

export interface BusinessSettingsRecord extends BaseRecord {
  studioName: string;
  city: string;
  tagline: string;
  defaultPaymentSplit: readonly [30, 40, 30];
  demoModeActive: true;
}

export interface ActivityLogRecord extends BaseRecord {
  actorUserId: string;
  actorName: string;
  action: string;
  entityType: string;
  entityId: string;
  details: string;
}

export interface DemoDataConfigRecord extends BaseRecord {
  schemaVersion: number;
  seedLabel: string;
  lastResetAt?: string;
}

/* -------------------------------------------------------------------------- */
/* Root Mock Database Container & API Result Envelope                         */
/* -------------------------------------------------------------------------- */

export interface MockDatabaseSchema {
  schemaVersion: number;
  updatedAt: string;
  users: UserRecord[];
  customerProfiles: CustomerProfileRecord[];
  staffProfiles: StaffProfileRecord[];
  packages: PackageRecord[];
  additionalServices: AdditionalServiceRecord[];
  portfolioItems: PortfolioItemRecord[];
  stories: PhotographyStoryRecord[];
  films: CinematicFilmRecord[];
  enquiries: EnquiryRecord[];
  quotations: QuotationRecord[];
  bookings: BookingRecord[];
  availabilitySlots: AvailabilitySlotRecord[];
  projects: PhotographyProjectRecord[];
  shoots: ShootRecord[];
  teamAssignments: TeamAssignmentRecord[];
  editingTasks: EditingTaskRecord[];
  mediaAssets: MediaAssetRecord[];
  galleries: GalleryRecord[];
  albums: AlbumRecord[];
  favouritePhotos: FavouritePhotoRecord[];
  photoSelections: PhotoSelectionRecord[];
  galleryAccess: GalleryAccessRecord[];
  paymentSchedules: PaymentScheduleRecord[];
  paymentTransactions: PaymentTransactionRecord[];
  invoices: InvoiceRecord[];
  receipts: ReceiptRecord[];
  refunds: RefundRecord[];
  expenses: ExpenseRecord[];
  notifications: NotificationRecord[];
  messageTemplates: MessageTemplateRecord[];
  communicationHistory: CommunicationHistoryRecord[];
  supportRequests: SupportRequestRecord[];
  campaigns: CampaignRecord[];
  analyticsEvents: AnalyticsEventRecord[];
  aiRequests: AIRequestRecord[];
  aiResponses: AIResponseRecord[];
  aiApprovalRequests: AIApprovalRequestRecord[];
  businessSettings: BusinessSettingsRecord[];
  activityLogs: ActivityLogRecord[];
  demoDataConfig: DemoDataConfigRecord[];
}

export type CollectionName = Exclude<keyof MockDatabaseSchema, 'schemaVersion' | 'updatedAt'>;

export type ApiErrorCode =
  'NOT_FOUND' | 'VALIDATION_ERROR' | 'DUPLICATE_ID' | 'SIMULATED_ERROR' | 'UNAUTHORIZED';

export interface ApiResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
  errorCode?: ApiErrorCode;
  persisted?: boolean;
  storageWarning?: string;
}
