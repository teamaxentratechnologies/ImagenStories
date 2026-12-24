import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { formatInr } from '../../utils/format';
import { ROUTES } from '../../config/routes';
import { DEFAULT_PAYMENT_SCHEDULE_CONFIG, DEMO_SAFETY_NOTICE } from '../../config/demoConfig';
import { getRoleDefinition } from '../../config/roles';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import {
  selectScopedEnquiries,
  selectScopedGalleries,
  selectScopedNotifications,
  selectScopedPaymentSchedules,
  selectScopedProjects,
} from '../../store/selectors';
import { formatProjectStatus, useImagenStore } from '../../store/useImagenStore';
import { DemoNoticeBanner } from '../../components/shared/DemoNoticeBanner';
import { ErrorRetryPanel } from '../../components/shared/ErrorRetryPanel';
import { EmptyState } from '../../components/ui/StateFeedback';
import { StatusText } from '../../components/ui/StatusText';
import { Button } from '../../components/ui/Button';
import { useToast } from '../../components/ui/Toast';
import { PortalEntrance } from '../../components/motion/MotionPrimitives';

export function ClientOverviewPage() {
  const session = useImagenStore((s) => s.session);
  const db = useImagenStore((s) => s.db);
  const simulatedError = useImagenStore((s) => s.simulatedError);
  const clearSimulatedError = useImagenStore((s) => s.clearSimulatedError);
  const markNotificationRead = useImagenStore((s) => s.markNotificationRead);
  const { showToast } = useToast();

  useDocumentMeta({
    title: 'Client Lounge (Demo) | Imagen Stories',
    description: 'Isolated customer records view connected to the shared mock database.',
  });

  const isOwnerPreview = session?.roleId === 'super_admin_owner';
  const roleDef = getRoleDefinition(session?.roleId);

  const myProjects = selectScopedProjects(db, session);
  const myEnquiries = selectScopedEnquiries(db, session);
  const myPaymentSchedules = selectScopedPaymentSchedules(db, session);
  const myGalleries = selectScopedGalleries(db, session);
  const myNotifications = selectScopedNotifications(db, session);

  const handleMarkRead = (id: string) => {
    const res = markNotificationRead(id);
    if (!res.ok) {
      showToast(res.error || 'Could not update notification.');
      return;
    }
    if (res.persisted === false) {
      showToast('Notification marked read in memory only (browser storage failed).');
    }
  };

  return (
    <div className="space-y-8">
      <DemoNoticeBanner label="Isolated Demo Records" message={DEMO_SAFETY_NOTICE} />

      {simulatedError && <ErrorRetryPanel message={simulatedError} onRetry={clearSimulatedError} />}

      <PortalEntrance>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-champagne-text">
              {roleDef?.name} · {session?.userId}
            </p>
            <h1 className="font-serif-display text-3xl md:text-4xl text-obsidian mt-1">
              {session?.displayName}
            </h1>
            <p className="text-sm text-charcoal-soft mt-1.5">
              {isOwnerPreview
                ? 'Owner preview mode: displaying all client records across the shared mock database.'
                : 'Private view: records belonging to other fictional customers are strictly hidden.'}
            </p>
          </div>

          <Button to={ROUTES.clientGallery} variant="obsidian" size="sm">
            Open Proofing Gallery
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>

        {/* KPI Strip */}
        <section
          aria-label="Client summary metrics"
          className="mt-6 grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-px bg-charcoal/10 border border-charcoal/10"
        >
          <div className="bg-white p-5 sm:p-6">
            <p className="text-xs text-charcoal-soft">Visible Projects</p>
            <p className="font-serif-display text-3xl text-obsidian mt-1.5 tabular-nums">
              {myProjects.length}
            </p>
          </div>
          <div className="bg-white p-5 sm:p-6">
            <p className="text-xs text-charcoal-soft">Visible Enquiries</p>
            <p className="font-serif-display text-3xl text-obsidian mt-1.5 tabular-nums">
              {myEnquiries.length}
            </p>
          </div>
          <div className="bg-white p-5 sm:p-6">
            <p className="text-xs text-charcoal-soft">Shared Galleries</p>
            <p className="font-serif-display text-3xl text-obsidian mt-1.5 tabular-nums">
              {myGalleries.length}
            </p>
          </div>
          <div className="bg-white p-5 sm:p-6">
            <p className="text-xs text-charcoal-soft">Unread Notifications</p>
            <p className="font-serif-display text-3xl text-obsidian mt-1.5 tabular-nums">
              {myNotifications.filter((n) => !n.read).length}
            </p>
          </div>
        </section>
      </PortalEntrance>

      {/* Live Shared Projects */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-serif-display text-2xl text-obsidian">
            Your Photography Projects (Shared DB)
          </h2>
          <Link
            to={ROUTES.adminLogin}
            className="inline-flex items-center min-h-[36px] text-xs font-medium text-champagne-text hover:underline"
          >
            Edit in Studio Manager →
          </Link>
        </div>

        {myProjects.length === 0 ? (
          <EmptyState
            title="No private projects visible"
            description="No photography projects are linked to this demo identity."
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {myProjects.map((project) => (
              <article
                key={project.id}
                className="bg-white border border-charcoal/10 p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-champagne-text tabular-nums">
                      {project.projectCode} · {project.serviceName}
                    </p>
                    <h3 className="font-serif-display text-2xl text-obsidian mt-1">
                      {project.title}
                    </h3>
                  </div>
                  <StatusText label={formatProjectStatus(project.status)} tone="active" />
                </div>

                <p className="text-xs text-charcoal-soft tabular-nums">
                  {project.venueLabel} · Target Date: {project.eventDate}
                </p>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-charcoal-soft tabular-nums">
                    <span>Progress</span>
                    <span>{project.progressPercent}%</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-valuenow={project.progressPercent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${project.title} completion`}
                    className="h-1.5 bg-ivory-deep overflow-hidden"
                  >
                    <div
                      className="h-full bg-champagne"
                      style={{ width: `${project.progressPercent}%` }}
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-charcoal/10">
                  <p className="text-[11px] uppercase tracking-[0.1em] text-charcoal-soft">
                    Shared Studio Note (Synced Live)
                  </p>
                  <p className="text-sm text-obsidian mt-1 leading-relaxed">
                    {project.sharedStudioNote}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Shared Enquiries & Notifications */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-charcoal/10">
          <div className="px-6 py-4 border-b border-charcoal/10 flex items-center justify-between gap-4">
            <h2 className="font-serif-display text-2xl text-obsidian">Your Enquiries</h2>
            <Link to={ROUTES.booking} className="text-xs text-champagne-text hover:underline">
              New demo enquiry
            </Link>
          </div>
          {myEnquiries.length === 0 ? (
            <p className="p-6 text-sm text-charcoal-soft">
              No enquiries visible for this demo role.
            </p>
          ) : (
            <div className="divide-y divide-charcoal/10">
              {myEnquiries.map((enq) => (
                <div key={enq.id} className="px-6 py-4 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-obsidian">
                      {enq.serviceName} · <span className="tabular-nums">{enq.referenceCode}</span>
                    </p>
                    <p className="text-xs text-charcoal-soft mt-0.5 tabular-nums">
                      {enq.venueLabel} · {enq.preferredDate}
                    </p>
                    {enq.notes && <p className="text-xs text-charcoal-soft mt-1">{enq.notes}</p>}
                  </div>
                  <StatusText label={enq.status} tone="active" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 bg-white border border-charcoal/10">
          <div className="px-6 py-4 border-b border-charcoal/10">
            <h2 className="font-serif-display text-2xl text-obsidian">Notifications</h2>
          </div>
          {myNotifications.length === 0 ? (
            <p className="p-6 text-sm text-charcoal-soft">No notifications for this account.</p>
          ) : (
            <div className="divide-y divide-charcoal/10">
              {myNotifications.slice(0, 5).map((ntf) => (
                <div key={ntf.id} className="px-6 py-4 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p
                      className={`text-sm ${ntf.read ? 'text-charcoal-soft' : 'font-medium text-obsidian'}`}
                    >
                      {ntf.title}
                    </p>
                    <p className="text-xs text-charcoal-soft mt-0.5 leading-snug">{ntf.message}</p>
                  </div>
                  {!ntf.read && (
                    <button
                      type="button"
                      onClick={() => handleMarkRead(ntf.id)}
                      aria-label={`Mark notification "${ntf.title}" as read`}
                      className="min-w-[44px] min-h-[44px] -mr-2 -my-1.5 flex items-center justify-center text-champagne-text hover:text-obsidian cursor-pointer shrink-0"
                    >
                      <Check className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Future-ready 30/40/30 Payment Schedule Configuration Reference */}
      {myPaymentSchedules.length > 0 && (
        <section className="bg-white border border-charcoal/10 p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h2 className="font-serif-display text-2xl text-obsidian">
                Payment Schedule Reference (30 / 40 / 30)
              </h2>
              <p className="text-xs text-charcoal-soft mt-0.5">
                {DEFAULT_PAYMENT_SCHEDULE_CONFIG.label} — future configuration preview only, no
                payments enabled.
              </p>
            </div>
          </div>
          {myPaymentSchedules.map((ps) => (
            <div
              key={ps.id}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-charcoal/10"
            >
              {ps.milestones.map((m) => (
                <div key={m.key} className="p-4 bg-ivory/60 border border-charcoal/10">
                  <p className="text-xs text-charcoal-soft">
                    {m.label} ({m.percentage}%)
                  </p>
                  <p className="font-serif-display text-xl text-obsidian mt-1 tabular-nums">
                    {formatInr(m.amountInr)}
                  </p>
                  <p className="text-[11px] text-champagne-text mt-1">
                    {m.status.replace('_', ' ')}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
