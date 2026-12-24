import React, { useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { SHOWREEL_FILMS } from '../../data/mockData';
import { CONTENT_PROVENANCE } from '../../config/designSystem';
import { getWhatsAppLinkProps } from '../../config/whatsapp';
import { FilmItem } from '../../types';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { ROUTES } from '../../config/routes';
import { Button } from '../../components/ui/Button';
import { MediaFrame } from '../../components/ui/MediaFrame';
import { Modal } from '../../components/ui/Modal';
import { EditorialReveal, MaskImageReveal } from '../../components/motion/MotionPrimitives';

export function FilmsPage() {
  const [selectedFilm, setSelectedFilm] = useState<FilmItem | null>(null);

  useDocumentMeta({
    title: 'Films & Showreels | Imagen Stories Pune',
    description:
      'Explore cinematic wedding and editorial filmmaking concepts by Imagen Stories in Pune, Maharashtra.',
  });

  return (
    <div className="bg-obsidian text-ivory min-h-screen">
      <section className="max-w-[1320px] mx-auto px-5 md:px-10 py-14 md:py-20">
        <Breadcrumbs
          items={[{ label: 'Home', to: ROUTES.home }, { label: 'Cinematic Films' }]}
          tone="dark"
          className="mb-5"
        />
        <p className="text-xs font-medium tracking-[0.16em] uppercase text-champagne">
          Cinema &amp; Motion
        </p>
        <h1 className="font-serif-display text-4xl md:text-5xl mt-3 leading-[1.08]">
          Narrative wedding films crafted for the big screen
        </h1>
        <p className="mt-4 text-sm md:text-base text-ivory/75 max-w-2xl leading-relaxed">
          Anamorphic lensing, ambient natural audio, and film-emulation grading — directed in Pune
          for families who value quiet intimacy over fleeting trends.
        </p>

        <p className="mt-8 text-xs text-ivory/65 pb-4 border-b border-white/10">
          {CONTENT_PROVENANCE.filmsDisclaimer}
        </p>

        <div className="mt-12 space-y-14">
          {SHOWREEL_FILMS.map((film, idx) => (
            <article
              key={film.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-14 border-b border-white/10 last:border-b-0 items-center"
            >
              <div
                className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
                data-cursor-label="Play"
              >
                <MaskImageReveal direction={idx % 2 === 1 ? 'left' : 'up'}>
                  <button
                    type="button"
                    onClick={() => setSelectedFilm(film)}
                    className="group relative w-full text-left block cursor-pointer"
                    aria-label={`Preview ${film.title}`}
                  >
                    <MediaFrame
                      src={film.thumbnailUrl}
                      alt={film.title}
                      aspectClass="aspect-[16/9]"
                      imgClassName="group-hover:scale-[1.02]"
                      fallbackTitle={film.title}
                    >
                      <div className="absolute inset-0 bg-obsidian/30 group-hover:bg-obsidian/15 transition-colors flex items-center justify-center">
                        <span className="w-14 h-14 rounded-full border border-ivory/80 bg-obsidian/55 flex items-center justify-center text-ivory group-hover:text-champagne group-hover:border-champagne group-hover:scale-105 transition-all">
                          <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </MediaFrame>
                  </button>
                </MaskImageReveal>
              </div>

              <EditorialReveal className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <p className="text-xs text-champagne tabular-nums">
                  0{idx + 1}. {film.format}
                </p>
                <h2 className="font-serif-display text-3xl md:text-4xl mt-2">{film.title}</h2>
                <p className="text-xs text-ivory/68 mt-2">{film.subtitle}</p>
                <p className="mt-4 text-sm md:text-[15px] leading-[1.7] text-ivory/80">
                  {film.synopsis}
                </p>
                <p className="mt-6 text-xs text-ivory/65">
                  {film.location} · {film.director}
                </p>
              </EditorialReveal>
            </article>
          ))}
        </div>

        <div className="mt-14 pt-10 border-t border-white/12 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <h2 className="font-serif-display text-3xl text-ivory">Commission a wedding film</h2>
            <p className="text-sm text-ivory/75 mt-1.5">
              Reach out for Cinematic Videography packages, timelines, and available dates.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button to={`${ROUTES.booking}?service=cinematic-videography`} variant="gold" size="lg">
              Enquire for Film
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <Button
              {...getWhatsAppLinkProps({ serviceName: 'Cinematic Videography' })}
              variant="outline-light"
              size="lg"
              aria-label="WhatsApp for Cinematic Videography (opens in a new tab)"
            >
              WhatsApp Us
            </Button>
          </div>
        </div>
      </section>

      <Modal
        open={Boolean(selectedFilm)}
        onClose={() => setSelectedFilm(null)}
        title={selectedFilm?.title}
        subtitle={selectedFilm ? `${selectedFilm.subtitle} · ${selectedFilm.format}` : undefined}
        tone="dark"
      >
        {selectedFilm && (
          <div className="space-y-5">
            <MediaFrame
              src={selectedFilm.thumbnailUrl}
              alt={selectedFilm.title}
              aspectClass="aspect-[16/9]"
              fallbackTitle={selectedFilm.title}
            >
              <div className="absolute inset-0 bg-obsidian/50 flex flex-col items-center justify-center p-6 text-center">
                <p className="font-serif-display text-2xl text-ivory">Film Reel Preview</p>
                <p className="text-xs text-ivory/78 mt-2 max-w-sm">
                  Full showreel video streaming is not hosted here yet. Message Imagen Stories on
                  WhatsApp to request private film links.
                </p>
              </div>
            </MediaFrame>
            <p className="text-sm text-ivory/80 leading-relaxed">{selectedFilm.synopsis}</p>
            <p className="text-xs text-ivory/65 pt-3 border-t border-white/10">
              {selectedFilm.location} · {selectedFilm.director}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                to={`${ROUTES.booking}?service=cinematic-videography`}
                variant="gold"
                size="md"
              >
                Enquire for Film
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button
                {...getWhatsAppLinkProps({ serviceName: 'Cinematic Videography' })}
                variant="outline-light"
                size="md"
                aria-label="WhatsApp for Cinematic Videography (opens in a new tab)"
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
