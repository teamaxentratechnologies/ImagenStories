import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { catalogueService } from '../../services/mock/mockCatalogueService';
import { CONTENT_PROVENANCE } from '../../config/designSystem';
import { getWhatsAppLinkProps } from '../../config/whatsapp';
import { StoryItem } from '../../types';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { ROUTES } from '../../config/routes';
import { Button } from '../../components/ui/Button';
import { MediaFrame } from '../../components/ui/MediaFrame';
import { Modal } from '../../components/ui/Modal';
import { EditorialReveal, MaskImageReveal } from '../../components/motion/MotionPrimitives';

export function StoriesPage() {
  const [selectedStory, setSelectedStory] = useState<StoryItem | null>(null);
  const stories = catalogueService.getStories();

  useDocumentMeta({
    title: 'Visual Stories & Journal | Imagen Stories Pune',
    description:
      'Curated narrative chapters showcasing weddings, portraits, and atmosphere from Imagen Stories in Pune, Maharashtra.',
  });

  return (
    <div className="bg-ivory text-charcoal min-h-screen">
      <section className="bg-obsidian text-ivory py-16 md:py-20">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10">
          <Breadcrumbs
            items={[{ label: 'Home', to: ROUTES.home }, { label: 'Stories' }]}
            tone="dark"
            className="mb-5"
          />
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-champagne">
            Editorial Journal
          </p>
          <h1 className="font-serif-display text-4xl md:text-5xl mt-3 leading-[1.08]">
            Visual stories
          </h1>
          <p className="mt-4 text-sm md:text-base text-ivory/75 max-w-2xl leading-relaxed">
            Curated narrative chapters presenting celebrations, portrait studies, and atmosphere
            across Pune and Maharashtra.
          </p>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-5 md:px-10 py-12 md:py-16 space-y-10">
        <p className="text-xs text-charcoal-soft pb-4 border-b border-charcoal/10">
          {CONTENT_PROVENANCE.storiesDisclaimer}
        </p>

        <div className="divide-y divide-charcoal/12">
          {stories.map((story, idx) => (
            <article
              key={story.id}
              className="py-10 first:pt-2 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
            >
              <div
                className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
                data-cursor-label="Read"
              >
                <MaskImageReveal direction={idx % 2 === 1 ? 'left' : 'up'}>
                  <button
                    type="button"
                    onClick={() => setSelectedStory(story)}
                    className="block w-full text-left group cursor-pointer"
                  >
                    <MediaFrame
                      src={story.imageUrl}
                      alt={story.title}
                      aspectClass="aspect-[16/10]"
                      imgClassName="group-hover:scale-[1.02]"
                      fallbackTitle={story.title}
                    />
                  </button>
                </MaskImageReveal>
              </div>
              <EditorialReveal className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <p className="text-xs text-champagne-text tabular-nums">
                  Chapter {String(idx + 1).padStart(2, '0')} · {story.category} · {story.season}
                </p>
                <h2 className="font-serif-display text-3xl text-obsidian mt-2 leading-snug">
                  <button
                    type="button"
                    onClick={() => setSelectedStory(story)}
                    className="text-left hover:text-champagne-text transition-colors cursor-pointer"
                  >
                    {story.title}
                  </button>
                </h2>
                <p className="text-sm text-charcoal-soft mt-3 leading-relaxed max-w-lg">
                  {story.excerpt}
                </p>
                <p className="mt-4 text-xs text-charcoal-soft">{story.location}</p>
              </EditorialReveal>
            </article>
          ))}
        </div>

        <div className="pt-10 border-t border-charcoal/12 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <h2 className="font-serif-display text-3xl text-obsidian">Begin your own story</h2>
            <p className="text-sm text-charcoal-soft mt-1.5">
              Send an enquiry or message Imagen Stories on WhatsApp to discuss dates, locations, and
              packages.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button to={ROUTES.booking} variant="obsidian" size="lg">
              Send Enquiry
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <Button
              {...getWhatsAppLinkProps()}
              variant="outline-dark"
              size="lg"
              aria-label="Chat on WhatsApp (opens in a new tab)"
            >
              WhatsApp Us
            </Button>
          </div>
        </div>
      </section>

      <Modal
        open={Boolean(selectedStory)}
        onClose={() => setSelectedStory(null)}
        title={selectedStory?.title}
        subtitle={
          selectedStory ? `${selectedStory.category} · ${selectedStory.location}` : undefined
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
            <p className="text-xs text-ivory/65 pt-3 border-t border-white/10">
              {selectedStory.season} · {selectedStory.credits}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button to={ROUTES.booking} variant="gold" size="md">
                Send Enquiry
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button
                {...getWhatsAppLinkProps()}
                variant="outline-light"
                size="md"
                aria-label="Chat on WhatsApp (opens in a new tab)"
              >
                WhatsApp Us
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
