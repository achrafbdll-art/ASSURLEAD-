import { SITE_CONFIG } from './site';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const CONSENT_STORAGE_KEY = 'alc_cookie_consent_v2';
export const CONSENT_POLICY_VERSION = 'D-939-2025-v1';
export const CONSENT_MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000; // 6 mois (bonne pratique CNDP)
export const OPEN_COOKIE_SETTINGS_EVENT = 'alc:open-cookie-settings';

const LEGACY_CONSENT_KEY = 'alc_cookie_consent';

export interface CookieConsentRecord {
  analytics: boolean;
  updatedAt: number;
  version: string;
}

export type AnalyticsEventName =
  | 'click_whatsapp'
  | 'click_tel'
  | 'submit_form'
  | 'click_email_fallback'
  | 'select_expertise_specialty'
  | 'share_business_card_email'
  | 'share_business_card_whatsapp'
  | 'share_business_card_files'
  | 'download_business_card';

let ga4Initialized = false;

function ensureGtagStub(): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }
}

function clearGaCookies(): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const host = window.location.hostname;
  const domainParts = host.split('.');
  const candidateDomains = ['', host];
  if (domainParts.length >= 2) {
    candidateDomains.push(`.${domainParts.slice(-2).join('.')}`);
  }

  const cookieNames = document.cookie
    .split(';')
    .map((entry) => entry.split('=')[0]?.trim())
    .filter((name) => Boolean(name && /^(_ga|_gid|_gat)/i.test(name)));

  for (const name of cookieNames) {
    for (const domain of candidateDomains) {
      const domainAttr = domain ? `; domain=${domain}` : '';
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainAttr}`;
    }
  }
}

export function readCookieConsent(): CookieConsentRecord | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) {
      // Migration unique depuis l'ancienne clé texte si présente
      const legacy = window.localStorage.getItem(LEGACY_CONSENT_KEY);
      if (legacy === 'accepted' || legacy === 'rejected') {
        const migrated: CookieConsentRecord = {
          analytics: legacy === 'accepted',
          updatedAt: Date.now(),
          version: CONSENT_POLICY_VERSION,
        };
        window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(migrated));
        window.localStorage.removeItem(LEGACY_CONSENT_KEY);
        return migrated;
      }
      return null;
    }

    const parsed = JSON.parse(raw) as Partial<CookieConsentRecord>;
    if (
      typeof parsed?.analytics !== 'boolean' ||
      typeof parsed?.updatedAt !== 'number' ||
      parsed?.version !== CONSENT_POLICY_VERSION
    ) {
      return null;
    }

    if (Date.now() - parsed.updatedAt > CONSENT_MAX_AGE_MS) {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
      return null;
    }

    return {
      analytics: parsed.analytics,
      updatedAt: parsed.updatedAt,
      version: parsed.version,
    };
  } catch {
    return null;
  }
}

export function saveCookieConsent(analytics: boolean): CookieConsentRecord {
  const record: CookieConsentRecord = {
    analytics,
    updatedAt: Date.now(),
    version: CONSENT_POLICY_VERSION,
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
      window.localStorage.removeItem(LEGACY_CONSENT_KEY);
    } catch {
      // Ignore storage access errors
    }
  }

  if (analytics) {
    initAnalyticsIfConsented();
  } else {
    revokeAnalyticsConsent();
  }

  return record;
}

export function openCookieSettings(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT));
}

export function initAnalyticsIfConsented(): void {
  if (typeof window === 'undefined') return;
  const ga4Id = SITE_CONFIG.ga4Id;
  if (!ga4Id) return;

  const consent = readCookieConsent();
  if (!consent?.analytics) return;

  ensureGtagStub();
  window.gtag?.('consent', 'update', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  });

  if (ga4Initialized) {
    return;
  }
  ga4Initialized = true;

  const existingScript = document.querySelector(
    `script[src*="googletagmanager.com/gtag/js"][src*="${encodeURIComponent(ga4Id)}"]`
  );

  window.gtag?.('js', new Date());
  window.gtag?.('config', ga4Id, {
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_flags: 'SameSite=Lax;Secure',
    page_path: window.location.pathname,
  });

  if (!existingScript) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
    document.head.appendChild(script);
  }
}

export function revokeAnalyticsConsent(): void {
  if (typeof window === 'undefined') return;
  ensureGtagStub();
  window.gtag?.('consent', 'update', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
  });
  clearGaCookies();
}

export function trackPageView(pagePath: string): void {
  if (typeof window === 'undefined' || !SITE_CONFIG.ga4Id) return;
  if (!readCookieConsent()?.analytics) return;
  initAnalyticsIfConsented();
  window.gtag?.('event', 'page_view', {
    page_path: pagePath,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string>
): void {
  if (typeof window === 'undefined' || !SITE_CONFIG.ga4Id) return;
  if (!readCookieConsent()?.analytics) return;
  initAnalyticsIfConsented();
  window.gtag?.('event', eventName, params);
}
