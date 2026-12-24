import React from 'react';
import { Download } from 'lucide-react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { selectScopedDeliverables } from '../../store/selectors';
import { useImagenStore } from '../../store/useImagenStore';
import { DemoNoticeBanner } from '../../components/shared/DemoNoticeBanner';
import { EmptyState } from '../../components/ui/StateFeedback';
import { StatusText } from '../../components/ui/StatusText';
import { Button } from '../../components/ui/Button';

const STAGE_LABEL_MAP: Record<string, string> = {
  culling: 'Culling',
  color_grading: 'Color Grading',
  sound_mix: 'Sound Mix',
  album_layout: 'Album Layout',
  ready: 'Ready',
};

export function ClientDeliverablesPage() {
  const session = useImagenStore((s) => s.session);
  const db = useImagenStore((s) => s.db);

  useDocumentMeta({
    title: 'Deliverables Ledger (Demo) | Imagen Stories',
    description: 'Customer-scoped galleries, albums, and post-production deliverables.',
  });

  const { galleries, albums, editingTasks } = selectScopedDeliverables(db, session);
  const hasAny = galleries.length > 0 || albums.length > 0 || editingTasks.length > 0;

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-champagne-text">
          Archive &amp; Downloads · Shared DB
        </p>
        <h1 className="font-serif-display text-3xl md:text-4xl text-obsidian mt-1">
          Deliverables Ledger
        </h1>
        <p className="text-sm text-charcoal-soft mt-2 max-w-xl">
          Isolated galleries, heirloom albums, and editing tasks belonging to your demo identity.
        </p>
      </div>

      <DemoNoticeBanner
        label="Planned Download Module"
        message="Real file delivery, watermarked downloads, and signed asset links are planned for a future phase and are disabled in Phase F01."
      />

      {!hasAny ? (
        <EmptyState
          title="No deliverables assigned"
          description="No galleries, albums, or editing tasks belong to this demo identity."
        />
      ) : (
        <div className="space-y-6">
          {/* Galleries & Albums */}
          <div className="bg-white border border-charcoal/10">
            <div className="px-4 sm:px-6 py-4 border-b border-charcoal/10">
              <h2 className="font-serif-display text-2xl text-obsidian">Galleries &amp; Albums</h2>
            </div>
            <div
              role="region"
              aria-label="Galleries and albums table"
              tabIndex={0}
              className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-champagne-text"
            >
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-charcoal/10 text-[11px] uppercase tracking-[0.1em] text-charcoal-soft">
                    <th className="py-3.5 px-6 font-medium">Deliverable</th>
                    <th className="py-3.5 px-4 font-medium">Type</th>
                    <th className="py-3.5 px-4 font-medium">Specification</th>
                    <th className="py-3.5 px-4 font-medium">Status</th>
                    <th className="py-3.5 px-6 font-medium text-right">Download</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal/10 text-sm">
                  {galleries.map((gal) => (
                    <tr key={gal.id} className="hover:bg-ivory/50 transition-colors">
                      <td className="py-4 px-6">
                        <p className="font-medium text-obsidian">{gal.title}</p>
                        <p className="text-xs text-charcoal-soft mt-0.5">{gal.accessCodeHint}</p>
                      </td>
                      <td className="py-4 px-4 text-xs text-charcoal-soft">Digital Gallery</td>
                      <td className="py-4 px-4 text-xs text-obsidian tabular-nums">
                        {gal.assetCountLabel} demo frames
                      </td>
                      <td className="py-4 px-4">
                        <StatusText
                          label={gal.status.replace('_', ' ')}
                          tone={gal.status === 'delivered' ? 'success' : 'active'}
                        />
                      </td>
                      <td className="py-4 px-6 text-right">
                        <Button
                          variant="outline-dark"
                          size="sm"
                          disabled
                          title="Planned in future phase"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Planned
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {albums.map((alb) => (
                    <tr key={alb.id} className="hover:bg-ivory/50 transition-colors">
                      <td className="py-4 px-6">
                        <p className="font-medium text-obsidian">{alb.title}</p>
                        <p className="text-xs text-charcoal-soft mt-0.5">
                          Project: {alb.projectId}
                        </p>
                      </td>
                      <td className="py-4 px-4 text-xs text-charcoal-soft">Heirloom Album</td>
                      <td className="py-4 px-4 text-xs text-obsidian tabular-nums">
                        {alb.spreadCount} spreads (demo)
                      </td>
                      <td className="py-4 px-4">
                        <StatusText
                          label={alb.status.replace('_', ' ')}
                          tone={alb.status === 'approved' ? 'success' : 'warning'}
                        />
                      </td>
                      <td className="py-4 px-6 text-right">
                        <span className="text-xs text-charcoal-soft">Print — Planned</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Post-Production Tasks synced live from Studio Manager */}
          <div className="bg-white border border-charcoal/10">
            <div className="px-4 sm:px-6 py-4 border-b border-charcoal/10">
              <h2 className="font-serif-display text-2xl text-obsidian">
                Post-Production Status (Synced Live)
              </h2>
            </div>
            {editingTasks.length === 0 ? (
              <p className="p-6 text-sm text-charcoal-soft">No editing tasks queued yet.</p>
            ) : (
              <div
                role="region"
                aria-label="Post-production status table"
                tabIndex={0}
                className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-champagne-text"
              >
                <table className="w-full text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr className="border-b border-charcoal/10 text-[11px] uppercase tracking-[0.1em] text-charcoal-soft">
                      <th className="py-3.5 px-6 font-medium">Task</th>
                      <th className="py-3.5 px-4 font-medium">Project</th>
                      <th className="py-3.5 px-4 font-medium">Stage</th>
                      <th className="py-3.5 px-6 font-medium text-right">Target Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-charcoal/10 text-sm">
                    {editingTasks.map((task) => (
                      <tr key={task.id} className="hover:bg-ivory/50 transition-colors">
                        <td className="py-4 px-6 font-medium text-obsidian">{task.title}</td>
                        <td className="py-4 px-4 text-xs text-charcoal-soft tabular-nums">
                          {task.projectId}
                        </td>
                        <td className="py-4 px-4">
                          <StatusText
                            label={STAGE_LABEL_MAP[task.stage] || task.stage}
                            tone={task.stage === 'ready' ? 'success' : 'active'}
                          />
                        </td>
                        <td className="py-4 px-6 text-xs text-charcoal-soft text-right tabular-nums whitespace-nowrap">
                          {task.dueDate}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
