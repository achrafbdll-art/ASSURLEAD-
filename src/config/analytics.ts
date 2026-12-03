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
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', ga4Id, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
  document.head.appendChild(script);
}

export function trackEvent(
  eventName: 'click_whatsapp' | 'click_tel' | 'submit_form',
  params: Record<string, string>
): void {
  if (typeof window === 'undefined' || !SITE_CONFIG.ga4Id) return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}
