import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_CONFIG } from '../../../config/designSystem';
import { getServiceNavLink, PUBLIC_SECONDARY_NAV } from '../../../config/navigation';
import { ROUTES } from '../../../config/routes';
import { getWhatsAppLinkProps, WHATSAPP_CONFIG } from '../../../config/whatsapp';
import { PHOTOGRAPHY_SERVICES } from '../../../data/servicesCatalogue';
import { BrandWordmark } from '../../shared/BrandWordmark';
import { EditorialReveal } from '../../motion/MotionPrimitives';

/**
 * Obsidian editorial footer with navigation, all 11 photography services,
 * official WhatsApp booking contact, Instagram link, and Enquiry Form CTA.
 */
export function PublicFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-obsidian text-ivory border-t border-white/10 pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-14 md:py-16">
        <EditorialReveal y={18}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Information */}
            <div className="sm:col-span-2 lg:col-span-4 space-y-4">
              <BrandWordmark to={ROUTES.home} tone="dark" size="lg" showMonogram showTagline />
              <p className="text-sm text-ivory/75 leading-relaxed max-w-sm">
                Wedding photography and cinematic filmmaking based in {BRAND_CONFIG.location}.
              </p>
              <address className="not-italic space-y-1.5 text-xs text-ivory/70 leading-relaxed">
                <p>{BRAND_CONFIG.location}</p>
                <p>
                  <a
                    {...getWhatsAppLinkProps()}
                    aria-label={`Chat on WhatsApp ${WHATSAPP_CONFIG.phoneDisplay} (opens in a new tab)`}
                    className="inline-flex items-center min-h-[40px] lg:min-h-[32px] text-champagne hover:text-champagne-soft transition-colors underline underline-offset-4"
                  >
                    WhatsApp {WHATSAPP_CONFIG.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={BRAND_CONFIG.social.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center min-h-[40px] lg:min-h-[32px] text-champagne hover:text-champagne-soft transition-colors underline underline-offset-4 break-words"
                  >
                    Instagram {BRAND_CONFIG.social.instagramHandle}
                  </a>
                </p>
              </address>
            </div>

            {/* Website Navigation */}
            <div className="lg:col-span-2">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-ivory/65 mb-3">
                Website
              </p>
              <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-0.5 text-sm text-ivory/80">
                {PUBLIC_SECONDARY_NAV.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-flex items-center min-h-[40px] lg:min-h-[32px] hover:text-champagne transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* All 11 Photography Services */}
            <div className="lg:col-span-4">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-ivory/65 mb-3">
                Photography Services
              </p>
              <ul className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-x-4 gap-y-0.5 text-sm text-ivory/80">
                {PHOTOGRAPHY_SERVICES.map((service) => (
                  <li key={service.id}>
                    <Link
                      to={getServiceNavLink(service.slug)}
                      className="inline-flex items-center min-h-[40px] lg:min-h-[32px] hover:text-champagne transition-colors leading-snug"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Enquiries */}
            <div className="lg:col-span-2">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-ivory/65 mb-3">
                Enquiries
              </p>
              <ul className="space-y-1 text-sm text-ivory/80">
                <li>
                  <a
                    {...getWhatsAppLinkProps()}
                    aria-label="Book Now on WhatsApp (opens in a new tab)"
                    className="inline-flex items-center min-h-[40px] lg:min-h-[32px] text-champagne hover:text-champagne-soft font-medium transition-colors"
                  >
                    Book on WhatsApp
                  </a>
                </li>
                <li>
                  <Link
                    to={ROUTES.booking}
                    className="inline-flex items-center min-h-[40px] lg:min-h-[32px] text-ivory/80 hover:text-champagne transition-colors"
                  >
                    Enquiry Form
                  </Link>
                </li>
                <li>
                  <Link
                    to={ROUTES.contact}
                    className="inline-flex items-center min-h-[40px] lg:min-h-[32px] text-ivory/80 hover:text-champagne transition-colors"
                  >
                    Contact Details
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </EditorialReveal>

        <div className="pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-xs text-ivory/68">
          <p>
            © {currentYear} {BRAND_CONFIG.name} · {BRAND_CONFIG.location}
          </p>
          <p className="md:text-right">{BRAND_CONFIG.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
