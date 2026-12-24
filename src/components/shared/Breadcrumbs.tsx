import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: readonly BreadcrumbItem[];
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Reusable accessible breadcrumb navigation landmark for nested public pages.
 * Applies `aria-current="page"` on the current destination with WCAG AA contrast.
 */
export function Breadcrumbs({ items, tone = 'dark', className = '' }: BreadcrumbsProps) {
  if (items.length === 0) return null;

  const isDark = tone === 'dark';

  return (
    <nav aria-label="Breadcrumb" className={`text-xs ${className}`}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5 min-w-0">
              {index > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 shrink-0 ${isDark ? 'text-ivory/60' : 'text-charcoal/50'}`}
                  aria-hidden="true"
                />
              )}
              {isLast || !item.to ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={`font-medium break-words ${
                    isDark ? 'text-champagne' : 'text-champagne-text'
                  }`}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className={`inline-flex items-center min-h-[32px] transition-colors underline-offset-4 hover:underline ${
                    isDark
                      ? 'text-ivory/75 hover:text-ivory'
                      : 'text-charcoal-soft hover:text-obsidian'
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
