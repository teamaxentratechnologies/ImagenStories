import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Trash2 } from 'lucide-react';
import { formatInr } from '../../utils/format';
import { DEFAULT_PAYMENT_SCHEDULE_CONFIG, DEMO_SAFETY_NOTICE } from '../../config/demoConfig';
import { DEMO_MODE_CONFIG } from '../../config/designSystem';
import { SYNTHETIC_STUDIO_PROJECT_NOTES } from '../../config/demoFixtures';
import { ROLE_REGISTRY } from '../../config/roles';
import { ROUTES } from '../../config/routes';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { formatProjectStatus, useImagenStore } from '../../store/useImagenStore';
import { EnquiryStatus, ProjectStatus } from '../../types/database';
import { DemoNoticeBanner } from '../../components/shared/DemoNoticeBanner';
import { ErrorRetryPanel } from '../../components/shared/ErrorRetryPanel';
import { StatusText } from '../../components/ui/StatusText';
import { Button } from '../../components/ui/Button';
import { useToast } from '../../components/ui/Toast';
import { PortalEntrance } from '../../components/motion/MotionPrimitives';

export function StudioOverviewPage() {
  const db = useImagenStore((s) => s.db);
  const simulatedError = useImagenStore((s) => s.simulatedError);
  const triggerSimulatedError = useImagenStore((s) => s.triggerSimulatedError);
  const clearSimulatedError = useImagenStore((s) => s.clearSimulatedError);
  const updateProjectDetails = useImagenStore((s) => s.updateProjectDetails);
  const updateEnquiryStatus = useImagenStore((s) => s.updateEnquiryStatus);
  const deleteEnquiry = useImagenStore((s) => s.deleteEnquiry);
  const getRecordByIdTest = useImagenStore((s) => s.getRecordByIdTest);
  const storageWarning = useImagenStore((s) => s.storageWarning);
  const memoryOnlyMode = useImagenStore((s) => s.memoryOnlyMode);
  const dismissStorageWarning = useImagenStore((s) => s.dismissStorageWarning);
  const { showToast } = useToast();

  const [editingNoteMap, setEditingNoteMap] = useState<Record<string, string>>({});
  const [lookupResult, setLookupResult] = useState<string | null>(null);

  useDocumentMeta({
    title: 'Studio Manager Overview (Demo) | Imagen Stories',
    description: 'Shared mock database demonstration dashboard for Imagen Stories.',
  });

  const handleSaveProject = (projectId: string, currentNote: string, status: ProjectStatus) => {
    const nextNote =
      editingNoteMap[projectId] !== undefined ? editingNoteMap[projectId] : currentNote;
    const progressByStatus: Record<ProjectStatus, number> = {
      planning: 25,
      scheduled: 40,
      in_editing: 65,
      client_review: 85,
      delivered: 100,
    };
    const res = updateProjectDetails(projectId, {
      status,
      progressPercent: progressByStatus[status],
      sharedStudioNote: nextNote,
    });
    if (!res.ok) {
      showToast(res.error || 'Update failed.');
      return;
    }
    showToast(
      res.persisted === false
        ? `Updated ${res.data?.projectCode} in memory only (browser storage failed).`
        : `Saved ${res.data?.projectCode}. Change is now live in the matching Client Lounge.`
    );
  };

  const handleTestInvalidId = () => {
    const res = getRecordByIdTest('projects', 'non-existent-id-999');
    setLookupResult(res.ok ? 'Unexpected match' : `${res.errorCode}: ${res.error}`);
  };

  return (
    <div className="space-y-7">
      <PortalEntrance className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-champagne-text">
            Shared Mock Database · Live Sync Demo
          </p>
          <h1 className="font-serif-display text-3xl md:text-4xl text-obsidian mt-1">
            Studio Overview
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline-dark" size="sm" onClick={() => triggerSimulatedError()}>
            Simulate API Error
          </Button>
          <Button variant="outline-dark" size="sm" onClick={handleTestInvalidId}>
            Test Invalid ID
          </Button>
        </div>
      </PortalEntrance>

      <DemoNoticeBanner
        label={`${DEMO_MODE_CONFIG.phaseLabel} · Simulation`}
        message={DEMO_SAFETY_NOTICE}
      />

      {(storageWarning || memoryOnlyMode) && (
        <div
          role="alert"
          className="bg-amber-50 border border-amber-200 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-amber-900"
        >
          <span className="flex items-start sm:items-center gap-2 min-w-0">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <span className="break-words">
              {memoryOnlyMode && <strong>Memory-only mode: </strong>}
              {storageWarning ||
                'Browser storage is unavailable; edits will not persist across refresh.'}
            </span>
          </span>
          {storageWarning && (
            <button
              type="button"
              onClick={dismissStorageWarning}
              className="underline cursor-pointer shrink-0 min-h-[36px] self-start sm:self-center px-1"
            >
              Dismiss
            </button>
          )}
        </div>
      )}

      {simulatedError && <ErrorRetryPanel message={simulatedError} onRetry={clearSimulatedError} />}

      {lookupResult && (
        <div className="bg-white border border-charcoal/15 px-4 py-3 text-xs flex items-center justify-between gap-4">
          <span className="text-obsidian tabular-nums">Lookup test result: {lookupResult}</span>
          <button
            type="button"
            onClick={() => setLookupResult(null)}
            className="text-champagne-text hover:underline cursor-pointer"
          >
            Clear
          </button>
        </div>
      )}

      {/* KPI Strip */}
      <section
        aria-label="Studio summary metrics"
        className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-px bg-charcoal/10 border border-charcoal/10"
      >
        <div className="bg-white p-5 sm:p-6">
          <p className="text-xs text-charcoal-soft">Shared Enquiries</p>
          <p className="font-serif-display text-3xl text-obsidian mt-1.5 tabular-nums">
            {db.enquiries.length}
          </p>
        </div>
        <div className="bg-white p-5 sm:p-6">
          <p className="text-xs text-charcoal-soft">Sample Bookings</p>
          <p className="font-serif-display text-3xl text-obsidian mt-1.5 tabular-nums">
            {db.bookings.length}
          </p>
        </div>
        <div className="bg-white p-5 sm:p-6">
          <p className="text-xs text-charcoal-soft">Active Projects</p>
          <p className="font-serif-display text-3xl text-obsidian mt-1.5 tabular-nums">
            {db.projects.length}
          </p>
        </div>
        <div className="bg-white p-5 sm:p-6">
          <p className="text-xs text-charcoal-soft">Approved Role Registry</p>
          <p className="font-serif-display text-3xl text-obsidian mt-1.5 tabular-nums">
            {ROLE_REGISTRY.length}
          </p>
        </div>
      </section>

      {/* Shared Project Editor — Proves live Studio ↔ Client Lounge Sync */}
      <section className="bg-white border border-charcoal/10">
        <div className="px-6 py-5 border-b border-charcoal/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="font-serif-display text-2xl text-obsidian">
              Shared Photography Projects (Client Sync Demo)
            </h2>
            <p className="text-xs text-charcoal-soft mt-0.5">
              Edit a note or status below, then switch to Client Lounge as Customer A or Customer B
              to confirm isolated reflection.
            </p>
          </div>
          <Link
            to={ROUTES.clientLogin}
            className="text-xs text-champagne-text hover:underline whitespace-nowrap"
          >
            Preview Client Lounge →
          </Link>
        </div>

        <div className="divide-y divide-charcoal/10">
          {db.projects.map((project) => {
            const draftNote =
              editingNoteMap[project.id] !== undefined
                ? editingNoteMap[project.id]
                : project.sharedStudioNote;
            return (
              <div
                key={project.id}
                className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
              >
                <div className="lg:col-span-4 space-y-1">
                  <p className="text-xs text-champagne-text tabular-nums">
                    {project.projectCode} · Owner ID: {project.ownerCustomerId}
                  </p>
                  <p className="font-serif-display text-xl text-obsidian">{project.title}</p>
                  <p className="text-xs text-charcoal-soft">
                    {project.customerName} · {project.serviceName}
                  </p>
                  <div className="pt-1">
                    <StatusText
                      label={`${formatProjectStatus(project.status)} (${project.progressPercent}%)`}
                      tone="active"
                    />
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <label
                    htmlFor={`studio-note-${project.id}`}
                    className="block text-[11px] uppercase tracking-[0.08em] text-charcoal-soft"
                  >
                    Shared Studio Note (Fictional Preset)
                  </label>
                  <select
                    id={`studio-note-${project.id}`}
                    value={draftNote}
                    onChange={(e) =>
                      setEditingNoteMap((prev) => ({ ...prev, [project.id]: e.target.value }))
                    }
                    className="mt-1.5 w-full min-h-[44px] px-3 py-2 text-sm bg-ivory/40 border border-charcoal/20 text-obsidian focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-champagne-text focus-visible:border-obsidian"
                  >
                    {SYNTHETIC_STUDIO_PROJECT_NOTES.map((noteOption) => (
                      <option key={noteOption} value={noteOption}>
                        {noteOption}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-3 flex flex-wrap lg:flex-col gap-2 lg:items-end lg:pt-5">
                  <Button
                    variant="obsidian"
                    size="sm"
                    onClick={() =>
                      handleSaveProject(project.id, project.sharedStudioNote, project.status)
                    }
                  >
                    Save Note
                  </Button>
                  <Button
                    variant="outline-dark"
                    size="sm"
                    onClick={() => {
                      const next: ProjectStatus =
                        project.status === 'client_review' ? 'in_editing' : 'client_review';
                      handleSaveProject(project.id, project.sharedStudioNote, next);
                    }}
                  >
                    Toggle Review Stage
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Shared Enquiries CRUD Ledger */}
      <section className="bg-white border border-charcoal/10">
        <div className="px-4 sm:px-6 py-5 border-b border-charcoal/10 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif-display text-2xl text-obsidian">
            Shared Enquiries ({db.enquiries.length})
          </h2>
          <Link
            to={ROUTES.booking}
            className="inline-flex items-center min-h-[40px] text-xs font-medium text-champagne-text hover:underline whitespace-nowrap"
          >
            + Create from /booking
          </Link>
        </div>

        <div
          role="region"
          aria-label="Shared enquiries table"
          tabIndex={0}
          className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-champagne-text"
        >
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-charcoal/10 text-[11px] uppercase tracking-[0.08em] text-charcoal-soft">
                <th className="py-3 px-6 font-medium">Reference</th>
                <th className="py-3 px-4 font-medium">Customer &amp; Service</th>
                <th className="py-3 px-4 font-medium">Owner ID</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-6 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal/10 text-sm">
              {db.enquiries.map((enq) => (
                <tr key={enq.id} className="hover:bg-ivory/40">
                  <td className="py-3.5 px-6 text-xs text-charcoal-soft tabular-nums whitespace-nowrap">
                    {enq.referenceCode}
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="font-medium text-obsidian">{enq.customerName}</p>
                    <p className="text-xs text-charcoal-soft">
                      {enq.serviceName} · {enq.venueLabel}
                    </p>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-charcoal-soft tabular-nums">
                    {enq.ownerCustomerId}
                  </td>
                  <td className="py-3.5 px-4">
                    <select
                      aria-label={`Status for ${enq.referenceCode}`}
                      value={enq.status}
                      onChange={(e) => {
                        const nextStatus = e.target.value as EnquiryStatus;
                        const res = updateEnquiryStatus(enq.id, nextStatus);
                        if (!res.ok) {
                          showToast(res.error || 'Could not update enquiry status.');
                          return;
                        }
                        showToast(
                          res.persisted === false
                            ? `Updated ${enq.referenceCode} to ${nextStatus} in memory only (browser storage failed).`
                            : `Updated ${enq.referenceCode} to ${nextStatus}.`
                        );
                      }}
                      className="min-h-[40px] px-2.5 py-1.5 text-xs border border-charcoal/25 bg-white text-obsidian focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-champagne-text"
                    >
                      <option value="new">new</option>
                      <option value="reviewing">reviewing</option>
                      <option value="quoted">quoted</option>
                      <option value="converted">converted</option>
                      <option value="archived">archived</option>
                    </select>
                  </td>
                  <td className="py-3 px-6 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        const res = deleteEnquiry(enq.id);
                        if (!res.ok) {
                          showToast(res.error || 'Could not delete enquiry.');
                          return;
                        }
                        showToast(
                          res.persisted === false
                            ? `Deleted ${enq.referenceCode} in memory only (browser storage failed).`
                            : `Deleted demo enquiry ${enq.referenceCode}.`
                        );
                      }}
                      aria-label={`Delete enquiry ${enq.referenceCode}`}
                      className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-charcoal-soft hover:text-red-800 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Payment Schedule Config & Activity Log */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white border border-charcoal/10 p-6 space-y-3">
          <p className="text-xs uppercase tracking-[0.12em] text-champagne-text">
            Future Payment Split Config
          </p>
          <h2 className="font-serif-display text-2xl text-obsidian">
            {DEFAULT_PAYMENT_SCHEDULE_CONFIG.label}
          </h2>
          <ul className="divide-y divide-charcoal/10 text-sm pt-2">
            {DEFAULT_PAYMENT_SCHEDULE_CONFIG.milestones.map((m) => (
              <li key={m.key} className="py-2.5 flex justify-between tabular-nums">
                <span className="text-charcoal-soft">{m.label}</span>
                <span className="font-medium text-obsidian">{m.percentage}%</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-charcoal-soft pt-2">
            Sample booked total across seed contracts:{' '}
            <span className="text-obsidian font-medium tabular-nums">
              {formatInr(db.bookings.reduce((sum, b) => sum + b.contractValueInr, 0))}
            </span>{' '}
            (fictional demo value).
          </p>
        </div>

        <div className="lg:col-span-7 bg-white border border-charcoal/10">
          <div className="px-6 py-4 border-b border-charcoal/10">
            <h2 className="font-serif-display text-2xl text-obsidian">Recent Activity Log</h2>
          </div>
          <div className="divide-y divide-charcoal/10 max-h-64 overflow-y-auto">
            {db.activityLogs.slice(0, 6).map((log) => (
              <div key={log.id} className="px-6 py-3 text-xs">
                <p className="text-obsidian font-medium">
                  {log.action} ·{' '}
                  <span className="font-normal text-charcoal-soft">{log.actorName}</span>
                </p>
                <p className="text-charcoal-soft mt-0.5">{log.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
