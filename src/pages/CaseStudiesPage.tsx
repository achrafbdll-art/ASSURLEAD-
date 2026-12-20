import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SiteLayout } from '../components/layout/SiteLayout';
import { SeoHead } from '../components/seo/SeoHead';
import {
  buildCaseStudyArticleSchema,
  buildFaqSchema,
  buildItemListSchema,
  buildLocalBusinessSchema,
  buildOrganizationSchema,
} from '../components/seo/jsonLd';
import { FaqAccordion } from '../components/blocks/FaqAccordion';
import { LeadForm } from '../components/blocks/LeadForm';
import { GoogleCircleIcon } from '../components/common/GoogleCircleIcon';
import { FibonacciWave3DCanvas } from '../components/visuals/FibonacciWave3DCanvas';
import { ZelligeTechCanvas } from '../components/visuals/ZelligeTechCanvas';
import {
  buildWhatsAppHref,
  getLocalizedPath,
  SITE_CONFIG,
  type Locale,
} from '../config/site';
import { trackEvent } from '../config/analytics';
import { getRouteMetaLocalized } from '../data/routesMeta';
import {
  EL_OMRANI_COPY,
  PORTFOLIO_COPY,
  type PortfolioImageKey,
} from '../data/editorialPagesContent';
import type { ShowcaseCategory } from '../data/homeContent';
import type { RouteMetaEntry } from '../types/seo';

import showcaseSechkiliImg from '../assets/images/showcase_sechkili_marrakech_1795736968376.jpg';
import showcaseElOmraniImg from '../assets/images/showcase_elomrani_casa_1795736969024.jpg';
import showcaseNordAirImg from '../assets/images/showcase_nordair_tanger_1795736970111.jpg';
import showcaseAnfaImg from '../assets/images/showcase_anfa_dental_1795736970533.jpg';
import showcaseImmobilierRabatImg from '../assets/images/showcase_immobilier_rabat_1797786662691.jpg';
import showcaseAvocatCasaImg from '../assets/images/showcase_avocat_casa_1797786662124.jpg';
import showcaseRestaurantMarrakechImg from '../assets/images/showcase_restaurant_marrakech_1797786663169.jpg';
import showcaseEcommerceCasaImg from '../assets/images/showcase_ecommerce_casa_1797786664602.jpg';
import showcaseLogistiqueTangerImg from '../assets/images/showcase_logistique_tanger_1797786662746.jpg';
import showcaseEducationFesImg from '../assets/images/showcase_education_fes_1797786692478.jpg';
import showcaseTourismeAgadirImg from '../assets/images/showcase_tourisme_agadir_1797786692686.jpg';
import showcaseComptableCasaImg from '../assets/images/showcase_comptable_casa_1797786693179.jpg';
import showcaseAutoMarrakechImg from '../assets/images/showcase_auto_marrakech_1797786692413.jpg';
import showcaseArchitectureRabatImg from '../assets/images/showcase_architecture_rabat_1797786692386.jpg';

const SHOWCASE_IMAGES: Record<PortfolioImageKey, string> = {
  sechkili: showcaseSechkiliImg,
  elomrani: showcaseElOmraniImg,
  nordair: showcaseNordAirImg,
  anfa: showcaseAnfaImg,
  'immobilier-rabat': showcaseImmobilierRabatImg,
  'avocat-casablanca': showcaseAvocatCasaImg,
  'restaurant-marrakech': showcaseRestaurantMarrakechImg,
  'ecommerce-casablanca': showcaseEcommerceCasaImg,
  'logistique-tanger': showcaseLogistiqueTangerImg,
  'education-fes': showcaseEducationFesImg,
  'tourisme-agadir': showcaseTourismeAgadirImg,
  'expert-comptable-casablanca': showcaseComptableCasaImg,
  'auto-location-marrakech': showcaseAutoMarrakechImg,
  'architecture-rabat': showcaseArchitectureRabatImg,
};

interface CaseStudiesPageProps {
  mode: 'index' | 'el-omrani';
  meta: RouteMetaEntry;
  locale?: Locale;
}

