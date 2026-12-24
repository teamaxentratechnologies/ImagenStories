import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { BRAND_CONFIG, CONTENT_PROVENANCE } from '../../config/designSystem';
import { STUDIO_METRICS, TEAM_MEMBERS } from '../../data/mockData';
import { ROUTES } from '../../config/routes';
import { getWhatsAppLinkProps } from '../../config/whatsapp';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { DemoNoticeBanner } from '../../components/shared/DemoNoticeBanner';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { Button } from '../../components/ui/Button';
import { SectionHeader } from '../../components/ui/SectionHeader';

export function AboutPage() {
  useDocumentMeta({
    title: 'About Imagen Stories (Demo) | Pune, Maharashtra',
    description:
      'About preview for Imagen Stories, founded by Dalvi Yash Vilas (8 years of experience, user-provided; confirm before publication) in Pune, Maharashtra.',
  });

  return (
    <div className="bg-ivory text-charcoal min-h-screen">
      <section className="bg-obsidian text-ivory py-16 md:py-24">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <Breadcrumbs
                items={[{ label: 'Home', to: ROUTES.home }, { label: 'About' }]}
                tone="dark"
                className="mb-5"
              />
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-champagne">
                About Preview · {BRAND_CONFIG.location}
              </p>
              <h1 className="font-serif-display text-4xl md:text-5xl mt-3 leading-[1.08]">
                {BRAND_CONFIG.tagline}
              </h1>
              <p className="mt-6 text-[15px] leading-[1.75] text-ivory/75 max-w-xl">
                Imagen Stories is a photography and cinematic filmmaking platform led by{' '}
                <strong className="font-medium text-ivory">{BRAND_CONFIG.founder.name}</strong> (
                {BRAND_CONFIG.founder.experienceLabel}; {BRAND_CONFIG.founder.provenanceNote}),
                based in {BRAND_CONFIG.location}. Official studio biography, founding date, address,
                logo, and team roster remain pending confirmation before publication.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 pt-8 border-t border-white/12">
              {STUDIO_METRICS.slice(0, 2).map((item) => (
                <div key={item.label}>
                  <p className="font-serif-display text-3xl text-ivory tabular-nums">
                    {item.value}
                  </p>
                  <p className="text-xs text-champagne mt-1">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="flex-1 min-h-[300px] sm:min-h-[360px] bg-white/5 border border-white/15 p-6 sm:p-8 md:p-10 flex flex-col justify-between gap-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-champagne">
                <span>Neutral Placeholder Frame</span>
                <span>Not a Real Portrait</span>
              </div>
              <div className="space-y-3">
                <p className="font-serif-display text-5xl md:text-6xl text-champagne">DY</p>
                <p className="font-serif-display text-2xl text-ivory">
                  {BRAND_CONFIG.founder.name}
                </p>
                <p className="text-xs text-ivory/65 leading-relaxed max-w-md">
                  {BRAND_CONFIG.founder.portraitPlaceholderNotice}
                </p>
              </div>
              <a
                href={BRAND_CONFIG.social.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs text-champagne hover:text-champagne-soft transition-colors underline underline-offset-4 w-fit"
              >
                Official Instagram {BRAND_CONFIG.social.instagramHandle}
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-5 md:px-10 py-16 md:py-20 space-y-12">
        <DemoNoticeBanner
          label="Content Provenance (F01.C1)"
          message={`${CONTENT_PROVENANCE.mediaDisclaimer} Complete brand storytelling is planned for Phase F02.`}
        />

        <div>
          <SectionHeader
            kicker="Studio Roles · Pending Confirmation"
            title="Founder profile & placeholder role slots"
            description="Only Dalvi Yash Vilas (user-provided; confirm before publication) is listed by name. Additional collaborator slots are neutral placeholders."
            tone="light"
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="bg-white border border-charcoal/10 overflow-hidden"
              >
                <div className="aspect-square bg-obsidian text-champagne flex flex-col items-center justify-center p-8 text-center">
                  <span className="font-serif-display text-6xl tracking-tight">
                    {member.initials}
                  </span>
                  <span className="text-xs uppercase tracking-[0.14em] text-ivory/65 mt-3">
                    {member.id === 'team-founder' ? 'Portrait Pending' : 'Placeholder Slot'}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-xs text-champagne-text">{member.role}</p>
                  <h2 className="font-serif-display text-2xl text-obsidian mt-1.5">
                    {member.name}
                  </h2>
                  <p className="text-xs text-charcoal-soft mt-1">{member.experience}</p>
                  <p className="text-sm text-charcoal-soft mt-3 leading-relaxed">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="pt-12 border-t border-charcoal/12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h3 className="font-serif-display text-3xl text-obsidian">
              Studio address &amp; hours pending confirmation
            </h3>
            <p className="text-sm text-charcoal-soft mt-2">
              {BRAND_CONFIG.contact.addressLabel} · {BRAND_CONFIG.contact.hoursLabel}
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
