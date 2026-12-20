import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import { getLocalizedPath, SITE_CONFIG, type Locale } from '../../config/site';
import {
  initAnalyticsIfConsented,
  OPEN_COOKIE_SETTINGS_EVENT,
  readCookieConsent,
  saveCookieConsent,
} from '../../config/analytics';

interface CookieBannerProps {
  locale?: Locale;
}

const COOKIE_COPY = {
  fr: {
    aria: 'Gestion du consentement aux cookies (CNDP D-939-2025)',
    kicker: 'CNDP · D-939-2025 & Loi 09-08',
    title: 'Vos préférences de confidentialité',
    text: 'Nous utilisons des traceurs de mesure d’audience (Google Analytics 4) uniquement après votre accord explicite, sans publicité ni profilage. Vous pouvez modifier ou retirer votre choix à tout moment.',
    linkLabel: 'Politique de confidentialité & cookies',
    customize: 'Personnaliser',
    hideCustomize: 'Masquer les détails',
    decline: 'Refuser',
    accept: 'Accepter',
    saveChoices: 'Enregistrer mes choix',
    closeAria: 'Fermer la fenêtre de préférences',
    necessaryTitle: 'Cookies techniques essentiels',
    necessaryBadge: 'Toujours actifs',
    necessaryDesc:
      'Sécurité du site, choix de langue (FR/AR/EN) et mémorisation de vos préférences de consentement pendant 6 mois.',
    analyticsTitle: 'Mesure d’audience (GA4)',
    analyticsDesc:
      'Mesure anonyme des clics WhatsApp, appels et formulaires envoyés afin d’améliorer le site (IP anonymisée, sans ciblage publicitaire).',
  },
  ar: {
    aria: 'إدارة الموافقة على ملفات تعريف الارتباط (CNDP D-939-2025)',
    kicker: 'CNDP · المداولة D-939-2025 والقانون 09-08',
    title: 'تفضيلات الخصوصية وملفات الارتباط',
    text: 'نستخدم ملفات قياس الأداء (Google Analytics 4) فقط بعد موافقتك الصريحة، بدون إعلانات أو تتبع تسويقي. يمكنك تعديل اختيارك أو سحبه في أي وقت.',
    linkLabel: 'سياسة الخصوصية وملفات الارتباط',
    customize: 'تخصيص',
    hideCustomize: 'إخفاء التفاصيل',
    decline: 'رفض',
    accept: 'قبول',
    saveChoices: 'حفظ اختياراتي',
    closeAria: 'إغلاق نافذة التفضيلات',
    necessaryTitle: 'ملفات تقنية ضرورية',
    necessaryBadge: 'مفعلة دائماً',
    necessaryDesc:
      'حماية الموقع، حفظ لغة التصفح (FR/AR/EN) وتخزين اختيارك بخصوص الموافقة لمدة 6 أشهر.',
    analyticsTitle: 'قياس الجمهور (GA4)',
    analyticsDesc:
      'قياس مجهول لنقرات واتساب والمكالمات والنماذج المرسلة لتحسين الموقع بدون استهداف إعلاني.',
  },
  en: {
    aria: 'Cookie consent management (CNDP D-939-2025)',
    kicker: 'CNDP · D-939-2025 & Law 09-08',
    title: 'Your privacy preferences',
    text: 'We only enable audience measurement cookies (Google Analytics 4) with your explicit consent — with no advertising or profiling. You may update or withdraw your choice at any time.',
    linkLabel: 'Privacy & cookie policy',
    customize: 'Customize',
    hideCustomize: 'Hide details',
    decline: 'Decline',
    accept: 'Accept',
    saveChoices: 'Save preferences',
    closeAria: 'Close preferences panel',
    necessaryTitle: 'Strictly necessary cookies',
    necessaryBadge: 'Always active',
    necessaryDesc:
      'Site security, language selection (FR/AR/EN), and storing your consent decision for 6 months.',
    analyticsTitle: 'Audience measurement (GA4)',
    analyticsDesc:
      'Anonymous measurement of WhatsApp clicks, calls, and submitted forms to improve site usability (anonymized IP, no ad profiling).',
  },
} as const;

