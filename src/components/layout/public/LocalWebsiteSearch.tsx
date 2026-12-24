import React, { useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Search, X } from 'lucide-react';
import { MOTION_DURATIONS, MOTION_EASING } from '../../../config/motion';
import { buildPublicSearchIndex, filterPublicSearchIndex } from '../../../data/publicSearchIndex';
import { useAccessibleOverlay } from '../../../hooks/useAccessibleOverlay';

interface LocalWebsiteSearchProps {
  id: string;
  open: boolean;
  onClose: () => void;
}

/**
 * Lightweight, strictly public-only local website search overlay.
 * - Searches only active implemented public pages and the 11 canonical service URLs.
 * - Queries stay in component memory only and clear on every close path (F02.R1-A02).
 * - Announces live result counts via polite ARIA status region (F02.R1-A02).
 * - Portaled directly to `document.body` for safe background `inert` isolation.
 */
export function LocalWebsiteSearch({ id, open, onClose }: LocalWebsiteSearchProps) {
  const [query, setQuery] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const inputId = useId();
  const helperId = useId();

  // Guarantee stale queries never persist when closed by route/breakpoint invalidation (F02.R1-A02)
  if (!open && query !== '') {
    setQuery('');
  }

  const searchIndex = useMemo(() => buildPublicSearchIndex(), []);
  const results = useMemo(() => filterPublicSearchIndex(query, searchIndex), [query, searchIndex]);

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  useAccessibleOverlay({
    open,
    onClose: handleClose,
    containerRef: dialogRef,
    rootRef,
    initialFocusRef: inputRef,
  });

  if (!open || typeof document === 'undefined') return null;

  const trimmedQuery = query.trim();
  const resultAnnouncement = trimmedQuery
    ? results.length === 0
      ? `No matching public pages for ${trimmedQuery}.`
      : `${results.length} ${results.length === 1 ? 'result' : 'results'} for ${trimmedQuery}.`
    : `Showing ${results.length} public pages and photography services.`;

  const searchNode = (
    <motion.div
      ref={rootRef}
      id={id}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: MOTION_DURATIONS.fastSec, ease: MOTION_EASING.editorialTuple }}
      className="fixed inset-0 z-50 flex items-start justify-center p-3 sm:p-6 pt-[max(1rem,6vh)] pb-[max(1rem,env(safe-area-inset-bottom))] bg-obsidian/82 backdrop-blur-sm"
      onClick={handleClose}
    >
      <motion.div
        ref={dialogRef}
        tabIndex={-1}
        initial={{ opacity: 0, y: -14, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: MOTION_DURATIONS.megaMenuSec, ease: MOTION_EASING.editorialTuple }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[84dvh] flex flex-col bg-obsidian text-ivory border border-white/16 shadow-[0_20px_50px_rgba(0,0,0,0.5)] focus:outline-none"
      >
        <div className="px-4 sm:px-6 py-4 border-b border-white/12 flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <h2 id={titleId} className="font-serif-display text-xl sm:text-2xl text-ivory">
              Search public website
            </h2>
            <p id={helperId} className="text-xs text-ivory/65 mt-0.5">
              Indexes active public pages and all 11 photography services locally only.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close website search"
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-ivory/80 hover:text-champagne transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-4 sm:px-6 py-4 border-b border-white/12 shrink-0">
          <label htmlFor={inputId} className="sr-only">
            Search public pages and photography services
          </label>
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-champagne absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              id={inputId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-describedby={helperId}
              placeholder="Search services, portfolio, films, booking…"
              autoComplete="off"
              className="w-full min-h-[46px] pl-10 pr-10 py-2.5 text-sm bg-white/6 text-ivory border border-white/20 placeholder:text-ivory/60 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-champagne focus-visible:border-champagne"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                aria-label="Clear search query"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center absolute right-1 text-ivory/70 hover:text-champagne cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-4 sm:px-6 py-4">
          {/* Screen-reader polite live announcement for search updates (F02.R1-A02) */}
          <p role="status" aria-live="polite" aria-atomic="true" className="sr-only">
            {resultAnnouncement}
          </p>

          <p className="text-[11px] uppercase tracking-[0.12em] text-ivory/65 mb-3 tabular-nums">
            {results.length} {results.length === 1 ? 'result' : 'results'}
            {trimmedQuery ? ` for “${trimmedQuery}”` : ' · Public Pages & 11 Services'}
          </p>

          {results.length === 0 ? (
            <div className="py-10 text-center border border-white/10 bg-white/3 px-4">
              <p className="font-serif-display text-xl text-ivory">No matching public pages</p>
              <p className="text-xs text-ivory/68 mt-1.5 max-w-sm mx-auto leading-relaxed">
                Try keywords like “wedding”, “drone”, “portrait”, “packages”, or “films”. Private
                portals and planned routes are excluded from public search.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-white/10 border-t border-b border-white/10">
              {results.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.to}
                    onClick={handleClose}
                    className="group flex items-start justify-between gap-4 py-3.5 hover:bg-white/4 px-2 -mx-2 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] uppercase tracking-[0.1em]">
                        <span className="text-champagne">
                          {item.kind === 'service' ? 'Photography Service' : 'Public Page'}
                        </span>
                        <span className="text-ivory/60" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-ivory/68">{item.category}</span>
                      </div>
                      <p className="text-sm font-medium text-ivory group-hover:text-champagne transition-colors mt-0.5">
                        {item.title}
                      </p>
                      <p className="text-xs text-ivory/68 mt-0.5 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 text-ivory/60 group-hover:text-champagne group-hover:translate-x-0.5 mt-2 transition-all"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="px-4 sm:px-6 py-3 border-t border-white/10 text-[11px] text-ivory/65 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <span>Client Lounge, Studio Manager &amp; planned routes are not indexed.</span>
          <span>Press Esc to close</span>
        </div>
      </motion.div>
    </motion.div>
  );

  return createPortal(searchNode, document.body);
}
