import React from 'react';
import { ArrowRight } from 'lucide-react';
import { COLLECTION_PACKAGES } from '../../data/mockData';
import { ROUTES } from '../../config/routes';
import { getWhatsAppLinkProps } from '../../config/whatsapp';
import { CONTENT_PROVENANCE } from '../../config/designSystem';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { DemoNoticeBanner } from '../../components/shared/DemoNoticeBanner';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { Button } from '../../components/ui/Button';

export function PackagesPage() {
  useDocumentMeta({
    title: 'Packages & Commissions | Imagen Stories Pune',
    description:
      'Review illustrative photography and filmmaking collections offered by Imagen Stories in Pune, Maharashtra.',
  });

  return (
    <div className="bg-ivory text-charcoal min-h-screen">
      <section className="bg-obsidian text-ivory py-16 md:py-20">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10">
          <Breadcrumbs
            items={[{ label: 'Home', to: ROUTES.home }, { label: 'Packages' }]}
            tone="dark"
            className="mb-5"
          />
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-champagne">
            Collections &amp; Investment
          </p>
          <h1 className="font-serif-display text-4xl md:text-5xl mt-3 leading-[1.08]">
            Tailored commissions for every scale
          </h1>
          <p className="mt-4 text-sm md:text-base text-ivory/72 max-w-2xl leading-relaxed">
            Transparent starting structures designed around calm storytelling, dedicated partner
            direction, and archival finishing.
          </p>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-5 md:px-10 py-12 md:py-16 space-y-12">
        <DemoNoticeBanner
          label="Illustrative Demo Pricing · F06 Planned"
          message={CONTENT_PROVENANCE.pricingDisclaimer}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {COLLECTION_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className="bg-white border border-charcoal/12 p-8 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-champagne-text">{pkg.audience}</p>
                <h2 className="font-serif-display text-3xl text-obsidian mt-2 leading-snug">
                  {pkg.name}
                </h2>
                <p className="mt-5 font-serif-display text-4xl text-obsidian tabular-nums">
                  {pkg.investment}
                </p>
                <p className="text-xs text-charcoal-soft mt-1 tabular-nums">{pkg.coverage}</p>

                <ul className="mt-7 pt-6 border-t border-charcoal/10 space-y-3 text-sm text-charcoal-soft">
                  {pkg.highlights.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Button
                  {...getWhatsAppLinkProps({ packageName: pkg.name })}
                  variant="obsidian"
                  size="md"
                  aria-label={`Book Now for ${pkg.name} on WhatsApp (opens in a new tab)`}
                  className="w-full"
                >
                  Book Now
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className="bg-white border border-charcoal/10 p-7 md:p-9 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h3 className="font-serif-display text-2xl text-obsidian">
              Explore all 11 individual services
            </h3>
            <p className="text-sm text-charcoal-soft mt-1.5">
              Need maternity, newborn, fashion, birthday, or standalone drone coverage? Browse the
              full catalogue.
            </p>
          </div>
          <Button to={ROUTES.services} variant="outline-dark" size="md">
            View Service Catalogue
          </Button>
        </div>
      </section>
    </div>
  );
}
