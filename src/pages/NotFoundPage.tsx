import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SiteLayout } from '../components/layout/SiteLayout';
import { SeoHead } from '../components/seo/SeoHead';
import { buildOrganizationSchema } from '../components/seo/jsonLd';
import { ObsidianSpheresCanvas } from '../components/visuals/ObsidianSpheresCanvas';
import { getLocalizedPath, type Locale } from '../config/site';

interface NotFoundPageProps {
  locale?: Locale;
}

const NOT_FOUND_COPY = {
  fr: {
    seoTitle: 'Page introuvable (404) | AssurLeadCom',
    seoDesc:
      'Page introuvable sur AssurLeadCom : retrouvez nos offres création site internet Casablanca, assurance Maroc, SEO et génération de leads.',
    home: 'Accueil',
    crumb: 'Page introuvable',
    h1Start: 'Page introuvable',
    body: 'L’adresse demandée n’existe plus ou a été déplacée vers une URL propre. Accédez directement aux pages principales d’AssurLeadCom :',
    backHome: 'Retour à l’accueil',
    casa: 'Création de site web Casablanca',
    maroc: 'Création de site web Maroc',
    waText: 'Bonjour AssurLeadCom, je souhaite contacter votre équipe.',
  },
  ar: {
    seoTitle: 'الصفحة غير موجودة (404) | AssurLeadCom',
    seoDesc:
      'الصفحة غير متوفرة حالياً: تصفح خدمات تصميم مواقع الدار البيضاء، تأمين المغرب واستقطاب العملاء لدى AssurLeadCom.',
    home: 'الرئيسية',
    crumb: 'صفحة غير موجودة',
    h1Start: 'الصفحة غير موجودة',
    body: 'الرابط المطلوب لم يعد متاحاً أو تم نقله إلى عنوان أحدث. يمكنك الانتقال مباشرة إلى الصفحات الرئيسية لوكالة AssurLeadCom:',
    backHome: 'العودة إلى الرئيسية',
    casa: 'تصميم موقع الدار البيضاء',
    maroc: 'تصميم موقع المغرب',
    waText: 'مرحباً AssurLeadCom، أود التواصل مع فريقكم.',
  },
  en: {
    seoTitle: 'Page Not Found (404) | AssurLeadCom',
    seoDesc:
      'Page not found on AssurLeadCom: explore website design Casablanca, insurance Morocco SEO, and WhatsApp lead generation.',
    home: 'Home',
    crumb: 'Page not found',
    h1Start: 'Page not found',
    body: 'The requested URL is no longer available or has moved to a clean route. Jump directly to AssurLeadCom main pages:',
    backHome: 'Back to home',
    casa: 'Casablanca Web Design',
    maroc: 'Morocco Web Design',
    waText: 'Hello AssurLeadCom, I would like to get in touch with your team.',
  },
} as const;

export function NotFoundPage({ locale }: NotFoundPageProps) {
  const location = useLocation();
  const resolvedLocale: Locale =
    locale ||
    (location.pathname === '/ar' || location.pathname.startsWith('/ar/')
      ? 'ar'
      : location.pathname === '/en' || location.pathname.startsWith('/en/')
        ? 'en'
        : 'fr');

  const t = NOT_FOUND_COPY[resolvedLocale];
  const homePath = getLocalizedPath('/', resolvedLocale);

  return (
    <SiteLayout
      locale={resolvedLocale}
      pageSlug={`404-${resolvedLocale}`}
      whatsappText={t.waText}
      breadcrumbs={[{ label: t.home, to: homePath }, { label: t.crumb }]}
    >
      <SeoHead
        title={t.seoTitle}
        description={t.seoDesc}
        canonicalPath={getLocalizedPath('/404', resolvedLocale)}
        locale={resolvedLocale}
        frPath="/404"
        arPath="/ar/404"
        enPath="/en/404"
        noindex
        schemas={[buildOrganizationSchema()]}
      />

      <section className="hero alc-hero-static-bg">
        <div className="hero-canvas" aria-hidden="true">
          <ObsidianSpheresCanvas subtle />
        </div>
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-rubrique-card">
              <h1>
                {t.h1Start} <span className="neon">(404)</span>
              </h1>
              <p className="hero-paragraph-glow">{t.body}</p>
            </div>
            <div className="hero-btns">
              <Link to={homePath} className="btn btn-primary">
                <span>{t.backHome}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                to={getLocalizedPath('/creation-site-web-casablanca', resolvedLocale)}
                className="btn btn-outline"
              >
                {t.casa}
              </Link>
              <Link
                to={getLocalizedPath('/creation-site-web-maroc', resolvedLocale)}
                className="btn btn-outline"
              >
                {t.maroc}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
