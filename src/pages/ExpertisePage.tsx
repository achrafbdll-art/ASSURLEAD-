import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import {
  Accessibility,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
  XCircle,
  Zap,
} from 'lucide-react';
import { SiteLayout } from '../components/layout/SiteLayout';
import { SeoHead } from '../components/seo/SeoHead';
import {
  buildFaqSchema,
  buildOrganizationSchema,
  buildServiceSchema,
} from '../components/seo/jsonLd';
import { FaqAccordion } from '../components/blocks/FaqAccordion';
import { LeadForm } from '../components/blocks/LeadForm';
import { ProofSlot } from '../components/blocks/ProofSlot';
import { ObsidianSpheresCanvas } from '../components/visuals/ObsidianSpheresCanvas';
import { ZelligeTechCanvas } from '../components/visuals/ZelligeTechCanvas';
import {
  buildWhatsAppHref,
  getLocalizedPath,
  SITE_CONFIG,
  type Locale,
} from '../config/site';
import { trackEvent } from '../config/analytics';
import {
  EXPERTISE_INDEX_COPY,
  EXPERTISE_PAGES,
  EXPERTISE_SLUG_ORDER,
  type ExpertiseSlug,
} from '../data/expertiseContent';

interface ExpertisePageProps {
  slug: ExpertiseSlug;
  locale?: Locale;
}

const UI_LABELS = {
  fr: {
    callPrefix: 'Appeler',
    auditCta: 'Audit gratuit sous 48 h ouvrées',
    allExpertiseCta: 'Toute la pile technique',
    siblingsTitle: 'Autres expertises de la pile technique & pages clés',
    casaLabel: 'Création de site web Casablanca',
    marocLabel: 'Création de site web Maroc',
    tarifsLabel: 'Prix création site web Maroc',
    contactBadge: 'AUDIT GRATUIT SOUS 48 H OUVRÉES',
    contactTitle: 'Appliquer cette expertise à votre site',
    contactSub:
      'Recevez votre diagnostic sous 48 h ouvrées ou lancez votre projet livré en 10 à 14 jours ouvrés (selon formule).',
  },
  ar: {
    callPrefix: 'اتصل بنا',
    auditCta: 'تدقيق مجاني خلال 48 ساعة عمل',
    allExpertiseCta: 'جميع التخصصات التقنية',
    siblingsTitle: 'تخصصات تقنية أخرى وصفحات رئيسية مرتبطة',
    casaLabel: 'تصميم موقع ويب الدار البيضاء',
    marocLabel: 'تصميم موقع ويب المغرب',
    tarifsLabel: 'أسعار تصميم المواقع بالمغرب',
    contactBadge: 'تدقيق مجاني خلال 48 ساعة عمل',
    contactTitle: 'تطبيق هذه البنية على موقعك',
    contactSub:
      'احصل على تشخيص مجاني خلال 48 ساعة عمل أو ابدأ مشروعك المسلم خلال 10 إلى 14 يوم عمل (حسب الباقة).',
  },
  en: {
    callPrefix: 'Call',
    auditCta: 'Free audit within 48 business hours',
    allExpertiseCta: 'Full technology stack',
    siblingsTitle: 'Other stack pillars & related core pages',
    casaLabel: 'Casablanca Web Design',
    marocLabel: 'Morocco Web Design',
    tarifsLabel: 'Website Design Pricing Morocco',
    contactBadge: 'FREE AUDIT WITHIN 48 BUSINESS HOURS',
    contactTitle: 'Apply this engineering pillar to your site',
    contactSub:
      'Receive your diagnostic within 48 business hours or launch your site delivered in 10 to 14 business days (depending on plan).',
  },
} as const;

function ExpertiseBadgeIcon({
  icon,
}: {
  icon: 'bolt' | 'map' | 'whatsapp' | 'canvas' | 'access' | 'chart';
}) {
  if (icon === 'bolt') return <Zap size={16} aria-hidden="true" />;
  if (icon === 'map') return <MapPin size={16} aria-hidden="true" />;
  if (icon === 'whatsapp') return <MessageCircle size={16} aria-hidden="true" />;
  if (icon === 'canvas') return <Layers size={16} aria-hidden="true" />;
  if (icon === 'access') return <Accessibility size={16} aria-hidden="true" />;
  return <BarChart3 size={16} aria-hidden="true" />;
}

