import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Accessibility,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Compass,
  Gauge,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Zap,
} from 'lucide-react';
import { SiteLayout } from '../components/layout/SiteLayout';
import { SeoHead } from '../components/seo/SeoHead';
import { buildItemListSchema, buildOrganizationSchema } from '../components/seo/jsonLd';
import { LeadForm } from '../components/blocks/LeadForm';
import {
  Expertise3DIcon,
  type Expertise3DDomainKey,
} from '../components/common/Expertise3DIcon';
import { FibonacciWave3DCanvas } from '../components/visuals/FibonacciWave3DCanvas';
import { ZelligeTechCanvas } from '../components/visuals/ZelligeTechCanvas';
import { MethodologyFlowDiagram } from '../components/visuals/MethodologyFlowDiagram';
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
  type ExpertisePageCopy,
} from '../data/expertiseContent';
import { EXPERTISE_CATALOG } from '../data/expertiseCatalog';
import { HOME_CONTENT } from '../data/homeContent';

interface ExpertiseIndexPageProps {
  locale?: Locale;
}

type DomainFilter = 'all' | Expertise3DDomainKey;

function MethodStepIcon({
  icon,
}: {
  icon: 'compass' | 'gauge' | 'mappin' | 'check';
}) {
  if (icon === 'compass') return <Compass size={13} aria-hidden="true" />;
  if (icon === 'gauge') return <Gauge size={13} aria-hidden="true" />;
  if (icon === 'mappin') return <MapPin size={13} aria-hidden="true" />;
  return <CheckCircle2 size={13} aria-hidden="true" />;
}

function CardIcon({ icon }: { icon: ExpertisePageCopy['icon'] }) {
  if (icon === 'bolt') return <Zap size={20} aria-hidden="true" />;
  if (icon === 'map') return <MapPin size={20} aria-hidden="true" />;
  if (icon === 'whatsapp') return <MessageCircle size={20} aria-hidden="true" />;
  if (icon === 'canvas') return <Layers size={20} aria-hidden="true" />;
  if (icon === 'access') return <Accessibility size={20} aria-hidden="true" />;
  return <BarChart3 size={20} aria-hidden="true" />;
}

