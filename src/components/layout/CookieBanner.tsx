import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getLocalizedPath, SITE_CONFIG, type Locale } from '../../config/site';
import { initAnalyticsIfConsented } from '../../config/analytics';

interface CookieBannerProps {
  locale?: Locale;
}

const COOKIE_COPY = {
  fr: {
    aria: 'Gestion des cookies',
    text: 'Nous utilisons des cookies de mesure d’audience uniquement avec votre accord.',
    linkLabel: 'En savoir plus (Loi 09-08)',
    decline: 'Refuser',
    accept: 'Accepter',
  },
  ar: {
    aria: 'إدارة ملفات تعريف الارتباط',
    text: 'نستخدم ملفات قياس الأداء فقط بعد موافقتك الصريحة.',
    linkLabel: 'اعرف المزيد (القانون 09-08)',
    decline: 'رفض',
    accept: 'موافق',
  },
  en: {
    aria: 'Cookie preferences',
    text: 'We use audience analytics cookies only with your consent.',
    linkLabel: 'Learn more (Law 09-08)',
    decline: 'Decline',
    accept: 'Accept',
  },
} as const;

export function CookieBanner({ locale = 'fr' }: CookieBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!SITE_CONFIG.ga4Id) return;
    try {
      const saved = window.localStorage.getItem('alc_cookie_consent');
      if (saved === 'accepted') {
        initAnalyticsIfConsented();
      } else if (!saved) {
        setVisible(true);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  if (!SITE_CONFIG.ga4Id || !visible) return null;

  const t = COOKIE_COPY[locale];

  const handleChoice = (accepted: boolean) => {
    try {
      window.localStorage.setItem(
        'alc_cookie_consent',
        accepted ? 'accepted' : 'rejected'
      );
    } catch {
      // Ignore storage errors
    }
    if (accepted) {
      initAnalyticsIfConsented();
    }
    setVisible(false);
  };

  return (
    <div className="alc-cookie-banner" role="region" aria-label={t.aria}>
      <p>
        {t.text}{' '}
        <Link to={getLocalizedPath('/confidentialite', locale)}>
          {t.linkLabel}
        </Link>
        .
      </p>
      <div className="alc-cookie-actions">
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={() => handleChoice(false)}
        >
          {t.decline}
        </button>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => handleChoice(true)}
        >
          {t.accept}
        </button>
      </div>
    </div>
  );
}
