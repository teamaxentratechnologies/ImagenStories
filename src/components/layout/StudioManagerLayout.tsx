import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowUpRight,
  CalendarRange,
  Clapperboard,
  LayoutGrid,
  LogOut,
  LucideIcon,
  Menu,
  RotateCcw,
  Users,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ADMIN_NAV_ITEMS } from '../../config/navigation';
import { MOTION_EASING } from '../../config/motion';
import { getRoleDefinition, hasDemoPermission } from '../../config/roles';
import { ROUTES } from '../../config/routes';
import { useAccessibleOverlay } from '../../hooks/useAccessibleOverlay';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useResponsiveDrawerState } from '../../hooks/useResponsiveDrawerState';
import { useImagenStore } from '../../store/useImagenStore';
import { BrandWordmark } from '../shared/BrandWordmark';
import { DemoRoleSwitcher } from '../shared/DemoRoleSwitcher';
import { ResetDemoDialog } from '../shared/ResetDemoDialog';
import { Button } from '../ui/Button';
import { useToast } from '../ui/Toast';

const ICON_MAP: Record<string, LucideIcon> = {
  [ROUTES.adminHome]: LayoutGrid,
  [ROUTES.adminBookings]: CalendarRange,
  [ROUTES.adminClients]: Users,
  [ROUTES.adminDeliveries]: Clapperboard,
};

const ADMIN_BREADCRUMBS: Record<string, string> = {
  [ROUTES.adminHome]: 'Overview',
  [ROUTES.adminBookings]: 'Bookings',
  [ROUTES.adminClients]: 'Clients',
  [ROUTES.adminDeliveries]: 'Post-Production Deliveries',
};

