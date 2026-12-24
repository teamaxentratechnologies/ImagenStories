import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PUBLIC_ROUTE_LIST, ROUTES } from '../src/config/routes.ts';
import {
  buildEnquiryWhatsAppMessage,
  ENQUIRY_SERVICE_OPTIONS,
  getEnquiryWhatsAppUrl,
  getWhatsAppBookingUrl,
  mapServiceToEnquiryOption,
  validateEnquiryForm,
  WHATSAPP_CONFIG,
} from '../src/config/whatsapp.ts';
import { PHOTOGRAPHY_SERVICES } from '../src/data/servicesCatalogue.ts';
import { buildPublicSearchIndex, filterPublicSearchIndex } from '../src/data/publicSearchIndex.ts';
import { parseNumericMetric, resolveMotionProfile } from '../src/config/motion.ts';

test('catalogue exposes exactly 11 unique services and valid slugs', () => {
  assert.equal(PHOTOGRAPHY_SERVICES.length, 11);
  const slugs = new Set(PHOTOGRAPHY_SERVICES.map((s) => s.slug));
  const ids = new Set(PHOTOGRAPHY_SERVICES.map((s) => s.id));
  assert.equal(slugs.size, 11);
  assert.equal(ids.size, 11);
  for (const service of PHOTOGRAPHY_SERVICES) {
    assert.ok(service.seo.title.length > 0);
    assert.ok(service.seo.description.length > 0);
    assert.ok(ROUTES.serviceDetail(service.slug).startsWith('/services/'));
  }
});

test('routes registry contains only public routes and excludes all portals', () => {
  const paths = PUBLIC_ROUTE_LIST.map((r) => r.path);
  assert.ok(paths.includes(ROUTES.home));
  assert.ok(paths.includes(ROUTES.booking));
  assert.ok(paths.includes(ROUTES.contact));
  for (const p of paths) {
    assert.equal(p.startsWith('/client'), false, `Unexpected client route: ${p}`);
    assert.equal(p.startsWith('/admin'), false, `Unexpected admin route: ${p}`);
    assert.equal(p.startsWith('/studio'), false, `Unexpected studio route: ${p}`);
  }
});

test('public search index covers public pages and all 11 services without portals', () => {
  const index = buildPublicSearchIndex();
  assert.equal(index.length, 9 + 11);
  assert.equal(filterPublicSearchIndex('client lounge', index).length, 0);
  assert.equal(filterPublicSearchIndex('studio manager', index).length, 0);
  assert.ok(filterPublicSearchIndex('enquiry', index).some((item) => item.to === ROUTES.booking));
  assert.ok(
    filterPublicSearchIndex('wedding', index).some(
      (item) => item.to === ROUTES.serviceDetail('wedding-photography')
    )
  );
});

test('whatsapp enquiry validation rejects missing/invalid fields and allows blank optional email', () => {
  const emptyErrors = validateEnquiryForm({
    fullName: ' ',
    mobileNumber: '',
    email: '',
    serviceRequired: 'Wedding',
    eventDate: '',
    eventLocation: '',
    message: '',
  });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.mobileNumber);
  assert.ok(emptyErrors.eventDate);
  assert.ok(emptyErrors.eventLocation);
  assert.equal(emptyErrors.email, undefined);

  const badFormatErrors = validateEnquiryForm({
    fullName: 'A',
    mobileNumber: '12345',
    email: 'not-an-email',
    serviceRequired: 'Photography',
    eventDate: 'invalid-date',
    eventLocation: 'X',
    message: '',
  });
  assert.ok(badFormatErrors.fullName);
  assert.ok(badFormatErrors.mobileNumber);
  assert.ok(badFormatErrors.email);
  assert.ok(badFormatErrors.eventDate);
  assert.ok(badFormatErrors.eventLocation);

  const validErrors = validateEnquiryForm({
    fullName: 'Riya Deshmukh',
    mobileNumber: '+91 98765 43210',
    email: '',
    serviceRequired: 'Pre-Wedding',
    eventDate: '2027-02-14',
    eventLocation: 'Pune',
    message: '',
  });
  assert.deepEqual(validErrors, {});
});

