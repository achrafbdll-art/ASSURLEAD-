import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  MapPin,
  MessageCircle,
  Phone,
  Rocket,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { SiteLayout } from '../components/layout/SiteLayout';
import { SeoHead } from '../components/seo/SeoHead';
import {
  buildFaqSchema,
  buildLocalBusinessSchema,
  buildOrganizationSchema,
  buildServiceSchema,
} from '../components/seo/jsonLd';
import { FaqAccordion } from '../components/blocks/FaqAccordion';
import { LeadForm } from '../components/blocks/LeadForm';
import { FibonacciWave3DCanvas } from '../components/visuals/FibonacciWave3DCanvas';
import { ZelligeTechCanvas } from '../components/visuals/ZelligeTechCanvas';
import {
  buildWhatsAppHref,
  getLocalizedPath,
  getOfferTiers,
  SITE_CONFIG,
  type Locale,
} from '../config/site';
import { trackEvent } from '../config/analytics';
import { getRouteMetaLocalized } from '../data/routesMeta';
import { HOME_CONTENT } from '../data/homeContent';
import {
  getServiceLandingCopy,
  type ServiceLandingSlug,
} from '../data/serviceLandingContent';
import { CASABLANCA_PAGE_CONTENT } from '../data/casablancaPageContent';
import { CasablancaLandingSections } from '../components/blocks/CasablancaLandingSections';
import type { RouteMetaEntry } from '../types/seo';

interface ServiceLandingPageProps {
  slug: ServiceLandingSlug;
  meta: RouteMetaEntry;
  locale?: Locale;
}

const UI_LABELS = {
  fr: {
    homeLabel: 'Accueil',
    auditCta: 'Audit gratuit sous 48 h ouvrées',
    callPrefix: 'Appeler',
    standardLabel: 'Site classique',
    assurleadLabel: 'Approche AssurLeadCom',
    relatedHeading: 'Pages et expertises complémentaires',
    expertiseBtn: 'Pile technique & Expertise',
    contactBadge: 'AUDIT GRATUIT SOUS 48 H OUVRÉES',
    contactTitle: 'Lancer votre projet en 10 à 14 jours ouvrés',
    contactSub:
      'Recevez votre diagnostic sous 48 h ouvrées ou contactez directement notre équipe par WhatsApp.',
  },
  ar: {
    homeLabel: 'الرئيسية',
    auditCta: 'تدقيق مجاني خلال 48 ساعة عمل',
    callPrefix: 'اتصل بنا',
    standardLabel: 'موقع تقليدي',
    assurleadLabel: 'منهجية AssurLeadCom',
    relatedHeading: 'صفحات وخدمات مكملة',
    expertiseBtn: 'الخبرة والبنية التقنية',
    contactBadge: 'تدقيق مجاني خلال 48 ساعة عمل',
    contactTitle: 'أطلق موقعك خلال 10 إلى 14 يوم عمل',
    contactSub:
      'احصل على تشخيص مجاني خلال 48 ساعة عمل أو تواصل مباشرة مع فريقنا عبر واتساب.',
  },
  en: {
    homeLabel: 'Home',
    auditCta: 'Free audit within 48 business hours',
    callPrefix: 'Call',
    standardLabel: 'Generic Website',
    assurleadLabel: 'AssurLeadCom System',
    relatedHeading: 'Related pages & engineering pillars',
    expertiseBtn: 'Full technical expertise',
    contactBadge: 'FREE AUDIT WITHIN 48 BUSINESS HOURS',
    contactTitle: 'Launch your website in 10 to 14 business days',
    contactSub:
      'Get your free diagnostic within 48 business hours or message our team directly on WhatsApp.',
  },
} as const;

function OfferTierIcon({ id }: { id: string }) {
  if (id === 'starter') return <Rocket size={24} aria-hidden="true" />;
  if (id === 'growth') return <TrendingUp size={24} aria-hidden="true" />;
  if (id === 'lead-engine') return <Flame size={24} aria-hidden="true" />;
  return <Award size={24} aria-hidden="true" />;
}

