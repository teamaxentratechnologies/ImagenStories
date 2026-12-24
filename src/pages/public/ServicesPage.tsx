import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../../data/servicesCatalogue';
import { catalogueService } from '../../services/mock/mockCatalogueService';
import { ServiceCategory } from '../../types';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { DemoNoticeBanner } from '../../components/shared/DemoNoticeBanner';
import { ServiceCard } from '../../features/services/ServiceCard';
import { EmptyState } from '../../components/ui/StateFeedback';
import { Button } from '../../components/ui/Button';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { ROUTES } from '../../config/routes';
import { getWhatsAppLinkProps } from '../../config/whatsapp';
import { EditorialReveal } from '../../components/motion/MotionPrimitives';

export function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | ServiceCategory>('All');

  useDocumentMeta({
    title: 'Photography & Filmmaking Services | Imagen Stories Pune',
    description:
      'Explore all 11 photography and cinematic filmmaking services offered by Imagen Stories in Pune, Maharashtra.',
  });

  const visibleServices = useMemo(
    () => catalogueService.getServicesByCategory(activeCategory),
    [activeCategory]
  );

  return (
    <div className="bg-ivory text-charcoal min-h-screen">
      <section className="bg-obsidian text-ivory py-16 md:py-20 border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10">
          <Breadcrumbs
            items={[{ label: 'Home', to: ROUTES.home }, { label: 'Services' }]}
            tone="dark"
            className="mb-5"
          />
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-champagne">
            Service Catalogue · 11 Disciplines
          </p>
          <h1 className="font-serif-display text-4xl md:text-5xl mt-3 leading-[1.08]">
            Photography &amp; cinema services
          </h1>
          <p className="mt-4 text-sm md:text-base text-ivory/72 max-w-2xl leading-relaxed">
            Every discipline from heritage weddings and newborn portraiture to anamorphic filmmaking
            and aerial coverage — structured for calm planning in Pune and beyond.
          </p>

          <div
            role="group"
            aria-label="Filter services by category"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  aria-pressed={active}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[44px] sm:min-h-[40px] px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'bg-champagne text-obsidian'
                      : 'bg-white/5 text-ivory/80 hover:text-ivory hover:bg-white/10'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-5 md:px-10 py-12 md:py-16 space-y-8">
        <DemoNoticeBanner
          label="Placeholder Catalogue Media"
          message="Service imagery and architectural plates below are replaceable demonstration references and do not represent published client commissions."
        />

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-charcoal/10 text-xs text-charcoal-soft tabular-nums">
          <span>
            Showing {visibleServices.length} of 11 services
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
          </span>
          <span>Ordered by studio catalogue index</span>
        </div>

        {visibleServices.length === 0 ? (
          <EmptyState
            title="No services match this category"
            description="Select All to browse the full 11-service Imagen Stories catalogue."
            actionLabel="Show All Services"
            onAction={() => setActiveCategory('All')}
          />
        ) : (
          <EditorialReveal
            key={activeCategory}
            staggerChildren
            y={16}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {visibleServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </EditorialReveal>
        )}

        <div className="pt-10 border-t border-charcoal/12 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <h2 className="font-serif-display text-3xl text-obsidian">
              Planning a custom combination?
            </h2>
            <p className="text-sm text-charcoal-soft mt-1.5">
              Combine wedding stills, cinematic videography, and drone coverage into one tailored
              schedule.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              {...getWhatsAppLinkProps()}
              variant="obsidian"
              size="lg"
              aria-label="Book Now on WhatsApp (opens in a new tab)"
            >
              Book Now
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <Button to={ROUTES.booking} variant="outline-dark" size="lg">
              Enquiry Preview
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
