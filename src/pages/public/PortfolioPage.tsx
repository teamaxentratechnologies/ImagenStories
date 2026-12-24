import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FEATURED_STORIES } from '../../data/mockData';
import { StoryCategory, StoryItem } from '../../types';
import { MOTION_EASING } from '../../config/motion';
import { getWhatsAppLinkProps } from '../../config/whatsapp';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { DemoNoticeBanner } from '../../components/shared/DemoNoticeBanner';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { ROUTES } from '../../config/routes';
import { Button } from '../../components/ui/Button';
import { MediaFrame } from '../../components/ui/MediaFrame';
import { Modal } from '../../components/ui/Modal';

const CATEGORIES: Array<'All' | StoryCategory> = [
  'All',
  'Weddings',
  'Pre-Wedding',
  'Editorial',
  'Reception',
];

export function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | StoryCategory>('All');
  const [activeStory, setActiveStory] = useState<StoryItem | null>(null);

  useDocumentMeta({
    title: 'Portfolio Showcase | Imagen Stories',
    description: 'Filterable demonstration portfolio archive for Imagen Stories Pune.',
  });

  const visibleStories = useMemo(() => {
    if (activeCategory === 'All') return FEATURED_STORIES;
    return FEATURED_STORIES.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="bg-ivory text-charcoal min-h-screen">
      <section className="bg-obsidian text-ivory py-16 md:py-20 border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10">
          <Breadcrumbs
            items={[{ label: 'Home', to: ROUTES.home }, { label: 'Portfolio' }]}
            tone="dark"
            className="mb-5"
          />
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-champagne">
            Portfolio Archive
          </p>
          <h1 className="font-serif-display text-4xl md:text-5xl mt-3 leading-[1.08]">
            Still monographs &amp; visual essays
          </h1>
          <p className="mt-4 text-sm md:text-base text-ivory/70 max-w-2xl leading-relaxed">
            A curated index of heritage weddings, bridal studies, Sahyadri pre-wedding sessions, and
            candlelit receptions across Pune and Maharashtra.
          </p>

          <div
            role="group"
            aria-label="Filter stories by category"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  aria-pressed={active}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[44px] sm:min-h-[40px] px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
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
          label="Fictional Demo Archive · F05 Planned"
          message="Portfolio entries, sample credits, and photographs shown here are replaceable fictional placeholder references — not actual Imagen Stories client commissions."
        />
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-charcoal/10 text-xs text-charcoal-soft">
          <span className="tabular-nums">
            Showing {visibleStories.length} {visibleStories.length === 1 ? 'story' : 'stories'}
          </span>
          <span>Click any frame to open fullscreen monograph view</span>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
        >
          <AnimatePresence mode="popLayout">
            {visibleStories.map((story, idx) => (
              <motion.article
                key={story.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{
                  duration: 0.36,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: MOTION_EASING.editorialTuple,
                }}
                data-cursor-label="View"
                className="group"
              >
                <button
                  type="button"
                  onClick={() => setActiveStory(story)}
                  className="w-full text-left cursor-pointer block"
                >
                  <MediaFrame
                    src={story.imageUrl}
                    alt={story.title}
                    aspectClass="aspect-[4/3]"
                    imgClassName="group-hover:scale-[1.03]"
                    fallbackTitle={story.title}
                  />
                  <div className="pt-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-charcoal-soft">
                      <span>{story.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{story.date}</span>
                    </div>
                    <h2 className="font-serif-display text-2xl text-obsidian mt-1 group-hover:text-champagne-text transition-colors">
                      {story.title}
                    </h2>
                    <p className="text-xs text-charcoal-soft mt-1">
                      {story.coupleOrSubject} · {story.location}
                    </p>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="pt-10 border-t border-charcoal/12 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <h2 className="font-serif-display text-3xl text-obsidian">Inspired by these frames?</h2>
            <p className="text-sm text-charcoal-soft mt-1.5">
              Connect with Imagen Stories on WhatsApp to check availability and package options.
            </p>
          </div>
          <Button
            {...getWhatsAppLinkProps()}
            variant="obsidian"
            size="lg"
            aria-label="Book Now on WhatsApp (opens in a new tab)"
          >
            Book Now
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </section>

      <Modal
        open={Boolean(activeStory)}
        onClose={() => setActiveStory(null)}
        title={activeStory?.title}
        subtitle={
          activeStory ? `${activeStory.coupleOrSubject} · ${activeStory.location}` : undefined
        }
        tone="dark"
      >
        {activeStory && (
          <div className="space-y-5">
            <MediaFrame
              src={activeStory.imageUrl}
              alt={activeStory.title}
              aspectClass="aspect-[16/10]"
              fallbackTitle={activeStory.title}
            />
            <p className="text-sm text-ivory/80 leading-relaxed">{activeStory.excerpt}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/10 text-xs text-ivory/75 tabular-nums">
              <div>
                <p className="text-ivory/65 mb-0.5">Camera &amp; Lens</p>
                <p>
                  {activeStory.cameraSpec} · {activeStory.lensSpec}
                </p>
              </div>
              <div>
                <p className="text-ivory/65 mb-0.5">Production Credits</p>
                <p>{activeStory.credits}</p>
              </div>
            </div>
            <div className="pt-2">
              <Button
                {...getWhatsAppLinkProps()}
                variant="gold"
                size="md"
                aria-label="Book Now on WhatsApp (opens in a new tab)"
              >
                Book Now
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
