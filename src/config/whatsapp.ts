/**
 * Imagen Stories — Centralized WhatsApp Click-to-Chat Configuration & Enquiry Helpers
 *
 * Official booking & enquiry redirect for all public-facing "Book Now" and
 * Enquiry Form actions. Uses the official `https://wa.me/` click-to-chat URL
 * so mobile devices open the WhatsApp app and desktop browsers open WhatsApp Web.
 */

export const WHATSAPP_CONFIG = {
  phoneDisplay: '+91 90672 52264',
  phoneDigits: '919067252264',
  baseUrl: 'https://wa.me/919067252264',
  defaultMessage:
    'Hello ImagenStories! I am interested in booking your photography and videography services. Please share more details about your packages, pricing and availability. Thank you!',
  target: '_blank' as const,
  rel: 'noopener noreferrer' as const,
} as const;

export const ENQUIRY_SERVICE_OPTIONS = [
  'Photography',
  'Videography',
  'Pre-Wedding',
  'Wedding',
  'Event',
  'Other',
] as const;

export type EnquiryServiceOption = (typeof ENQUIRY_SERVICE_OPTIONS)[number];

export interface EnquiryFormValues {
  fullName: string;
  mobileNumber: string;
  email: string;
  serviceRequired: EnquiryServiceOption;
  eventDate: string;
  eventLocation: string;
  message: string;
}

export type EnquiryFormField = keyof EnquiryFormValues;
export type EnquiryFormErrors = Partial<Record<EnquiryFormField, string>>;

export interface WhatsAppBookingOptions {
  /** Photography service name to prefill automatically. */
  serviceName?: string;
  /** Package or collection name to prefill automatically. */
  packageName?: string;
  /** Optional explicit override message. */
  customMessage?: string;
}

/**
 * Maps a catalogue service slug or name into one of the enquiry form options.
 */
export function mapServiceToEnquiryOption(serviceSlugOrName?: string | null): EnquiryServiceOption {
  const value = serviceSlugOrName?.trim().toLowerCase() || '';
  if (!value) return 'Wedding';
  if (value.includes('pre-wedding') || value.includes('prewedding')) return 'Pre-Wedding';
  if (value.includes('wedding') || value.includes('engagement')) return 'Wedding';
  if (value.includes('video') || value.includes('film') || value.includes('cinema')) {
    return 'Videography';
  }
  if (value.includes('event') || value.includes('birthday')) return 'Event';
  if (
    value.includes('portrait') ||
    value.includes('maternity') ||
    value.includes('newborn') ||
    value.includes('fashion') ||
    value.includes('photo')
  ) {
    return 'Photography';
  }
  return 'Other';
}

/**
 * Validates all required enquiry fields plus mobile number and optional email format.
 */
export function validateEnquiryForm(values: EnquiryFormValues): EnquiryFormErrors {
  const errors: EnquiryFormErrors = {};

  const fullName = values.fullName.trim();
  if (!fullName) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const rawMobile = values.mobileNumber.trim();
  const digitsOnly = rawMobile.replace(/\D/g, '');
  if (!rawMobile) {
    errors.mobileNumber = 'Please enter your mobile number.';
  } else if (
    !/^[+\d][\d\s\-()]{8,}$/.test(rawMobile) ||
    digitsOnly.length < 10 ||
    digitsOnly.length > 15
  ) {
    errors.mobileNumber = 'Please enter a valid mobile number (10 to 15 digits).';
  }

  const email = values.email.trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = 'Please enter a valid email address or leave this field blank.';
  }

  if (!ENQUIRY_SERVICE_OPTIONS.includes(values.serviceRequired)) {
    errors.serviceRequired = 'Please select a service.';
  }

  const eventDate = values.eventDate.trim();
  if (!eventDate) {
    errors.eventDate = 'Please select your preferred event date.';
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
    errors.eventDate = 'Please choose a valid event date.';
  }

  const eventLocation = values.eventLocation.trim();
  if (!eventLocation) {
    errors.eventLocation = 'Please enter the event city or venue location.';
  } else if (eventLocation.length < 2) {
    errors.eventLocation = 'Event location must be at least 2 characters.';
  }

  return errors;
}