test('whatsapp enquiry message and wa.me URL encode all fields cleanly', () => {
  assert.deepEqual(ENQUIRY_SERVICE_OPTIONS, [
    'Photography',
    'Videography',
    'Pre-Wedding',
    'Wedding',
    'Event',
    'Other',
  ]);
  assert.equal(mapServiceToEnquiryOption('pre-wedding-photography'), 'Pre-Wedding');
  assert.equal(mapServiceToEnquiryOption('cinematic-videography'), 'Videography');
  assert.equal(mapServiceToEnquiryOption('birthday-photography'), 'Event');
  assert.equal(mapServiceToEnquiryOption('portrait-photography'), 'Photography');
  assert.equal(mapServiceToEnquiryOption('drone-photography'), 'Photography');
  assert.equal(mapServiceToEnquiryOption('custom-package'), 'Other');

  const payload = {
    fullName: 'Riya Deshmukh',
    mobileNumber: '+91 98765 43210',
    email: 'riya@example.com',
    serviceRequired: 'Wedding' as const,
    eventDate: '2027-02-14',
    eventLocation: 'Pune, Maharashtra',
    message: 'Two-day ceremony & reception coverage',
  };

  const message = buildEnquiryWhatsAppMessage(payload);
  assert.match(message, /^Hello ImagenStories!/);
  assert.match(message, /Name: Riya Deshmukh/);
  assert.match(message, /Mobile: \+91 98765 43210/);
  assert.match(message, /Email: riya@example\.com/);
  assert.match(message, /Service Required: Wedding/);
  assert.match(message, /Event Date: .*2027/);
  assert.match(message, /Event Location: Pune, Maharashtra/);
  assert.match(message, /Additional Requirements:\nTwo-day ceremony & reception coverage/);
  assert.match(message, /Please contact me regarding availability and pricing\./);
  assert.match(message, /Thank you!$/);

  const url = getEnquiryWhatsAppUrl(payload);
  assert.ok(url.startsWith(`${WHATSAPP_CONFIG.baseUrl}?text=`));
  const decoded = decodeURIComponent(url.slice(`${WHATSAPP_CONFIG.baseUrl}?text=`.length));
  assert.equal(decoded, message);

  const bookingUrl = getWhatsAppBookingUrl({ serviceName: 'Wedding Photography' });
  assert.ok(bookingUrl.startsWith(`${WHATSAPP_CONFIG.baseUrl}?text=`));
});

test('motion profile resolution respects reduced-motion and viewport tiers', () => {
  const reduced = resolveMotionProfile({
    viewportWidth: 1440,
    prefersReducedMotion: true,
    hasFinePointer: true,
    hardwareConcurrency: 8,
    deviceMemoryGb: 16,
  });
  assert.equal(reduced.id, 'reduced-motion');
  assert.equal(reduced.enableParallax, false);
  assert.equal(reduced.enablePreloader, false);

  const mobile = resolveMotionProfile({
    viewportWidth: 390,
    prefersReducedMotion: false,
    hasFinePointer: false,
  });
  assert.equal(mobile.id, 'mobile');
  assert.equal(mobile.enableSmoothScroll, false);

  const desktop = resolveMotionProfile({
    viewportWidth: 1440,
    prefersReducedMotion: false,
    hasFinePointer: true,
    hardwareConcurrency: 8,
    deviceMemoryGb: 16,
  });
  assert.equal(desktop.id, 'high-desktop');

  assert.deepEqual(parseNumericMetric('8+'), {
    prefix: '',
    target: 8,
    suffix: '+',
    decimals: 0,
  });
  assert.equal(parseNumericMetric('30/40/30'), null);
});

test('SEO files allow crawling and omit noindex', () => {
  const root = process.cwd();
  const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const robotsTxt = fs.readFileSync(path.join(root, 'public', 'robots.txt'), 'utf8');

  assert.equal(indexHtml.toLowerCase().includes('noindex'), false);
  assert.match(indexHtml, /application\/ld\+json/);
  assert.match(robotsTxt, /Allow:\s*\//);
  assert.equal(/Disallow:\s*\/\s*$/m.test(robotsTxt), false);
});

test('vercel.json configures SPA fallback rewrite without conflicting redirects', () => {
  const root = process.cwd();
  const vercelConfigPath = path.join(root, 'vercel.json');
  const raw = fs.readFileSync(vercelConfigPath, 'utf8');
  const config = JSON.parse(raw) as {
    rewrites?: Array<{ source: string; destination: string }>;
    redirects?: unknown[];
  };

  assert.equal(config.redirects, undefined);
  assert.ok(Array.isArray(config.rewrites) && config.rewrites.length > 0);
  assert.deepEqual(config.rewrites[0], {
    source: '/(.*)',
    destination: '/index.html',
  });
});
