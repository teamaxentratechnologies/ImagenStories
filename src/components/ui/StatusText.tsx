import React from 'react';
import { STATUS_INDICATOR_STYLES, StatusTone } from '../../config/designSystem';

interface StatusTextProps {
  label: string;
  tone?: StatusTone;
  className?: string;
}

export function StatusText({ label, tone = 'neutral', className = '' }: StatusTextProps) {
  return (
    <span
      className={`inline-flex items-center text-xs font-medium leading-tight whitespace-nowrap ${STATUS_INDICATOR_STYLES[tone]} ${className}`}
    >
      {label}
    </span>
  );
}
