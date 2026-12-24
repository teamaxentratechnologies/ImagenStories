import React from 'react';
import { ArrowRight, ExternalLink, Lock, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_CONFIG, CONTENT_PROVENANCE } from '../../config/designSystem';
import { ROUTES } from '../../config/routes';
import { getWhatsAppLinkProps, WHATSAPP_CONFIG } from '../../config/whatsapp';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { DemoNoticeBanner } from '../../components/shared/DemoNoticeBanner';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { Button } from '../../components/ui/Button';

export function ContactPage() {
  useDocumentMeta({
    title: 'Contact (Planned Route) | Imagen Stories Pune',
    description:
      'Official contact details are pending confirmation. Direct messaging and contact forms are planned for future phases.',
  });

  return (
    <div className="bg-ivory text-charcoal min-h-screen">
      <section className="bg-obsidian text-ivory py-16 md:py-20">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10">
          <Breadcrumbs
            items={[{ label: 'Home', to: ROUTES.home }, { label: 'Contact' }]}
            tone="dark"
            className="mb-5"
          />
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-champagne">
            Planned Route · Phase F07 / F14
          </p>
          <h1 className="font-serif-display text-4xl md:text-5xl mt-3 leading-[1.08]">
            Contact Imagen Stories
          </h1>
          <p className="mt-4 text-sm md:text-base text-ivory/72 max-w-2xl leading-relaxed">
            {BRAND_CONFIG.name} is based in {BRAND_CONFIG.location}. Official phone, email, studio
            address, and appointment hours remain pending confirmation before publication.
          </p>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-5 md:px-10 py-12 md:py-16 space-y-10">
        <DemoNoticeBanner
          label="Phase F07 Planned · No Personal Details Collected"
          message={CONTENT_PROVENANCE.contactPlannedNotice}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-charcoal/10 p-7 space-y-6 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-champagne-text mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-obsidian">Location</p>
                  <p className="text-charcoal-soft mt-1 leading-relaxed">
                    {BRAND_CONFIG.contact.addressLabel}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5 pt-5 border-t border-charcoal/10">
                <Phone className="w-4 h-4 text-champagne-text mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-obsidian">WhatsApp Booking</p>
                  <a
                    {...getWhatsAppLinkProps()}
                    aria-label={`Book Now on WhatsApp ${WHATSAPP_CONFIG.phoneDisplay} (opens in a new tab)`}
                    className="mt-1 inline-flex items-center gap-1.5 text-champagne-text hover:text-obsidian underline underline-offset-4 transition-colors"
                  >
                    {WHATSAPP_CONFIG.phoneDisplay}
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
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
              <div className="pt-5 border-t border-charcoal/10">
                <p className="font-medium text-obsidian">Official Social Channel</p>
                <a
                  href={BRAND_CONFIG.social.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1.5 text-champagne-text hover:text-obsidian underline underline-offset-4 transition-colors"
                >
                  Instagram {BRAND_CONFIG.social.instagramHandle}
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <p className="text-[11px] text-charcoal-soft mt-1.5">
                  {BRAND_CONFIG.social.otherSocialsStatus}
                </p>
              </div>
            </div>

            <div className="bg-obsidian text-ivory p-7">
              <p className="font-serif-display text-2xl">Ready to check your date?</p>
              <p className="text-sm text-ivory/72 mt-2 leading-relaxed">
                Message Imagen Stories directly on WhatsApp for packages, pricing, and availability,
                or open the internal Booking &amp; Enquiry preview.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button
                  {...getWhatsAppLinkProps()}
                  variant="gold"
                  size="sm"
                  aria-label="Book Now on WhatsApp (opens in a new tab)"
                >
                  Book Now
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Button>
                <Button to={ROUTES.booking} variant="outline-light" size="sm">
                  Enquiry Preview
                </Button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-charcoal/10 p-7 md:p-9 space-y-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-champagne-text">
                Direct Messaging · Planned
              </p>
              <h2 className="font-serif-display text-3xl text-obsidian mt-1.5">
                Contact form disabled in Phase F01
              </h2>
              <p className="text-sm text-charcoal-soft mt-3 leading-relaxed max-w-xl">
                To keep this demonstration safe and avoid collecting personal names, email
                addresses, phone numbers, or free-text messages without a live backend, interactive
                contact submission is intentionally disabled until Phase F07 / F14.
              </p>
            </div>

            <div className="bg-ivory/60 border border-charcoal/10 p-5 space-y-3">
              <p className="text-xs font-medium text-obsidian">Planned communication actions</p>
              <div className="flex flex-wrap gap-2.5">
                <Button variant="outline-dark" size="sm" disabled title="Planned for Phase F07">
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  Send Enquiry Email (F07 Planned)
                </Button>
                <Button
                  {...getWhatsAppLinkProps()}
                  variant="obsidian"
                  size="sm"
                  aria-label="WhatsApp Chat (opens in a new tab)"
                >
                  WhatsApp Chat
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </Button>
                <Button variant="outline-dark" size="sm" disabled title="Pending official phone">
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  Call Studio (Pending Official Phone)
                </Button>
                <Button variant="outline-dark" size="sm" disabled title="Planned for Phase F11">
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  Payment Link (Planned)
                </Button>
              </div>
              <p className="text-[11px] text-charcoal-soft">
                Disabled intentionally: no backend mail server, WhatsApp Business integration,
                official phone number, or payment gateway is connected in Phase F01.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
