import React, { useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown, X } from 'lucide-react';
import { BRAND_CONFIG, CONTENT_PROVENANCE, DEMO_MODE_CONFIG } from '../../../config/designSystem';
import { MOTION_DURATIONS, MOTION_EASING, MOTION_STAGGER } from '../../../config/motion';
import {
  FULLSCREEN_OVERLAY_NAV,
  getGroupedPhotographyServices,
  getServiceNavLink,
} from '../../../config/navigation';
import { ROUTES } from '../../../config/routes';
import { getWhatsAppLinkProps } from '../../../config/whatsapp';
import { BRAND_IMAGES } from '../../../data/mockData';
import { useAccessibleOverlay } from '../../../hooks/useAccessibleOverlay';
import { BrandWordmark } from '../../shared/BrandWordmark';
import { Button } from '../../ui/Button';
import { MediaFrame } from '../../ui/MediaFrame';

interface NavigationOverlayProps {
  id: string;
  open: boolean;
  onClose: () => void;
}

/**
 * Full-screen obsidian editorial navigation overlay accessible on desktop & mobile.
 * Portaled directly to `document.body` so `useAccessibleOverlay` safely isolates
 * background content without marking any ancestor containing this overlay inert.
 */
export function NavigationOverlay({ id, open, onClose }: NavigationOverlayProps) {
  const location = useLocation();
  const rootRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const serviceGroups = useMemo(() => getGroupedPhotographyServices(), []);
  const [expandedGroupId, setExpandedGroupId] = useState<string>(
    () => serviceGroups[0]?.id ?? 'weddings-celebrations'
  );

  useAccessibleOverlay({
    open,
    onClose,
    containerRef: dialogRef,
    rootRef,
    initialFocusRef: closeButtonRef,
  });

  if (!open || typeof document === 'undefined') return null;

  const overlayNode = (
    <motion.div
      ref={rootRef}
      id={id}
      role="dialog"
      aria-modal="true"
      aria-label="Full-screen site navigation"
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: MOTION_DURATIONS.overlaySec, ease: MOTION_EASING.editorialTuple }}
      className="fixed inset-0 z-50 bg-obsidian text-ivory flex flex-col"
    >
      <div ref={dialogRef} tabIndex={-1} className="flex flex-col h-full w-full focus:outline-none">
        <div className="h-16 md:h-[72px] px-4 sm:px-6 lg:px-10 border-b border-white/12 flex items-center justify-between gap-4 shrink-0">
          <BrandWordmark
            to={ROUTES.home}
            tone="dark"
            size="md"
            className="min-h-[44px] items-center"
          />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation overlay"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center gap-2 px-2 text-xs font-medium tracking-[0.12em] uppercase text-ivory/85 hover:text-champagne transition-colors cursor-pointer"
          >
            <span className="hidden sm:inline">Close</span>
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-12 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Primary Navigation Links */}
              <nav aria-label="Full-screen primary navigation" className="lg:col-span-5">
                <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-champagne mb-4">
                  Explore Imagen Stories
                </p>
                <ul className="divide-y divide-white/10 border-t border-b border-white/10">
                  {FULLSCREEN_OVERLAY_NAV.map((item, idx) => (
                    <motion.li
                      key={item.to}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: idx * MOTION_STAGGER.navItemsSec,
                        ease: MOTION_EASING.editorialTuple,
                      }}
                    >
                      <NavLink
                        to={item.to}
                        end={item.end}
                        onClick={onClose}
                        className={({ isActive }) =>
                          `group flex items-center justify-between min-h-[52px] py-2 font-serif-display text-2xl sm:text-3xl transition-colors ${
                            isActive ? 'text-champagne' : 'text-ivory hover:text-champagne'
                          }`
                        }
                      >
                        <span>{item.label}</span>
                        <ArrowRight
                          className="w-4 h-4 shrink-0 text-ivory/60 group-hover:text-champagne group-hover:translate-x-1 transition-all"
                          aria-hidden="true"
                        />
                      </NavLink>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-7 space-y-3">
                  <Button
                    {...getWhatsAppLinkProps()}
                    onClick={onClose}
                    variant="gold"
                    size="lg"
                    aria-label="Book Now on WhatsApp (opens in a new tab)"
                    className="w-full"
                  >
                    Book Now
                  </Button>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <Link
                      to={ROUTES.clientLogin}
                      onClick={onClose}
                      className="min-h-[44px] px-4 flex items-center justify-center text-center border border-white/22 text-ivory hover:border-champagne hover:text-champagne transition-colors"
                    >
                      Client Lounge
                    </Link>
                    <Link
                      to={ROUTES.adminLogin}
                      onClick={onClose}
                      className="min-h-[44px] px-4 flex items-center justify-center text-center border border-white/14 bg-white/4 text-ivory/75 hover:border-champagne hover:text-champagne transition-colors"
                    >
                      Studio Manager (Demo Portal)
                    </Link>
                  </div>
                  <Link
                    to={ROUTES.booking}
                    onClick={onClose}
                    className="min-h-[40px] flex items-center justify-center text-xs text-ivory/70 hover:text-champagne transition-colors underline underline-offset-4"
                  >
                    Booking &amp; Enquiry Preview (Internal Demo)
                  </Link>
                </div>
              </nav>

              {/* Expandable 11-Service Directory */}
              <div className="lg:col-span-4 space-y-4">
                <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-champagne">
                  Photography Services · 11 Disciplines
                </p>
                <div className="divide-y divide-white/12 border-t border-b border-white/12">
                  {serviceGroups.map((group) => {
                    const isExpanded = expandedGroupId === group.id;
                    const panelId = `overlay-service-group-${group.id}`;
                    return (
                      <div key={group.id}>
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={panelId}
                          onClick={() => setExpandedGroupId(isExpanded ? '' : group.id)}
                          className="w-full flex items-center justify-between gap-3 min-h-[48px] py-2 text-left text-sm font-medium text-ivory hover:text-champagne transition-colors cursor-pointer"
                        >
                          <span>
                            {group.label}{' '}
                            <span className="text-xs text-ivory/65 tabular-nums">
                              ({group.services.length})
                            </span>
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 text-ivory/70 transition-transform ${
                              isExpanded ? 'rotate-180 text-champagne' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.ul
                              id={panelId}
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.2, ease: MOTION_EASING.editorialTuple }}
                              className="pb-3 space-y-0.5 pl-1"
                            >
                              {group.services.map((service) => {
                                const to = getServiceNavLink(service.slug);
                                const isActive = location.pathname === to;
                                return (
                                  <li key={service.id}>
                                    <Link
                                      to={to}
                                      onClick={onClose}
                                      aria-current={isActive ? 'page' : undefined}
                                      className={`flex items-center min-h-[42px] px-2 text-sm transition-colors ${
                                        isActive
                                          ? 'text-champagne bg-white/6'
                                          : 'text-ivory/80 hover:text-champagne hover:bg-white/4'
                                      }`}
                                    >
                                      {service.name}
                                    </Link>
                                  </li>
                                );
                              })}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Editorial Preview & Studio Note */}
              <div className="hidden lg:block lg:col-span-3 space-y-5">
                <div className="space-y-2.5">
                  <MediaFrame
                    src={BRAND_IMAGES.heroCourtyard}
                    alt="Replaceable demonstration courtyard celebration photograph"
                    aspectClass="aspect-[4/5]"
                    fallbackTitle="Imagen Stories"
                  />
                  <p className="text-[11px] text-ivory/65 leading-relaxed">
                    {CONTENT_PROVENANCE.mediaDisclaimer}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/12 space-y-1.5 text-xs text-ivory/70">
                  <p className="text-ivory font-medium">{BRAND_CONFIG.tagline}</p>
                  <p>{BRAND_CONFIG.location}</p>
                  <p className="pt-1 text-ivory/62">
                    DEMO MODE · {DEMO_MODE_CONFIG.appVersion} ({DEMO_MODE_CONFIG.phaseLabel})
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return createPortal(overlayNode, document.body);
}
