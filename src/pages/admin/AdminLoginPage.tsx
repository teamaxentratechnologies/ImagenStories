import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ArrowRight } from 'lucide-react';
import { BRAND_CONFIG, DEMO_MODE_CONFIG } from '../../config/designSystem';
import { DEMO_SAFETY_NOTICE } from '../../config/demoConfig';
import { getRoleDefinition } from '../../config/roles';
import { ROUTES } from '../../config/routes';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { useImagenStore } from '../../store/useImagenStore';
import { BrandWordmark } from '../../components/shared/BrandWordmark';
import { DemoNoticeBanner } from '../../components/shared/DemoNoticeBanner';
import { useToast } from '../../components/ui/Toast';

export function AdminLoginPage() {
  const users = useImagenStore((s) => s.db.users);
  const loginAsUserId = useImagenStore((s) => s.loginAsUserId);
  const sessionWarning = useImagenStore((s) => s.sessionWarning);
  const dismissSessionWarning = useImagenStore((s) => s.dismissSessionWarning);
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();

  useDocumentMeta({
    title: 'Studio Manager Demo Sign In | Imagen Stories',
    description: 'Select a fictional owner or staff identity to preview Studio Manager.',
  });

  const staffIdentities = users.filter((u) => u.accountType === 'staff');
  const customerSample = users.find((u) => u.id === 'usr-cust-a');
  const returnPath = (location.state as { from?: string } | null)?.from || ROUTES.adminHome;

  const handleSelect = (userId: string, displayName: string) => {
    const res = loginAsUserId(userId);
    if (!res.ok) {
      showToast(res.error || 'Could not start demo session.');
      return;
    }
    showToast(`Signed in as ${displayName} (fictional demo session).`);
    navigate(returnPath.startsWith('/admin') ? returnPath : ROUTES.adminHome, { replace: true });
  };

  return (
    <div className="min-h-[100dvh] bg-obsidian text-ivory flex flex-col justify-between p-5 sm:p-10 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2.5 focus:min-h-[44px] focus:inline-flex focus:items-center focus:bg-champagne focus:text-obsidian focus:text-xs focus:font-medium"
      >
        Skip to main content
      </a>
      <header className="max-w-[1200px] w-full mx-auto flex flex-wrap items-center justify-between gap-3">
        <Link
          to={ROUTES.home}
          className="inline-flex items-center gap-2 min-h-[44px] text-xs text-ivory/80 hover:text-champagne transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Back to Website
        </Link>
        <Link
          to={ROUTES.clientLogin}
          className="inline-flex items-center min-h-[44px] text-xs text-champagne hover:text-champagne-soft transition-colors"
        >
          Client Lounge Login
        </Link>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="max-w-lg w-full mx-auto py-8 sm:py-10 space-y-6 focus:outline-none"
      >
        <div className="text-center">
          <div className="flex justify-center">
            <BrandWordmark to={ROUTES.home} tone="dark" size="lg" showMonogram />
          </div>
          <p className="type-kicker text-champagne mt-4">
            Studio Manager · {DEMO_MODE_CONFIG.phaseLabel}
          </p>
          <h1 className="font-serif-display text-3xl md:text-4xl text-ivory mt-2">
            Internal Sign In
          </h1>
          <p className="text-sm text-ivory/65 mt-2 leading-relaxed">
            Pick a preconfigured studio identity below. No real credentials or passwords are
            collected.
          </p>
        </div>

        <DemoNoticeBanner tone="dark" label="Simulated Access" message={DEMO_SAFETY_NOTICE} />

        {sessionWarning && (
          <div
            role="alert"
            className="bg-amber-950/60 border border-amber-400/40 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-amber-100"
          >
            <span className="flex items-start sm:items-center gap-2 min-w-0">
              <AlertTriangle
                className="w-4 h-4 shrink-0 text-amber-300 mt-0.5 sm:mt-0"
                aria-hidden="true"
              />
              <span className="break-words">{sessionWarning}</span>
            </span>
            <button
              type="button"
              onClick={dismissSessionWarning}
              className="underline cursor-pointer shrink-0 min-h-[36px] self-start sm:self-center px-1 text-amber-200"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="space-y-3">
          {staffIdentities.map((user) => {
            const role = getRoleDefinition(user.roleId);
            return (
              <button
                key={user.id}
                type="button"
                onClick={() => handleSelect(user.id, user.displayName)}
                className="w-full text-left bg-white/5 border border-white/15 hover:border-champagne p-5 flex items-center justify-between gap-4 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="w-11 h-11 border border-champagne/40 text-champagne font-serif-display text-lg flex items-center justify-center shrink-0">
                    {user.avatarInitials}
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium text-ivory truncate">{user.displayName}</p>
                    <p className="text-xs text-ivory/60 mt-0.5 truncate">
                      {role?.name} · {user.demoLabel}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-ivory/55 group-hover:text-champagne shrink-0 transition-colors" />
              </button>
            );
          })}
        </div>

        {customerSample && (
          <div className="pt-4 border-t border-white/10 text-center">
            <button
              type="button"
              onClick={() => handleSelect(customerSample.id, customerSample.displayName)}
              className="text-xs text-ivory/60 hover:text-champagne transition-colors cursor-pointer underline underline-offset-4"
            >
              Test guard: Try entering /admin as Demo Customer A (shows Access Denied)
            </button>
          </div>
        )}
      </main>

      <footer className="text-xs text-ivory/65 text-center">
        {BRAND_CONFIG.name} · {BRAND_CONFIG.location} · Frontend Demo Only (not access security)
      </footer>
    </div>
  );
}
