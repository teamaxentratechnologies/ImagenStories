import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/designSystem';

interface AppErrorBoundaryProps {
  children: React.ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

/**
 * Application-level accessible error boundary for graceful runtime recovery.
 */
export class AppErrorBoundary extends React.Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  constructor(props: AppErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): AppErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected interface error occurred.',
    };
  }

  componentDidCatch(): void {
    // Error details remain local in browser state; no external telemetry is sent in Phase F01.
  }

  handleRetry = (): void => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  handleReload = (): void => {
    window.location.reload();
  };

  render(): React.ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <main
        role="alert"
        aria-live="assertive"
        className="min-h-screen bg-obsidian text-ivory flex items-center justify-center px-6 py-16"
      >
        <div className="max-w-lg w-full border border-champagne/40 bg-white/5 p-8 space-y-5">
          <div className="flex items-center gap-3 text-champagne">
            <AlertTriangle className="w-6 h-6 shrink-0" aria-hidden="true" />
            <p className="text-xs font-medium uppercase tracking-[0.16em]">
              Application Recovery · Demo Mode
            </p>
          </div>
          <h1 className="font-serif-display text-3xl text-ivory">
            {BRAND_CONFIG.name} encountered a display issue
          </h1>
          <p className="text-sm text-ivory/80 leading-relaxed">{this.state.errorMessage}</p>
          <p className="text-xs text-ivory/60 leading-relaxed">
            No external telemetry was sent. You can retry rendering, reload the page, or return to
            the home screen.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={this.handleRetry}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-champagne text-obsidian hover:bg-champagne-soft transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              Try Again
            </button>
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-white/25 text-ivory hover:border-champagne hover:text-champagne transition-colors cursor-pointer"
            >
              Reload Page
            </button>
            <a
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-ivory/75 hover:text-ivory underline underline-offset-4"
            >
              Return Home
            </a>
          </div>
        </div>
      </main>
    );
  }
}
