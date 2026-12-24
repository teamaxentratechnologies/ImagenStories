import { PHOTOGRAPHY_SERVICES } from '../data/servicesCatalogue';

/**
 * Centralized approved fictional presets for Phase F01.
 * Prevents free-text personal, confidential, or arbitrary values from entering
 * the browser demo store through UI forms, store actions, or repository calls.
 */
export const SYNTHETIC_ENQUIRY_DATES = ['2027-03-14', '2027-04-18', '2027-05-09'] as const;

export const SYNTHETIC_ENQUIRY_VENUES = [
  'Sample Venue A — Pune (Synthetic)',
  'Sample Venue B — Maharashtra (Synthetic)',
  'Sample Studio Session — Placeholder',
] as const;

export const SYNTHETIC_ENQUIRY_NOTES = [
  'Synthetic demo note: Testing shared enquiry creation.',
  'Synthetic demo note: Checking Client Lounge isolation.',
  'Synthetic demo note: Reviewing Studio Manager sync.',
] as const;

export const SYNTHETIC_STUDIO_PROJECT_NOTES = [
  'Demo studio note: Sample proofing gallery preparation underway.',
  'Demo studio note: Location timing check scheduled (synthetic).',
  'Demo studio note: Color grading review milestone queued.',
  'Demo studio note: Album spread selection ready for client preview.',
  'Demo studio note: Final delivery checklist pending review.',
] as const;

export const FIXTURE_CUSTOMERS = [
  {
    id: 'usr-cust-a',
    displayName: 'Demo Customer A (Fictional)',
    email: 'customer.a@example.local',
  },
  {
    id: 'usr-cust-b',
    displayName: 'Demo Customer B (Fictional)',
    email: 'customer.b@example.local',
  },
] as const;

const ALLOWED_ENQUIRY_DATES = new Set<string>(SYNTHETIC_ENQUIRY_DATES);
const ALLOWED_ENQUIRY_VENUES = new Set<string>(SYNTHETIC_ENQUIRY_VENUES);
const ALLOWED_ENQUIRY_NOTES = new Set<string>(SYNTHETIC_ENQUIRY_NOTES);
const ALLOWED_STUDIO_NOTES = new Set<string>(SYNTHETIC_STUDIO_PROJECT_NOTES);
const CANONICAL_SERVICE_NAME_BY_ID = new Map<string, string>(
  PHOTOGRAPHY_SERVICES.map((service) => [service.id, service.name])
);

export function isAllowedEnquiryDate(value: unknown): boolean {
  return typeof value === 'string' && ALLOWED_ENQUIRY_DATES.has(value);
}

export function isAllowedEnquiryVenue(value: unknown): boolean {
  return typeof value === 'string' && ALLOWED_ENQUIRY_VENUES.has(value);
}

export function isAllowedEnquiryNote(value: unknown): boolean {
  return typeof value === 'string' && ALLOWED_ENQUIRY_NOTES.has(value);
}

export function isAllowedStudioNote(value: unknown): boolean {
  return typeof value === 'string' && ALLOWED_STUDIO_NOTES.has(value);
}

export function getCanonicalServiceName(serviceId: unknown): string | undefined {
  if (typeof serviceId !== 'string') return undefined;
  return CANONICAL_SERVICE_NAME_BY_ID.get(serviceId);
}
