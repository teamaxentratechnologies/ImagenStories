import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { formatInr } from '../../utils/format';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { selectStudioClients } from '../../store/selectors';
import { useImagenStore } from '../../store/useImagenStore';
import { DemoNoticeBanner } from '../../components/shared/DemoNoticeBanner';
import { EmptyState } from '../../components/ui/StateFeedback';

export function StudioClientsPage() {
  const session = useImagenStore((s) => s.session);
  const db = useImagenStore((s) => s.db);
  const [query, setQuery] = useState('');

  useDocumentMeta({
    title: 'Client Directory (Demo) | Imagen Stories',
    description: 'Centralized mock database client directory in Studio Manager.',
  });

  const clients = selectStudioClients(db, session);

  const visibleClients = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return clients;
    return clients.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.userId.toLowerCase().includes(q)
    );
  }, [clients, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-champagne-text">
            Shared Mock Database · Fictional Directory
          </p>
          <h1 className="font-serif-display text-3xl md:text-4xl text-obsidian mt-1">Clients</h1>
        </div>

        <label className="relative block w-full sm:w-72">
          <Search
            className="w-4 h-4 text-charcoal-soft absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search fictional client, city, ID"
            aria-label="Search clients"
            className="w-full min-h-[44px] pl-9 pr-3 py-2 text-sm bg-white border border-charcoal/20 text-obsidian focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-champagne-text focus-visible:border-obsidian"
          />
        </label>
      </div>

      <DemoNoticeBanner
        label="Derived From Shared DB"
        message="Client summaries, project counts, enquiry counts, and demo totals are derived directly from customerProfiles, projects, enquiries, and bookings."
      />

      {visibleClients.length === 0 ? (
        <EmptyState
          title="No clients found"
          description="Try a different search keyword to view fictional client entries."
          actionLabel={query ? 'Clear Search' : undefined}
          onAction={query ? () => setQuery('') : undefined}
        />
      ) : (
        <div
          role="region"
          aria-label="Clients directory table"
          tabIndex={0}
          className="bg-white border border-charcoal/10 overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-champagne-text"
        >
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="border-b border-charcoal/10 text-[11px] uppercase tracking-[0.08em] text-charcoal-soft">
                <th className="py-3.5 px-6 font-medium">Fictional Client</th>
                <th className="py-3.5 px-4 font-medium">User ID</th>
                <th className="py-3.5 px-4 font-medium">City</th>
                <th className="py-3.5 px-4 font-medium">Contact Status</th>
                <th className="py-3.5 px-4 font-medium text-right">Projects</th>
                <th className="py-3.5 px-4 font-medium text-right">Enquiries</th>
                <th className="py-3.5 px-6 font-medium text-right">Demo Booked Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal/10 text-sm">
              {visibleClients.map((client) => (
                <tr key={client.id} className="hover:bg-ivory/40 transition-colors">
                  <td className="py-3.5 px-6">
                    <p className="font-medium text-obsidian">{client.name}</p>
                    <p className="text-xs text-charcoal-soft">{client.email}</p>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-charcoal-soft tabular-nums whitespace-nowrap">
                    {client.userId}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-charcoal">{client.city}</td>
                  <td className="py-3.5 px-4 text-xs text-charcoal-soft">{client.contactLabel}</td>
                  <td className="py-3.5 px-4 text-xs text-obsidian text-right tabular-nums">
                    {client.projectsCount}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-obsidian text-right tabular-nums">
                    {client.enquiriesCount}
                  </td>
                  <td className="py-3.5 px-6 text-xs font-medium text-obsidian text-right tabular-nums whitespace-nowrap">
                    {formatInr(client.totalBookedValueInr)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