export function ExpertisePage({ slug, locale = 'fr' }: ExpertisePageProps) {
  const page = EXPERTISE_PAGES[locale][slug];
  const indexCopy = EXPERTISE_INDEX_COPY[locale];
  const ui = UI_LABELS[locale];

  const homePath = getLocalizedPath('/', locale);
  const expertiseIndexPath = getLocalizedPath('/expertise', locale);
  const canonicalPath = getLocalizedPath(page.frPath, locale);
  const arPath = getLocalizedPath(page.frPath, 'ar');
  const enPath = getLocalizedPath(page.frPath, 'en');

  const breadcrumbs = [
    { label: indexCopy.breadcrumbHome, to: homePath },
    { label: indexCopy.breadcrumbExpertise, to: expertiseIndexPath },
    { label: page.breadcrumbLabel },
  ];

  const siblingExpertises = EXPERTISE_SLUG_ORDER.filter((s) => s !== slug).map(
    (s) => EXPERTISE_PAGES[locale][s]
  );

  return (
    <SiteLayout
      locale={locale}
      pageSlug={canonicalPath}
      whatsappText={page.whatsappMsg}
      breadcrumbs={breadcrumbs}
    >
      <SeoHead
        title={page.seo.title}
        description={page.seo.description}
        keywords={page.seo.keywords}
        canonicalPath={canonicalPath}
        locale={locale}
        frPath={page.frPath}
        arPath={arPath}
        enPath={enPath}
        breadcrumbs={breadcrumbs}
        schemas={[
          buildOrganizationSchema(),
          buildServiceSchema({
            name: `${page.h1} ${page.h1Highlight}`,
            description: page.seo.description,
            urlPath: canonicalPath,
            locale,
            areaServed: 'Maroc',
            keywords: page.seo.keywords,
          }),
          buildFaqSchema(page.faq.items),
        ]}
      />

      {/* 1. Hero Expertise */}
      <section className="hero alc-hero-static-bg alc-subpage-hero">
        <div className="hero-canvas" aria-hidden="true">
          <ObsidianSpheresCanvas subtle />
        </div>

        <div className="container hero-grid">
          <div className="hero-content">
            <span className="badge alc-subpage-badge">
              <ExpertiseBadgeIcon icon={page.icon} />
              <span>{page.heroBadge}</span>
            </span>

            <div className="hero-rubrique-card">
              <h1>
                <span className="hero-headline-single">{page.h1}</span>
                <br />
                <span className="neon">{page.h1Highlight}</span>
              </h1>
              <p className="hero-paragraph-glow">{page.intro}</p>
            </div>

            <div className="hero-mechanism-strip">
              {page.mechanismSteps.map((step, idx) => (
                <Fragment key={step.label}>
                  {idx > 0 && (
                    <ArrowRight
                      size={12}
                      className="mech-arrow"
                      aria-hidden="true"
                    />
                  )}
                  <div
                    className={`mech-step${step.highlight ? ' highlight' : ''}`}
                  >
                    <span>{step.label}</span>
                  </div>
                </Fragment>
              ))}
            </div>

            <div className="hero-btns">
              <a
                href={buildWhatsAppHref(page.whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                onClick={() =>
                  trackEvent('click_whatsapp', {
                    page: canonicalPath,
                    placement: 'expertise_hero',
                  })
                }
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>{ui.auditCta}</span>
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="btn btn-outline"
                onClick={() =>
                  trackEvent('click_tel', {
                    page: canonicalPath,
                    placement: 'expertise_hero',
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

      {/* 2. Tableau Comparatif Standard vs AssurLeadCom */}
      <section className="difference-section">
        <div className="container difference-container">
          <div className="section-header text-center">
            <span className="badge">{page.comparison.badge}</span>
            <h2 className="diff-title-single-line">
              <span className="nowrap-phrase">{page.comparison.titlePart1}</span>{' '}
              <span className="nowrap-phrase">
                {page.comparison.titleVs}{' '}
                <span className="neon">{page.comparison.titlePart2Neon}</span>
              </span>
            </h2>
            <p className="diff-sub-aligned">{page.comparison.subtitle}</p>
          </div>

          <div className="diff-table-wrapper">
            <table className="diff-table">
              <thead>
                <tr>
                  <th className="col-feature">{page.comparison.colCriteria}</th>
                  <th className="col-classic">
                    <XCircle
                      size={13}
                      className="alc-th-icon"
                      aria-hidden="true"
                    />
                    {page.comparison.colStandard}
                  </th>
                  <th className="col-assurlead">
                    <CheckCircle2
                      size={13}
                      className="alc-th-icon"
                      aria-hidden="true"
                    />
                    {page.comparison.colAssurlead}
                  </th>
                </tr>
              </thead>
              <tbody>
                {page.comparison.rows.map((row) => (
                  <tr key={row.criteria}>
                    <td className="cell-feature">{row.criteria}</td>
                    <td className="cell-classic">{row.standard}</td>
                    <td className="cell-assurlead">
                      <strong>{row.assurleadStrong}</strong>
                      {row.assurleadRest}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. Livrables Techniques Détaillés & Preuves */}
      <section className="methode-section">
        <ZelligeTechCanvas subtle />
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">{page.deliverables.badge}</span>
            <h2 className="methode-title-aligned">
              <span className="nowrap-phrase">{page.deliverables.titlePart1}</span>{' '}
              <span className="nowrap-phrase neon">
                {page.deliverables.titlePart2Neon}
              </span>
            </h2>
            <p>{page.deliverables.subtitle}</p>
          </div>

          <div className="methode-grid-4">
            {page.deliverables.cards.map((card) => (
              <div key={card.num} className="methode-step-card">
                <span className="methode-step-num">{card.num}</span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                <div className="step-tag">
                  <CheckCircle2 size={13} aria-hidden="true" /> {card.tag}
                </div>
              </div>
            ))}
          </div>

          <ProofSlot
            locale={locale}
            title={page.proof.title}
            placeholderLabel={page.proof.placeholderLabel}
            hint={page.proof.hint}
          />

          {/* Maillage interne structuré vers pages clés & autres expertises */}
          <div className="alc-siblings-panel">
            <h3>{ui.siblingsTitle}</h3>
            <div className="alc-sibling-links">
              <Link
                to={expertiseIndexPath}
                className="btn btn-outline btn-sm"
              >
                {ui.allExpertiseCta} <ArrowRight size={13} aria-hidden="true" />
              </Link>
              <Link
                to={getLocalizedPath('/creation-site-web-casablanca', locale)}
                className="btn btn-outline btn-sm"
              >
                {ui.casaLabel}
              </Link>
              <Link
                to={getLocalizedPath('/creation-site-web-maroc', locale)}
                className="btn btn-outline btn-sm"
              >
                {ui.marocLabel}
              </Link>
              <Link
                to={getLocalizedPath('/prix-creation-site-web-maroc', locale)}
                className="btn btn-outline btn-sm"
              >
                {ui.tarifsLabel}
              </Link>
              {siblingExpertises.map((sib) => (
                <Link
                  key={sib.slug}
                  to={getLocalizedPath(sib.frPath, locale)}
                  className="alc-sibling-pill"
                >
                  <span>{sib.num}</span> · <span>{sib.breadcrumbLabel}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQ dédiée */}
      <section className="faq-section">
        <ZelligeTechCanvas subtle />
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">{page.faq.badge}</span>
            <h2>
              {page.faq.titlePart1}{' '}
              <span className="neon">{page.faq.titlePart2Neon}</span>
            </h2>
          </div>

          <FaqAccordion
            items={page.faq.items}
            idPrefix={`expertise-${slug}-${locale}`}
          />
        </div>
      </section>

      {/* 5. Conversion & Formulaire court */}
      <section className="contact">
        <div className="contact-canvas" aria-hidden="true">
          <ObsidianSpheresCanvas subtle />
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
