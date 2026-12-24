import React, { useState } from 'react';
import { EDITING_STAGES } from '../../services/mock/dbValidation';
import { selectStudioDeliveries } from '../../store/selectors';
import { useImagenStore } from '../../store/useImagenStore';
import { EditingTaskRecord } from '../../types/database';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { DemoNoticeBanner } from '../../components/shared/DemoNoticeBanner';
import { Button } from '../../components/ui/Button';
import { StatusText } from '../../components/ui/StatusText';
import { EmptyState } from '../../components/ui/StateFeedback';
import { useToast } from '../../components/ui/Toast';

type EditingStage = EditingTaskRecord['stage'];

const STAGE_LABEL_MAP: Record<EditingStage, string> = {
  culling: 'Culling',
  color_grading: 'Color Grading',
  sound_mix: 'Sound Mix',
  album_layout: 'Album Layout',
  ready: 'Ready',
};

const STAGE_PROGRESS_MAP: Record<EditingStage, number> = {
  culling: 20,
  color_grading: 45,
  sound_mix: 65,
  album_layout: 85,
  ready: 100,
};

export function StudioDeliveriesPage() {
  const session = useImagenStore((s) => s.session);
  const db = useImagenStore((s) => s.db);
  const updateEditingTaskStage = useImagenStore((s) => s.updateEditingTaskStage);
  const [stageFilter, setStageFilter] = useState<'All' | EditingStage>('All');
  const { showToast } = useToast();

  useDocumentMeta({
    title: 'Post-Production Deliveries (Demo) | Imagen Stories',
    description: 'Centralized mock database post-production pipeline tracker.',
  });

  const tasks = selectStudioDeliveries(db, session);

  const advanceStage = (taskId: string, title: string, currentStage: EditingStage) => {
    const idx = EDITING_STAGES.indexOf(currentStage);
    if (idx === -1 || idx >= EDITING_STAGES.length - 1) return;
    const nextStage = EDITING_STAGES[idx + 1];
    const res = updateEditingTaskStage(taskId, nextStage);
    if (!res.ok) {
      showToast(res.error || 'Could not update delivery stage.');
      return;
    }
    showToast(
      res.persisted === false
        ? `${title} moved to ${STAGE_LABEL_MAP[nextStage]} in memory only (browser storage failed).`
        : `${title} moved to ${STAGE_LABEL_MAP[nextStage]} (synced to Client Lounge).`
    );
  };

  const visibleTasks = stageFilter === 'All' ? tasks : tasks.filter((t) => t.stage === stageFilter);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-champagne-text">
          Post-Production Pipeline · Shared DB
        </p>
        <h1 className="font-serif-display text-3xl md:text-4xl text-obsidian mt-1">Deliveries</h1>
        <p className="text-sm text-charcoal-soft mt-1.5">
          Stage updates write directly to the shared mock database and reflect immediately in the
          owning customer&apos;s Deliverables page.
        </p>
      </div>

      <DemoNoticeBanner
        label="Live Shared Sync"
        message="Editing task stages require simulated admin.projects.manage permission. Staff roles without that permission will see a controlled rejection."
      />

      <div
        role="group"
        aria-label="Filter deliveries by stage"
        className="flex flex-wrap items-center gap-1.5"
      >
        {(['All', ...EDITING_STAGES] as Array<'All' | EditingStage>).map((stage) => {
          const active = stageFilter === stage;
          const label = stage === 'All' ? 'All' : STAGE_LABEL_MAP[stage];
          return (
            <button
              key={stage}
              aria-pressed={active}
              type="button"
              onClick={() => setStageFilter(stage)}
              className={`min-h-[44px] sm:min-h-[40px] px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                active
                  ? 'bg-obsidian text-ivory'
                  : 'bg-white border border-charcoal/15 text-charcoal-soft hover:text-obsidian'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {visibleTasks.length === 0 ? (
        <EmptyState
          title="No tasks in this stage"
          description="Select All or another stage to inspect demonstration editing tasks."
          actionLabel="Show All Stages"
          onAction={() => setStageFilter('All')}
        />
      ) : (
        <div
          role="region"
          aria-label="Post-production deliveries table"
          tabIndex={0}
          className="bg-white border border-charcoal/10 overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-champagne-text"
        >
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-charcoal/10 text-[11px] uppercase tracking-[0.08em] text-charcoal-soft">
                <th className="py-3.5 px-6 font-medium">Project &amp; Deliverable</th>
                <th className="py-3.5 px-4 font-medium">Assignee</th>
                <th className="py-3.5 px-4 font-medium">Stage</th>
                <th className="py-3.5 px-4 font-medium">Progress</th>
                <th className="py-3.5 px-4 font-medium text-right">Due Date</th>
                <th className="py-3.5 px-6 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal/10 text-sm">
              {visibleTasks.map((task) => {
                const progress = STAGE_PROGRESS_MAP[task.stage] ?? 0;
                return (
                  <tr key={task.id} className="hover:bg-ivory/40 transition-colors">
                    <td className="py-4 px-6">
                      <p className="font-medium text-obsidian">{task.title}</p>
                      <p className="text-xs text-charcoal-soft">
                        {task.projectTitle} · {task.customerName}
                      </p>
                    </td>
                    <td className="py-4 px-4 text-xs text-charcoal whitespace-nowrap">
                      {task.assigneeName}
                    </td>
                    <td className="py-4 px-4">
                      <StatusText
                        label={STAGE_LABEL_MAP[task.stage]}
                        tone={task.stage === 'ready' ? 'success' : 'active'}
                      />
                    </td>
                    <td className="py-4 px-4 w-36">
                      <div className="flex items-center gap-2">
                        <div
                          role="progressbar"
                          aria-valuenow={progress}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${task.title} progress`}
                          className="flex-1 h-1.5 bg-ivory-deep overflow-hidden"
                        >
                          <div
                            className={`h-full ${
                              task.stage === 'ready' ? 'bg-obsidian' : 'bg-champagne'
                            }`}
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <span className="text-[11px] text-charcoal-soft tabular-nums w-8 text-right">
                          {progress}%
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-xs text-charcoal-soft text-right tabular-nums whitespace-nowrap">
                      {task.dueDate}
                    </td>
                    <td className="py-4 px-6 text-right">
                      {task.stage !== 'ready' ? (
                        <Button
                          variant="outline-dark"
                          size="sm"
                          onClick={() => advanceStage(task.id, task.title, task.stage)}
                        >
                          Advance Stage
                        </Button>
                      ) : (
                        <StatusText label="Completed" tone="success" />
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
