import { SITE_CONFIG } from './site';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let ga4Initialized = false;

export function initAnalyticsIfConsented(): void {
  if (typeof window === 'undefined') return;
  const ga4Id = SITE_CONFIG.ga4Id;
  if (!ga4Id || ga4Initialized) return;

  try {
    const consent = window.localStorage.getItem('alc_cookie_consent');
    if (consent !== 'accepted') return;
  } catch {
    return;
  }

  ga4Initialized = true;

  const existingScript = document.querySelector(
    `script[src*="googletagmanager.com"][src*="${ga4Id}"]`
  );
  if (existingScript && typeof window.gtag === 'function') {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  window.gtag('js', new Date());
  window.gtag('config', ga4Id, { anonymize_ip: true });

  if (!existingScript) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(ga4Id)}`;
    document.head.appendChild(script);
  }
}

export function trackEvent(
  eventName:
    | 'click_whatsapp'
    | 'click_tel'
    | 'submit_form'
    | 'click_email_fallback'
    | 'select_expertise_specialty',
  params: Record<string, string>
): void {
  if (typeof window === 'undefined' || !SITE_CONFIG.ga4Id) return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}
