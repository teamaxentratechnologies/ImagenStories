import React, { useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ROUTES } from '../../config/routes';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { PageTransition } from '../motion/PageTransition';
import { useMotionProfile } from '../motion/motionContext';
import { BackToTop } from './public/BackToTop';
import { LocalWebsiteSearch } from './public/LocalWebsiteSearch';
import { NavigationOverlay } from './public/NavigationOverlay';
import { PublicFooter } from './public/PublicFooter';
import { PublicHeader } from './public/PublicHeader';

type PublicNavSurface = 'none' | 'mega' | 'overlay' | 'search';

interface SurfaceState {
  surface: PublicNavSurface;
  routeKey: string;
  isDesktop: boolean;
}

const MEGA_MENU_ID = 'public-services-mega-menu';
const NAV_OVERLAY_ID = 'public-navigation-overlay';
const SEARCH_OVERLAY_ID = 'public-website-search';

const LIGHT_TOP_ROUTES = new Set<string>([ROUTES.booking]);

/**
 * Coordinated Public Website shell orchestrating:
 * - Dynamic sticky header with Services mega menu disclosure
 * - Full-screen obsidian navigation overlay (desktop & mobile)
 * - Public-only local website search overlay
 * - Seamless editorial page transitions synced with MotionProvider
 * - Complete premium footer with all 11 services & planned policy labels
 * - Reduced-motion-aware back-to-top control
 *
 * Invalidates open navigation state during render whenever route, history key,
 * or desktop breakpoint changes so stale overlays can never reopen (F02-R03).
 */
export function PublicLayout() {
  const location = useLocation();
  const { scrollToTop } = useMotionProfile();
  const isDesktop = useMediaQuery('(min-width: 1024px)', true);
  const routeKey = `${location.pathname}:${location.key}`;

  const [surfaceState, setSurfaceState] = useState<SurfaceState>({
    surface: 'none',
    routeKey,
    isDesktop,
  });

  // React's recommended render-time reset: immediately overwrites stale open state
  // on route/history or breakpoint transitions with zero extra effect render pass.
  if (surfaceState.routeKey !== routeKey || surfaceState.isDesktop !== isDesktop) {
    setSurfaceState({
      surface: 'none',
      routeKey,
      isDesktop,
    });
  }

  const activeSurface: PublicNavSurface =
    surfaceState.routeKey === routeKey && surfaceState.isDesktop === isDesktop
      ? surfaceState.surface
      : 'none';

  // Scroll to top on pathname change through the single coordinated scroll controller
  useEffect(() => {
    scrollToTop(true);
  }, [location.pathname, scrollToTop]);

  const closeAll = useCallback(
    () => setSurfaceState({ surface: 'none', routeKey, isDesktop }),
    [routeKey, isDesktop]
  );
  const toggleMegaMenu = useCallback(
    () =>
      setSurfaceState((current) => ({
        surface: current.surface === 'mega' ? 'none' : 'mega',
        routeKey,
        isDesktop,
      })),
    [routeKey, isDesktop]
  );
  const toggleOverlay = useCallback(
    () =>
      setSurfaceState((current) => ({
        surface: current.surface === 'overlay' ? 'none' : 'overlay',
        routeKey,
        isDesktop,
      })),
    [routeKey, isDesktop]
  );
  const openSearch = useCallback(
    () => setSurfaceState({ surface: 'search', routeKey, isDesktop }),
    [routeKey, isDesktop]
  );

  const hasLightPageTop = LIGHT_TOP_ROUTES.has(location.pathname);

  return (
    <div className="min-h-[100dvh] flex flex-col bg-obsidian text-ivory">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2.5 focus:min-h-[44px] focus:inline-flex focus:items-center focus:bg-champagne focus:text-obsidian focus:text-xs focus:font-medium"
      >
        Skip to main content
      </a>

      <PublicHeader
        megaMenuOpen={activeSurface === 'mega'}
        onToggleMegaMenu={toggleMegaMenu}
        onCloseMegaMenu={closeAll}
        overlayOpen={activeSurface === 'overlay'}
        onToggleOverlay={toggleOverlay}
        searchOpen={activeSurface === 'search'}
        onOpenSearch={openSearch}
        hasLightPageTop={hasLightPageTop}
        megaMenuId={MEGA_MENU_ID}
        overlayId={NAV_OVERLAY_ID}
        searchId={SEARCH_OVERLAY_ID}
      />

      <NavigationOverlay
        id={NAV_OVERLAY_ID}
        open={activeSurface === 'overlay'}
        onClose={closeAll}
      />

      <LocalWebsiteSearch
        id={SEARCH_OVERLAY_ID}
        open={activeSurface === 'search'}
        onClose={closeAll}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 min-w-0 focus:outline-none">
        <PageTransition routeKey={location.pathname}>
          <Outlet />
        </PageTransition>
      </main>

      <PublicFooter />
      <BackToTop />
    </div>
  );
}
