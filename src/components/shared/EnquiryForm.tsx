import React, { useId, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Pencil, RotateCcw } from 'lucide-react';
import { FORM_CONTROL_STYLES } from '../../config/designSystem';
import {
  buildEnquiryWhatsAppMessage,
  ENQUIRY_SERVICE_OPTIONS,
  EnquiryFormErrors,
  EnquiryFormField,
  EnquiryFormValues,
  EnquiryServiceOption,
  getEnquiryWhatsAppUrl,
  openWhatsAppUrl,
  validateEnquiryForm,
  WHATSAPP_CONFIG,
} from '../../config/whatsapp';
import { Button } from '../ui/Button';
import { FormField } from '../ui/FormField';

interface EnquiryFormProps {
  defaultService?: EnquiryServiceOption;
  heading?: string;
  description?: string;
  className?: string;
}

interface PreparedEnquiry {
  url: string;
  message: string;
  launchAttempted: boolean;
}

const INITIAL_VALUES = (defaultService: EnquiryServiceOption): EnquiryFormValues => ({
  fullName: '',
  mobileNumber: '',
  email: '',
  serviceRequired: defaultService,
  eventDate: '',
  eventLocation: '',
  message: '',
});

const FIELD_ORDER: EnquiryFormField[] = [
  'fullName',
  'mobileNumber',
  'email',
  'serviceRequired',
  'eventDate',
  'eventLocation',
  'message',
];

