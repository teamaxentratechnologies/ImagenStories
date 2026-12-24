/**
 * Imagen Stories — Centralized WhatsApp Click-to-Chat Booking Configuration
 *
 * Official booking redirect for all public-facing "Book Now" actions.
 * Uses the official `https://wa.me/` click-to-chat format so mobile devices
 * redirect directly into the WhatsApp app and desktop browsers open WhatsApp Web.
 *
 * Note: The internal `/booking` route, Client Lounge, and Studio Manager remain
 * preserved for future full-stack workflow integration.
 */

export const WHATSAPP_CONFIG = {
  phoneDisplay: '+91 90672 52264',
  phoneDigits: '919067252264',
  baseUrl: 'https://wa.me/919067252264',
  defaultMessage:
    'Hello Imagen Stories! I am interested in booking your photography services. Please share more details about your packages, pricing and availability. Thank you!',
  target: '_blank' as const,
  rel: 'noopener noreferrer' as const,
} as const;

export interface WhatsAppBookingOptions {
  /** Photography service name to prefill automatically. */
  serviceName?: string;
  /** Package or collection name to prefill automatically. */
  packageName?: string;
  /** Optional explicit override message. */
  customMessage?: string;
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
    return `Hello Imagen Stories! I am interested in booking your ${serviceName} service (${packageName} package). Please share more details about your packages, pricing and availability. Thank you!`;
  }

  if (serviceName) {
    return `Hello Imagen Stories! I am interested in booking your ${serviceName} service. Please share more details about your packages, pricing and availability. Thank you!`;
  }

  if (packageName) {
    return `Hello Imagen Stories! I am interested in booking your ${packageName} package. Please share more details about your packages, pricing and availability. Thank you!`;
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
