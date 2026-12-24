import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ROUTES } from '../../config/routes';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { Button } from '../../components/ui/Button';

export function NotFoundPage() {
  const navigate = useNavigate();

  useDocumentMeta({
    title: 'Page Not Found | Imagen Stories',
    description: 'The requested page could not be found on Imagen Stories.',
  });

  return (
    <main className="min-h-[100dvh] bg-obsidian text-ivory flex items-center justify-center px-4 sm:px-5 py-16">
      <div className="max-w-lg w-full text-center space-y-6">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-champagne tabular-nums">
          Error 404 · Frame Missing
        </p>
        <h1 className="font-serif-display text-5xl md:text-6xl leading-[1.06]">Page not found.</h1>
        <p className="text-sm md:text-[15px] text-ivory/75 leading-relaxed">
          The page you requested could not be found. Return home or browse our photography and
          filmmaking services.
        </p>
        <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
          <Button variant="gold" size="md" to={ROUTES.home}>
            Return Home
          </Button>
          <Button variant="outline-light" size="md" to={ROUTES.services}>
            Browse Services
          </Button>
          <Button variant="ghost-light" size="md" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Go Back
          </Button>
        </div>
      </div>
    </main>
  );
}