export function ServiceLandingPage({
  slug,
  meta,
  locale = 'fr',
}: ServiceLandingPageProps) {
  const copy = getServiceLandingCopy(slug, locale);
  const isCasablanca = slug === 'creation-site-web-casablanca';
  const casablancaCopy = isCasablanca ? CASABLANCA_PAGE_CONTENT[locale] : null;
  const localizedMeta = getRouteMetaLocalized(meta, locale);
  const homeCopy = HOME_CONTENT[locale];
  const offerTiers = getOfferTiers(locale);
  const ui = UI_LABELS[locale];

  const homePath = getLocalizedPath('/', locale);
  const canonicalPath = localizedMeta.path;
  const breadcrumbs = [
    { label: ui.homeLabel, to: homePath },
    {
      label: casablancaCopy
        ? casablancaCopy.breadcrumbLabel
        : copy.breadcrumbLabel,
    },
  ];

  const activeFaqItems = casablancaCopy ? casablancaCopy.faqItems : copy.faq.items;
  const activeServiceName = casablancaCopy
    ? `${casablancaCopy.h1} — ${casablancaCopy.h1Highlight}`
    : `${copy.h1} ${copy.h1Highlight}`;
  const activeWhatsapp = casablancaCopy
    ? casablancaCopy.whatsappMsg
    : copy.whatsappMsg;

  return (
    <SiteLayout
      locale={locale}
      pageSlug={canonicalPath}
      whatsappText={activeWhatsapp}
      breadcrumbs={breadcrumbs}
    >
      <SeoHead
        title={localizedMeta.title}
        description={localizedMeta.description}
        keywords={localizedMeta.keywords}
        canonicalPath={canonicalPath}
        locale={locale}
        frPath={meta.path}
        arPath={meta.arPath}
        enPath={meta.enPath}
        breadcrumbs={breadcrumbs}
        schemas={[
          buildOrganizationSchema(),
          buildLocalBusinessSchema(copy.areaServed),
          buildServiceSchema({
            name: activeServiceName,
            description: localizedMeta.description,
            urlPath: canonicalPath,
            locale,
            areaServed: copy.areaServed,
            keywords: localizedMeta.keywords,
          }),
          buildFaqSchema(activeFaqItems),
        ]}
      />

      {casablancaCopy ? (
        <CasablancaLandingSections
          copy={casablancaCopy}
          locale={locale}
          canonicalPath={canonicalPath}
        />
      ) : (
        <>
          {/* 1. Hero Section */}
          <section className="hero alc-hero-static-bg alc-subpage-hero">
            <div className="hero-canvas" aria-hidden="true">
              <FibonacciWave3DCanvas subtle />
            </div>

        <div className="container hero-grid">
          <div className="hero-content">
            <span className="badge alc-subpage-badge">
              <MapPin size={15} aria-hidden="true" />
              <span>{copy.heroBadge}</span>
            </span>

            <div className="hero-rubrique-card">
              <h1>
                <span className="hero-headline-single">{copy.h1}</span>
                <br />
                <span className="neon">{copy.h1Highlight}</span>
              </h1>
              <p className="hero-paragraph-glow">{copy.intro}</p>
            </div>

            <div className="hero-mechanism-strip">
              {copy.mechanismSteps.map((step, idx) => (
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
                href={buildWhatsAppHref(copy.whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                onClick={() =>
                  trackEvent('click_whatsapp', {
                    page: canonicalPath,
                    placement: 'landing_hero',
                  })
                }
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>{ui.auditCta}</span>
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="btn btn-outline"
                onClick={() =>
                  trackEvent('click_tel', {
                    page: canonicalPath,
                    placement: 'landing_hero',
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

      {/* 2. Différenciation Standard vs AssurLeadCom */}
      {slug !== 'prix-creation-site-web-maroc' && (
        <section className="difference-section">
          <div className="container difference-container">
            <div className="section-header text-center">
              <span className="badge">{copy.comparison.badge}</span>
              <h2 className="diff-title-single-line">
                <span className="nowrap-phrase">{copy.comparison.titlePart1}</span>{' '}
                <span className="nowrap-phrase neon">
                  {copy.comparison.titlePart2Neon}
                </span>
              </h2>
              <p className="diff-sub-aligned">{copy.comparison.subtitle}</p>
            </div>

            <div className="alc-comparison-grid">
              {copy.comparison.cards.map((item) => (
                <article key={item.label} className="alc-comparison-card">
                  <h3>{item.label}</h3>
                  <div className="alc-comp-row alc-comp-row--standard">
                    <span className="alc-comp-tag">{ui.standardLabel}</span>
                    <p>{item.standard}</p>
                  </div>
                  <div className="alc-comp-row alc-comp-row--assurlead">
                    <span className="alc-comp-tag">{ui.assurleadLabel}</span>
                    <p>{item.assurlead}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. Grille Tarifaire si activée sur la page */}
      {copy.showOffers && (
        <section className="offers">
          <ZelligeTechCanvas subtle />
          <div className="container">
            <div className="section-header text-center">
              <h2 className="offers-title-aligned">
                <span className="nowrap-phrase">{homeCopy.offers.titlePart1}</span>{' '}
                <span className="nowrap-phrase neon">
                  {homeCopy.offers.titlePart2}
                </span>
              </h2>
            </div>

            {copy.showWhiteFriday && (
              <div className="bf-tape-offers-wrap">
                <a
                  href={buildWhatsAppHref(homeCopy.blackFriday.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bf-tape-banner bf-tape-banner--offers"
                  aria-label={homeCopy.blackFriday.aria}
                  onClick={() =>
                    trackEvent('click_whatsapp', {
                      page: canonicalPath,
                      placement: 'promo_banner',
                    })
                  }
                >
                  <span className="bf-tape-surface" aria-hidden="true" />
                  <span className="bf-tape-kicker">
                    {homeCopy.blackFriday.kicker}
                  </span>
                  <span className="bf-tape-sep" aria-hidden="true">
                    ·
                  </span>
                  <span className="bf-tape-offer">
                    {homeCopy.blackFriday.offer}
                  </span>
                  <span className="bf-tape-cta">
                    {homeCopy.blackFriday.cta}{' '}
                    <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </a>
              </div>
            )}

            <div className="offers-grid">
              {offerTiers.map((tier) => (
                <div
                  key={tier.id}
                  className={`price-card${tier.highlighted ? ' highlighted' : ''}`}
                >
                  {tier.highlighted ? (
                    <span className="popular-badge">{tier.badge}</span>
                  ) : (
                    <span className="badge">{tier.badge}</span>
                  )}
                  <div className="card-icon">
                    <OfferTierIcon id={tier.id} />
                  </div>
                  <h3>{tier.name}</h3>
                  <div className="price">{tier.price}</div>
                  <div className="price-maintenance">{tier.maintenance}</div>
                  <ul className="features">
                    {tier.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                  <a
                    href={buildWhatsAppHref(tier.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn ${
                      tier.highlighted ? 'btn-primary' : 'btn-outline'
                    } full-width`}
                    onClick={() =>
                      trackEvent('click_whatsapp', {
                        page: canonicalPath,
                        placement: `offer_${tier.id}`,
                      })
                    }
                  >
                    {homeCopy.offers.chooseLabel} {tier.name}
                  </a>
                </div>
              ))}
            </div>

            <div className="maintenance-callout">
              <div className="maintenance-callout-icon">
                <ShieldCheck size={24} aria-hidden="true" />
              </div>
              <div className="maintenance-callout-content">
                <h4>
                  {homeCopy.offers.maintenanceTitlePrefix}{' '}
                  <span className="neon">{homeCopy.offers.maintenanceRange}</span>
                </h4>
                <p>{homeCopy.offers.maintenanceBody}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. Livrables Techniques & Maillage Interne */}
      <section className="methode-section">
        <ZelligeTechCanvas subtle />
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">{copy.deliverables.badge}</span>
            <h2 className="methode-title-aligned">
              <span className="nowrap-phrase">{copy.deliverables.titlePart1}</span>{' '}
              <span className="nowrap-phrase neon">
                {copy.deliverables.titlePart2Neon}
              </span>
            </h2>
            <p>{copy.deliverables.subtitle}</p>
          </div>

          <div className="methode-grid-4">
            {copy.deliverables.cards.map((card) => (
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

          <div className="alc-siblings-panel">
            <h3>{ui.relatedHeading}</h3>
            <div className="alc-sibling-links">
              <Link
                to={getLocalizedPath('/expertise', locale)}
                className="btn btn-outline btn-sm"
              >
                {ui.expertiseBtn} <ArrowRight size={13} aria-hidden="true" />
              </Link>
              {copy.relatedLinks.map((rel) => (
                <Link
                  key={rel.frPath}
                  to={getLocalizedPath(rel.frPath, locale)}
                  className="alc-sibling-pill"
                >
                  <span>{rel.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ Structurée */}
      <section className="faq-section">
        <ZelligeTechCanvas subtle />
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">{copy.faq.badge}</span>
            <h2>
              {copy.faq.titlePart1}{' '}
              <span className="neon">{copy.faq.titlePart2Neon}</span>
            </h2>
          </div>

          <FaqAccordion
            items={copy.faq.items}
            idPrefix={`landing-${slug.replace(/\//g, '-')}-${locale}`}
          />
        </div>
      </section>

      {/* 6. Conversion & Formulaire court */}
      <section className="contact">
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
            <LeadForm
              pageSlug={canonicalPath}
              locale={locale}
              defaultCityOrCompany={
                copy.category === 'city' ? copy.areaServed : ''
              }
            />
          </div>
        </div>
      </section>
        </>
      )}
    </SiteLayout>
  );
}
