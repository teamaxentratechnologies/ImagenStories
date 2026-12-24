import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import {
  canAccessAdminPortal,
  canAccessClientGalleryRoute,
  canAccessClientPortal,
  isGuestGalleryRole,
  isValidRoleId,
} from '../config/roles';
import { ROUTES } from '../config/routes';
import { selectGuestAssignedGalleryIds } from '../store/selectors';
import { useImagenStore } from '../store/useImagenStore';
import { AccessDeniedPage } from '../pages/utility/AccessDeniedPage';

export type ProtectedArea = 'admin' | 'client' | 'client-gallery';

interface ProtectedRouteProps {
  area: ProtectedArea;
  children: React.ReactNode;
}

/**
 * Foundational frontend route guard for demonstration purposes ONLY.
 * Real authentication and server-side RBAC enforcement are deferred to future phases.
 */
export function ProtectedRoute({ area, children }: ProtectedRouteProps) {
  const session = useImagenStore((s) => s.session);
  const db = useImagenStore((s) => s.db);
  const deniedTestMode = useImagenStore((s) => s.deniedTestMode);
  const location = useLocation();

  if (!session) {
    const redirectTo = area === 'admin' ? ROUTES.adminLogin : ROUTES.clientLogin;
    return <Navigate to={redirectTo} state={{ from: location.pathname }} replace />;
  }

  if (deniedTestMode) {
    return (
      <AccessDeniedPage
        requiredArea={area}
        attemptedPath={location.pathname}
        reason="denied-test"
      />
    );
  }

  if (!session.isDemoSession || !isValidRoleId(session.roleId)) {
    return (
      <AccessDeniedPage
        requiredArea={area}
        attemptedPath={location.pathname}
        reason="invalid-session"
      />
    );
  }

  const matchedUser = db.users.find((u) => u.id === session.userId);
  if (!matchedUser || matchedUser.roleId !== session.roleId) {
    return (
      <AccessDeniedPage
        requiredArea={area}
        attemptedPath={location.pathname}
        reason="invalid-session"
      />
    );
  }

  if (area === 'admin') {
    if (!canAccessAdminPortal(session.roleId)) {
      return <AccessDeniedPage requiredArea={area} attemptedPath={location.pathname} />;
    }
    return <>{children}</>;
  }

  if (area === 'client') {
    if (!canAccessClientPortal(session.roleId)) {
      return (
        <AccessDeniedPage
          requiredArea={area}
          attemptedPath={location.pathname}
          reason={isGuestGalleryRole(session.roleId) ? 'guest-restricted' : undefined}
        />
      );
    }
    return <>{children}</>;
  }

  // area === 'client-gallery'
  if (!canAccessClientGalleryRoute(session.roleId)) {
    return <AccessDeniedPage requiredArea={area} attemptedPath={location.pathname} />;
  }

  if (
    isGuestGalleryRole(session.roleId) &&
    selectGuestAssignedGalleryIds(db, session).length === 0
  ) {
    return (
      <AccessDeniedPage
        requiredArea={area}
        attemptedPath={location.pathname}
        reason="guest-no-gallery"
      />
    );
  }

  return <>{children}</>;
}
