import { Fragment, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Building2,
  CheckCircle2,
  Compass,
  Flame,
  Gauge,
  HeartPulse,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Rocket,
  Scale,
  Shield,
  ShieldCheck,
  TrendingUp,
  Utensils,
  XCircle,
  Zap,
} from 'lucide-react';
import { SiteLayout } from '../components/layout/SiteLayout';
import { SeoHead } from '../components/seo/SeoHead';
import {
  buildFaqSchema,
  buildLocalBusinessSchema,
  buildOrganizationSchema,
  buildServiceSchema,
  buildWebSiteSchema,
} from '../components/seo/jsonLd';
import { FaqAccordion } from '../components/blocks/FaqAccordion';
import { LeadForm } from '../components/blocks/LeadForm';
import { ProofSlot } from '../components/blocks/ProofSlot';
import { ObsidianSpheresCanvas } from '../components/visuals/ObsidianSpheresCanvas';
import { ZelligeTechCanvas } from '../components/visuals/ZelligeTechCanvas';
import { MethodologyFlowDiagram } from '../components/visuals/MethodologyFlowDiagram';
import { GoogleCircleIcon } from '../components/common/GoogleCircleIcon';
import {
  buildWhatsAppHref,
  getLocalizedPath,
  getOfferTiers,
  SITE_CONFIG,
  type Locale,
} from '../config/site';
import { trackEvent } from '../config/analytics';
import {
  HOME_CONTENT,
  type ShowcaseCategory,
  type ShowcaseWorkItem,
  type TechStackCardItem,
} from '../data/homeContent';

import showcaseSechkiliImg from '../assets/images/showcase_sechkili_marrakech_1795736968376.jpg';
import showcaseElOmraniImg from '../assets/images/showcase_elomrani_casa_1795736969024.jpg';
import showcaseNordAirImg from '../assets/images/showcase_nordair_tanger_1795736970111.jpg';
import showcaseAnfaImg from '../assets/images/showcase_anfa_dental_1795736970533.jpg';

const SHOWCASE_IMAGES: Record<ShowcaseWorkItem['imageKey'], string> = {
  sechkili: showcaseSechkiliImg,
  elomrani: showcaseElOmraniImg,
  nordair: showcaseNordAirImg,
  anfa: showcaseAnfaImg,
};

interface HomePageProps {
  locale?: Locale;
}

function OfferTierIcon({ id }: { id: string }) {
  if (id === 'starter') return <Rocket size={24} aria-hidden="true" />;
  if (id === 'growth') return <TrendingUp size={24} aria-hidden="true" />;
  if (id === 'lead-engine') return <Flame size={24} aria-hidden="true" />;
  return <Award size={24} aria-hidden="true" />;
}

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

function SectorCardIcon({
  icon,
}: {
  icon: 'shield' | 'medical' | 'law' | 'realestate' | 'restaurant';
}) {
  if (icon === 'shield') return <Shield size={24} aria-hidden="true" />;
  if (icon === 'medical') return <HeartPulse size={24} aria-hidden="true" />;
  if (icon === 'law') return <Scale size={24} aria-hidden="true" />;
  if (icon === 'realestate') return <Building2 size={24} aria-hidden="true" />;
  return <Utensils size={24} aria-hidden="true" />;
}

function TechCardIcon({ icon }: { icon: TechStackCardItem['icon'] }) {
  if (icon === 'bolt') return <Zap size={20} aria-hidden="true" />;
  if (icon === 'map') return <MapPin size={20} aria-hidden="true" />;
  if (icon === 'whatsapp') return <MessageCircle size={20} aria-hidden="true" />;
  if (icon === 'canvas') return <Layers size={20} aria-hidden="true" />;
  if (icon === 'access') return <Accessibility size={20} aria-hidden="true" />;
  return <BarChart3 size={20} aria-hidden="true" />;
}

