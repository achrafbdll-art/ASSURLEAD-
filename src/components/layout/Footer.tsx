import { Link } from 'react-router-dom';
import { CreditCard, MapPin, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { CITY_FOOTER_LINKS } from '../../data/routesMeta';
import { getLocalizedPath, SITE_CONFIG, type Locale } from '../../config/site';
import { openCookieSettings } from '../../config/analytics';
import { ZelligeTechCanvas } from '../visuals/ZelligeTechCanvas';

interface FooterProps {
  locale: Locale;
  pageSlug: string;
  onOpenBusinessCard?: () => void;
}

const FOOTER_COPY = {
  fr: {
    seoTitle: 'Création de sites web & SEO local par ville au Maroc',
    pillarLabel: 'Création site web Maroc',
    seoCasaLabel: 'Référencement SEO Casablanca',
    pricingLabel: 'Prix création site web Maroc',
    blogLabel: 'Blog & Guides SEO',
    copyright: 'Création de sites web professionnels & SEO local au Maroc.',
    manageCookies: 'Gérer mes cookies',
    businessCard: 'Carte de visite',
  },
  ar: {
    seoTitle: 'تصميم المواقع والسيو المحلي حسب المدينة في المغرب',
    pillarLabel: 'تصميم مواقع الويب المغرب',
    seoCasaLabel: 'تحسين السيو الدار البيضاء',
    pricingLabel: 'أسعار تصميم المواقع بالمغرب',
    blogLabel: 'المدونة وأدلة السيو',
    copyright: 'تصميم مواقع ويب احترافية وتحسين محركات البحث المحلي في المغرب.',
    manageCookies: 'إدارة ملفات الارتباط',
    businessCard: 'بطاقة العمل',
  },
  en: {
    seoTitle: 'Website Design & Local SEO by City in Morocco',
    pillarLabel: 'Website Design Morocco',
    seoCasaLabel: 'Local SEO Casablanca',
    pricingLabel: 'Website Pricing Morocco',
    blogLabel: 'SEO Blog & Guides',
    copyright: 'Professional website design & local SEO across Morocco.',
    manageCookies: 'Cookie settings',
    businessCard: 'Business card',
  },
} as const;

export function Footer({ locale, onOpenBusinessCard }: FooterProps) {
  const t = FOOTER_COPY[locale];

  return (
    <footer id="footer">
      <ZelligeTechCanvas subtle />
      <div className="container">
        <div className="footer-seo-section">
          <span className="footer-seo-title">{t.seoTitle}</span>
          <div className="footer-seo-tags">
            <Link
              to={getLocalizedPath('/creation-site-web-maroc', locale)}
              className="seo-tag seo-tag-highlight"
            >
              <ShieldCheck size={13} aria-hidden="true" />
              <span>{t.pillarLabel}</span>
            </Link>
            {CITY_FOOTER_LINKS.map((city) => (
              <Link
                key={city.to}
                to={getLocalizedPath(city.to, locale)}
                className="seo-tag"
              >
                <MapPin size={13} aria-hidden="true" />
                <span>{city.labels[locale]}</span>
              </Link>
            ))}
            <Link
              to={getLocalizedPath('/referencement-seo-casablanca', locale)}
              className="seo-tag"
            >
              <span>{t.seoCasaLabel}</span>
            </Link>
            <Link
              to={getLocalizedPath('/prix-creation-site-web-maroc', locale)}
              className="seo-tag"
            >
              <span>{t.pricingLabel}</span>
            </Link>
            <Link to={getLocalizedPath('/blog', locale)} className="seo-tag">
              <span>{t.blogLabel}</span>
            </Link>
          </div>
        </div>

        <div className="footer-bottom-row">
          <p className="footer-copy">
            © {new Date().getFullYear()} {SITE_CONFIG.brandName} — {t.copyright}
          </p>
          <div className="footer-bottom-actions">
            {onOpenBusinessCard && (
              <button
                type="button"
                className="alc-footer-cookie-btn"
                onClick={onOpenBusinessCard}
              >
                <CreditCard size={13} aria-hidden="true" />
                <span>{t.businessCard}</span>
              </button>
            )}
            {SITE_CONFIG.ga4Id && (
              <button
                type="button"
                className="alc-footer-cookie-btn"
                onClick={openCookieSettings}
              >
                <SlidersHorizontal size={13} aria-hidden="true" />
                <span>{t.manageCookies}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
