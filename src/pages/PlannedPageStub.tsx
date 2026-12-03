import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { SiteLayout } from '../components/layout/SiteLayout';
import { SeoHead } from '../components/seo/SeoHead';
import { buildOrganizationSchema } from '../components/seo/jsonLd';
import { ProofSlot } from '../components/blocks/ProofSlot';
import { ObsidianSpheresCanvas } from '../components/visuals/ObsidianSpheresCanvas';
import {
  buildWhatsAppHref,
  getLocalizedPath,
  SITE_CONFIG,
  type Locale,
} from '../config/site';
import { getRouteMetaLocalized } from '../data/routesMeta';
import type { RouteMetaEntry } from '../types/seo';

interface PlannedPageStubProps {
  meta: RouteMetaEntry;
  stepLabel: 'Étape 3' | 'Étape 4';
  locale?: Locale;
}

const STUB_COPY = {
  fr: {
    homeLabel: 'Accueil',
    auditBtn: 'Audit gratuit sous 48 h ouvrées',
    callPrefix: 'Appeler',
    slotTitle: (step: 'Étape 3' | 'Étape 4') =>
      `Contenu éditorial complet planifié (${step})`,
    slotTag: (step: 'Étape 3' | 'Étape 4') =>
      `À RÉDIGER EN ${step.toUpperCase()}`,
    slotHint:
      'Le gabarit SEO, le fil d’Ariane et le maillage interne sont en place dans le socle ; la rédaction complète et les FAQ détaillées seront intégrées à l’étape correspondante.',
    backHome: 'Retour à l’accueil',
    casaLabel: 'Création site web Casablanca',
    marocLabel: 'Création site web Maroc',
    whatsappPrefix:
      'Bonjour AssurLeadCom, je souhaite des informations concernant : ',
  },
  ar: {
    homeLabel: 'الرئيسية',
    auditBtn: 'تدقيق مجاني خلال 48 ساعة عمل',
    callPrefix: 'اتصل بنا',
    slotTitle: (step: 'Étape 3' | 'Étape 4') =>
      `المحتوى التحريري الكامل مبرمج (${step === 'Étape 3' ? 'المرحلة 3' : 'المرحلة 4'})`,
    slotTag: (step: 'Étape 3' | 'Étape 4') =>
      step === 'Étape 3' ? 'قيد التحرير في المرحلة 3' : 'قيد التحرير في المرحلة 4',
    slotHint:
      'تم تجهيز البنية التقنية للسيو ومسار التنقل والربط الداخلي؛ وسيتم إدراج النص الكامل والأسئلة الشائعة المفصلة في المرحلة المخصصة.',
    backHome: 'العودة إلى الرئيسية',
    casaLabel: 'تصميم موقع الدار البيضاء',
    marocLabel: 'تصميم موقع المغرب',
    whatsappPrefix: 'مرحباً AssurLeadCom، أرغب في معرفة التفاصيل حول: ',
  },
  en: {
    homeLabel: 'Home',
    auditBtn: 'Free audit within 48 business hours',
    callPrefix: 'Call',
    slotTitle: (step: 'Étape 3' | 'Étape 4') =>
      `Full editorial content scheduled (${step === 'Étape 3' ? 'Step 3' : 'Step 4'})`,
    slotTag: (step: 'Étape 3' | 'Étape 4') =>
      step === 'Étape 3' ? 'SCHEDULED FOR STEP 3' : 'SCHEDULED FOR STEP 4',
    slotHint:
      'Technical SEO templates, breadcrumbs, and internal linking are active in the core architecture; full long-form copy and detailed FAQs will be added in the corresponding step.',
    backHome: 'Back to home',
    casaLabel: 'Casablanca Web Design',
    marocLabel: 'Morocco Web Design',
    whatsappPrefix:
      'Hello AssurLeadCom, I would like information regarding: ',
  },
} as const;

export function PlannedPageStub({
  meta,
  stepLabel,
  locale = 'fr',
}: PlannedPageStubProps) {
  const localized = getRouteMetaLocalized(meta, locale);
  const cleanTitle = localized.title.replace(' | AssurLeadCom', '');
  const t = STUB_COPY[locale];
  const waMsg = `${t.whatsappPrefix}${cleanTitle}.`;
  const homePath = getLocalizedPath('/', locale);

  return (
    <SiteLayout
      locale={locale}
      pageSlug={localized.path}
      whatsappText={waMsg}
      breadcrumbs={[{ label: t.homeLabel, to: homePath }, { label: cleanTitle }]}
    >
      <SeoHead
        title={localized.title}
        description={localized.description}
        canonicalPath={localized.path}
        locale={locale}
        frPath={meta.path}
        arPath={meta.arPath}
        enPath={meta.enPath}
        noindex
        breadcrumbs={[{ label: t.homeLabel, to: homePath }, { label: cleanTitle }]}
        schemas={[buildOrganizationSchema()]}
      />

      <section className="hero alc-hero-static-bg">
        <div className="hero-canvas" aria-hidden="true">
          <ObsidianSpheresCanvas subtle />
        </div>
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-rubrique-card">
              <h1>{cleanTitle}</h1>
              <p className="hero-paragraph-glow">{localized.description}</p>
            </div>

            <div className="hero-btns">
              <a
                href={buildWhatsAppHref(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>{t.auditBtn}</span>
              </a>
              <a href={SITE_CONFIG.phoneHref} className="btn btn-outline">
                <Phone size={15} aria-hidden="true" />
                <span>
                  {t.callPrefix} ·{' '}
                  <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
                </span>
              </a>
            </div>
          </div>

          <ProofSlot
            locale={locale}
            title={t.slotTitle(stepLabel)}
            placeholderLabel={t.slotTag(stepLabel)}
            hint={t.slotHint}
          />

          <div className="alc-stub-links">
            <Link to={homePath} className="btn btn-outline btn-sm">
              {t.backHome} <ArrowRight size={13} aria-hidden="true" />
            </Link>
            <Link
              to={getLocalizedPath('/creation-site-web-casablanca', locale)}
              className="btn btn-outline btn-sm"
            >
              {t.casaLabel}
            </Link>
            <Link
              to={getLocalizedPath('/creation-site-web-maroc', locale)}
              className="btn btn-outline btn-sm"
            >
              {t.marocLabel}
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
