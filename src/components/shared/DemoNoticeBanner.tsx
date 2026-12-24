import React from 'react';
import { DEMO_MODE_CONFIG } from '../../config/designSystem';

interface DemoNoticeBannerProps {
  label?: string;
  message?: string;
  tone?: 'light' | 'dark';
  className?: string;
}

export function DemoNoticeBanner({
  label = 'Demo Preview',
  message = DEMO_MODE_CONFIG.disclaimer,
  tone = 'light',
  className = '',
}: DemoNoticeBannerProps) {
  const isDark = tone === 'dark';

  return (
    <div
      role="note"
      className={`border px-4 py-3 text-xs leading-relaxed ${
        isDark
          ? 'bg-white/5 border-champagne/35 text-ivory/82'
          : 'bg-ivory-deep/55 border-charcoal/12 text-charcoal-soft'
      } ${className}`}
    >
      <span className={`font-medium mr-2 ${isDark ? 'text-champagne' : 'text-champagne-text'}`}>
        {label}:
      </span>
      <span>{message}</span>
    </div>
  );
}
