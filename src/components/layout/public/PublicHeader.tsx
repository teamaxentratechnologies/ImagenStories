import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { PUBLIC_PRIMARY_NAV } from '../../../config/navigation';
import { ROUTES } from '../../../config/routes';
import { getWhatsAppLinkProps } from '../../../config/whatsapp';
import { BrandWordmark } from '../../shared/BrandWordmark';
import { Button } from '../../ui/Button';
import { ServicesMegaMenu } from './ServicesMegaMenu';

interface PublicHeaderProps {
  megaMenuOpen: boolean;
  onToggleMegaMenu: () => void;
  onCloseMegaMenu: () => void;
  overlayOpen: boolean;
  onToggleOverlay: () => void;
  searchOpen: boolean;
  onOpenSearch: () => void;
  hasLightPageTop: boolean;
  megaMenuId: string;
  overlayId: string;
  searchId: string;
}

/**
 * Dynamic sticky public header with:
 * - Translucent dark obsidian at top of dark-hero pages, solid high-contrast on scroll
 * - Always solid obsidian backdrop on light-top pages (e.g. /booking)
 * - Compact navigation below `lg` (1024px) to eliminate tablet crowding/overflow
 * - Accessible Services mega menu disclosure button with route-active highlight (F02.R1-A01)
 * - Safe Escape-only focus restoration so opening Search/Overlay never steals focus (F02.R1-A03)
 * - Global local search trigger, full-screen menu trigger, Client Lounge & Book Now
 */
export function PublicHeader({
  megaMenuOpen,
  onToggleMegaMenu,
  onCloseMegaMenu,
  overlayOpen,
  onToggleOverlay,
  searchOpen,
  onOpenSearch,
  hasLightPageTop,
  megaMenuId,
  overlayId,
  searchId,
}: PublicHeaderProps) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const servicesTriggerRef = useRef<HTMLButtonElement>(null);
  const shouldRestoreTriggerFocusRef = useRef(false);
  const wasMegaOpenRef = useRef(false);

  const isServicesRouteActive =
    location.pathname === ROUTES.services || location.pathname.startsWith(`${ROUTES.services}/`);

  // Efficient passive scroll listener with cleanup
  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  // Outside-click and Escape handling for the nonmodal desktop mega menu
  useEffect(() => {
    if (!megaMenuOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target;
      if (target instanceof Node && headerRef.current && !headerRef.current.contains(target)) {
        shouldRestoreTriggerFocusRef.current = false;
        onCloseMegaMenu();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        shouldRestoreTriggerFocusRef.current = true;
        onCloseMegaMenu();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [megaMenuOpen, onCloseMegaMenu]);

  // Restore focus strictly when Escape closed the mega menu and no modal overlay took over
  useEffect(() => {
    if (
      wasMegaOpenRef.current &&
      !megaMenuOpen &&
      shouldRestoreTriggerFocusRef.current &&
      !overlayOpen &&
      !searchOpen
    ) {
      servicesTriggerRef.current?.focus({ preventScroll: true });
    }
    shouldRestoreTriggerFocusRef.current = false;
    wasMegaOpenRef.current = megaMenuOpen;
  }, [megaMenuOpen, overlayOpen, searchOpen]);

  const solidHeader = scrolled || megaMenuOpen || hasLightPageTop;

  const handleCloseWithoutFocusSteal = () => {
    shouldRestoreTriggerFocusRef.current = false;
    onCloseMegaMenu();
  };

  return (
    <header
      ref={headerRef}
      data-scrolled={scrolled ? 'true' : 'false'}
      className={`sticky top-0 z-40 h-16 md:h-[72px] transition-[background-color,border-color,backdrop-filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] border-b ${
        solidHeader
          ? 'bg-obsidian/96 backdrop-blur-md border-white/14'
          : 'bg-obsidian/84 backdrop-blur-sm border-white/8'
      }`}
    >
      <div className="max-w-[1320px] h-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between gap-3 lg:gap-6">
        <BrandWordmark
          to={ROUTES.home}
          tone="dark"
          size="md"
          className="min-h-[44px] items-center shrink-0"
        />

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm text-ivory/82"
        >
          {PUBLIC_PRIMARY_NAV.map((item) => {
            if (item.to === ROUTES.services) {
              const highlighted = megaMenuOpen || isServicesRouteActive;
              return (
                <button
                  ref={servicesTriggerRef}
                  key={item.to}
                  type="button"
                  onClick={onToggleMegaMenu}
                  aria-expanded={megaMenuOpen}
                  aria-controls={megaMenuId}
                  data-active={isServicesRouteActive ? 'true' : 'false'}
                  className={`editorial-underline relative min-h-[44px] inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:text-ivory ${
                    highlighted
                      ? 'text-champagne after:absolute after:left-0 after:right-0 after:bottom-2.5 after:h-px after:bg-champagne after:scale-x-100'
                      : 'after:bottom-2.5'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      megaMenuOpen ? 'rotate-180 text-champagne' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={handleCloseWithoutFocusSteal}
                className={({ isActive }) =>
                  `editorial-underline relative min-h-[44px] inline-flex items-center whitespace-nowrap shrink-0 transition-colors hover:text-ivory ${
                    isActive
                      ? 'text-champagne after:absolute after:left-0 after:right-0 after:bottom-2.5 after:h-px after:bg-champagne after:scale-x-100'
                      : 'after:bottom-2.5'
                  }`
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <Link
            to={ROUTES.clientLogin}
            onClick={handleCloseWithoutFocusSteal}
            className="hidden xl:inline-flex items-center min-h-[44px] px-2 text-xs font-medium tracking-[0.06em] uppercase text-ivory/82 hover:text-champagne whitespace-nowrap transition-colors"
          >
            Client Lounge
          </Link>

          <button
            type="button"
            onClick={() => {
              shouldRestoreTriggerFocusRef.current = false;
              onOpenSearch();
            }}
            aria-label="Search public website"
            aria-expanded={searchOpen}
            aria-controls={searchId}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-ivory/85 hover:text-champagne transition-colors cursor-pointer"
          >
            <Search className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>

          <div className="hidden md:flex items-center shrink-0">
            <Button
              {...getWhatsAppLinkProps()}
              variant="gold"
              size="sm"
              aria-label="Book Now on WhatsApp (opens in a new tab)"
              onClick={handleCloseWithoutFocusSteal}
            >
              Book Now
            </Button>
          </div>

          <button
            type="button"
            onClick={() => {
              shouldRestoreTriggerFocusRef.current = false;
              onToggleOverlay();
            }}
            aria-label={overlayOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={overlayOpen}
            aria-controls={overlayId}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center -mr-2 text-ivory hover:text-champagne transition-colors cursor-pointer"
          >
            {overlayOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <ServicesMegaMenu
        id={megaMenuId}
        open={megaMenuOpen}
        onClose={handleCloseWithoutFocusSteal}
      />
    </header>
  );
}
