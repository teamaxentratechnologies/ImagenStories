import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { catalogueService } from '../../services/mock/mockCatalogueService';
import { ROUTES } from '../../config/routes';
import { getWhatsAppLinkProps } from '../../config/whatsapp';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { ServiceMediaVisual } from '../../components/shared/ServiceMediaVisual';
import { DemoNoticeBanner } from '../../components/shared/DemoNoticeBanner';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { ServiceCard } from '../../features/services/ServiceCard';
import { Button } from '../../components/ui/Button';
import { ErrorState } from '../../components/ui/StateFeedback';

export function ServiceDetailPage() {
  const { serviceSlug = '' } = useParams();
  const service = catalogueService.getServiceBySlug(serviceSlug);

  useDocumentMeta({
    title: service ? service.seo.title : 'Service Not Found | Imagen Stories',
    description: service
      ? service.seo.description
      : 'The requested photography service could not be located in our catalogue.',
  });

  if (!service) {
    return (
      <div className="bg-ivory min-h-[70vh] py-16 md:py-20 px-5 md:px-10">
        <div className="max-w-xl mx-auto space-y-6">
          <Breadcrumbs
            items={[
              { label: 'Home', to: ROUTES.home },
              { label: 'Services', to: ROUTES.services },
              { label: 'Service Not Found' },
            ]}
            tone="light"
          />
          <ErrorState
            title="Service not found"
            description={`No service matched "${serviceSlug}". Please browse our full catalogue of 11 photography and cinema disciplines.`}
            actionTo={ROUTES.services}
            actionLabel="Browse All Services"
          />
        </div>
      </div>
    );
  }

  const related = catalogueService.getRelatedServices(service.slug, 3);

  return (
    <div className="bg-ivory text-charcoal min-h-screen">
      {/* Dark Hero Header */}
      <section className="bg-obsidian text-ivory py-14 md:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-5 md:px-10">
          <Breadcrumbs
            items={[
              { label: 'Home', to: ROUTES.home },
              { label: 'Services', to: ROUTES.services },
              { label: service.name },
            ]}
            tone="dark"
            className="mb-4"
          />
          <Link
            to={ROUTES.services}
            className="inline-flex items-center gap-2 min-h-[44px] text-xs text-ivory/80 hover:text-champagne transition-colors mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to all services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-1">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-champagne tabular-nums">
                  {String(service.displayOrder).padStart(2, '0')} · {service.category}
                </p>
                <h1 className="font-serif-display text-4xl md:text-5xl mt-3 leading-[1.08]">
                  {service.name}
                </h1>
                <p className="mt-5 text-[15px] md:text-base leading-[1.7] text-ivory/78 max-w-xl">
                  {service.shortDescription}
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Button
                  {...getWhatsAppLinkProps({ serviceName: service.name })}
                  variant="gold"
                  size="lg"
                  aria-label={`Book Now for ${service.name} on WhatsApp (opens in a new tab)`}
                >
                  Book Now
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button to={ROUTES.packages} variant="outline-light" size="lg">
                  View Packages
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ServiceMediaVisual
                service={service}
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[380px]"
              />
              <p className="mt-2.5 text-[11px] text-ivory/65">{service.mediaRef.caption}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Detail Body */}
      <section className="max-w-[1320px] mx-auto px-5 md:px-10 py-14 md:py-20 space-y-14">
        <DemoNoticeBanner
          label="Planned Booking Workflow"
          message="Service detail pages use replaceable demo content. Automated availability calendars, contract signing, and online deposits are scheduled for future phases."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-charcoal/12">
          <div className="lg:col-span-7">
            <h2 className="font-serif-display text-3xl text-obsidian">Approach &amp; Direction</h2>
            <p className="mt-4 text-[15px] leading-[1.75] text-charcoal-soft max-w-2xl">
              {service.editorialOverview}
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border border-charcoal/10 p-7 space-y-6">
            <div>
              <h3 className="font-serif-display text-2xl text-obsidian">Typical Deliverables</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-charcoal-soft">
                {service.typicalDeliverables.map((item) => (
                  <li
                    key={item}
                    className="pb-2.5 border-b border-charcoal/8 last:border-b-0 last:pb-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-charcoal/10">
              <p className="text-xs uppercase tracking-[0.12em] text-champagne-text">
                Planning Lead Time
              </p>
              <p className="text-sm text-obsidian mt-1">{service.planningLeadTime}</p>
            </div>
          </div>
        </div>

        {/* Related Services */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-champagne-text">
                Related Disciplines
              </p>
              <h2 className="font-serif-display text-3xl text-obsidian mt-1">
                Continue exploring our catalogue
              </h2>
            </div>
            <Link
              to={ROUTES.services}
              className="inline-flex items-center min-h-[40px] text-xs font-medium text-obsidian hover:text-champagne-text transition-colors whitespace-nowrap"
            >
              View all 11
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {related.map((item) => (
              <ServiceCard key={item.id} service={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
