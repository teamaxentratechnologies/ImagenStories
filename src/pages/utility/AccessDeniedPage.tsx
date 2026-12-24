import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { ROUTES } from '../../config/routes';
import { DEMO_SAFETY_NOTICE } from '../../config/demoConfig';
import { getRoleDefinition, isGuestGalleryRole, isValidRoleId } from '../../config/roles';
import { useImagenStore } from '../../store/useImagenStore';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { Button } from '../../components/ui/Button';
import { DemoNoticeBanner } from '../../components/shared/DemoNoticeBanner';
import type { ProtectedArea } from '../../routes/ProtectedRoute';

interface AccessDeniedPageProps {
  requiredArea: ProtectedArea;
  attemptedPath?: string;
  reason?: 'denied-test' | 'invalid-session' | 'guest-restricted' | 'guest-no-gallery';
}

export function AccessDeniedPage({ requiredArea, attemptedPath, reason }: AccessDeniedPageProps) {
  const session = useImagenStore((s) => s.session);
  const logout = useImagenStore((s) => s.logout);
  const exitDeniedTestMode = useImagenStore((s) => s.exitDeniedTestMode);
  const navigate = useNavigate();

  useDocumentMeta({
    title: 'Access Denied (Demo Guard) | Imagen Stories',
    description: 'Role-based demonstration route guard feedback screen.',
  });

  const validRole = isValidRoleId(session?.roleId);
  const roleDef = validRole ? getRoleDefinition(session?.roleId) : undefined;
  const isGuest = isGuestGalleryRole(session?.roleId);
  const loginRoute = requiredArea === 'admin' ? ROUTES.adminLogin : ROUTES.clientLogin;
  const areaLabel =
    requiredArea === 'admin'
      ? 'Studio Manager'
      : requiredArea === 'client-gallery'
        ? 'Shared Proofing Gallery'
        : 'Client Lounge';

  const heading =
    reason === 'denied-test'
      ? 'Guard test active'
      : reason === 'guest-restricted'
        ? 'Guest view is gallery-only'
        : reason === 'guest-no-gallery'
          ? 'No active gallery assigned'
          : validRole
            ? 'Restricted demo area'
            : 'Invalid demo session';

  return (
    <main className="min-h-[100dvh] bg-obsidian text-ivory flex items-center justify-center px-4 sm:px-5 py-16">
      <div className="max-w-xl w-full space-y-6">
        <div className="w-12 h-12 border border-champagne/50 text-champagne flex items-center justify-center">
          <ShieldAlert className="w-6 h-6" strokeWidth={1.6} aria-hidden="true" />
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-champagne">
            Access Denied · Simulated Role Guard
          </p>
          <h1 className="font-serif-display text-4xl md:text-5xl mt-2 leading-[1.08]">{heading}</h1>
          <p className="text-sm md:text-[15px] text-ivory/75 mt-3 leading-relaxed">
            {reason === 'denied-test' ? (
              <>
                Access-denied guard simulation is active. Your underlying valid demo session (
                <strong className="text-ivory">{session?.displayName}</strong>, role:{' '}
                <strong className="text-champagne">{roleDef?.name}</strong>) was not modified.
              </>
            ) : reason === 'guest-restricted' ? (
              <>
                The <strong className="text-champagne">Guest Gallery Viewer</strong> role is
                strictly limited to read-only access on explicitly shared galleries. Overview,
                Deliverables, Timeline, Payments, and Studio Manager routes
                {attemptedPath ? ` (${attemptedPath})` : ''} are blocked.
              </>
            ) : reason === 'guest-no-gallery' ? (
              <>
                This fictional guest account has no active, non-expired gallery assignment. Ask a
                Studio Owner demo role to assign a gallery before previewing.
              </>
            ) : validRole && reason !== 'invalid-session' ? (
              <>
                Your current fictional identity (
                <strong className="text-ivory">{session?.displayName}</strong>, role:{' '}
                <strong className="text-champagne">{roleDef?.name}</strong>) does not have
                permission to view the <strong className="text-ivory">{areaLabel}</strong> route
                {attemptedPath ? ` (${attemptedPath})` : ''}.
              </>
            ) : (
              <>
                The active demo session failed validation against the seeded user directory and role
                registry. Access has been blocked by the frontend route guard.
              </>
            )}
          </p>
        </div>

        <DemoNoticeBanner tone="dark" label="Simulation Note" message={DEMO_SAFETY_NOTICE} />

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {reason === 'denied-test' && (
            <Button variant="gold" size="md" onClick={exitDeniedTestMode}>
              Exit Guard Test
            </Button>
          )}
          {isGuest && reason === 'guest-restricted' && (
            <Button variant="gold" size="md" to={ROUTES.clientGallery}>
              Open Assigned Gallery
            </Button>
          )}
          <Button
            variant={
              reason === 'denied-test' || (isGuest && reason === 'guest-restricted')
                ? 'outline-light'
                : 'gold'
            }
            size="md"
            onClick={() => {
              logout();
              navigate(loginRoute);
            }}
          >
            Switch Demo Identity
          </Button>
          {validRole && requiredArea === 'admin' && !isGuest && reason !== 'denied-test' && (
            <Button variant="outline-light" size="md" to={ROUTES.clientHome}>
              Open Client Lounge
            </Button>
          )}
          <Button variant="ghost-light" size="md" to={ROUTES.home}>
            Return Home
          </Button>
        </div>

        <p className="text-xs text-ivory/68 pt-4 border-t border-white/10">
          Need to test another portal?{' '}
          <Link to={ROUTES.adminLogin} className="text-champagne hover:underline">
            Admin Login (Demo)
          </Link>
          {' · '}
          <Link to={ROUTES.clientLogin} className="text-champagne hover:underline">
            Client Login (Demo)
          </Link>
        </p>
      </div>
    </main>
  );
}
