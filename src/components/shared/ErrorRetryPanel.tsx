import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from '../ui/Button';

interface ErrorRetryPanelProps {
  message: string;
  onRetry: () => void;
  title?: string;
}

export function ErrorRetryPanel({
  title = 'Simulated API Error',
  message,
  onRetry,
}: ErrorRetryPanelProps) {
  return (
    <div
      role="alert"
      className="bg-white border border-red-200 p-6 md:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5"
    >
      <div className="flex items-start gap-3.5">
        <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
        <div>
          <p className="font-serif-display text-xl text-obsidian">{title}</p>
          <p className="text-sm text-charcoal-soft mt-1">{message}</p>
        </div>
      </div>
      <Button variant="obsidian" size="sm" onClick={onRetry}>
        <RefreshCw className="w-3.5 h-3.5" />
        Retry
      </Button>
    </div>
  );
}
