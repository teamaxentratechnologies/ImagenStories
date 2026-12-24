import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import {
  BRAND_IMAGES,
  COLLECTION_PACKAGES,
  FEATURED_STORIES,
  SHOWREEL_FILMS,
  STUDIO_METRICS,
} from '../../data/mockData';
import { catalogueService } from '../../services/mock/mockCatalogueService';
import { BRAND_CONFIG, CONTENT_PROVENANCE } from '../../config/designSystem';
import { ROUTES } from '../../config/routes';
import { getWhatsAppLinkProps } from '../../config/whatsapp';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { StoryItem } from '../../types';
import { Button } from '../../components/ui/Button';
import { MediaFrame } from '../../components/ui/MediaFrame';
import { Modal } from '../../components/ui/Modal';
import { SectionHeader } from '../../components/ui/SectionHeader';
import {
  AnimatedCounter,
  EditorialReveal,
  HorizontalShowcase,
  MagneticButton,
  MaskImageReveal,
  ParallaxLayer,
  PerspectiveTiltCard,
  SplitTextReveal,
} from '../../components/motion/MotionPrimitives';

export function HomePage() {
  const [selectedStory, setSelectedStory] = useState<StoryItem | null>(null);
  const [filmPreviewOpen, setFilmPreviewOpen] = useState(false);

  useDocumentMeta({
    title: 'Imagen Stories — Every Frame, A Timeless Story',
    description:
      'Editorial photography and cinematic filmmaking studio based in Pune, Maharashtra. Explore weddings, pre-weddings, portraits, films, and enquiries.',
  });

  const featuredFilm = SHOWREEL_FILMS[0];
  const bentoStories = FEATURED_STORIES.slice(0, 4);
  const servicePreview = catalogueService.getAllServices();

  return (
    <div>
      {/* Hero Split — Obsidian */}
      <section className="bg-obsidian text-ivory">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-5 md:px-10 pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-6">
              <div>
                <p className="type-kicker text-champagne">{BRAND_CONFIG.location}</p>
                <SplitTextReveal
                  text={BRAND_CONFIG.tagline}
                  as="h1"
                  trigger="mount"
                  className="type-display-hero text-ivory mt-5"
                />
                <p className="mt-6 text-[15px] md:text-base leading-[1.7] text-ivory/78 max-w-md">
                  Editorial photography and cinematic filmmaking rooted in calm direction, natural
                  light, and timeless celebrations across {BRAND_CONFIG.location}.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <MagneticButton>
                  <Button to={ROUTES.portfolio} variant="gold" size="lg">
                    Explore Portfolio
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </MagneticButton>
                <MagneticButton>
                  <Button to={ROUTES.booking} variant="outline-light" size="lg">
                    Send Enquiry
                  </Button>
                </MagneticButton>
                <Link
                  to={ROUTES.films}
                  className="editorial-underline inline-flex items-center gap-2 min-h-[44px] text-sm text-ivory/85 hover:text-champagne transition-colors whitespace-nowrap py-2"
                >
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  Watch Films
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ParallaxLayer speed={0.55} className="h-full">
                <MaskImageReveal trigger="mount" delay={0.08} className="h-full">
                  <MediaFrame
                    src={BRAND_IMAGES.heroCourtyard}
                    alt="Indian wedding couple framed beneath carved basalt arches in golden hour light"
                    aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[500px]"
                    fallbackTitle="Imagen Stories — Heritage Courtyard"
                  >
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-obsidian/75 via-obsidian/20 to-transparent" />
                    <div className="absolute bottom-3 sm:bottom-4 left-4 right-4 sm:left-5 sm:right-5 flex items-center justify-between gap-4 text-xs text-ivory/85">
                      <span className="truncate">Representative Editorial Visual</span>
                      <span className="whitespace-nowrap shrink-0 text-champagne-soft">
                        Pune, Maharashtra
                      </span>
                    </div>
                  </MediaFrame>
                </MaskImageReveal>
              </ParallaxLayer>
            </div>
          </div>

          {/* Full-width Metrics Strip below hero split */}
          <EditorialReveal
            staggerChildren
            y={14}
            className="mt-12 pt-8 border-t border-white/12 grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {STUDIO_METRICS.map((item) => (
              <div key={item.label}>
                <p className="font-serif-display text-2xl md:text-3xl text-ivory tabular-nums">
                  <AnimatedCounter value={item.value} />
                </p>
                <p className="text-sm text-champagne mt-1">{item.label}</p>
                <p className="text-xs text-ivory/65 mt-0.5">{item.detail}</p>
              </div>
            ))}
          </EditorialReveal>
        </div>
      </section>

      {/* Editorial Divider Ribbon */}
      <div
        aria-hidden="true"
        className="bg-obsidian border-y border-white/10 overflow-hidden py-3.5 select-none"
      >
        <div className="flex w-max animate-editorial-marquee text-xs tracking-[0.2em] uppercase text-ivory/65">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10 pr-10 whitespace-nowrap">
              <span>Luxury Weddings</span>
              <span className="text-champagne" aria-hidden="true">
                ·
              </span>
              <span>Cinematic Filmmaking</span>
              <span className="text-champagne" aria-hidden="true">
                ·
              </span>
              <span>Bridal Monographs</span>
              <span className="text-champagne" aria-hidden="true">
                ·
              </span>
              <span>Sahyadri Pre-Weddings</span>
              <span className="text-champagne" aria-hidden="true">
                ·
              </span>
              <span>Pune, Maharashtra</span>
              <span className="text-champagne" aria-hidden="true">
                ·
              </span>
              <span>Heirloom Albums</span>
              <span className="text-champagne" aria-hidden="true">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Stories Bento — Ivory */}
      <section className="bg-ivory text-charcoal py-20 md:py-24">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10">
          <SectionHeader
            kicker="Selected Archive"
            title="Visual studies across Pune & Maharashtra"
            description={CONTENT_PROVENANCE.storiesDisclaimer}
            tone="light"
            action={
              <Button to={ROUTES.portfolio} variant="outline-dark" size="sm">
                View Full Archive
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            }
          />

          <HorizontalShowcase className="mt-12">
            {bentoStories.map((story) => (
              <article key={story.id} className="group" data-cursor-label="View">
                <button
                  type="button"
                  onClick={() => setSelectedStory(story)}
                  className="w-full text-left cursor-pointer block"
                >
                  <MaskImageReveal>
                    <MediaFrame
                      src={story.imageUrl}
                      alt={story.title}
                      aspectClass="aspect-[4/3]"
                      imgClassName="group-hover:scale-[1.03]"
                      fallbackTitle={story.title}
                    />
                  </MaskImageReveal>
                  <div className="pt-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-charcoal-soft">
                      <span>{story.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{story.location}</span>
                    </div>
                    <h3 className="font-serif-display text-2xl text-obsidian mt-1.5 group-hover:text-champagne-text transition-colors">
                      {story.title}
                    </h3>
                    <p className="text-sm text-charcoal-soft mt-2 leading-relaxed line-clamp-2">
                      {story.excerpt}
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </HorizontalShowcase>
        </div>
      </section>

      {/* Cinema Spotlight — Obsidian */}
      <section className="bg-obsidian text-ivory py-20 md:py-24">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7" data-cursor-label="Play">
              <MaskImageReveal direction="left" className="h-full">
                <button
                  type="button"
                  onClick={() => setFilmPreviewOpen(true)}
                  className="group relative block w-full h-full text-left cursor-pointer"
                  aria-label={`Preview film ${featuredFilm.title}`}
                >
                  <MediaFrame
                    src={featuredFilm.thumbnailUrl}
                    alt={featuredFilm.title}
                    aspectClass="aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[420px]"
                    imgClassName="group-hover:scale-[1.02]"
                    fallbackTitle={featuredFilm.title}
                  >
                    <div className="absolute inset-0 bg-obsidian/30 group-hover:bg-obsidian/20 transition-colors flex items-center justify-center">
                      <span className="w-16 h-16 rounded-full border border-ivory/80 bg-obsidian/50 backdrop-blur-sm flex items-center justify-center text-ivory group-hover:border-champagne group-hover:text-champagne group-hover:scale-105 transition-all">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </span>
                    </div>
                  </MediaFrame>
                </button>
              </MaskImageReveal>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-champagne">
                  Motion &amp; Sound
                </p>
                <h2 className="font-serif-display text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.12] mt-3">
                  {featuredFilm.title}
                </h2>
                <p className="text-xs text-ivory/65 mt-3">
                  {featuredFilm.subtitle} · {featuredFilm.format}
                </p>
                <p className="mt-5 text-[15px] leading-[1.7] text-ivory/78">
                  {featuredFilm.synopsis}
                </p>
              </div>

              <div className="mt-10 pt-6 border-t border-white/12 flex flex-wrap items-center gap-4">
                <Button variant="gold" size="md" onClick={() => setFilmPreviewOpen(true)}>
                  Preview Film Notes
                </Button>
                <Button to={ROUTES.films} variant="outline-light" size="md">
                  All Films
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Craft, Services & Collections — Ivory */}
      <section className="bg-ivory text-charcoal py-20 md:py-24">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10">
          {/* Founder & Art Direction Pillars */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20 border-b border-charcoal/12 items-start">
            <div className="lg:col-span-4">
              <MaskImageReveal>
                <div className="bg-obsidian text-ivory border border-charcoal/15 p-8 aspect-square flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-champagne">
                    <span>Founder</span>
                    <span>Portrait Pending</span>
                  </div>
                  <div>
                    <p className="font-serif-display text-5xl text-champagne">DY</p>
                    <p className="text-xs text-ivory/68 mt-3 leading-relaxed">
                      {BRAND_CONFIG.founder.portraitPlaceholderNotice}
                    </p>
                  </div>
                </div>
              </MaskImageReveal>
              <p className="font-serif-display text-xl text-obsidian mt-4">
                {BRAND_CONFIG.founder.name}
              </p>
              <p className="text-xs text-charcoal-soft mt-0.5">
                {BRAND_CONFIG.founder.role} · {BRAND_CONFIG.founder.experienceLabel} ·{' '}
                {BRAND_CONFIG.location}
              </p>
            </div>

            <div className="lg:col-span-8 flex flex-col justify-between gap-8">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-champagne-text">
                  Creative Direction
                </p>
                <h2 className="font-serif-display text-3xl md:text-4xl text-obsidian mt-3 leading-[1.15]">
                  Restrained storytelling guided by light, warmth, and honest emotion
                </h2>
                <p className="text-sm md:text-[15px] text-charcoal-soft mt-4 leading-[1.7] max-w-2xl">
                  From intimate family rituals to multi-day heritage weddings and editorial portrait
                  studies, Imagen Stories balances thoughtful direction with unobtrusive documentary
                  observation.
                </p>
              </div>

              <EditorialReveal
                staggerChildren
                y={14}
                className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-6 border-t border-charcoal/12"
              >
                {BRAND_CONFIG.artDirection.map((pillar, index) => (
                  <div
                    key={pillar}
                    className="flex items-baseline gap-3 pb-3 border-b border-charcoal/10"
                  >
                    <span className="text-xs text-champagne-text tabular-nums shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-serif-display text-xl text-obsidian">{pillar}</span>
                  </div>
                ))}
              </EditorialReveal>

              <div className="pt-1">
                <Button to={ROUTES.about} variant="outline-dark" size="sm">
                  About Imagen Stories
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>

          {/* 11-Service Catalogue Index */}
          <div className="pt-20 pb-20 border-b border-charcoal/12">
            <SectionHeader
              kicker="Service Catalogue · 11 Disciplines"
              title="From heritage weddings to aerial cinema"
              description="Explore our full directory of photography and filmmaking services across Pune and Maharashtra."
              tone="light"
              action={
                <Button to={ROUTES.services} variant="outline-dark" size="sm">
                  View Full Catalogue
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              }
            />

            <EditorialReveal
              staggerChildren
              y={14}
              className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1 border-t border-charcoal/12"
            >
              {servicePreview.map((service) => (
                <Link
                  key={service.id}
                  to={ROUTES.serviceDetail(service.slug)}
                  className="group flex items-baseline justify-between gap-4 py-4 border-b border-charcoal/12 hover:border-champagne transition-colors"
                >
                  <div className="min-w-0">
                    <span className="text-xs text-champagne-text tabular-nums mr-3">
                      {String(service.displayOrder).padStart(2, '0')}
                    </span>
                    <span className="font-serif-display text-lg text-obsidian group-hover:text-champagne-text transition-colors">
                      {service.name}
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-charcoal-soft group-hover:text-obsidian shrink-0 transition-colors" />
                </Link>
              ))}
            </EditorialReveal>
          </div>

          {/* Collections Overview */}
          <div className="pt-20">
            <SectionHeader
              kicker="Collections & Commissions"
              title="Tailored coverage built around your celebration"
              description={CONTENT_PROVENANCE.pricingDisclaimer}
              tone="light"
              action={
                <Button to={ROUTES.packages} variant="obsidian" size="sm">
                  Explore Collections
                </Button>
              }
            />

            <EditorialReveal
              staggerChildren
              y={20}
              className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {COLLECTION_PACKAGES.map((pkg) => (
                <PerspectiveTiltCard key={pkg.id} className="bg-white border border-charcoal/10">
                  <div className="p-7 flex flex-col justify-between h-full">
                    <div>
                      <p className="text-xs text-champagne-text font-medium">{pkg.audience}</p>
                      <h3 className="font-serif-display text-2xl text-obsidian mt-2">{pkg.name}</h3>
                      <p className="mt-4 font-serif-display text-3xl text-obsidian">
                        {pkg.investment}
                      </p>
                      <p className="text-xs text-charcoal-soft mt-1">{pkg.coverage}</p>
                      <ul className="mt-6 pt-5 border-t border-charcoal/10 space-y-2.5 text-sm text-charcoal-soft">
                        {pkg.highlights.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-8">
                      <a
                        {...getWhatsAppLinkProps({ packageName: pkg.name })}
                        aria-label={`Request a quote for ${pkg.name} on WhatsApp (opens in a new tab)`}
                        className="editorial-underline inline-flex items-center gap-1.5 text-sm font-medium text-obsidian hover:text-champagne-text transition-colors"
                      >
                        Request Quote
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </PerspectiveTiltCard>
              ))}
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* Final Call to Action — Obsidian */}
      <section className="bg-obsidian text-ivory py-20">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-champagne">
              Bookings &amp; Availability
            </p>
            <h2 className="font-serif-display text-3xl md:text-5xl leading-[1.08] mt-3">
              Tell us about your upcoming date.
            </h2>
            <p className="text-sm md:text-base text-ivory/75 mt-4 max-w-lg leading-relaxed">
              Submit your event details through our enquiry form or message Imagen Stories directly
              on WhatsApp for availability and custom pricing.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Button to={ROUTES.booking} variant="gold" size="lg">
                Send Enquiry
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </MagneticButton>
            <Button
              {...getWhatsAppLinkProps()}
              variant="outline-light"
              size="lg"
              aria-label="Chat on WhatsApp (opens in a new tab)"
            >
              WhatsApp Us
            </Button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Story Preview */}
      <Modal
        open={Boolean(selectedStory)}
        onClose={() => setSelectedStory(null)}
        title={selectedStory?.title}
        subtitle={
          selectedStory ? `${selectedStory.coupleOrSubject} · ${selectedStory.location}` : undefined
        }
        tone="dark"
      >
        {selectedStory && (
          <div className="space-y-5">
            <MediaFrame
              src={selectedStory.imageUrl}
              alt={selectedStory.title}
              aspectClass="aspect-[16/10]"
              fallbackTitle={selectedStory.title}
            />
            <p className="text-sm text-ivory/80 leading-relaxed">{selectedStory.excerpt}</p>
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-ivory/65">
              <span>{selectedStory.season}</span>
              <span>{selectedStory.credits}</span>
            </div>
          </div>
        )}
      </Modal>

      {/* Film Preview Modal */}
      <Modal
        open={filmPreviewOpen}
        onClose={() => setFilmPreviewOpen(false)}
        title={featuredFilm.title}
        subtitle={`${featuredFilm.subtitle} · ${featuredFilm.format}`}
        tone="dark"
      >
        <div className="space-y-5">
          <MediaFrame
            src={featuredFilm.thumbnailUrl}
            alt={featuredFilm.title}
            aspectClass="aspect-[16/9]"
            fallbackTitle={featuredFilm.title}
          >
            <div className="absolute inset-0 bg-obsidian/45 flex flex-col items-center justify-center p-6 text-center">
              <p className="font-serif-display text-2xl text-ivory">Film Reel Preview</p>
              <p className="text-xs text-ivory/78 mt-2 max-w-sm">
                Full showreel playback is not hosted here yet. Request private film links directly
                on WhatsApp.
              </p>
            </div>
          </MediaFrame>
          <p className="text-sm text-ivory/80 leading-relaxed">{featuredFilm.synopsis}</p>
          <p className="text-xs text-ivory/65 pt-3 border-t border-white/10">
            {featuredFilm.location} · {featuredFilm.director}
          </p>
        </div>
      </Modal>
    </div>
  );
}
