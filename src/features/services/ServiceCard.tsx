import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PhotographyService } from '../../types';
import { ROUTES } from '../../config/routes';
import { getWhatsAppLinkProps } from '../../config/whatsapp';
import { ServiceMediaVisual } from '../../components/shared/ServiceMediaVisual';
import { PerspectiveTiltCard } from '../../components/motion/MotionPrimitives';

interface ServiceCardProps {
  service: PhotographyService;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <PerspectiveTiltCard className="bg-white border border-charcoal/10 h-full">
      <article className="group flex flex-col h-full">
        <Link
          to={ROUTES.serviceDetail(service.slug)}
          className="block overflow-hidden"
          data-cursor-label="View"
        >
          <ServiceMediaVisual
            service={service}
            aspectClass="aspect-[4/3]"
            imgClassName="group-hover:scale-[1.03]"
          />
        </Link>

        <div className="p-6 flex flex-col flex-1 justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs text-charcoal-soft tabular-nums">
              <span>{service.category}</span>
              <span>{String(service.displayOrder).padStart(2, '0')}</span>
            </div>

            <h3 className="font-serif-display text-2xl text-obsidian mt-2 leading-snug group-hover:text-champagne-text transition-colors">
              <Link to={ROUTES.serviceDetail(service.slug)}>{service.name}</Link>
            </h3>

            <p className="text-sm text-charcoal-soft mt-2.5 leading-relaxed">
              {service.shortDescription}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-charcoal/10 flex items-center justify-between gap-3">
            <a
              {...getWhatsAppLinkProps({ serviceName: service.name })}
              aria-label={`Book Now for ${service.name} on WhatsApp (opens in a new tab)`}
              className="editorial-underline inline-flex items-center gap-1 text-xs font-medium text-champagne-text hover:text-obsidian transition-colors whitespace-nowrap shrink-0"
            >
              Book Now
            </a>
            <Link
              to={ROUTES.serviceDetail(service.slug)}
              className="editorial-underline inline-flex items-center gap-1.5 text-xs font-medium text-obsidian group-hover:text-champagne-text transition-colors whitespace-nowrap shrink-0"
            >
              View Details
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </PerspectiveTiltCard>
  );
}
