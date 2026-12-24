import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertTriangle, Check, Lock } from 'lucide-react';
import { catalogueService } from '../../services/mock/mockCatalogueService';
import { BRAND_CONFIG, CONTENT_PROVENANCE } from '../../config/designSystem';
import {
  FIXTURE_CUSTOMERS,
  SYNTHETIC_ENQUIRY_DATES,
  SYNTHETIC_ENQUIRY_NOTES,
  SYNTHETIC_ENQUIRY_VENUES,
} from '../../config/demoFixtures';
import { ROUTES } from '../../config/routes';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { useImagenStore } from '../../store/useImagenStore';
import { DemoNoticeBanner } from '../../components/shared/DemoNoticeBanner';
import { Breadcrumbs } from '../../components/shared/Breadcrumbs';
import { Button } from '../../components/ui/Button';
import { useToast } from '../../components/ui/Toast';

export function BookingPage() {
  const [searchParams] = useSearchParams();
  const services = useMemo(() => catalogueService.getAllServices(), []);
  const requestedSlug = searchParams.get('service');
  const defaultService = services.find((s) => s.slug === requestedSlug) || services[0];

  const session = useImagenStore((s) => s.session);
  const createEnquiry = useImagenStore((s) => s.createEnquiry);
  const storageWarning = useImagenStore((s) => s.storageWarning);
  const memoryOnlyMode = useImagenStore((s) => s.memoryOnlyMode);
  const dismissStorageWarning = useImagenStore((s) => s.dismissStorageWarning);
  const { showToast } = useToast();

  const isSignedInCustomer = session?.roleId === 'customer';
  const lockedFixture = isSignedInCustomer
    ? FIXTURE_CUSTOMERS.find((c) => c.id === session.userId) || FIXTURE_CUSTOMERS[0]
    : null;

  const [selectedFixtureId, setSelectedFixtureId] = useState<string>(
    lockedFixture ? lockedFixture.id : FIXTURE_CUSTOMERS[0].id
  );
  const [serviceId, setServiceId] = useState(defaultService.id);
  const [preferredDate, setPreferredDate] = useState<string>(SYNTHETIC_ENQUIRY_DATES[0]);
  const [venueLabel, setVenueLabel] = useState<string>(SYNTHETIC_ENQUIRY_VENUES[0]);
  const [notes, setNotes] = useState<string>(SYNTHETIC_ENQUIRY_NOTES[0]);
  const [error, setError] = useState('');
  const [createdRef, setCreatedRef] = useState<string | null>(null);
  const [createdPersisted, setCreatedPersisted] = useState<boolean>(true);

  useDocumentMeta({
    title: 'Booking & Enquiry (F07 Planned Preview) | Imagen Stories',
    description:
      'Planned Phase F07 booking and enquiry route. Phase F01 provides a fictional-only diagnostic without collecting personal details.',
  });

  const activeFixture =
    lockedFixture ||
    FIXTURE_CUSTOMERS.find((c) => c.id === selectedFixtureId) ||
    FIXTURE_CUSTOMERS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const chosen = services.find((s) => s.id === serviceId) || services[0];
    const res = createEnquiry({
      ownerCustomerId: activeFixture.id,
      customerName: activeFixture.displayName,
      customerEmail: activeFixture.email,
      serviceId: chosen.id,
      serviceName: chosen.name,
      preferredDate,
      venueLabel,
      notes,
    });
    if (!res.ok || !res.data) {
      setError(res.error || 'Could not create synthetic demo enquiry.');
      return;
    }
    const persisted = res.persisted !== false;
    setError('');
    setCreatedRef(res.data.referenceCode);
    setCreatedPersisted(persisted);
    showToast(
      persisted
        ? `Saved synthetic enquiry ${res.data.referenceCode} locally (no real booking).`
        : `Logged synthetic enquiry ${res.data.referenceCode} in memory only (browser storage failed).`
    );
  };

  return (
    <div className="bg-ivory text-charcoal min-h-screen py-14 md:py-20">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-5 md:px-10 space-y-6">
        <Breadcrumbs
          items={[{ label: 'Home', to: ROUTES.home }, { label: 'Booking & Enquiry' }]}
          tone="light"
        />
        <DemoNoticeBanner
          label="Phase F07 Planned · No Personal Data Collected"
          message={CONTENT_PROVENANCE.bookingPlannedNotice}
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
                  'Browser storage is unavailable; changes will not persist across refresh.'}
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-2">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-champagne-text">
                Planned Route · Phase F07
              </p>
              <h1 className="font-serif-display text-4xl md:text-5xl text-obsidian mt-3 leading-[1.08]">
                Booking &amp; Enquiry Preview
              </h1>
              <p className="mt-5 text-sm md:text-[15px] leading-[1.7] text-charcoal-soft">
                Real visitor enquiry capture, OTP/contact verification, availability calendars,
                booking confirmations, and payments are intentionally disabled in Phase F01. Use the
                predefined synthetic diagnostic to verify shared state across Client Lounge and
                Studio Manager.
              </p>
            </div>

            <div className="pt-6 border-t border-charcoal/12 space-y-4 text-sm">
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-charcoal-soft">Location</p>
                <p className="mt-1 text-obsidian">{BRAND_CONFIG.contact.addressLabel}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-charcoal-soft">Contact</p>
                <p className="mt-1 text-charcoal-soft">{BRAND_CONFIG.contact.phoneLabel}</p>
                <p className="text-charcoal-soft">{BRAND_CONFIG.contact.emailLabel}</p>
              </div>
            </div>

            <div className="bg-white border border-charcoal/12 p-5 space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-champagne-text">
                Disabled Future Actions
              </p>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline-dark" size="sm" disabled title="Planned for Phase F07">
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  Confirm Booking (F07 Planned)
                </Button>
                <Button variant="outline-dark" size="sm" disabled title="Planned for Phase F11">
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  Online Payment (Planned)
                </Button>
                <Button variant="outline-dark" size="sm" disabled title="Planned for Phase F14">
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  WhatsApp Enquiry (Planned)
                </Button>
              </div>
              <p className="text-[11px] text-charcoal-soft">
                Real booking confirmation, payment checkout (30/40/30 milestone config), and
                WhatsApp messaging are not implemented in Phase F01.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-charcoal/12 p-5 sm:p-7 md:p-9">
              {createdRef ? (
                <div className="py-6 space-y-5">
                  <div className="w-11 h-11 bg-obsidian text-champagne flex items-center justify-center">
                    <Check className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-serif-display text-3xl text-obsidian">
                    Synthetic enquiry logged: {createdRef}
                  </h2>
                  <p className="text-sm text-charcoal-soft leading-relaxed max-w-md">
                    {createdPersisted
                      ? 'This local fictional test record was saved in browser demo storage (not a confirmed booking).'
                      : 'Browser storage failed — this fictional test record exists in memory only for the current session.'}{' '}
                    Open{' '}
                    <Link to={ROUTES.adminLogin} className="text-champagne-text underline">
                      Studio Manager
                    </Link>{' '}
                    or sign in as the matching fixture in{' '}
                    <Link to={ROUTES.clientLogin} className="text-champagne-text underline">
                      Client Lounge
                    </Link>{' '}
                    to inspect sync and isolation.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <Button variant="obsidian" size="md" to={ROUTES.adminLogin}>
                      View in Studio Manager
                    </Button>
                    <Button variant="outline-dark" size="md" onClick={() => setCreatedRef(null)}>
                      Run Another Synthetic Check
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="pb-4 border-b border-charcoal/10">
                    <h2 className="font-serif-display text-2xl text-obsidian">
                      Fictional-Only Enquiry Diagnostic
                    </h2>
                    <p className="text-xs text-charcoal-soft mt-1">
                      Do not enter real personal information. All fields below use read-only
                      fixtures or predefined synthetic presets.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-fixture-select"
                        className="block text-xs font-medium text-obsidian"
                      >
                        Preconfigured Fixture Identity
                      </label>
                      <select
                        id="booking-fixture-select"
                        value={activeFixture.id}
                        disabled={Boolean(lockedFixture)}
                        aria-describedby={lockedFixture ? 'booking-fixture-locked' : undefined}
                        aria-invalid={Boolean(error)}
                        onChange={(e) => setSelectedFixtureId(e.target.value)}
                        className="mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-ivory/40 border border-charcoal/25 text-obsidian focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-champagne-text focus-visible:border-obsidian disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {(lockedFixture ? [lockedFixture] : FIXTURE_CUSTOMERS).map((cust) => (
                          <option key={cust.id} value={cust.id}>
                            {cust.displayName}
                          </option>
                        ))}
                      </select>
                      {lockedFixture && (
                        <span
                          id="booking-fixture-locked"
                          className="block text-[11px] text-champagne-text mt-1"
                        >
                          Locked to your active demo customer fixture.
                        </span>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-service-select"
                        className="block text-xs font-medium text-obsidian"
                      >
                        Service Discipline (11 Catalogue Options)
                      </label>
                      <select
                        id="booking-service-select"
                        value={serviceId}
                        onChange={(e) => setServiceId(e.target.value)}
                        className="mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-ivory/40 border border-charcoal/25 text-obsidian focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-champagne-text focus-visible:border-obsidian"
                      >
                        {services.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Read-only fixture summary (no free-text personal inputs) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-ivory/60 border border-charcoal/10 p-4 text-xs">
                    <div className="min-w-0">
                      <p className="text-charcoal-soft">Read-Only Fixture Name</p>
                      <p className="text-obsidian font-medium mt-0.5 break-words">
                        {activeFixture.displayName}
                      </p>
                    </div>
                    <div className="min-w-0">
                      <p className="text-charcoal-soft">Read-Only Fixture Placeholder Email</p>
                      <p className="text-obsidian font-medium mt-0.5 break-all">
                        {activeFixture.email}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-date-select"
                        className="block text-xs font-medium text-obsidian"
                      >
                        Predefined Synthetic Date
                      </label>
                      <select
                        id="booking-date-select"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-ivory/40 border border-charcoal/25 text-obsidian focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-champagne-text focus-visible:border-obsidian tabular-nums"
                      >
                        {SYNTHETIC_ENQUIRY_DATES.map((d) => (
                          <option key={d} value={d}>
                            {d} (Synthetic)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-venue-select"
                        className="block text-xs font-medium text-obsidian"
                      >
                        Predefined Synthetic Venue
                      </label>
                      <select
                        id="booking-venue-select"
                        value={venueLabel}
                        onChange={(e) => setVenueLabel(e.target.value)}
                        className="mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-ivory/40 border border-charcoal/25 text-obsidian focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-champagne-text focus-visible:border-obsidian"
                      >
                        {SYNTHETIC_ENQUIRY_VENUES.map((v) => (
                          <option key={v} value={v}>
                            {v}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-note-select"
                      className="block text-xs font-medium text-obsidian"
                    >
                      Predefined Synthetic Note
                    </label>
                    <select
                      id="booking-note-select"
                      value={notes}
                      aria-describedby={error ? 'booking-form-error' : undefined}
                      onChange={(e) => setNotes(e.target.value)}
                      className="mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-ivory/40 border border-charcoal/25 text-obsidian focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-champagne-text focus-visible:border-obsidian"
                    >
                      {SYNTHETIC_ENQUIRY_NOTES.map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>

                  {error && (
                    <p
                      id="booking-form-error"
                      className="text-xs font-medium text-red-800 bg-red-50 border border-red-200 px-3 py-2"
                      role="alert"
                    >
                      {error}
                    </p>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <span className="text-xs text-charcoal-soft">
                      Creates local synthetic enquiry only — no live submission
                    </span>
                    <Button type="submit" variant="gold" size="lg">
                      Log Synthetic Demo Enquiry
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
