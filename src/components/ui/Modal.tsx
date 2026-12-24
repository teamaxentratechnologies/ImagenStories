import React, { useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import { MOTION_DURATIONS, MOTION_EASING } from '../../config/motion';
import { useAccessibleOverlay } from '../../hooks/useAccessibleOverlay';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  tone?: 'dark' | 'light';
  maxWidthClass?: string;
  children: React.ReactNode;
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  tone = 'dark',
  maxWidthClass = 'max-w-4xl',
  children,
}: ModalProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const subtitleId = useId();

  useAccessibleOverlay({
    open,
    onClose,
    containerRef: panelRef,
    rootRef,
    initialFocusRef: closeButtonRef,
  });

  if (!open || typeof document === 'undefined') return null;

  const isDark = tone === 'dark';

  const modalNode = (
    <motion.div
      ref={rootRef}
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: MOTION_DURATIONS.fastSec, ease: MOTION_EASING.editorialTuple }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-obsidian/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? titleId : undefined}
      aria-label={title ? undefined : 'Dialog'}
      aria-describedby={subtitle ? subtitleId : undefined}
      onClick={onClose}
    >
      <motion.div
        ref={panelRef}
        tabIndex={-1}
        initial={{ opacity: 0, y: 14, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.28, ease: MOTION_EASING.editorialTuple }}
        className={`relative w-full ${maxWidthClass} max-h-[90dvh] overflow-y-auto overscroll-contain border focus:outline-none ${
          isDark
            ? 'bg-obsidian text-ivory border-white/15'
            : 'bg-white text-obsidian border-charcoal/15'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`flex items-start justify-between gap-4 sm:gap-6 px-4 sm:px-6 py-4 sm:py-5 border-b ${
            isDark ? 'border-white/12' : 'border-charcoal/12'
          }`}
        >
          <div className="min-w-0">
            {title && (
              <h2
                id={titleId}
                className="font-serif-display text-xl sm:text-2xl leading-tight break-words"
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p
                id={subtitleId}
                className={`text-xs mt-1 break-words ${
                  isDark ? 'text-ivory/70' : 'text-charcoal-soft'
                }`}
              >
                {subtitle}
              </p>
            )}
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className={`min-w-[44px] min-h-[44px] flex items-center justify-center -mr-2 -mt-1.5 transition-colors duration-200 cursor-pointer shrink-0 ${
              isDark
                ? 'text-ivory/80 hover:text-champagne focus-visible:outline-champagne'
                : 'text-charcoal-soft hover:text-obsidian focus-visible:outline-champagne-text'
            }`}
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        <div className="p-4 sm:p-6">{children}</div>
      </motion.div>
    </motion.div>
  );

  return createPortal(modalNode, document.body);
}