export function CookieBanner({ locale = 'fr' }: CookieBannerProps) {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [hasSavedDecision, setHasSavedDecision] = useState(false);

  useEffect(() => {
    if (!SITE_CONFIG.ga4Id) return;

    const existing = readCookieConsent();
    if (existing) {
      setAnalyticsEnabled(existing.analytics);
      setHasSavedDecision(true);
      if (existing.analytics) {
        initAnalyticsIfConsented();
      }
    } else {
      setVisible(true);
    }

    const handleOpen = () => {
      const current = readCookieConsent();
      setAnalyticsEnabled(Boolean(current?.analytics));
      setHasSavedDecision(Boolean(current));
      setExpanded(true);
      setVisible(true);
    };

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);
    return () => {
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);
    };
  }, []);

  if (!SITE_CONFIG.ga4Id || !visible) return null;

  const t = COOKIE_COPY[locale];

  const handleSave = (accepted: boolean) => {
    saveCookieConsent(accepted);
    setAnalyticsEnabled(accepted);
    setHasSavedDecision(true);
    setExpanded(false);
    setVisible(false);
  };

  return (
    <div
      className={`alc-cookie-banner${expanded ? ' is-expanded' : ''}`}
      role="dialog"
      aria-modal="false"
      aria-label={t.aria}
    >
      <div className="alc-cookie-head">
        <div className="alc-cookie-kicker">
          <ShieldCheck size={14} aria-hidden="true" />
          <span>{t.kicker}</span>
        </div>
        {hasSavedDecision && (
          <button
            type="button"
            className="alc-cookie-close"
            aria-label={t.closeAria}
            onClick={() => {
              setExpanded(false);
              setVisible(false);
            }}
          >
            <X size={15} aria-hidden="true" />
          </button>
        )}
      </div>

      <h3 className="alc-cookie-title">{t.title}</h3>

      <p className="alc-cookie-text">
        {t.text}{' '}
        <Link to={getLocalizedPath('/confidentialite', locale)}>
          {t.linkLabel}
        </Link>
        .
      </p>

      {expanded && (
        <div className="alc-cookie-prefs">
          <div className="alc-cookie-pref-row">
            <div className="alc-cookie-pref-copy">
              <div className="alc-cookie-pref-title">
                <span>{t.necessaryTitle}</span>
                <span className="alc-cookie-pref-badge">{t.necessaryBadge}</span>
              </div>
              <p>{t.necessaryDesc}</p>
            </div>
            <input
              type="checkbox"
              checked
              disabled
              aria-label={t.necessaryTitle}
              className="alc-cookie-switch"
            />
          </div>

          <label className="alc-cookie-pref-row alc-cookie-pref-toggle">
            <div className="alc-cookie-pref-copy">
              <div className="alc-cookie-pref-title">
                <span>{t.analyticsTitle}</span>
              </div>
              <p>{t.analyticsDesc}</p>
            </div>
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              aria-label={t.analyticsTitle}
              className="alc-cookie-switch"
            />
          </label>
        </div>
      )}

      <div className="alc-cookie-actions">
        <button
          type="button"
          className="alc-cookie-customize-btn"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
        >
          <SlidersHorizontal size={13} aria-hidden="true" />
          <span>{expanded ? t.hideCustomize : t.customize}</span>
        </button>

        <div className="alc-cookie-btn-group">
          {expanded ? (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => handleSave(analyticsEnabled)}
            >
              {t.saveChoices}
            </button>
          ) : (
            <>
              <button
                type="button"
                className="btn btn-outline btn-sm alc-cookie-equal-btn"
                onClick={() => handleSave(false)}
              >
                {t.decline}
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm alc-cookie-equal-btn alc-cookie-accept-btn"
                onClick={() => handleSave(true)}
              >
                {t.accept}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
