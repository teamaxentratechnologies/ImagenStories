import React from 'react';
import { EditorialDivider } from './EditorialDivider';

interface SectionHeaderProps {
  kicker?: string;
  title: string;
  description?: string;
  tone?: 'dark' | 'light';
  align?: 'left' | 'between';
  divider?: boolean;
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  kicker,
  title,
  description,
  tone = 'light',
  align = 'between',
  divider = false,
  action,
  className = '',
}: SectionHeaderProps) {
  const isDark = tone === 'dark';

  return (
    <div className={className}>
      <div
        className={`flex flex-col gap-4 ${
          align === 'between' ? 'md:flex-row md:items-end md:justify-between' : ''
        }`}
      >
        <div className="max-w-2xl">
          {kicker && (
            <p
              className={`type-kicker mb-2.5 ${isDark ? 'text-champagne' : 'text-champagne-text'}`}
            >
              {kicker}
            </p>
          )}
          <h2 className={`type-section-heading ${isDark ? 'text-ivory' : 'text-obsidian'}`}>
            {title}
          </h2>
          {description && (
            <p
              className={`mt-3 text-sm md:text-[15px] leading-relaxed max-w-xl ${
                isDark ? 'text-ivory/78' : 'text-charcoal-soft'
              }`}
            >
              {description}
            </p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      {divider && <EditorialDivider tone={tone} className="mt-6" />}
    </div>
  );
}
