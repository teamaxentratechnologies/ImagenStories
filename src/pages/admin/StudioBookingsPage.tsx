import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { formatInr } from '../../utils/format';
import { BookingRecord, BookingWorkflowStatus } from '../../types/database';
import { useImagenStore } from '../../store/useImagenStore';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';
import { StatusText } from '../../components/ui/StatusText';
import { EmptyState } from '../../components/ui/StateFeedback';
import { useToast } from '../../components/ui/Toast';

const STATUS_TABS: Array<'All' | BookingWorkflowStatus> = [
  'All',
  'confirmed',
  'pending',
  'in_progress',
  'completed',
];

function statusTone(status: BookingWorkflowStatus) {
  if (status === 'confirmed' || status === 'completed') return 'success';
  if (status === 'in_progress') return 'active';
  if (status === 'pending') return 'warning';
  return 'neutral';
}

function labelFor(status: BookingWorkflowStatus) {
  const map: Record<BookingWorkflowStatus, string> = {
    pending: 'Pending',
    confirmed: 'Confirmed',
    in_progress: 'In Progress',
    completed: 'Completed',
    cancelled: 'Cancelled',
  };
  return map[status];
}

export function StudioBookingsPage() {
  const bookings = useImagenStore((s) => s.db.bookings);
  const updateBookingStatus = useImagenStore((s) => s.updateBookingStatus);
  const [statusFilter, setStatusFilter] = useState<'All' | BookingWorkflowStatus>('All');
  const [query, setQuery] = useState('');
  const [activeBookingId, setActiveBookingId] = useState<string | null>(null);
  const { showToast } = useToast();

  useDocumentMeta({
    title: 'Bookings Ledger (Demo) | Imagen Stories',
    description: 'Shared mock database bookings ledger in Studio Manager.',
  });

  const activeBooking: BookingRecord | undefined = bookings.find((b) => b.id === activeBookingId);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bookings.filter((b) => {
      const matchesStatus = statusFilter === 'All' || b.status === statusFilter;
      const matchesQuery =
        !q ||
        b.customerName.toLowerCase().includes(q) ||
        b.venueLabel.toLowerCase().includes(q) ||
        b.referenceCode.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [bookings, statusFilter, query]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-champagne-text">
          Shared Mock DB · Bookings Ledger
        </p>
        <h1 className="font-serif-display text-3xl md:text-4xl text-obsidian mt-1">Bookings</h1>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div
          role="group"
          aria-label="Filter bookings by status"
          className="flex flex-wrap items-center gap-1.5"
        >
          {STATUS_TABS.map((tab) => {
            const active = statusFilter === tab;
            return (
              <button
                key={tab}
                aria-pressed={active}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`min-h-[44px] sm:min-h-[40px] px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-obsidian text-ivory'
                    : 'bg-white border border-charcoal/15 text-charcoal-soft hover:text-obsidian'
                }`}
              >
                {tab === 'All' ? 'All' : labelFor(tab)}
              </button>
            );
          })}
        </div>

        <label className="relative block w-full lg:w-72">
          <Search
            className="w-4 h-4 text-charcoal-soft absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customer, venue, or ref"
            aria-label="Search bookings"
            className="w-full min-h-[44px] pl-9 pr-3 py-2 text-sm bg-white border border-charcoal/20 text-obsidian focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-champagne-text focus-visible:border-obsidian"
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching bookings"
          description="Adjust your search term or status filter to view other demonstration records."
          actionLabel="Reset Filters"
          onAction={() => {
            setStatusFilter('All');
            setQuery('');
          }}
        />
      ) : (
        <div
          role="region"
          aria-label="Bookings table"
          tabIndex={0}
          className="bg-white border border-charcoal/10 overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-champagne-text"
        >
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-charcoal/10 text-[11px] uppercase tracking-[0.08em] text-charcoal-soft">
                <th className="py-3.5 px-6 font-medium">Reference</th>
                <th className="py-3.5 px-4 font-medium">Customer &amp; Service</th>
                <th className="py-3.5 px-4 font-medium">Owner ID</th>
                <th className="py-3.5 px-4 font-medium">Event Date</th>
                <th className="py-3.5 px-4 font-medium">Status</th>
                <th className="py-3.5 px-6 font-medium text-right">Value (Demo)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal/10 text-sm">
              {filtered.map((booking) => (
                <tr key={booking.id} className="hover:bg-ivory/50 transition-colors">
                  <td className="py-3.5 px-6 text-xs text-charcoal-soft tabular-nums whitespace-nowrap">
                    {booking.referenceCode}
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => setActiveBookingId(booking.id)}
                      aria-label={`View booking ${booking.referenceCode} for ${booking.customerName}`}
                      className="text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-text"
                    >
                      <span className="block font-medium text-obsidian group-hover:text-champagne-text underline-offset-4 group-hover:underline">
                        {booking.customerName}
                      </span>
                      <span className="block text-xs text-charcoal-soft">
                        {booking.serviceName} · {booking.venueLabel}
                      </span>
                    </button>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-charcoal-soft tabular-nums whitespace-nowrap">
                    {booking.ownerCustomerId}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-charcoal-soft tabular-nums whitespace-nowrap">
                    {booking.eventDate}
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusText
                      label={labelFor(booking.status)}
                      tone={statusTone(booking.status)}
                    />
                  </td>
                  <td className="py-3.5 px-6 text-right text-xs font-medium text-obsidian tabular-nums whitespace-nowrap">
                    {formatInr(booking.contractValueInr)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        open={Boolean(activeBooking)}
        onClose={() => setActiveBookingId(null)}
        title={activeBooking?.customerName}
        subtitle={
          activeBooking
            ? `${activeBooking.referenceCode} · ${activeBooking.serviceName}`
            : undefined
        }
        tone="light"
        maxWidthClass="max-w-xl"
      >
        {activeBooking && (
          <div className="space-y-6 text-sm">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
              <div>
                <dt className="text-xs text-charcoal-soft">Venue</dt>
                <dd className="text-obsidian mt-0.5">{activeBooking.venueLabel}</dd>
              </div>
              <div>
                <dt className="text-xs text-charcoal-soft">Event Date</dt>
                <dd className="text-obsidian mt-0.5 tabular-nums">{activeBooking.eventDate}</dd>
              </div>
              <div>
                <dt className="text-xs text-charcoal-soft">Collection</dt>
                <dd className="text-obsidian mt-0.5">{activeBooking.packageName}</dd>
              </div>
              <div>
                <dt className="text-xs text-charcoal-soft">Demo Contract Value</dt>
                <dd className="text-obsidian mt-0.5 tabular-nums">
                  {formatInr(activeBooking.contractValueInr)}
                </dd>
              </div>
            </dl>

            <div className="pt-5 border-t border-charcoal/10">
              <p className="text-xs text-charcoal-soft mb-2.5">
                Update booking status (persisted in local demo DB)
              </p>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    'pending',
                    'confirmed',
                    'in_progress',
                    'completed',
                    'cancelled',
                  ] as BookingWorkflowStatus[]
                ).map((status) => (
                  <Button
                    key={status}
                    size="sm"
                    variant={activeBooking.status === status ? 'obsidian' : 'outline-dark'}
                    onClick={() => {
                      const res = updateBookingStatus(activeBooking.id, status);
                      if (!res.ok) {
                        showToast(res.error || 'Could not update booking status.');
                        return;
                      }
                      showToast(
                        res.persisted === false
                          ? `Booking ${activeBooking.referenceCode} updated to ${labelFor(status)} in memory only (browser storage failed).`
                          : `Booking ${activeBooking.referenceCode} updated to ${labelFor(status)}.`
                      );
                    }}
                  >
                    {labelFor(status)}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