export function ExpertiseIndexPage({ locale = 'fr' }: ExpertiseIndexPageProps) {
  const c = EXPERTISE_INDEX_COPY[locale];
  const catalog = EXPERTISE_CATALOG[locale];
  const methode = HOME_CONTENT[locale].methode;
  const homePath = getLocalizedPath('/', locale);
  const canonicalPath = getLocalizedPath('/expertise', locale);

  const [activeDomain, setActiveDomain] = useState<DomainFilter>('all');
  const [selectedGoal, setSelectedGoal] = useState('');

  const breadcrumbs = [
    { label: c.breadcrumbHome, to: homePath },
    { label: c.breadcrumbExpertise },
  ];

  const visibleDomains =
    activeDomain === 'all'
      ? catalog.domains
      : catalog.domains.filter((domain) => domain.id === activeDomain);

  const handleRequestSpecialty = (label: string, trackingId: string) => {
    const formattedGoal =
      locale === 'ar'
        ? `طلب تدقيق وعرض سعر بخصوص: ${label}`
        : locale === 'en'
          ? `Audit & quote request for: ${label}`
          : `Demande d’audit & devis : ${label}`;

    setSelectedGoal(formattedGoal);
    trackEvent('select_expertise_specialty', {
      page: canonicalPath,
      specialty: trackingId,
    });

    const target = document.getElementById('formulaire-audit');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => {
        const nameInput = document.getElementById('alc-name');
        if (nameInput instanceof HTMLElement) {
          nameInput.focus({ preventScroll: true });
        }
      }, 360);
    }
  };

  return (
    <SiteLayout
      locale={locale}
      pageSlug={canonicalPath}
      whatsappText={c.whatsappMsg}
      breadcrumbs={breadcrumbs}
    >
      <SeoHead
        title={c.seo.title}
        description={c.seo.description}
        keywords={c.seo.keywords}
        pageType="CollectionPage"
        canonicalPath={canonicalPath}
        locale={locale}
        frPath="/expertise"
        arPath="/ar/expertise"
        enPath="/en/expertise"
        breadcrumbs={breadcrumbs}
        schemas={[
          buildOrganizationSchema(),
          buildItemListSchema({
            urlPath: canonicalPath,
            name: c.seo.title,
            items: EXPERTISE_SLUG_ORDER.map((s) => ({
              name: EXPERTISE_PAGES[locale][s].breadcrumbLabel,
              urlPath: getLocalizedPath(EXPERTISE_PAGES[locale][s].frPath, locale),
            })),
          }),
        ]}
      />

      {/* 1. Hero Expertise 360° */}
      <section className="hero alc-hero-static-bg alc-subpage-hero">
        <div className="hero-canvas" aria-hidden="true">
          <FibonacciWave3DCanvas subtle />
        </div>

        <div className="container hero-grid">
          <div className="hero-content">
            <span className="badge alc-subpage-badge">{c.heroBadge}</span>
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
                href={buildWhatsAppHref(c.whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                onClick={() =>
                  trackEvent('click_whatsapp', {
                    page: canonicalPath,
                    placement: 'expertise_index_hero',
                  })
                }
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>{c.primaryCta}</span>
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="btn btn-outline"
                onClick={() =>
                  trackEvent('click_tel', {
                    page: canonicalPath,
                    placement: 'expertise_index_hero',
                  })
                }
              >
                <Phone size={15} aria-hidden="true" />
                <span>
                  {c.callPrefix} ·{' '}
                  <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Catalogue Complet 6 Pôles & 26 Spécialités avec Design & Icônes 3D */}
      <section className="methode-section alc-exp-catalog-section">
        <ZelligeTechCanvas subtle />
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">{catalog.sectionKicker}</span>
            <h2 className="methode-title-aligned">
              <span className="nowrap-phrase">{catalog.sectionTitlePart1}</span>{' '}
              <span className="nowrap-phrase neon">{catalog.sectionTitleHighlight}</span>
            </h2>
            <p>{catalog.sectionSubtitle}</p>
          </div>

          {/* Barre interactive de filtrage par pôle métier */}
          <div
            className="me-filter-bar alc-exp-filter-bar"
            role="tablist"
            aria-label={catalog.sectionKicker}
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeDomain === 'all'}
              className={`me-filter-btn${activeDomain === 'all' ? ' active' : ''}`}
              onClick={() => setActiveDomain('all')}
            >
              {catalog.allTabLabel}
            </button>
            {catalog.domains.map((domain) => (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={activeDomain === domain.id}
                className={`me-filter-btn${activeDomain === domain.id ? ' active' : ''}`}
                onClick={() => setActiveDomain(domain.id)}
              >
                {domain.title}
              </button>
            ))}
          </div>

          {/* 6 Pôles d'Expertise structurés en blocs 3D */}
          <div className="alc-exp-domains-stack">
            {visibleDomains.map((domain) => (
              <article
                key={domain.id}
                id={`pole-${domain.id}`}
                className={`alc-exp-domain-block alc-exp-domain-block--${domain.id}`}
              >
                <div className="alc-exp-domain-head">
                  <div className="alc-exp-domain-identity">
                    <Expertise3DIcon kind={domain.id} size="lg" />
                    <div className="alc-exp-domain-copy">
                      <span className="alc-exp-domain-meta">
                        <span className="alc-exp-domain-num">{domain.num}.</span>{' '}
                        <span>{domain.kicker}</span>{' '}
                        <span aria-hidden="true">·</span>{' '}
                        <span className="alc-exp-domain-count">
                          {domain.items.length} {catalog.specialtyCountWord}
                        </span>
                      </span>
                      <h2>{domain.title}</h2>
                      <p>{domain.summary}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn btn-outline btn-sm alc-exp-domain-cta"
                    onClick={() =>
                      handleRequestSpecialty(domain.title, `domain-${domain.id}`)
                    }
                  >
                    <span>{catalog.requestDomainCta}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>

                <div className="alc-3d-specialty-grid">
                  {domain.items.map((spec) => (
                    <div
                      key={spec.id}
                      className={`alc-3d-specialty-card alc-3d-specialty-card--${domain.id}`}
                    >
                      <div className="alc-3d-card-top">
                        <Expertise3DIcon kind={spec.id} size="sm" />
                        <div className="alc-3d-card-title-wrap">
                          <h3>{spec.title}</h3>
                          <span className="alc-3d-card-deliverable">
                            {spec.deliverable}
                          </span>
                        </div>
                      </div>

                      <p className="alc-3d-card-desc">{spec.explanation}</p>

                      <button
                        type="button"
                        className="alc-3d-card-action"
                        onClick={() =>
                          handleRequestSpecialty(
                            `${domain.title} — ${spec.title}`,
                            spec.id
                          )
                        }
                      >
                        <Send size={13} aria-hidden="true" />
                        <span>{catalog.requestSpecialtyCta}</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Socle Technique : Les 6 Fiches d'Ingénierie Détaillées */}
      <section className="difference-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">{catalog.stackSectionKicker}</span>
            <h2>{catalog.stackSectionTitle}</h2>
            <p>{catalog.stackSectionSubtitle}</p>
          </div>

          <div className="alc-expertise-grid-6">
            {EXPERTISE_SLUG_ORDER.map((slug) => {
              const item = EXPERTISE_PAGES[locale][slug];
              return (
                <Link
                  key={slug}
                  to={getLocalizedPath(item.frPath, locale)}
                  className="me-tech-card alc-tech-card-link"
                >
                  <div className="me-tech-card-head">
                    <span className="me-tech-num">{item.num}</span>
                    <CardIcon icon={item.icon} />
                  </div>
                  <h3>{item.breadcrumbLabel}</h3>
                  <p>{item.seo.description}</p>
                  <span className="alc-tech-card-cta">
                    <span>{c.cardExploreLabel}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="alc-siblings-panel">
            <h3>{c.relatedHeading}</h3>
            <div className="alc-sibling-links">
              <Link
                to={getLocalizedPath('/creation-site-web-casablanca', locale)}
                className="btn btn-outline btn-sm"
              >
                {c.relatedCasablancaLabel}
              </Link>
              <Link
                to={getLocalizedPath('/creation-site-web-maroc', locale)}
                className="btn btn-outline btn-sm"
              >
                {c.relatedMoroccoLabel}
              </Link>
              <Link
                to={getLocalizedPath('/prix-creation-site-web-maroc', locale)}
                className="btn btn-outline btn-sm"
              >
                {c.relatedPricingLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Déploiement Pragmatique en 4 Étapes + Diagramme Dynamique */}
      <section id="methode" className="methode-section">
        <div className="sage-arcs-bg sage-arcs-methode" aria-hidden="true">
          <svg
            className="sage-arcs-svg"
            viewBox="0 0 600 600"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="0" cy="260" r="100" stroke="#00FF41" strokeWidth="26" strokeOpacity="0.9" />
            <circle cx="0" cy="260" r="165" stroke="#00FF41" strokeWidth="26" strokeOpacity="0.9" />
            <circle cx="0" cy="260" r="230" stroke="#00FF41" strokeWidth="26" strokeOpacity="0.9" />
            <circle cx="0" cy="260" r="295" stroke="#00FF41" strokeWidth="26" strokeOpacity="0.9" />
            <circle cx="0" cy="260" r="360" stroke="#00FF41" strokeWidth="26" strokeOpacity="0.9" />
            <circle cx="0" cy="260" r="425" stroke="#00FF41" strokeWidth="26" strokeOpacity="0.9" />
          </svg>
        </div>

        <div className="container">
          <div className="section-header text-center">
            <span className="badge">{methode.badge}</span>
            <h2 className="methode-title-aligned">
              <span className="nowrap-phrase">{methode.titlePart1}</span>{' '}
              <span className="nowrap-phrase neon">{methode.titlePart2}</span>
            </h2>
            <p>{methode.subtitle}</p>
          </div>

          <MethodologyFlowDiagram locale={locale} />

          <div className="methode-grid-4">
            {methode.steps.map((step) => (
              <div key={step.num} className="methode-step-card">
                <span className="methode-step-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <div className="step-tag">
                  <MethodStepIcon icon={step.icon} /> {step.tag}
                </div>
                <Link to={step.linkTo} className="pillar-dedicated-link">
                  {step.linkLabel} <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Conversion Directe vers achrafbdll@gmail.com */}
      <section className="contact">
        <div className="contact-canvas" aria-hidden="true">
          <FibonacciWave3DCanvas subtle />
        </div>
        <div className="container">
          <div className="section-header text-center">
            <h2>{c.contactHeading}</h2>
            <p>{c.contactSub}</p>
          </div>
          <div className="alc-single-form-wrap">
            <LeadForm
              pageSlug={canonicalPath}
              locale={locale}
              defaultGoal={selectedGoal}
            />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
