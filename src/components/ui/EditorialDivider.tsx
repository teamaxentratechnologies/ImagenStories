import React from 'react';

interface EditorialDividerProps {
  tone?: 'dark' | 'light';
  label?: string;
  className?: string;
}

/**
 * Restrained 1px editorial hairline divider for alternating dark/ivory layouts.
 */
export function EditorialDivider({ tone = 'light', label, className = '' }: EditorialDividerProps) {
  const isDark = tone === 'dark';
  const lineClass = isDark ? 'bg-white/12' : 'bg-charcoal/12';

  if (!label) {
    return <hr aria-hidden="true" className={`border-0 h-px w-full ${lineClass} ${className}`} />;
  }

  return (
    <div
      role="separator"
      aria-label={label}
      className={`flex items-center gap-4 w-full ${className}`}
    >
      <span aria-hidden="true" className={`h-px flex-1 ${lineClass}`} />
      <span
        className={`text-xs font-medium tracking-[0.14em] uppercase whitespace-nowrap ${
          isDark ? 'text-champagne' : 'text-champagne-text'
        }`}
      >
        {label}
      </span>
      <span aria-hidden="true" className={`h-px flex-1 ${lineClass}`} />
    </div>
  );
}
