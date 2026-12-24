import React, { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { CONTENT_PROVENANCE } from '../../../config/designSystem';
import { MOTION_DURATIONS, MOTION_EASING, MOTION_STAGGER } from '../../../config/motion';
import { getGroupedPhotographyServices, getServiceNavLink } from '../../../config/navigation';
import { ROUTES } from '../../../config/routes';
import { PhotographyService } from '../../../types';
import { ServiceMediaVisual } from '../../shared/ServiceMediaVisual';

interface ServicesMegaMenuProps {
  id: string;
  open: boolean;
  onClose: () => void;
}

/**
 * Nonmodal desktop disclosure panel for all 11 approved photography services.
 * Intentionally does NOT trap focus, lock body scroll, or mark background inert.
 * Short-viewport safe via `max-h-[calc(100dvh-72px)] overflow-y-auto` (F02.R1-A03).
 */
export function ServicesMegaMenu({ id, open, onClose }: ServicesMegaMenuProps) {
  const location = useLocation();
  const groups = useMemo(() => getGroupedPhotographyServices(), []);
  const defaultPreview = groups[0]?.services[0] ?? null;
  const [hoveredService, setHoveredService] = useState<PhotographyService | null>(null);

  if (!open && hoveredService !== null) {
    setHoveredService(null);
  }

  const previewService = hoveredService ?? defaultPreview;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="services-mega-panel"
          id={id}
          data-lenis-prevent
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{
            duration: MOTION_DURATIONS.megaMenuSec,
            ease: MOTION_EASING.editorialTuple,
          }}
          className="hidden lg:block absolute left-0 right-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain bg-obsidian text-ivory border-b border-white/15 shadow-[0_18px_40px_rgba(11,11,11,0.45)]"
        >
          <nav
            aria-label="Photography services mega menu"
            className="max-w-[1320px] mx-auto px-6 xl:px-10 py-6 xl:py-8"
          >
            <div className="grid grid-cols-12 gap-6 xl:gap-8 items-start">
              <div className="col-span-8 grid grid-cols-3 gap-6 xl:gap-7">
                {groups.map((group, groupIdx) => (
                  <motion.div
                    key={group.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: groupIdx * MOTION_STAGGER.navItemsSec * 1.4,
                      ease: MOTION_EASING.editorialTuple,
                    }}
                    className="space-y-3 min-w-0"
                  >
                    <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-champagne pb-2 border-b border-white/12">
                      {group.label}
                    </p>
                    <ul className="space-y-1">
                      {group.services.map((service) => {
                        const to = getServiceNavLink(service.slug);
                        const isActive = location.pathname === to;
                        return (
                          <li key={service.id}>
                            <Link
                              to={to}
                              onClick={onClose}
                              onMouseEnter={() => setHoveredService(service)}
                              onFocus={() => setHoveredService(service)}
                              aria-current={isActive ? 'page' : undefined}
                              className={`group flex items-center justify-between gap-2 py-2 text-sm transition-colors ${
                                isActive ? 'text-champagne' : 'text-ivory/82 hover:text-champagne'
                              }`}
                            >
                              <span className="truncate">{service.name}</span>
                              <ArrowRight
                                className="w-3.5 h-3.5 shrink-0 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all"
                                aria-hidden="true"
                              />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </motion.div>
                ))}

                <div className="col-span-3 pt-4 border-t border-white/12 flex items-center justify-between gap-4">
                  <p className="text-xs text-ivory/68">
                    11 photography &amp; filmmaking disciplines derived from the central catalogue.
                  </p>
                  <Link
                    to={ROUTES.services}
                    onClick={onClose}
                    className="inline-flex items-center gap-2 min-h-[40px] px-4 text-xs font-medium bg-white/8 text-ivory border border-white/15 hover:border-champagne hover:text-champagne transition-colors whitespace-nowrap shrink-0"
                  >
                    All Services (11)
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="col-span-4 border-l border-white/12 pl-7 space-y-3">
                {previewService && (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={previewService.id}
                      initial={{ opacity: 0.35, scale: 0.99 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.2 }}
                      transition={{ duration: 0.2, ease: MOTION_EASING.editorialTuple }}
                      className="space-y-3"
                    >
                      <ServiceMediaVisual service={previewService} aspectClass="aspect-[16/10]" />
                      <div className="space-y-1">
                        <p className="text-[11px] uppercase tracking-[0.12em] text-champagne">
                          {previewService.mediaRef.isDemoPlaceholder
                            ? 'Replaceable Demo Reference'
                            : 'Catalogue Preview'}
                        </p>
                        <p className="font-serif-display text-xl text-ivory leading-snug">
                          {previewService.name}
                        </p>
                        <p className="text-xs text-ivory/70 leading-relaxed line-clamp-2">
                          {previewService.shortDescription}
                        </p>
                        <p className="text-[11px] text-ivory/62 pt-1">
                          {CONTENT_PROVENANCE.mediaDisclaimer}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
