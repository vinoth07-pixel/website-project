// Consent-aware, privacy-safe analytics wrapper.
// Never transmits customer PII (names, phones, emails, addresses, or message contents).

const ALLOWED_EVENTS = new Set([
  'property_search',
  'property_filter',
  'property_view',
  'project_view',
  'brochure_download',
  'compare_property',
  'enquiry_start',
  'enquiry_submit',
  'enquiry_success',
  'enquiry_error',
  'whatsapp_click',
  'phone_click',
  'site_visit_start',
  'site_visit_submit',
  'site_visit_confirmed',
]);

const CONSENT_KEY = 'insyraa_analytics_consent';

export function getAnalyticsConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY) === 'granted';
  } catch {
    return false;
  }
}

export function setAnalyticsConsent(granted) {
  try {
    localStorage.setItem(CONSENT_KEY, granted ? 'granted' : 'denied');
  } catch {
    // ignore storage errors
  }
}

export function trackEvent(eventName, metadata = {}) {
  if (!ALLOWED_EVENTS.has(eventName)) return;
  const analyticsId = import.meta.env.VITE_ANALYTICS_ID;
  if (!analyticsId || !getAnalyticsConsent()) return;

  // Strip any accidental PII keys defensively
  const safePayload = {};
  const blocked = new Set(['name', 'customer_name', 'phone', 'email', 'message', 'address']);
  for (const [k, v] of Object.entries(metadata)) {
    if (!blocked.has(k.toLowerCase())) safePayload[k] = v;
  }

  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, safePayload);
  }
}
