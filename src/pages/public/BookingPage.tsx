import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { ExternalLink, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/designSystem';
import { ROUTES } from '../../config/routes';
import {
  getWhatsAppLinkProps,
  mapServiceToEnquiryOption,
  WHATSAPP_CONFIG,
} from '../../config/whatsapp';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { EnquiryForm } from '../../components/shared/EnquiryForm';
import { Button } from '../../components/ui/Button';

export function BookingPage() {
  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get('service');
  const defaultService = mapServiceToEnquiryOption(requestedService);

  useDocumentMeta({
    title: 'Enquiry & Booking | Imagen Stories Pune',
    description:
      'Enquire about wedding photography, pre-wedding sessions, cinematic videography, and event coverage with Imagen Stories in Pune, Maharashtra.',
  });

  return (
    <div className="bg-ivory text-charcoal min-h-screen py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-5 md:px-10 space-y-8">
        <Breadcrumbs
          items={[{ label: 'Home', to: ROUTES.home }, { label: 'Enquiry & Booking' }]}
          tone="light"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-7">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-champagne-text">
                Enquiries · {BRAND_CONFIG.location}
              </p>
              <h1 className="font-serif-display text-4xl md:text-5xl text-obsidian mt-3 leading-[1.08]">
                Check availability &amp; pricing
              </h1>
              <p className="mt-5 text-sm md:text-[15px] leading-[1.7] text-charcoal-soft">
                Share your event date, location, and photography or videography requirements. We
                will prepare your enquiry for WhatsApp so you can review it and send it directly to
                the Imagen Stories team.
              </p>
            </div>

            <div className="bg-obsidian text-ivory p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2.5 text-champagne">
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <p className="text-xs font-medium uppercase tracking-[0.14em]">
                  Direct WhatsApp Contact
                </p>
              </div>
              <p className="font-serif-display text-2xl leading-snug">
                Prefer to message us right away?
              </p>
              <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">
                Tap below to chat directly with Imagen Stories on WhatsApp at{' '}
                <span className="tabular-nums text-ivory font-medium">
                  {WHATSAPP_CONFIG.phoneDisplay}
                </span>
                .
              </p>
              <Button
                {...getWhatsAppLinkProps()}
                variant="gold"
                size="md"
                aria-label={`Chat on WhatsApp ${WHATSAPP_CONFIG.phoneDisplay} (opens in a new tab)`}
                className="w-full sm:w-auto"
              >
                WhatsApp {WHATSAPP_CONFIG.phoneDisplay}
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>

            <div className="pt-6 border-t border-charcoal/12 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-4 h-4 text-champagne-text mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-charcoal-soft">Location</p>
                  <p className="mt-1 text-obsidian">{BRAND_CONFIG.contact.addressLabel}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-champagne-text mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-charcoal-soft">Email</p>
                  <p className="mt-1 text-charcoal-soft">{BRAND_CONFIG.contact.emailLabel}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Instagram
                  className="w-4 h-4 text-champagne-text mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-charcoal-soft">
                    Instagram
                  </p>
                  <a
                    href={BRAND_CONFIG.social.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-champagne-text hover:text-obsidian underline underline-offset-4 transition-colors"
                  >
                    {BRAND_CONFIG.social.instagramHandle}
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              key={defaultService}
              defaultService={defaultService}
              heading="Event Enquiry Form"
              description="All required fields are marked with *. After you submit, WhatsApp opens with your pre-filled message so you can review and tap Send."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