export function StudioManagerLayout() {
  const location = useLocation();
  const isDesktop = useMediaQuery('(min-width: 1024px)', true);
  const [resetOpen, setResetOpen] = useState(false);
  const drawerRootRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const navigate = useNavigate();
  const { showToast } = useToast();
  const session = useImagenStore((s) => s.session);
  const logout = useImagenStore((s) => s.logout);
  const storageWarning = useImagenStore((s) => s.storageWarning);
  const sessionWarning = useImagenStore((s) => s.sessionWarning);
  const memoryOnlyMode = useImagenStore((s) => s.memoryOnlyMode);
  const dismissStorageWarning = useImagenStore((s) => s.dismissStorageWarning);
  const dismissSessionWarning = useImagenStore((s) => s.dismissSessionWarning);

  const activeIdentityKey = `${String(session?.userId || '')}:${String(session?.roleId || '')}`;
  const {
    isOpen: sidebarOpen,
    openDrawer: openSidebar,
    closeDrawer: closeSidebar,
  } = useResponsiveDrawerState({
    routeKey: `${location.pathname}:${location.key}`,
    isDesktop,
    identityKey: activeIdentityKey,
  });

  useAccessibleOverlay({
    open: sidebarOpen,
    onClose: closeSidebar,
    containerRef: drawerRef,
    rootRef: drawerRootRef,
    initialFocusRef: closeButtonRef,
  });

  const currentSection = ADMIN_BREADCRUMBS[location.pathname] || 'Overview';
  const roleDef = getRoleDefinition(session?.roleId);
  const canResetDemo = hasDemoPermission(session?.roleId, 'admin.demo.reset');

  const sidebarContent = (
    <div className="flex flex-col h-full bg-obsidian text-ivory border-r border-white/10 pb-[env(safe-area-inset-bottom)]">
      <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-2 shrink-0">
        <BrandWordmark to={ROUTES.home} tone="dark" size="sm" />
        {!isDesktop && (
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeSidebar}
            aria-label="Close Studio Manager sidebar"
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-ivory/80 hover:text-champagne transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="px-5 py-4 border-b border-white/10 shrink-0">
        <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-champagne">
          Studio Manager · Demo
        </p>
        <p className="text-sm font-medium text-ivory mt-1 truncate">
          {session?.displayName || 'Staff'}
        </p>
        <p className="text-xs text-ivory/68 mt-0.5 truncate">
          {roleDef?.name || String(session?.roleId || '')}
        </p>
      </div>

      <nav
        aria-label="Studio Manager navigation"
        className="flex-1 px-3 py-4 space-y-1 overflow-y-auto overscroll-contain"
      >
        {ADMIN_NAV_ITEMS.map((item) => {
          const Icon = ICON_MAP[item.to] || LayoutGrid;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 min-h-[44px] text-sm transition-colors ${
                  isActive
                    ? 'bg-white/10 text-champagne'
                    : 'text-ivory/75 hover:text-ivory hover:bg-white/5'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span className="truncate">{item.label}</span>
            </NavLink>
          );
        })}

        <div className="pt-5 px-3">
          <DemoRoleSwitcher tone="dark" />
        </div>
      </nav>

      <div className="px-3 py-3 border-t border-white/10 space-y-0.5 text-xs shrink-0">
        <Link
          to={ROUTES.home}
          onClick={closeSidebar}
          className="flex items-center justify-between px-3 min-h-[40px] text-ivory/80 hover:text-champagne transition-colors"
        >
          <span>Public Website</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </Link>
        <Link
          to={ROUTES.clientHome}
          onClick={closeSidebar}
          className="flex items-center justify-between px-3 min-h-[40px] text-ivory/80 hover:text-champagne transition-colors"
        >
          <span>Client Lounge</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </Link>
        {canResetDemo && (
          <button
            type="button"
            onClick={() => {
              closeSidebar();
              setResetOpen(true);
            }}
            className="w-full flex items-center justify-between px-3 min-h-[40px] text-ivory/75 hover:text-champagne transition-colors cursor-pointer"
          >
            <span>Reset Demo Data</span>
            <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            closeSidebar();
            const res = logout();
            showToast(
              res.storageWarning
                ? 'Signed out (memory-only). Legacy session entry was ignored.'
                : 'Signed out of Studio Manager (memory-only demo session).'
            );
            navigate(ROUTES.adminLogin);
          }}
          className="w-full flex items-center justify-between px-3 min-h-[40px] text-ivory/75 hover:text-ivory transition-colors cursor-pointer"
        >
          <span>Sign Out (Demo)</span>
          <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-[100dvh] flex bg-white text-charcoal">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2.5 focus:min-h-[44px] focus:inline-flex focus:items-center focus:bg-obsidian focus:text-ivory focus:text-xs focus:font-medium"
      >
        Skip to main content
      </a>

      {isDesktop && (
        <aside
          className="w-[264px] shrink-0 sticky top-0 h-[100dvh]"
          aria-label="Studio Manager sidebar"
        >
          {sidebarContent}
        </aside>
      )}

      {!isDesktop &&
        sidebarOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <motion.div
            ref={drawerRootRef}
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, ease: MOTION_EASING.editorialTuple }}
            className="fixed inset-0 z-50 flex bg-obsidian/70 backdrop-blur-xs"
            onClick={closeSidebar}
          >
            <motion.aside
              ref={drawerRef}
              id="admin-mobile-sidebar"
              role="dialog"
              aria-modal="true"
              aria-label="Studio Manager navigation drawer"
              tabIndex={-1}
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              transition={{ duration: 0.26, ease: MOTION_EASING.editorialTuple }}
              className="w-[min(280px,86vw)] h-full focus:outline-none"
              onClick={(e) => e.stopPropagation()}
            >
              {sidebarContent}
            </motion.aside>
          </motion.div>,
          document.body
        )}

      <div className="flex-1 min-w-0 flex flex-col bg-surface-operational">
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-charcoal/10 px-4 sm:px-5 md:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            {!isDesktop && (
              <button
                type="button"
                onClick={openSidebar}
                aria-label="Open Studio Manager menu"
                aria-expanded={sidebarOpen}
                aria-controls="admin-mobile-sidebar"
                className="min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center text-charcoal hover:text-obsidian cursor-pointer shrink-0"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
            )}
            <div className="flex items-center gap-2 text-sm text-charcoal-soft min-w-0">
              <span className="hidden sm:inline whitespace-nowrap">Studio Manager</span>
              <span className="hidden sm:inline text-charcoal/30" aria-hidden="true">
                /
              </span>
              <span className="text-obsidian font-medium truncate">{currentSection}</span>
            </div>
          </div>

          {canResetDemo && (
            <Button variant="gold" size="sm" onClick={() => setResetOpen(true)}>
              <span className="hidden min-[400px]:inline">Reset Demo Data</span>
              <span className="min-[400px]:hidden">Reset</span>
            </Button>
          )}
        </header>

        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 px-4 sm:px-5 md:px-8 py-6 sm:py-8 pb-[max(2rem,env(safe-area-inset-bottom))] max-w-[1280px] w-full mx-auto space-y-6 focus:outline-none"
        >
          {(storageWarning || memoryOnlyMode) && location.pathname !== ROUTES.adminHome && (
            <div
              role="alert"
              className="bg-amber-50 border border-amber-200 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-amber-900"
            >
              <span className="flex items-start sm:items-center gap-2 min-w-0">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                <span className="break-words">
                  {memoryOnlyMode && <strong>Memory-only mode: </strong>}
                  {storageWarning ||
                    'Browser storage is unavailable; edits will not persist across refresh.'}
                </span>
              </span>
              {storageWarning && (
                <button
                  type="button"
                  onClick={dismissStorageWarning}
                  className="underline cursor-pointer shrink-0 min-h-[36px] self-start sm:self-center px-1"
                >
                  Dismiss
                </button>
              )}
            </div>
          )}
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
          <Outlet />
        </main>
      </div>

      {canResetDemo && <ResetDemoDialog open={resetOpen} onClose={() => setResetOpen(false)} />}
    </div>
  );
}
