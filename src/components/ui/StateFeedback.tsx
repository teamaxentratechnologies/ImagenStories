import React from 'react';
import { AlertCircle } from 'lucide-react';
import { FEEDBACK_MESSAGES } from '../../config/designSystem';
import { Button } from './Button';

interface LoadingStateProps {
  message?: string;
  tone?: 'light' | 'dark';
}

export function LoadingState({
  message = FEEDBACK_MESSAGES.loading,
  tone = 'light',
}: LoadingStateProps) {
  const isDark = tone === 'dark';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`border p-8 sm:p-10 text-center space-y-4 ${
        isDark ? 'bg-[#161616] border-white/12 text-ivory' : 'bg-white border-charcoal/12'
      }`}
    >
      <div
        className={`mx-auto h-0.5 w-32 overflow-hidden ${isDark ? 'bg-white/15' : 'bg-ivory-deep'}`}
      >
        <div className="h-full w-1/2 bg-champagne animate-pulse" />
      </div>
      <p className={`text-sm ${isDark ? 'text-ivory/75' : 'text-charcoal-soft'}`}>{message}</p>
    </div>
  );
}

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  tone?: 'light' | 'dark';
}

export function EmptyState({
  title = FEEDBACK_MESSAGES.emptyTitle,
  description = FEEDBACK_MESSAGES.emptyDescription,
  actionLabel,
  onAction,
  tone = 'light',
}: EmptyStateProps) {
  const isDark = tone === 'dark';

  return (
    <div
      className={`border p-8 sm:p-12 text-center ${
        isDark ? 'bg-[#161616] border-white/12' : 'bg-white border-charcoal/12'
      }`}
    >
      <p className={`font-serif-display text-2xl ${isDark ? 'text-ivory' : 'text-obsidian'}`}>
        {title}
      </p>
      <p
        className={`text-sm mt-2 max-w-md mx-auto leading-relaxed ${
          isDark ? 'text-ivory/75' : 'text-charcoal-soft'
        }`}
      >
        {description}
      </p>
      {actionLabel && onAction && (
        <div className="mt-6">
          <Button variant={isDark ? 'outline-light' : 'outline-dark'} size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}

interface ErrorStateProps {
  title?: string;
  description?: string;
  actionTo?: string;
  actionLabel?: string;
  tone?: 'light' | 'dark';
}

export function ErrorState({
  title = FEEDBACK_MESSAGES.errorTitle,
  description = FEEDBACK_MESSAGES.errorDescription,
  actionTo,
  actionLabel,
  tone = 'light',
}: ErrorStateProps) {
  const isDark = tone === 'dark';

  return (
    <div
      role="alert"
      className={`border p-8 sm:p-10 text-center space-y-3 ${
        isDark ? 'bg-[#161616] border-red-400/35' : 'bg-white border-red-200'
      }`}
    >
      <AlertCircle
        className={`w-6 h-6 mx-auto ${isDark ? 'text-red-300' : 'text-red-800'}`}
        strokeWidth={1.6}
        aria-hidden="true"
      />
      <p className={`font-serif-display text-2xl ${isDark ? 'text-ivory' : 'text-obsidian'}`}>
        {title}
      </p>
      <p
        className={`text-sm max-w-md mx-auto leading-relaxed ${
          isDark ? 'text-ivory/75' : 'text-charcoal-soft'
        }`}
      >
        {description}
      </p>
      {actionTo && actionLabel && (
        <div className="pt-3">
          <Button to={actionTo} variant={isDark ? 'gold' : 'obsidian'} size="sm">
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