const LABELS = {
  fr: {
    home: 'Accueil',
    callPrefix: 'Appeler',
    contactBadge: 'AUDIT GRATUIT SOUS 48 H OUVRÉES',
    contactTitle: 'Déployer une architecture équivalente',
    contactSub:
      'Recevez un diagnostic sur mesure sous 48 h ouvrées pour votre activité au Maroc.',
    portfolioContactBadge: 'ACCÈS PRIVÉ AUX RÉALISATIONS',
    portfolioContactTitle: 'Demander l’accès pour consulter nos réalisations',
    portfolioContactSub:
      'Toutes les informations de base sont présentées ci-dessus. Complétez ce formulaire pour recevoir par e-mail les liens et démonstrations détaillées.',
    elOmraniRequestAccess: 'Demander l’accès au site en ligne',
    faqBadge: 'QUESTIONS FRÉQUENTES',
    faqTitle1: 'Questions sur',
    faqTitle2: 'nos déploiements',
    allPortfolio: 'Voir toutes nos réalisations',
  },
  ar: {
    home: 'الرئيسية',
    callPrefix: 'اتصل بنا',
    contactBadge: 'تدقيق مجاني خلال 48 ساعة عمل',
    contactTitle: 'تطبيق هيكلة مماثلة لنشاطك',
    contactSub:
      'احصل على تشخيص مخصص خلال 48 ساعة عمل لمشروعك في المغرب.',
    portfolioContactBadge: 'وصول خاص إلى الأعمال المنجزة',
    portfolioContactTitle: 'اطلب الوصول للاطلاع على مشاريعنا المنجزة',
    portfolioContactSub:
      'جميع المعلومات الأساسية معروضة أعلاه. املأ هذا النموذج للتوصل بروابط المواقع الكاملة والعروض التفصيلية عبر البريد الإلكتروني.',
    elOmraniRequestAccess: 'طلب الوصول إلى الموقع المباشر',
    faqBadge: 'الأسئلة الشائعة',
    faqTitle1: 'أسئلة حول',
    faqTitle2: 'مشاريعنا المنجزة',
    allPortfolio: 'العودة إلى جميع الأعمال',
  },
  en: {
    home: 'Home',
    callPrefix: 'Call',
    contactBadge: 'FREE AUDIT WITHIN 48 BUSINESS HOURS',
    contactTitle: 'Deploy a comparable architecture',
    contactSub:
      'Receive a tailored audit within 48 business hours for your Moroccan business.',
    portfolioContactBadge: 'PRIVATE PORTFOLIO ACCESS',
    portfolioContactTitle: 'Request access to view our completed websites',
    portfolioContactSub:
      'All core project details are listed above. Complete this form to receive full live links and walkthroughs by email.',
    elOmraniRequestAccess: 'Request access to live website',
    faqBadge: 'FREQUENTLY ASKED QUESTIONS',
    faqTitle1: 'Questions about',
    faqTitle2: 'our case studies',
    allPortfolio: 'View all case studies',
  },
} as const;

