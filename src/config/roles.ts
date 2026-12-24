import { PermissionKey, RoleDefinition, RoleId } from '../types/database';

/**
 * Approved 14-Role Registry for Imagen Stories.
 * IMPORTANT: Frontend permission checks are simulated demonstrations only
 * and do NOT provide production authorization or security.
 */
export const ROLE_REGISTRY: RoleDefinition[] = [
  {
    id: 'super_admin_owner',
    order: 1,
    name: 'Super Admin / Owner',
    area: 'admin',
    summary: 'Full preview access across Studio Manager and Client Lounge demos.',
    permissions: [
      'admin.portal.view',
      'admin.enquiries.manage',
      'admin.bookings.manage',
      'admin.projects.manage',
      'admin.galleries.manage',
      'admin.finance.view',
      'admin.demo.reset',
      'client.portal.view',
    ],
    isSimulatedOnly: true,
  },
  {
    id: 'administrator',
    order: 2,
    name: 'Administrator',
    area: 'admin',
    summary: 'Operational studio oversight for enquiries, bookings, and projects.',
    permissions: [
      'admin.portal.view',
      'admin.enquiries.manage',
      'admin.bookings.manage',
      'admin.projects.manage',
      'admin.galleries.manage',
      'admin.finance.view',
    ],
    isSimulatedOnly: true,
  },
  {
    id: 'studio_manager',
    order: 3,
    name: 'Studio Manager',
    area: 'admin',
    summary: 'Coordinates shoots, assignments, and client delivery schedules.',
    permissions: [
      'admin.portal.view',
      'admin.enquiries.manage',
      'admin.bookings.manage',
      'admin.projects.manage',
      'admin.galleries.manage',
    ],
    isSimulatedOnly: true,
  },
  {
    id: 'photographer',
    order: 4,
    name: 'Photographer',
    area: 'staff',
    summary: 'Previews assigned photography projects and shoot schedules.',
    permissions: ['admin.portal.view'],
    isSimulatedOnly: true,
  },
  {
    id: 'videographer',
    order: 5,
    name: 'Videographer',
    area: 'staff',
    summary: 'Previews assigned film units and cinema shoot schedules.',
    permissions: ['admin.portal.view'],
    isSimulatedOnly: true,
  },
  {
    id: 'drone_operator',
    order: 6,
    name: 'Drone Operator',
    area: 'staff',
    summary: 'Previews aerial session notes and assigned shoots.',
    permissions: ['admin.portal.view'],
    isSimulatedOnly: true,
  },
  {
    id: 'photo_editor',
    order: 7,
    name: 'Photo Editor',
    area: 'staff',
    summary: 'Previews assigned culling, grading, and gallery review tasks.',
    permissions: ['admin.portal.view', 'admin.galleries.manage'],
    isSimulatedOnly: true,
  },
  {
    id: 'video_editor',
    order: 8,
    name: 'Video Editor',
    area: 'staff',
    summary: 'Previews film editing timelines and delivery statuses.',
    permissions: ['admin.portal.view'],
    isSimulatedOnly: true,
  },
  {
    id: 'album_designer',
    order: 9,
    name: 'Album Designer',
    area: 'staff',
    summary: 'Previews selected frames and heirloom album layout tasks.',
    permissions: ['admin.portal.view', 'admin.galleries.manage'],
    isSimulatedOnly: true,
  },
  {
    id: 'sales_enquiry_executive',
    order: 10,
    name: 'Sales & Enquiry Executive',
    area: 'staff',
    summary: 'Previews incoming enquiries and quotation follow-ups.',
    permissions: ['admin.portal.view', 'admin.enquiries.manage'],
    isSimulatedOnly: true,
  },
  {
    id: 'finance_accounts_manager',
    order: 11,
    name: 'Finance & Accounts Manager',
    area: 'staff',
    summary: 'Previews payment schedules and demo invoice references.',
    permissions: ['admin.portal.view', 'admin.finance.view'],
    isSimulatedOnly: true,
  },
  {
    id: 'content_marketing_manager',
    order: 12,
    name: 'Content & Marketing Manager',
    area: 'staff',
    summary: 'Previews catalogue stories, portfolio metadata, and drafts.',
    permissions: ['admin.portal.view'],
    isSimulatedOnly: true,
  },
  {
    id: 'customer',
    order: 13,
    name: 'Customer',
    area: 'client',
    summary: 'Accesses only their own Client Lounge projects, galleries, and notes.',
    permissions: ['client.portal.view', 'client.own_records.view', 'client.own_records.update'],
    isSimulatedOnly: true,
  },
  {
    id: 'guest_gallery_viewer',
    order: 14,
    name: 'Guest Gallery Viewer',
    area: 'guest',
    summary:
      'Limited read-only gallery preview role; cannot access overview, timeline, deliverables, payments, or admin.',
    permissions: ['gallery.guest.view'],
    isSimulatedOnly: true,
  },
];

// Null-prototype map plus explicit own-property lookup eliminates inherited prototype collisions.
export const ROLE_BY_ID: Record<RoleId, RoleDefinition> = ROLE_REGISTRY.reduce(
  (acc, role) => {
    acc[role.id] = role;
    return acc;
  },
  Object.create(null) as Record<RoleId, RoleDefinition>
);

export function isValidRoleId(roleId: unknown): roleId is RoleId {
  if (typeof roleId !== 'string' || !roleId) return false;
  return Object.prototype.hasOwnProperty.call(ROLE_BY_ID, roleId);
}

export function getRoleDefinition(roleId: unknown): RoleDefinition | undefined {
  if (!isValidRoleId(roleId)) return undefined;
  return ROLE_BY_ID[roleId];
}

export function hasDemoPermission(roleId: unknown, permission: PermissionKey): boolean {
  const role = getRoleDefinition(roleId);
  if (!role) return false;
  return role.permissions.includes(permission);
}

export function canAccessAdminPortal(roleId: unknown): boolean {
  return hasDemoPermission(roleId, 'admin.portal.view');
}

/** General Client Lounge (Overview, Deliverables, Timeline) — excludes Guest Gallery Viewer. */
export function canAccessClientPortal(roleId: unknown): boolean {
  return hasDemoPermission(roleId, 'client.portal.view');
}

/** Gallery route specifically allows general client portal roles OR read-only guest gallery viewer. */
export function canAccessClientGalleryRoute(roleId: unknown): boolean {
  return (
    hasDemoPermission(roleId, 'client.portal.view') ||
    hasDemoPermission(roleId, 'gallery.guest.view')
  );
}

export function isGuestGalleryRole(roleId: unknown): boolean {
  return roleId === 'guest_gallery_viewer';
}
