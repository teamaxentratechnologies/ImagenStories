import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { ExternalLink, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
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

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const defaultService = mapServiceToEnquiryOption(searchParams.get('service'));

  useDocumentMeta({
    title: 'Contact | Imagen Stories Pune',
    description:
      'Contact Imagen Stories in Pune, Maharashtra for photography and cinematic filmmaking enquiries via WhatsApp or the online enquiry form.',
  });

  return (
    <div className="bg-ivory text-charcoal min-h-screen">
      <section className="bg-obsidian text-ivory py-16 md:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-5 md:px-10">
          <Breadcrumbs
            items={[{ label: 'Home', to: ROUTES.home }, { label: 'Contact' }]}
            tone="dark"
            className="mb-5"
          />
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-champagne">
            Contact · {BRAND_CONFIG.location}
          </p>
          <h1 className="font-serif-display text-4xl md:text-5xl mt-3 leading-[1.08]">
            Contact Imagen Stories
          </h1>
          <p className="mt-4 text-sm md:text-base text-ivory/75 max-w-2xl leading-relaxed">
            Reach us directly on WhatsApp or send your event details using the enquiry form below.
            Official email address, studio street address, and appointment hours are pending
            confirmation before publication.
          </p>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-4 sm:px-5 md:px-10 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-obsidian text-ivory p-7 space-y-4">
              <div className="flex items-center gap-2 text-champagne">
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <p className="text-xs font-medium uppercase tracking-[0.14em]">Fastest Response</p>
              </div>
              <p className="font-serif-display text-2xl">Direct WhatsApp Enquiry</p>
              <p className="text-sm text-ivory/75 leading-relaxed">
                Message Imagen Stories directly on WhatsApp to check availability, discuss coverage
                options, and request a custom quote.
              </p>
              <div className="pt-1">
                <Button
                  {...getWhatsAppLinkProps()}
                  variant="gold"
                  size="lg"
                  aria-label={`Chat on WhatsApp ${WHATSAPP_CONFIG.phoneDisplay} (opens in a new tab)`}
                  className="w-full sm:w-auto"
                >
                  Chat on WhatsApp
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="bg-white border border-charcoal/10 p-7 space-y-6 text-sm">
              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-champagne-text mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-obsidian">WhatsApp</p>
                  <a
                    {...getWhatsAppLinkProps()}
                    aria-label={`Open WhatsApp chat with ${WHATSAPP_CONFIG.phoneDisplay} (opens in a new tab)`}
                    className="mt-1 inline-flex items-center gap-1.5 text-champagne-text hover:text-obsidian underline underline-offset-4 transition-colors tabular-nums"
                  >
                    {WHATSAPP_CONFIG.phoneDisplay}
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5 pt-5 border-t border-charcoal/10">
                <MapPin className="w-4 h-4 text-champagne-text mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-obsidian">Location</p>
                  <p className="text-charcoal-soft mt-1 leading-relaxed">
                    {BRAND_CONFIG.contact.addressLabel}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5 pt-5 border-t border-charcoal/10">
                <Mail className="w-4 h-4 text-champagne-text mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-obsidian">Email</p>
                  <p className="text-charcoal-soft mt-1">{BRAND_CONFIG.contact.emailLabel}</p>
                </div>
              </div>
              <div className="pt-5 border-t border-charcoal/10">
                <p className="font-medium text-obsidian">Studio Hours</p>
                <p className="text-charcoal-soft mt-1">{BRAND_CONFIG.contact.hoursLabel}</p>
              </div>
              <div className="flex items-start gap-3.5 pt-5 border-t border-charcoal/10">
                <Instagram
                  className="w-4 h-4 text-champagne-text mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-obsidian">Instagram</p>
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
              heading="Send an Enquiry"
              description="Share your event details and we will open WhatsApp with a formatted message ready for you to review and send."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
