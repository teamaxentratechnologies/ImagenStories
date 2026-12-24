import React from 'react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { selectScopedProjects, selectScopedTimeline } from '../../store/selectors';
import { useImagenStore } from '../../store/useImagenStore';
import { DemoNoticeBanner } from '../../components/shared/DemoNoticeBanner';
import { EmptyState } from '../../components/ui/StateFeedback';
import { StatusText } from '../../components/ui/StatusText';

export function ClientTimelinePage() {
  const session = useImagenStore((s) => s.session);
  const db = useImagenStore((s) => s.db);

  useDocumentMeta({
    title: 'Shoot Timeline (Demo) | Imagen Stories',
    description: 'Customer-scoped schedule milestones from the shared mock database.',
  });

  const shoots = selectScopedTimeline(db, session);
  const projects = selectScopedProjects(db, session);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-champagne-text">
          Schedule &amp; Milestones · Shared DB
        </p>
        <h1 className="font-serif-display text-3xl md:text-4xl text-obsidian mt-1">
          Shoot Timeline
        </h1>
        <p className="text-sm text-charcoal-soft mt-2 max-w-xl">
          Isolated placeholder schedule milestones linked exclusively to your visible demo projects.
        </p>
      </div>

      <DemoNoticeBanner
        label="Placeholder Schedule"
        message="Exact venue addresses, crew phone numbers, and real call sheets are not stored in this Phase F01 frontend demo."
      />

      {shoots.length === 0 ? (
        <EmptyState
          title="No schedule milestones visible"
          description="No shoot or milestone entries are linked to this demo identity."
        />
      ) : (
        <ol className="bg-white border border-charcoal/10 divide-y divide-charcoal/10">
          {shoots.map((entry, index) => {
            const project = projects.find((p) => p.id === entry.projectId);
            return (
              <li
                key={entry.id}
                className="p-4 sm:p-6 md:p-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
              >
                <div className="md:col-span-3">
                  <p className="text-xs font-medium text-champagne-text tabular-nums">
                    0{index + 1}. {entry.shootDate}
                  </p>
                  <div className="mt-2">
                    <StatusText
                      label={entry.status}
                      tone={entry.status === 'wrapped' ? 'success' : 'active'}
                    />
                  </div>
                </div>
                <div className="md:col-span-6 min-w-0">
                  <h2 className="font-serif-display text-2xl text-obsidian leading-snug break-words">
                    {entry.title}
                  </h2>
                  <p className="text-xs text-charcoal-soft mt-2">
                    Project: {project?.title || entry.projectId}
                  </p>
                </div>
                <div className="md:col-span-3 md:text-right text-xs text-charcoal-soft space-y-1">
                  <p className="text-obsidian font-medium">{entry.locationLabel}</p>
                  <p className="tabular-nums">Owner ID: {entry.ownerCustomerId}</p>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