export function EnquiryForm({
  defaultService = 'Wedding',
  heading = 'Send an Enquiry',
  description = 'Share your event details below. Submitting prepares your enquiry in WhatsApp so you can review and send it directly to our team.',
  className = '',
}: EnquiryFormProps) {
  const formId = useId();
  const [values, setValues] = useState<EnquiryFormValues>(() => INITIAL_VALUES(defaultService));
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [prepared, setPrepared] = useState<PreparedEnquiry | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState('');

  const fieldRefs = useRef<
    Partial<
      Record<EnquiryFormField, HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null>
    >
  >({});

  const updateField = <K extends EnquiryFormField>(field: K, value: EnquiryFormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateEnquiryForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstInvalid = FIELD_ORDER.find((field) => validationErrors[field]);
      if (firstInvalid) {
        fieldRefs.current[firstInvalid]?.focus();
      }
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setCopied(false);
    setCopyError('');

    const message = buildEnquiryWhatsAppMessage(values);
    const url = getEnquiryWhatsAppUrl(values);
    const launchAttempted = openWhatsAppUrl(url);

    setPrepared({
      url,
      message,
      launchAttempted,
    });
    setIsSubmitting(false);
  };

  const handleCopyMessage = async () => {
    if (!prepared) return;
    setCopyError('');
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(prepared.message);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2600);
        return;
      }
      setCopyError('Copy is unavailable in this browser. Please select the message text manually.');
    } catch {
      setCopyError('Could not copy automatically. Please select the message text manually.');
    }
  };

  const handleEditDetails = () => {
    setPrepared(null);
    setCopied(false);
    setCopyError('');
  };

  const handleStartFresh = () => {
    setValues(INITIAL_VALUES(defaultService));
    setErrors({});
    setPrepared(null);
    setCopied(false);
    setCopyError('');
  };

  if (prepared) {
    return (
      <div
        className={`bg-white border border-charcoal/12 p-5 sm:p-7 md:p-9 space-y-6 ${className}`}
        role="region"
        aria-live="polite"
        aria-label="WhatsApp enquiry ready"
      >
        <div className="space-y-3">
          <div className="w-11 h-11 bg-obsidian text-champagne flex items-center justify-center">
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-champagne-text">
            Action Required · Review &amp; Send
          </p>
          <h2 className="font-serif-display text-2xl sm:text-3xl text-obsidian leading-tight">
            Ready to send on WhatsApp
          </h2>
          <p className="text-sm text-charcoal-soft leading-relaxed">
            Your enquiry has <strong>not been sent yet</strong>.{' '}
            {prepared.launchAttempted
              ? 'We attempted to open WhatsApp with your details pre-filled. Please review the message and tap Send in WhatsApp to reach Imagen Stories.'
              : 'WhatsApp could not be opened automatically. Use the button below to launch WhatsApp or copy the prepared message.'}
          </p>
        </div>

        <div className="bg-ivory/70 border border-charcoal/12 p-4 sm:p-5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium uppercase tracking-[0.1em] text-obsidian">
              Prepared Message ({WHATSAPP_CONFIG.phoneDisplay})
            </p>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-champagne-text hover:text-obsidian transition-colors cursor-pointer min-h-[36px] px-1"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Copy Message
                </>
              )}
            </button>
          </div>
          <pre className="whitespace-pre-wrap break-words font-sans text-xs sm:text-sm text-charcoal leading-relaxed select-all bg-white border border-charcoal/10 p-3.5 sm:p-4">
            {prepared.message}
          </pre>
          {copyError && (
            <p role="alert" className="text-xs text-red-800">
              {copyError}
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-1">
          <Button
            href={prepared.url}
            target={WHATSAPP_CONFIG.target}
            rel={WHATSAPP_CONFIG.rel}
            variant="gold"
            size="lg"
            aria-label="Open WhatsApp with your prepared enquiry message (opens in a new tab)"
            className="w-full sm:w-auto"
          >
            Open WhatsApp
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline-dark"
            size="lg"
            onClick={handleEditDetails}
            className="w-full sm:w-auto"
          >
            <Pencil className="w-4 h-4" aria-hidden="true" />
            Edit Details
          </Button>
          <Button
            type="button"
            variant="ghost-dark"
            size="lg"
            onClick={handleStartFresh}
            className="w-full sm:w-auto"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            New Enquiry
          </Button>
        </div>

        <p className="text-xs text-charcoal-soft leading-relaxed">
          If WhatsApp did not launch (for example, due to popup blocking on desktop), click{' '}
          <strong className="font-medium text-obsidian">Open WhatsApp</strong> above to retry, or
          copy the message and send it to{' '}
          <span className="tabular-nums font-medium text-obsidian">
            {WHATSAPP_CONFIG.phoneDisplay}
          </span>
          .
        </p>
      </div>
    );
  }

  return (
    <div className={`bg-white border border-charcoal/12 p-5 sm:p-7 md:p-9 ${className}`}>
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="pb-4 border-b border-charcoal/10">
          <h2 className="font-serif-display text-2xl sm:text-3xl text-obsidian">{heading}</h2>
          <p className="text-xs sm:text-sm text-charcoal-soft mt-1.5 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField
            id={`${formId}-full-name`}
            label="Full Name"
            required
            errorText={errors.fullName}
          >
            <input
              ref={(el) => {
                fieldRefs.current.fullName = el;
              }}
              id={`${formId}-full-name`}
              name="fullName"
              type="text"
              required
              autoComplete="name"
              value={values.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              placeholder="Your full name"
              className={FORM_CONTROL_STYLES.input.light}
            />
          </FormField>

          <FormField
            id={`${formId}-mobile`}
            label="Mobile Number"
            required
            errorText={errors.mobileNumber}
            helperText="Include country code if outside India"
          >
            <input
              ref={(el) => {
                fieldRefs.current.mobileNumber = el;
              }}
              id={`${formId}-mobile`}
              name="mobileNumber"
              type="tel"
              required
              autoComplete="tel"
              inputMode="tel"
              value={values.mobileNumber}
              onChange={(e) => updateField('mobileNumber', e.target.value)}
              aria-invalid={Boolean(errors.mobileNumber)}
              placeholder="+91 98765 43210"
              className={`${FORM_CONTROL_STYLES.input.light} tabular-nums`}
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField
            id={`${formId}-email`}
            label="Email Address"
            helperText="Optional"
            errorText={errors.email}
          >
            <input
              ref={(el) => {
                fieldRefs.current.email = el;
              }}
              id={`${formId}-email`}
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => updateField('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              placeholder="you@example.com"
              className={FORM_CONTROL_STYLES.input.light}
            />
          </FormField>

          <FormField
            id={`${formId}-service`}
            label="Service Required"
            required
            errorText={errors.serviceRequired}
          >
            <select
              ref={(el) => {
                fieldRefs.current.serviceRequired = el;
              }}
              id={`${formId}-service`}
              name="serviceRequired"
              required
              value={values.serviceRequired}
              onChange={(e) =>
                updateField('serviceRequired', e.target.value as EnquiryServiceOption)
              }
              aria-invalid={Boolean(errors.serviceRequired)}
              className={FORM_CONTROL_STYLES.input.light}
            >
              {ENQUIRY_SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField id={`${formId}-date`} label="Event Date" required errorText={errors.eventDate}>
            <input
              ref={(el) => {
                fieldRefs.current.eventDate = el;
              }}
              id={`${formId}-date`}
              name="eventDate"
              type="date"
              required
              value={values.eventDate}
              onChange={(e) => updateField('eventDate', e.target.value)}
              aria-invalid={Boolean(errors.eventDate)}
              className={`${FORM_CONTROL_STYLES.input.light} tabular-nums`}
            />
          </FormField>

          <FormField
            id={`${formId}-location`}
            label="Event Location"
            required
            errorText={errors.eventLocation}
          >
            <input
              ref={(el) => {
                fieldRefs.current.eventLocation = el;
              }}
              id={`${formId}-location`}
              name="eventLocation"
              type="text"
              required
              value={values.eventLocation}
              onChange={(e) => updateField('eventLocation', e.target.value)}
              aria-invalid={Boolean(errors.eventLocation)}
              placeholder="City or venue (e.g. Pune, Lonavala)"
              className={FORM_CONTROL_STYLES.input.light}
            />
          </FormField>
        </div>

        <FormField
          id={`${formId}-message`}
          label="Additional Message / Requirements"
          helperText="Optional — mention number of days, ceremonies, coverage preferences, or questions"
          errorText={errors.message}
        >
          <textarea
            ref={(el) => {
              fieldRefs.current.message = el;
            }}
            id={`${formId}-message`}
            name="message"
            rows={4}
            value={values.message}
            onChange={(e) => updateField('message', e.target.value)}
            aria-invalid={Boolean(errors.message)}
            placeholder="Tell us about your celebration, venue, or shoot ideas…"
            className={`${FORM_CONTROL_STYLES.input.light} resize-y min-h-[112px]`}
          />
        </FormField>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-charcoal/10">
          <p className="text-xs text-charcoal-soft leading-relaxed max-w-xs">
            Opens WhatsApp with your details pre-filled so you can review and press Send yourself.
          </p>
          <Button
            type="submit"
            variant="gold"
            size="lg"
            disabled={isSubmitting}
            className="w-full sm:w-auto"
          >
            {isSubmitting ? 'Preparing WhatsApp…' : 'Submit Enquiry'}
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </form>
    </div>
  );
}