export function HomePage({ locale = 'fr' }: HomePageProps) {
  const c = HOME_CONTENT[locale];
  const offerTiers = getOfferTiers(locale);

  const [activeFilter, setActiveFilter] = useState<'all' | ShowcaseCategory>('all');
  const [carouselIndex, setCarouselIndex] = useState(0);
  const carouselViewportRef = useRef<HTMLDivElement | null>(null);

  const filteredWorks =
    activeFilter === 'all'
      ? c.techShowcase.works
      : c.techShowcase.works.filter((w) => w.categories.includes(activeFilter));

  const cardCount = c.techShowcase.cards.length;
  const scrollRafRef = useRef<number | null>(null);

  const handleCarouselScroll = () => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const viewport = carouselViewportRef.current;
      if (!viewport) return;
      const track = viewport.firstElementChild as HTMLElement | null;
      if (!track) return;
      const vpRect = viewport.getBoundingClientRect();
      const vpCenter = vpRect.left + vpRect.width * 0.5;
      let closestIdx = 0;
      let minDist = Number.POSITIVE_INFINITY;
      for (let i = 0; i < track.children.length; i++) {
        const card = track.children[i] as HTMLElement;
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.left + rect.width * 0.5;
        const dist = Math.abs(cardCenter - vpCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = i;
        }
      }
      setCarouselIndex((prev) => (prev === closestIdx ? prev : closestIdx));
    });
  };

  const scrollToCard = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(cardCount - 1, nextIdx));
    setCarouselIndex(clamped);
    const viewport = carouselViewportRef.current;
    if (!viewport) return;
    const track = viewport.firstElementChild as HTMLElement | null;
    const targetCard = track?.children[clamped] as HTMLElement | undefined;
    if (targetCard) {
      targetCard.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'start',
      });
    }
  };

  return (
    <SiteLayout
      locale={locale}
      pageSlug={c.pageSlug}
      whatsappText={c.hero.heroWhatsappMsg}
    >
      <SeoHead
        title={c.seo.title}
        description={c.seo.description}
        keywords={c.seo.keywords}
        canonicalPath={c.seo.canonicalPath}
        locale={locale}
        frPath="/"
        arPath="/ar"
        enPath="/en"
        schemas={[
          buildOrganizationSchema(),
          buildWebSiteSchema(),
          buildLocalBusinessSchema('Casablanca'),
          buildServiceSchema({
            name: c.seo.title.replace(/\s*\|\s*AssurLeadCom$/, ''),
            description: c.seo.description,
            urlPath: c.seo.canonicalPath,
            locale,
            areaServed: 'Casablanca',
            keywords: c.seo.keywords,
          }),
          buildFaqSchema(c.faq.items),
        ]}
      />

      {/* 1. Hero Section — Sombre #09090b + sphères noires denses */}
      <section id="accueil" className="hero alc-hero-static-bg">
        <div className="hero-canvas" aria-hidden="true">
          <ObsidianSpheresCanvas />
        </div>

        <div className="hero-shooting-stars" aria-hidden="true">
          <div className="shooting-star-track track-1">
            <div className="shooting-star-meteor" />
          </div>
          <div className="shooting-star-track track-2">
            <div className="shooting-star-meteor" />
          </div>
          <div className="shooting-star-track track-3">
            <div className="shooting-star-meteor" />
          </div>
          <div className="shooting-star-track track-4">
            <div className="shooting-star-meteor" />
          </div>
        </div>

        <div className="container bf-tape-hero-container">
          <a
            href="#offres"
            className="bf-tape-banner bf-tape-banner--hero"
            aria-label={c.blackFriday.aria}
          >
            <span className="bf-tape-surface" aria-hidden="true" />
            <span className="bf-tape-kicker">{c.blackFriday.kicker}</span>
            <span className="bf-tape-sep" aria-hidden="true">
              ·
            </span>
            <span className="bf-tape-offer">{c.blackFriday.offer}</span>
            <span className="bf-tape-cta">
              {c.blackFriday.cta} <ArrowRight size={13} aria-hidden="true" />
            </span>
          </a>
        </div>

        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-rubrique-card">
              <h1>
                <span className="hero-headline-single">{c.hero.h1Line1}</span>
                <br />
                <span className="hero-headline-single hero-headline-line2 neon">
                  {c.hero.h1Line2}
                </span>{' '}
                <span
                  className="morocco-flag-badge"
                  aria-label={c.hero.flagLabel}
                  title={c.hero.flagLabel}
                >
                  <svg
                    className="morocco-flag-svg"
                    viewBox="0 0 30 20"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <rect width="30" height="20" rx="3" fill="#C1272D" />
                    <path
                      d="M15,4.2 L18.53,14.85 L9.29,8.15 L20.71,8.15 L11.47,14.85 Z"
                      fill="none"
                      stroke="#00FF41"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="hero-paragraph-glow">
                {c.hero.paragraphBeforeMaroc}
                <Link
                  to={getLocalizedPath('/creation-site-web-maroc', locale)}
                  className="alc-inline-seo-link"
                >
                  {c.hero.marocLinkLabel}
                </Link>
                {c.hero.paragraphBeforeAudit}
                <strong>{c.hero.auditStrong}</strong>
                {c.hero.paragraphAfterAudit}
              </p>
            </div>

            <div className="hero-mechanism-strip">
              {c.hero.mechanismSteps.map((step, idx) => (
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
                href={buildWhatsAppHref(c.hero.heroWhatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                onClick={() =>
                  trackEvent('click_whatsapp', {
                    page: c.pageSlug,
                    placement: 'hero',
                  })
                }
              >
                <span>{c.hero.primaryCta}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="btn btn-outline"
                onClick={() =>
                  trackEvent('click_tel', {
                    page: c.pageSlug,
                    placement: 'hero',
                  })
                }
              >
                <Phone size={15} aria-hidden="true" />
                <span>
                  {c.hero.callPrefix} ·{' '}
                  <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
                </span>
              </a>
            </div>

            <div className="partners" aria-label={c.hero.partnersAria}>
              <span className="partners-label">{c.hero.partnersLabel}</span>
              <div className="marquee">
                <div className="marquee-content">
                  {[...c.hero.marqueeItems, ...c.hero.marqueeItems].map(
                    (item, idx) => (
                      <span key={`${item}-${idx}`}>{item}</span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stats Stripe Section — Bandeau indicateurs clés */}
      <section id="stats-stripe-section" className="stats-stripe">
        <ZelligeTechCanvas subtle />
        <div className="container stats-stripe-grid">
          {c.statsStripe.map((stat) => (
            <div key={stat.num} className="stripe-stat">
              <span className="stripe-num neon">{stat.num}</span>
              <span className="stripe-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Diagnostic Callout Section */}
      <section className="diagnostic-callout-section">
        <div className="container">
          <Link to={c.diagnosticCallout.to} className="diagnostic-callout-card">
            <div className="diagnostic-callout-left">
              <div className="diagnostic-callout-badge">
                <span className="diag-pulse-dot" aria-hidden="true" />
                <span>{c.diagnosticCallout.badge}</span>
              </div>
              <h3>{c.diagnosticCallout.title}</h3>
              <p>{c.diagnosticCallout.description}</p>
            </div>
            <div className="diagnostic-callout-action">
              <span className="btn-outline-danger">
                <span>{c.diagnosticCallout.cta}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 4. Comparatif Proposition Recommandée */}
      <section id="difference" className="difference-section">
        <div className="difference-photo-backdrop" aria-hidden="true">
          <img
            src="/assets/images/difference-bg.webp"
            alt={c.difference.imgAlt}
            className="difference-bg-img"
            width={1600}
            height={1200}
            loading="lazy"
            decoding="async"
          />
          <div className="difference-bg-overlay" />
          <div className="difference-grid-glow" />
        </div>

        <div className="container difference-container">
          <div className="section-header text-center">
            <span className="badge">{c.difference.badge}</span>
            <h2 className="diff-title-single-line">
              <span className="nowrap-phrase">{c.difference.titlePart1}</span>{' '}
              <span className="nowrap-phrase">
                {c.difference.titleVs}{' '}
                <span className="neon">{c.difference.titlePart2}</span>
              </span>
            </h2>
            <p className="diff-sub-aligned">
              <span className="diff-sub-phrase">{c.difference.subPart1}</span>{' '}
              <span className="diff-sub-phrase">{c.difference.subPart2}</span>
            </p>
          </div>

          <div className="diff-table-wrapper">
            <table className="diff-table">
              <thead>
                <tr>
                  <th className="col-feature">{c.difference.colFeature}</th>
                  <th className="col-classic">
                    <XCircle
                      size={13}
                      className="alc-th-icon"
                      aria-hidden="true"
                    />
                    {c.difference.colClassic}
                  </th>
                  <th className="col-assurlead">
                    <CheckCircle2
                      size={13}
                      className="alc-th-icon"
                      aria-hidden="true"
                    />
                    {c.difference.colAssurlead}
                  </th>
                </tr>
              </thead>
              <tbody>
                {c.difference.rows.map((row) => (
                  <tr key={row.feature}>
                    <td className="cell-feature">{row.feature}</td>
                    <td className="cell-classic">{row.classic}</td>
                    <td className="cell-assurlead">
                      <strong>{row.assurleadStrong}</strong>
                      {row.assurleadRest}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="diff-table-hint">{c.difference.mobileHint}</div>
        </div>
      </section>

      {/* 5. Déploiement Pragmatique en 4 Étapes */}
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
            <span className="badge">{c.methode.badge}</span>
            <h2 className="methode-title-aligned">
              <span className="nowrap-phrase">{c.methode.titlePart1}</span>{' '}
              <span className="nowrap-phrase neon">{c.methode.titlePart2}</span>
            </h2>
            <p>{c.methode.subtitle}</p>
          </div>

          <MethodologyFlowDiagram locale={locale} />

          <div className="methode-grid-4">
            {c.methode.steps.map((step) => (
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

      {/* 6. Technologies Déployées & Dispositifs Terrain */}
      <section id="tech-showcase" className="me-tech-section">
        <div className="container">
          <div className="me-tech-header">
            <div className="me-tech-header-left">
              <span className="badge">{c.techShowcase.badge}</span>
              <h2>
                {c.techShowcase.titlePart1}{' '}
                <span className="neon">{c.techShowcase.titlePart2Neon}</span>
              </h2>
            </div>
            <p className="me-tech-lead">{c.techShowcase.lead}</p>
          </div>

          <div
            className="me-filter-bar"
            role="tablist"
            aria-label={c.techShowcase.filterAria}
          >
            {c.techShowcase.filters.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`me-filter-btn${isSelected ? ' active' : ''}`}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="me-work-list">
            {filteredWorks.map((work) => (
              <Link key={work.id} to={work.to} className="me-work-row">
                <div className="me-work-index">{work.index}</div>
                <div className="me-work-main">
                  <div className="me-work-meta">
                    <span>{work.meta}</span>
                  </div>
                  <h3 className="me-work-title">{work.title}</h3>
                </div>
                <div className="me-work-metric">{work.metric}</div>
                <div className="me-work-thumb">
                  <img
                    src={SHOWCASE_IMAGES[work.imageKey]}
                    alt={work.imageAlt}
                    width={160}
                    height={100}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <span className="me-work-arrow" aria-hidden="true">
                  <ArrowUpRight size={17} />
                </span>
              </Link>
            ))}
          </div>

          <div className="me-swiper-section">
            <div className="me-swiper-top">
              <div className="me-swiper-label">
                <span className="me-swiper-kicker">
                  {c.techShowcase.stackKicker}
                </span>
                <h3>{c.techShowcase.stackTitle}</h3>
              </div>
              <div className="me-swiper-controls">
                <Link
                  to={c.techShowcase.stackAllTo}
                  className="btn btn-outline btn-sm alc-stack-all-btn"
                >
                  {c.techShowcase.stackAllLabel}
                </Link>
                <button
                  type="button"
                  className="me-swiper-btn"
                  aria-label={c.techShowcase.prevLabel}
                  disabled={carouselIndex <= 0}
                  onClick={() => scrollToCard(carouselIndex - 1)}
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="me-swiper-btn"
                  aria-label={c.techShowcase.nextLabel}
                  disabled={carouselIndex >= cardCount - 1}
                  onClick={() => scrollToCard(carouselIndex + 1)}
                >
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              className="me-swiper-viewport alc-swiper-scroll"
              ref={carouselViewportRef}
              tabIndex={0}
              aria-label={c.techShowcase.carouselAria}
              onScroll={handleCarouselScroll}
            >
              <div className="me-swiper-track">
                {c.techShowcase.cards.map((card) => (
                  <Link
                    key={card.num}
                    to={card.to}
                    className="me-tech-card alc-tech-card-link"
                  >
                    <div className="me-tech-card-head">
                      <span className="me-tech-num">{card.num}</span>
                      <TechCardIcon icon={card.icon} />
                    </div>
                    <h4>{card.title}</h4>
                    <p>{card.description}</p>
                    <span className="alc-tech-card-cta">
                      <span>{c.techShowcase.cardCta}</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div
              className="me-swiper-dots"
              aria-label={c.techShowcase.dotsAria}
            >
              {c.techShowcase.cards.map((card, idx) => (
                <button
                  key={card.num}
                  type="button"
                  aria-label={card.title}
                  aria-current={carouselIndex === idx ? 'true' : undefined}
                  className={`me-swiper-dot${carouselIndex === idx ? ' is-active' : ''}`}
                  onClick={() => scrollToCard(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Offres & Tarifs */}
      <section id="offres" className="offers">
        <ZelligeTechCanvas />
        <div className="container">
          <div className="section-header text-center">
            <h2 className="offers-title-aligned">
              <span className="nowrap-phrase">{c.offers.titlePart1}</span>{' '}
              <span className="nowrap-phrase neon">{c.offers.titlePart2}</span>
            </h2>
          </div>

          <div className="bf-tape-offers-wrap">
            <a
              href={buildWhatsAppHref(c.blackFriday.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="bf-tape-banner bf-tape-banner--offers"
              aria-label={c.blackFriday.aria}
              onClick={() =>
                trackEvent('click_whatsapp', {
                  page: c.pageSlug,
                  placement: 'blackfriday',
                })
              }
            >
              <span className="bf-tape-surface" aria-hidden="true" />
              <span className="bf-tape-kicker">{c.blackFriday.kicker}</span>
              <span className="bf-tape-sep" aria-hidden="true">
                ·
              </span>
              <span className="bf-tape-offer">{c.blackFriday.offer}</span>
              <span className="bf-tape-cta">
                {c.blackFriday.cta} <ArrowRight size={13} aria-hidden="true" />
              </span>
            </a>
          </div>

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
                      page: c.pageSlug,
                      placement: `offer_${tier.id}`,
                    })
                  }
                >
                  {c.offers.chooseLabel} {tier.name}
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
                {c.offers.maintenanceTitlePrefix}{' '}
                <span className="neon">{c.offers.maintenanceRange}</span>
              </h4>
              <p>{c.offers.maintenanceBody}</p>
            </div>
            <Link
              to={getLocalizedPath('/prix-creation-site-web-maroc', locale)}
              className="btn btn-outline btn-sm"
            >
              {c.offers.quoteCta}
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Secteurs & Étude de cas */}
      <section id="secteurs" className="sectors-section">
        <div className="sectors-viscous-canvas" aria-hidden="true">
          <ObsidianSpheresCanvas subtle />
        </div>

        <div className="sage-arcs-bg sage-arcs-sectors" aria-hidden="true">
          <svg
            className="sage-arcs-svg"
            viewBox="0 0 600 600"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="600" cy="260" r="100" stroke="#00FF41" strokeWidth="26" strokeOpacity="0.9" />
            <circle cx="600" cy="260" r="165" stroke="#00FF41" strokeWidth="26" strokeOpacity="0.9" />
            <circle cx="600" cy="260" r="230" stroke="#00FF41" strokeWidth="26" strokeOpacity="0.9" />
            <circle cx="600" cy="260" r="295" stroke="#00FF41" strokeWidth="26" strokeOpacity="0.9" />
            <circle cx="600" cy="260" r="360" stroke="#00FF41" strokeWidth="26" strokeOpacity="0.9" />
            <circle cx="600" cy="260" r="425" stroke="#00FF41" strokeWidth="26" strokeOpacity="0.9" />
          </svg>
        </div>

        <div className="container">
          <div className="sage-poster-header">
            <span className="badge">{c.sectors.badge}</span>
            <div className="sage-top-line">{c.sectors.topLine}</div>
            <h2 className="sage-giant-title">
              {c.sectors.giantLine1}
              <br />
              <span className="sage-neon-text">{c.sectors.giantLine2Neon}</span>
            </h2>
            <div className="sage-bottom-line">{c.sectors.bottomLine}</div>
            <div className="sage-btn-wrapper">
              <Link
                to={getLocalizedPath('/contact', locale)}
                className="sage-pill-btn"
              >
                <span>{c.sectors.ctaLabel}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="sectors-grid alc-sectors-grid-5">
            {c.sectors.cards.map((card) => (
              <Link key={card.to} to={card.to} className="sector-card alc-sector-link">
                <div className="sector-icon">
                  <SectorCardIcon icon={card.icon} />
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </Link>
            ))}
          </div>

          <ProofSlot
            locale={locale}
            title={c.sectors.proofTitle}
            placeholderLabel={c.sectors.proofPlaceholder}
            hint={c.sectors.proofHint}
          />
        </div>
      </section>

      {/* 9. FAQ */}
      <section id="faq" className="faq-section">
        <ZelligeTechCanvas subtle />
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">{c.faq.badge}</span>
            <h2>
              {c.faq.titlePart1}{' '}
              <span className="neon">{c.faq.titlePart2Neon}</span>
            </h2>
          </div>

          <FaqAccordion items={c.faq.items} idPrefix={`home-faq-${locale}`} />
        </div>
      </section>

      {/* 10. Contact & Audit Gratuit */}
      <section id="contact" className="contact">
        <div className="contact-canvas" aria-hidden="true">
          <ObsidianSpheresCanvas />
        </div>

        <div className="sage-arcs-bg sage-arcs-contact" aria-hidden="true">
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
          <div className="sage-zone-layout">
            <div className="sage-poster-header sage-poster-left">
              <span className="badge">{c.contact.badge}</span>
              <div className="sage-top-line">{c.contact.topLine}</div>
              <h2 className="sage-giant-title">
                <span className="sage-neon-text">{c.contact.giantTitleNeon}</span>
              </h2>
              <div className="sage-bottom-line">{c.contact.bottomLine}</div>

              <div className="city-interactive-prompt">
                <MessageCircle size={15} color="#00FF41" aria-hidden="true" />
                <span>
                  {c.contact.cityPrompt} {c.contact.casaInlinePrefix}
                  <Link
                    to={getLocalizedPath('/creation-site-web-casablanca', locale)}
                    className="alc-inline-seo-link"
                  >
                    {c.contact.casaInlineLabel}
                  </Link>
                  .
                </span>
              </div>

              <div className="sage-btn-wrapper">
                <a href="#formulaire-audit" className="sage-pill-btn">
                  {c.contact.anchorCta}
                </a>
              </div>
            </div>

            <div
              className="moroccan-cities-cluster-wrapper"
              aria-label={c.contact.citiesAria}
            >
              <div className="moroccan-cities-cluster">
                {c.contact.cities.map((city) =>
                  city.to ? (
                    <Link
                      key={city.name}
                      to={city.to}
                      className={`city-sticker ${city.cls}`}
                    >
                      {city.name}
                    </Link>
                  ) : (
                    <a
                      key={city.name}
                      href={buildWhatsAppHref(
                        c.contact.cityWhatsappTemplate(city.name)
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`city-sticker ${city.cls}`}
                      onClick={() =>
                        trackEvent('click_whatsapp', {
                          page: c.pageSlug,
                          placement: `sticker_${city.name.toLowerCase()}`,
                        })
                      }
                    >
                      {city.name}
                    </a>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-exclusivity-card">
                <div className="exclusivity-header">
                  <ShieldCheck
                    size={18}
                    className="exclusivity-icon"
                    aria-hidden="true"
                  />
                  <span className="exclusivity-title">
                    {c.contact.exclusivityTitle}
                  </span>
                </div>
                <p className="exclusivity-text">{c.contact.exclusivityBody}</p>
              </div>

              <div className="contact-methods">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="contact-method-card"
                >
                  <div className="method-icon">
                    <Mail size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="method-label">{c.contact.emailLabel}</span>
                    <span className="method-val" dir="ltr">
                      {SITE_CONFIG.email}
                    </span>
                  </div>
                </a>

                <a
                  href={buildWhatsAppHref(c.hero.heroWhatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-method-card"
                  onClick={() =>
                    trackEvent('click_whatsapp', {
                      page: c.pageSlug,
                      placement: 'contact_card',
                    })
                  }
                >
                  <div className="method-icon whatsapp-icon">
                    <MessageCircle size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="method-label">
                      {c.contact.whatsappLabel}
                    </span>
                    <span className="method-val" dir="ltr">
                      {SITE_CONFIG.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.phoneHref}
                  className="contact-method-card"
                  onClick={() =>
                    trackEvent('click_tel', {
                      page: c.pageSlug,
                      placement: 'contact_card',
                    })
                  }
                >
                  <div className="method-icon">
                    <Phone size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="method-label">{c.contact.phoneLabel}</span>
                    <span className="method-val" dir="ltr">
                      {SITE_CONFIG.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-method-card"
                >
                  <div className="method-icon alc-google-method-icon">
                    <GoogleCircleIcon size={18} />
                  </div>
                  <div>
                    <span className="method-label">{c.contact.addressLabel}</span>
                    <span className="method-val">{c.contact.addressValue}</span>
                  </div>
                </a>
              </div>
            </div>

            <LeadForm pageSlug={c.pageSlug} locale={locale} />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