export function CaseStudiesPage({
  mode,
  meta,
  locale = 'fr',
}: CaseStudiesPageProps) {
  const localizedMeta = getRouteMetaLocalized(meta, locale);
  const ui = LABELS[locale];
  const homePath = getLocalizedPath('/', locale);
  const portfolioPath = getLocalizedPath('/realisations', locale);
  const canonicalPath = localizedMeta.path;

  const [filter, setFilter] = useState<'all' | ShowcaseCategory>('all');
  const [requestedAccessGoal, setRequestedAccessGoal] = useState('');

  if (mode === 'el-omrani') {
    const c = EL_OMRANI_COPY[locale];
    const breadcrumbs = [
      { label: ui.home, to: homePath },
      { label: c.crumbParent, to: portfolioPath },
      { label: c.crumb },
    ];

    return (
      <SiteLayout
        locale={locale}
        pageSlug={canonicalPath}
        whatsappText={c.waMsg}
        breadcrumbs={breadcrumbs}
      >
        <SeoHead
          title={localizedMeta.title}
          description={localizedMeta.description}
          keywords={localizedMeta.keywords}
          ogType="article"
          canonicalPath={canonicalPath}
          locale={locale}
          frPath={meta.path}
          arPath={meta.arPath}
          enPath={meta.enPath}
          breadcrumbs={breadcrumbs}
          schemas={[
            buildOrganizationSchema(),
            buildLocalBusinessSchema('Casablanca'),
            buildCaseStudyArticleSchema({
              urlPath: canonicalPath,
              headline: `${c.h1} — ${c.h1Highlight}`,
              description: localizedMeta.description,
              locale,
              aboutName: 'Assurances El Omrani',
              keywords: localizedMeta.keywords,
            }),
            buildFaqSchema(c.faq),
          ]}
        />

        <section className="hero alc-hero-static-bg alc-subpage-hero">
          <div className="hero-canvas" aria-hidden="true">
            <FibonacciWave3DCanvas subtle />
          </div>
          <div className="container hero-grid">
            <div className="hero-content">
              <span className="badge alc-subpage-badge">{c.badge}</span>
              <div className="hero-rubrique-card">
                <h1>
                  <span className="hero-headline-single">{c.h1}</span>
                  <br />
                  <span className="neon">{c.h1Highlight}</span>
                </h1>
                <p className="hero-paragraph-glow">{c.intro}</p>
              </div>
              <div className="hero-btns">
                <a
                  href={buildWhatsAppHref(c.waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  onClick={() =>
                    trackEvent('click_whatsapp', {
                      page: canonicalPath,
                      placement: 'case_study_hero',
                    })
                  }
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>{PORTFOLIO_COPY[locale].auditCta}</span>
                </a>
                <a
                  href="#demande-acces-realisations"
                  className="btn btn-outline"
                >
                  <Lock size={14} aria-hidden="true" />
                  <span>{ui.elOmraniRequestAccess}</span>
                </a>
                <Link to={portfolioPath} className="btn btn-outline">
                  <span>{ui.allPortfolio}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="methode-section">
          <ZelligeTechCanvas subtle />
          <div className="container">
            <div className="alc-case-showcase-split">
              <div className="alc-case-image-frame">
                <img
                  src={showcaseElOmraniImg}
                  alt={c.h1}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="alc-case-context-panel">
                <div className="alc-portfolio-highlight-tag">
                  <GoogleCircleIcon size={20} />
                  <span>{c.highlightTag}</span>
                </div>
                <h2>{c.contextTitle}</h2>
                <p>{c.contextBody}</p>
                <div className="alc-case-metrics-grid">
                  {c.metrics.map((m) => (
                    <div key={m.label} className="alc-case-metric-item">
                      <span className="alc-case-metric-label">{m.label}</span>
                      <strong className="alc-case-metric-val">{m.value}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="methode-grid-4">
              {c.steps.map((step) => (
                <div key={step.num} className="methode-step-card">
                  <span className="methode-step-num">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                  <div className="step-tag">
                    <CheckCircle2 size={13} aria-hidden="true" /> {step.tag}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="faq-section">
          <ZelligeTechCanvas subtle />
          <div className="container">
            <div className="section-header text-center">
              <span className="badge">{ui.faqBadge}</span>
              <h2>
                {ui.faqTitle1}{' '}
                <span className="neon">{ui.faqTitle2}</span>
              </h2>
            </div>
            <FaqAccordion items={c.faq} idPrefix={`el-omrani-${locale}`} />
          </div>
        </section>

        <section id="demande-acces-realisations" className="contact">
          <div className="contact-canvas" aria-hidden="true">
            <FibonacciWave3DCanvas subtle />
          </div>
          <div className="container">
            <div className="section-header text-center">
              <span className="badge">{ui.contactBadge}</span>
              <h2>{ui.contactTitle}</h2>
              <p>{ui.contactSub}</p>
            </div>
            <div className="alc-single-form-wrap">
              <LeadForm pageSlug={canonicalPath} locale={locale} />
            </div>
          </div>
        </section>
      </SiteLayout>
    );
  }

  const c = PORTFOLIO_COPY[locale];
  const breadcrumbs = [
    { label: ui.home, to: homePath },
    { label: c.crumb },
  ];
  const filteredWorks =
    filter === 'all'
      ? c.works
      : c.works.filter((w) => w.categories.includes(filter));

  const handleRequestAccess = (workTitle: string) => {
    setRequestedAccessGoal(`${c.accessGoalPrefix} ${workTitle}`);
    const section = document.getElementById('demande-acces-realisations');
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      const nameInput = document.getElementById('alc-name');
      if (nameInput instanceof HTMLInputElement) {
        nameInput.focus({ preventScroll: true });
      }
    }, 320);
  };

  return (
    <SiteLayout
      locale={locale}
      pageSlug={canonicalPath}
      whatsappText={c.waMsg}
      breadcrumbs={breadcrumbs}
    >
      <SeoHead
        title={localizedMeta.title}
        description={localizedMeta.description}
        keywords={localizedMeta.keywords}
        pageType="CollectionPage"
        canonicalPath={canonicalPath}
        locale={locale}
        frPath={meta.path}
        arPath={meta.arPath}
        enPath={meta.enPath}
        breadcrumbs={breadcrumbs}
        schemas={[
          buildOrganizationSchema(),
          buildItemListSchema({
            urlPath: canonicalPath,
            name: `${c.h1} ${c.h1Highlight}`,
            items: c.works.map((w) => ({
              name: w.title,
              urlPath: canonicalPath,
            })),
          }),
          buildFaqSchema(c.faq),
        ]}
      />

      <section className="hero alc-hero-static-bg alc-subpage-hero">
        <div className="hero-canvas" aria-hidden="true">
          <FibonacciWave3DCanvas subtle />
        </div>
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="badge alc-subpage-badge">{c.badge}</span>
            <div className="hero-rubrique-card">
              <h1>
                <span className="hero-headline-single">{c.h1}</span>
                <br />
                <span className="neon">{c.h1Highlight}</span>
              </h1>
              <p className="hero-paragraph-glow">{c.intro}</p>
            </div>

            <div className="hero-btns">
              <a
                href="#demande-acces-realisations"
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  handleRequestAccess(c.h1);
                }}
              >
                <Lock size={16} aria-hidden="true" />
                <span>{c.auditCta}</span>
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="btn btn-outline"
                onClick={() =>
                  trackEvent('click_tel', {
                    page: canonicalPath,
                    placement: 'portfolio_hero',
                  })
                }
              >
                <Phone size={15} aria-hidden="true" />
                <span>
                  {ui.callPrefix} ·{' '}
                  <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="methode-section">
        <ZelligeTechCanvas subtle />
        <div className="container">
          <div className="me-filter-bar alc-subpage-filter" role="tablist">
            {c.filters.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                className={`me-filter-btn${filter === f.id ? ' is-active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="alc-portfolio-cards-grid">
            {filteredWorks.map((work) => (
              <article key={work.id} className="alc-portfolio-card">
                <div className="alc-portfolio-thumb">
                  <img
                    src={SHOWCASE_IMAGES[work.imageKey]}
                    alt={work.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="alc-portfolio-body">
                  <p className="alc-portfolio-meta">{work.meta}</p>
                  <h2>{work.title}</h2>
                  {work.highlightTag ? (
                    <div className="alc-portfolio-highlight-tag">
                      <GoogleCircleIcon size={20} />
                      <span>{work.highlightTag}</span>
                    </div>
                  ) : null}
                  <p className="alc-portfolio-summary">{work.summary}</p>
                  <ul className="alc-portfolio-list">
                    {work.deliverables.map((d) => (
                      <li key={d}>
                        <CheckCircle2 size={14} aria-hidden="true" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="alc-portfolio-meta">{work.metric}</p>
                  <div className="alc-portfolio-actions">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm alc-portfolio-cta"
                      onClick={() => handleRequestAccess(work.title)}
                    >
                      <Lock size={14} aria-hidden="true" />
                      <span>{c.requestAccessCta}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-section">
        <ZelligeTechCanvas subtle />
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">{ui.faqBadge}</span>
            <h2>
              {ui.faqTitle1} <span className="neon">{ui.faqTitle2}</span>
            </h2>
          </div>
          <FaqAccordion items={c.faq} idPrefix={`portfolio-${locale}`} />
        </div>
      </section>

      <section id="demande-acces-realisations" className="contact">
        <div className="contact-canvas" aria-hidden="true">
          <FibonacciWave3DCanvas subtle />
        </div>
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">{ui.portfolioContactBadge}</span>
            <h2>{ui.portfolioContactTitle}</h2>
            <p>{ui.portfolioContactSub}</p>
          </div>
          <div className="alc-single-form-wrap">
            <LeadForm
              pageSlug={canonicalPath}
              locale={locale}
              defaultGoal={requestedAccessGoal}
              requireEmail
            />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
