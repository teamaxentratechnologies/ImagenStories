import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_CONFIG, BRAND_WORDMARK_CONFIG } from '../../config/designSystem';

export interface BrandWordmarkProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showMonogram?: boolean;
  showTagline?: boolean;
  to?: string;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandWordmarkProps['size']>, string> = {
  sm: 'text-lg sm:text-xl leading-none',
  md: 'text-xl md:text-2xl leading-none',
  lg: 'text-2xl md:text-[1.95rem] leading-none',
};

const MONOGRAM_CLASSES: Record<NonNullable<BrandWordmarkProps['size']>, string> = {
  sm: 'w-6 h-6 text-[10px]',
  md: 'w-7 h-7 text-[11px]',
  lg: 'w-9 h-9 text-xs',
};

/**
 * Temporary typography-based Imagen Stories wordmark.
 * Treated strictly as a demonstration identity (BRAND_WORDMARK_CONFIG.isOfficialLogo === false)
 * and replaceable from centralized brand configuration once the official logo is approved.
 */
export function BrandWordmark({
  tone = 'dark',
  size = 'md',
  showMonogram = false,
  showTagline = false,
  to,
  className = '',
}: BrandWordmarkProps) {
  const isDark = tone === 'dark';

  const content = (
    <span className="inline-flex flex-col items-start">
      <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
        {showMonogram && (
          <span
            aria-hidden="true"
            className={`inline-flex items-center justify-center font-serif-display tracking-[0.06em] border shrink-0 transition-colors duration-200 ${
              MONOGRAM_CLASSES[size]
            } ${
              isDark
                ? 'border-champagne/60 text-champagne'
                : 'border-champagne-text/55 text-champagne-text'
            }`}
          >
            {BRAND_WORDMARK_CONFIG.monogram}
          </span>
        )}
        <span
          className={`font-serif-display tracking-[0.025em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
            SIZE_CLASSES[size]
          } ${isDark ? 'text-ivory' : 'text-obsidian'}`}
        >
          {BRAND_WORDMARK_CONFIG.text}
        </span>
      </span>
      {showTagline && (
        <span
          className={`mt-2 text-xs tracking-[0.03em] ${
            isDark ? 'text-champagne' : 'text-champagne-text'
          }`}
        >
          {BRAND_CONFIG.tagline}
        </span>
      )}
    </span>
  );

  const interactiveClasses = isDark
    ? 'hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne'
    : 'hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-text';

  if (to) {
    return (
      <Link
        to={to}
        aria-label={BRAND_WORDMARK_CONFIG.accessibleLabel}
        className={`inline-flex shrink-0 transition-opacity duration-200 ${interactiveClasses} ${className}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <span
      aria-label={BRAND_WORDMARK_CONFIG.accessibleLabel}
      className={`inline-flex shrink-0 ${className}`}
    >
      {content}
    </span>
  );
}
