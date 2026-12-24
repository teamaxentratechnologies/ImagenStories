import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_CONFIG, CONTENT_PROVENANCE, DEMO_MODE_CONFIG } from '../../../config/designSystem';
import {
  FUTURE_POLICY_LABELS,
  getServiceNavLink,
  PUBLIC_SECONDARY_NAV,
} from '../../../config/navigation';
import { ROUTES } from '../../../config/routes';
import { getWhatsAppLinkProps, WHATSAPP_CONFIG } from '../../../config/whatsapp';
import { PHOTOGRAPHY_SERVICES } from '../../../data/servicesCatalogue';
import { BrandWordmark } from '../../shared/BrandWordmark';
import { EditorialReveal } from '../../motion/MotionPrimitives';

/**
 * Complete premium obsidian public footer preserving F02.4 responsiveness,
 * high-contrast captions, direct links to all 11 catalogue services, honest
 * pending contact notices, and non-interactive planned policy labels.
 */
export function PublicFooter() {
  return (
    <footer className="bg-obsidian text-ivory border-t border-white/10 pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-14 md:py-16">
        <EditorialReveal y={18}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Information */}
            <div className="sm:col-span-2 lg:col-span-4 space-y-4">
              <BrandWordmark to={ROUTES.home} tone="dark" size="lg" showMonogram showTagline />
              <p className="text-sm text-ivory/75 leading-relaxed max-w-sm">
                Photography and cinematic filmmaking platform preview for {BRAND_CONFIG.location}.{' '}
                {BRAND_CONFIG.contact.logoStatus}.
              </p>
              <address className="not-italic space-y-1.5 text-xs text-ivory/68 leading-relaxed">
                <p>{BRAND_CONFIG.location}</p>
                <p>
                  <a
                    {...getWhatsAppLinkProps()}
                    aria-label={`Book Now on WhatsApp ${WHATSAPP_CONFIG.phoneDisplay} (opens in a new tab)`}
                    className="inline-flex items-center min-h-[40px] lg:min-h-[32px] text-champagne hover:text-champagne-soft transition-colors underline underline-offset-4"
                  >
                    WhatsApp {WHATSAPP_CONFIG.phoneDisplay}
                  </a>
                </p>
                <p>{BRAND_CONFIG.contact.emailLabel}</p>
                <p className="pt-1.5">
                  <a
                    href={BRAND_CONFIG.social.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center min-h-[40px] lg:min-h-[32px] text-champagne hover:text-champagne-soft transition-colors underline underline-offset-4 break-words"
                  >
                    Instagram {BRAND_CONFIG.social.instagramHandle}
                  </a>
                </p>
                <p className="text-[11px] text-ivory/62">
                  {BRAND_CONFIG.social.otherSocialsStatus}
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
                Photography Services (11)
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

            {/* Quick Actions */}
            <div className="lg:col-span-2">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-ivory/65 mb-3">
                Quick Actions
              </p>
              <ul className="space-y-1 text-sm text-ivory/80">
                <li>
                  <a
                    {...getWhatsAppLinkProps()}
                    aria-label="Book Now on WhatsApp (opens in a new tab)"
                    className="inline-flex items-center min-h-[40px] lg:min-h-[32px] text-champagne hover:text-champagne-soft font-medium transition-colors"
                  >
                    Book Now (WhatsApp)
                  </a>
                </li>
                <li>
                  <Link
                    to={ROUTES.booking}
                    className="inline-flex items-center min-h-[40px] lg:min-h-[32px] text-ivory/78 hover:text-champagne transition-colors"
                  >
                    Booking &amp; Enquiry
                  </Link>
                </li>
                <li>
                  <Link
                    to={ROUTES.clientLogin}
                    className="inline-flex items-center min-h-[40px] lg:min-h-[32px] hover:text-champagne transition-colors"
                  >
                    Client Lounge
                  </Link>
                </li>
                <li>
                  <Link
                    to={ROUTES.adminLogin}
                    className="inline-flex items-center min-h-[40px] lg:min-h-[32px] text-ivory/72 hover:text-champagne transition-colors leading-snug"
                  >
                    Studio Manager (Demo Portal)
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </EditorialReveal>

        {/* Planned Policies & Demo Provenance */}
        <div className="pt-6 space-y-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-ivory/62">
            <span className="uppercase tracking-[0.12em] text-ivory/68 font-medium">
              Planned Policies (Unpublished):
            </span>
            {FUTURE_POLICY_LABELS.map((policy) => (
              <span key={policy.plannedPath} title={`Planned route: ${policy.plannedPath}`}>
                {policy.label}
              </span>
            ))}
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-xs text-ivory/68">
            <p>
              {BRAND_CONFIG.name} · {BRAND_CONFIG.location} · {CONTENT_PROVENANCE.mediaDisclaimer}
            </p>
            <p className="md:text-right shrink-0">
              DEMO MODE · {DEMO_MODE_CONFIG.appVersion} ({DEMO_MODE_CONFIG.phaseLabel}) · Fictional
              Data Only (not access security)
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