/**
 * Formats an ISO date string (YYYY-MM-DD) into a readable label for WhatsApp messages.
 */
function formatEventDateForMessage(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate.trim();
  const [, year, month, day] = match;
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  if (Number.isNaN(date.getTime())) return isoDate.trim();
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

/**
 * Builds the professionally formatted WhatsApp enquiry message containing every
 * submitted form detail.
 */
export function buildEnquiryWhatsAppMessage(values: EnquiryFormValues): string {
  const emailLine = values.email.trim() || 'Not provided';
  const requirementsBlock = values.message.trim() || 'None specified';

  return [
    'Hello ImagenStories!',
    '',
    'I would like to enquire about your services.',
    '',
    `Name: ${values.fullName.trim()}`,
    `Mobile: ${values.mobileNumber.trim()}`,
    `Email: ${emailLine}`,
    `Service Required: ${values.serviceRequired}`,
    `Event Date: ${formatEventDateForMessage(values.eventDate)}`,
    `Event Location: ${values.eventLocation.trim()}`,
    '',
    'Additional Requirements:',
    requirementsBlock,
    '',
    'Please contact me regarding availability and pricing.',
    '',
    'Thank you!',
  ].join('\n');
}

/**
 * Builds the URL-encoded WhatsApp click-to-chat URL for an enquiry form submission.
 */
export function getEnquiryWhatsAppUrl(values: EnquiryFormValues): string {
  const message = buildEnquiryWhatsAppMessage(values);
  return `${WHATSAPP_CONFIG.baseUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds the prefilled WhatsApp booking message, optionally specializing it
 * for a selected photography service and/or collection package.
 */
export function buildWhatsAppBookingMessage(options?: WhatsAppBookingOptions): string {
  const custom = options?.customMessage?.trim();
  if (custom) return custom;

  const serviceName = options?.serviceName?.trim();
  const packageName = options?.packageName?.trim();

  if (serviceName && packageName) {
    return `Hello ImagenStories! I am interested in booking your ${serviceName} service (${packageName} package). Please share more details about your packages, pricing and availability. Thank you!`;
  }

  if (serviceName) {
    return `Hello ImagenStories! I am interested in booking your ${serviceName} service. Please share more details about your packages, pricing and availability. Thank you!`;
  }

  if (packageName) {
    return `Hello ImagenStories! I am interested in booking your ${packageName} package. Please share more details about your packages, pricing and availability. Thank you!`;
  }

  return WHATSAPP_CONFIG.defaultMessage;
}

/**
 * Generates the official WhatsApp click-to-chat URL with a URL-encoded
 * prefilled message.
 */
export function getWhatsAppBookingUrl(options?: WhatsAppBookingOptions): string {
  const message = buildWhatsAppBookingMessage(options);
  return `${WHATSAPP_CONFIG.baseUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * Returns anchor attributes (`href`, `target`, `rel`) for safe new-tab
 * WhatsApp booking links supporting native mobile app redirection.
 */
export function getWhatsAppLinkProps(options?: WhatsAppBookingOptions) {
  return {
    href: getWhatsAppBookingUrl(options),
    target: WHATSAPP_CONFIG.target,
    rel: WHATSAPP_CONFIG.rel,
  } as const;
}

/**
 * Attempts to launch a WhatsApp click-to-chat URL in a new tab via an anchor
 * element without relying on `window.open` / `window.alert`.
 */
export function openWhatsAppUrl(url: string): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = WHATSAPP_CONFIG.target;
    anchor.rel = WHATSAPP_CONFIG.rel;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    return true;
  } catch {
    return false;
  }
}
