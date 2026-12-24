import { BrowserRouter } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { BRAND_CONFIG } from '../config/designSystem';
import { evaluateDemoSafetyConfig } from '../config/demoConfig';
import { AppProviders } from './providers';
import { AppRoutes } from '../routes/AppRoutes';
import { AppErrorBoundary } from '../components/shared/AppErrorBoundary';
import { MotionProvider } from '../components/motion/MotionProvider';
import { BrandPreloader } from '../components/motion/BrandPreloader';
import { ScrollProgressBar } from '../components/motion/ScrollProgressBar';
import { CustomCursor } from '../components/motion/CustomCursor';

export default function App() {
  const safety = evaluateDemoSafetyConfig();

  if (!safety.allowed) {
    return (
      <main
        role="alert"
        className="min-h-screen bg-obsidian text-ivory flex items-center justify-center px-6 py-16"
      >
        <div className="max-w-lg w-full border border-champagne/40 bg-white/5 p-8 space-y-4">
          <div className="flex items-center gap-3 text-champagne">
            <ShieldAlert className="w-6 h-6 shrink-0" aria-hidden="true" />
            <p className="text-xs font-medium uppercase tracking-[0.16em]">
              Demo Safeguard Triggered
            </p>
          </div>
          <h1 className="font-serif-display text-3xl text-ivory">
            {BRAND_CONFIG.name} — Safe Demo Block
          </h1>
          <p className="text-sm text-ivory/80 leading-relaxed">{safety.reason}</p>
          <p className="text-xs text-ivory/60 leading-relaxed pt-2 border-t border-white/10">
            Set <code className="text-champagne">VITE_DEMO_MODE=&quot;true&quot;</code> and keep all
            live integration flags disabled to run this frontend demonstration preview.
          </p>
        </div>
      </main>
    );
  }

  return (
    <AppErrorBoundary>
      <AppProviders>
        <BrowserRouter>
          <MotionProvider>
            <BrandPreloader />
            <ScrollProgressBar />
            <CustomCursor />
            <AppRoutes />
          </MotionProvider>
        </BrowserRouter>
      </AppProviders>
    </AppErrorBoundary>
  );
}
