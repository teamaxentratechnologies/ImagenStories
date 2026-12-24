import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ArrowRight } from 'lucide-react';
import { BRAND_CONFIG, DEMO_MODE_CONFIG } from '../../config/designSystem';
import { DEMO_SAFETY_NOTICE } from '../../config/demoConfig';
import { getRoleDefinition, isGuestGalleryRole } from '../../config/roles';
import { ROUTES } from '../../config/routes';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { useImagenStore } from '../../store/useImagenStore';
import { BrandWordmark } from '../../components/shared/BrandWordmark';
import { DemoNoticeBanner } from '../../components/shared/DemoNoticeBanner';
import { MediaFrame } from '../../components/ui/MediaFrame';
import { BRAND_IMAGES } from '../../data/mockData';
import { useToast } from '../../components/ui/Toast';

export function ClientLoginPage() {
  const users = useImagenStore((s) => s.db.users);
  const loginAsUserId = useImagenStore((s) => s.loginAsUserId);
  const sessionWarning = useImagenStore((s) => s.sessionWarning);
  const dismissSessionWarning = useImagenStore((s) => s.dismissSessionWarning);
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();

  useDocumentMeta({
    title: 'Client Lounge Demo Sign In | Imagen Stories',
    description: 'Select a fictional client identity to preview the Client Lounge.',
  });

  const clientIdentities = users.filter(
    (u) => u.accountType === 'customer' || u.accountType === 'guest'
  );
  const returnPath = (location.state as { from?: string } | null)?.from || ROUTES.clientHome;

  const handleSelectIdentity = (userId: string, displayName: string) => {
    const res = loginAsUserId(userId);
    if (!res.ok || !res.data) {
      showToast(res.error || 'Could not start demo session.');
      return;
    }
    showToast(`Signed in as ${displayName} (fictional demo session).`);
    if (isGuestGalleryRole(res.data.roleId)) {
      navigate(ROUTES.clientGallery, { replace: true });
      return;
    }
    navigate(returnPath.startsWith('/client') ? returnPath : ROUTES.clientHome, { replace: true });
  };

  return (
    <div className="min-h-[100dvh] grid grid-cols-1 lg:grid-cols-12 bg-ivory text-charcoal">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2.5 focus:min-h-[44px] focus:inline-flex focus:items-center focus:bg-obsidian focus:text-ivory focus:text-xs focus:font-medium"
      >
        Skip to main content
      </a>
      <div className="lg:col-span-6 relative hidden lg:block bg-obsidian">
        <MediaFrame
          src={BRAND_IMAGES.editorialBride}
          alt="Replaceable demo placeholder image for Client Lounge login"
          aspectClass="h-full"
          fallbackTitle="Imagen Stories Client Lounge"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/35 to-obsidian/20 flex flex-col justify-between p-10 text-ivory">
            <BrandWordmark to={ROUTES.home} tone="dark" size="md" showMonogram />
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-champagne">Client Lounge</p>
              <p className="font-serif-display text-4xl leading-[1.1] mt-2 max-w-md">
                Select a fictional customer to preview isolated records.
              </p>
              <p className="text-xs text-ivory/60 mt-4">
                Replaceable demo photography — not actual client work.
              </p>
            </div>
          </div>
        </MediaFrame>
      </div>

      <div className="lg:col-span-6 flex flex-col justify-between p-5 sm:p-10 lg:p-14 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to={ROUTES.home}
            className="inline-flex items-center gap-2 min-h-[44px] text-xs text-charcoal-soft hover:text-obsidian transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to Website
          </Link>
          <Link
            to={ROUTES.adminLogin}
            className="inline-flex items-center min-h-[44px] text-xs font-medium text-champagne-text hover:text-obsidian transition-colors"
          >
            Studio Manager Login
          </Link>
        </header>

        <main
          id="main-content"
          tabIndex={-1}
          className="max-w-lg w-full mx-auto py-8 sm:py-10 space-y-6 focus:outline-none"
        >
          <div>
            <p className="type-kicker text-champagne-text">Demo Identity Picker · No Real Auth</p>
            <h1 className="font-serif-display text-3xl md:text-4xl text-obsidian mt-2">
              Client Lounge Sign In
            </h1>
            <p className="text-sm text-charcoal-soft mt-2 leading-relaxed">
              Choose Customer A or Customer B to verify isolated records, or choose Guest Gallery
              Viewer to verify read-only access limited strictly to the shared gallery.
            </p>
          </div>

          <DemoNoticeBanner label="Simulated Access" message={DEMO_SAFETY_NOTICE} />

          {sessionWarning && (
            <div
              role="alert"
              className="bg-amber-50 border border-amber-200 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-amber-900"
            >
              <span className="flex items-start sm:items-center gap-2 min-w-0">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                <span className="break-words">{sessionWarning}</span>
              </span>
              <button
                type="button"
                onClick={dismissSessionWarning}
                className="underline cursor-pointer shrink-0 min-h-[36px] self-start sm:self-center px-1"
              >
                Dismiss
              </button>
            </div>
          )}

          <div className="space-y-3">
            {clientIdentities.map((user) => {
              const role = getRoleDefinition(user.roleId);
              return (
                <button
                  key={user.id}
                  type="button"
                  onClick={() => handleSelectIdentity(user.id, user.displayName)}
                  className="w-full text-left bg-white border border-charcoal/15 hover:border-champagne-dark p-5 flex items-center justify-between gap-4 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="w-11 h-11 bg-obsidian text-champagne font-serif-display text-lg flex items-center justify-center shrink-0">
                      {user.avatarInitials}
                    </span>
                    <div className="min-w-0">
                      <p className="font-medium text-obsidian truncate">{user.displayName}</p>
                      <p className="text-xs text-charcoal-soft mt-0.5 truncate">
                        {role?.name} · {user.demoLabel}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-charcoal-soft group-hover:text-obsidian shrink-0 transition-colors" />
                </button>
              );
            })}
          </div>
        </main>

        <footer className="text-xs text-charcoal-soft text-center lg:text-left">
          {BRAND_CONFIG.name} · {BRAND_CONFIG.location} · {DEMO_MODE_CONFIG.phaseLabel} ·
          Memory-Only Demo Access
        </footer>
      </div>
    </div>
  );
}
