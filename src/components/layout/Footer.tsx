import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';
import { CITY_FOOTER_LINKS } from '../../data/routesMeta';
import { getLocalizedPath, SITE_CONFIG, type Locale } from '../../config/site';
import { trackEvent } from '../../config/analytics';
import { ZelligeTechCanvas } from '../visuals/ZelligeTechCanvas';

interface FooterProps {
  locale: Locale;
  pageSlug: string;
}

const FOOTER_COPY = {
  fr: {
    seoTitle: 'Création de sites web & SEO local par ville au Maroc',
    pillarLabel: 'Création site web Maroc',
    seoCasaLabel: 'Référencement SEO Casablanca',
    pricingLabel: 'Prix création site web Maroc',
    blogLabel: 'Blog & Guides SEO',
    iceLabel: 'ICE',
    rcLabel: 'RC',
    addressLabel: 'Adresse',
    legalAria: 'Liens légaux et informations',
    about: 'À propos',
    legal: 'Mentions légales',
    privacy: 'Confidentialité (Loi 09-08)',
    cgv: 'CGV',
    copyright: 'Création de sites web professionnels & SEO local au Maroc.',
  },
  ar: {
    seoTitle: 'تصميم المواقع والسيو المحلي حسب المدينة في المغرب',
    pillarLabel: 'تصميم مواقع الويب المغرب',
    seoCasaLabel: 'تحسين السيو الدار البيضاء',
    pricingLabel: 'أسعار تصميم المواقع بالمغرب',
    blogLabel: 'المدونة وأدلة السيو',
    iceLabel: 'التعريف الموحد للمقاولة (ICE)',
    rcLabel: 'السجل التجاري (RC)',
    addressLabel: 'العنوان',
    legalAria: 'روابط قانونية ومعلومات',
    about: 'عن الوكالة',
    legal: 'الإشعارات القانونية',
    privacy: 'سياسة الخصوصية (القانون 09-08)',
    cgv: 'الشروط العامة للخدمة',
    copyright: 'تصميم مواقع ويب احترافية وتحسين محركات البحث المحلي في المغرب.',
  },
  en: {
    seoTitle: 'Website Design & Local SEO by City in Morocco',
    pillarLabel: 'Website Design Morocco',
    seoCasaLabel: 'Local SEO Casablanca',
    pricingLabel: 'Website Pricing Morocco',
    blogLabel: 'SEO Blog & Guides',
    iceLabel: 'ICE',
    rcLabel: 'RC',
    addressLabel: 'Address',
    legalAria: 'Legal & company links',
    about: 'About Us',
    legal: 'Legal Notice',
    privacy: 'Privacy Policy (Law 09-08)',
    cgv: 'Terms & Conditions',
    copyright: 'Professional website design & local SEO across Morocco.',
  },
} as const;

export function Footer({ locale, pageSlug }: FooterProps) {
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

        <div className="alc-footer-legal-grid">
          <div className="alc-footer-identity">
            <p className="alc-footer-brand-line">
              <strong>{SITE_CONFIG.brandName}</strong> —{' '}
              {SITE_CONFIG.legal.companyName}
            </p>
            <p className="alc-footer-meta-line">
              <span>
                {t.iceLabel} : {SITE_CONFIG.legal.ice}
              </span>
              <span aria-hidden="true"> · </span>
              <span>
                {t.rcLabel} : {SITE_CONFIG.legal.rc}
              </span>
              <span aria-hidden="true"> · </span>
              <span>
                {t.addressLabel} : {SITE_CONFIG.legal.address}
              </span>
            </p>
            <p className="alc-footer-contact-line">
              <a
                href={SITE_CONFIG.phoneHref}
                onClick={() => trackEvent('click_tel', { page: pageSlug })}
              >
                <Phone size={13} aria-hidden="true" />{' '}
                <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <span aria-hidden="true"> · </span>
              <a href={`mailto:${SITE_CONFIG.email}`}>
                <Mail size={13} aria-hidden="true" />{' '}
                <span>{SITE_CONFIG.email}</span>
              </a>
            </p>
          </div>

          <nav className="alc-footer-legal-links" aria-label={t.legalAria}>
            <Link to={getLocalizedPath('/a-propos', locale)}>{t.about}</Link>
            <Link to={getLocalizedPath('/mentions-legales', locale)}>
              {t.legal}
            </Link>
            <Link to={getLocalizedPath('/confidentialite', locale)}>
              {t.privacy}
            </Link>
            <Link to={getLocalizedPath('/cgv', locale)}>{t.cgv}</Link>
          </nav>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} {SITE_CONFIG.brandName} — {t.copyright}
        </p>
      </div>
    </footer>
  );
}
