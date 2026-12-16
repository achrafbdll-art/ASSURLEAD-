import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  Globe,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { FaqAccordion } from './FaqAccordion';
import { LeadForm } from './LeadForm';
import { FibonacciWave3DCanvas } from '../visuals/FibonacciWave3DCanvas';
import { ZelligeTechCanvas } from '../visuals/ZelligeTechCanvas';
import {
  buildWhatsAppHref,
  getLocalizedPath,
  getOfferTiers,
  SITE_CONFIG,
  type Locale,
} from '../../config/site';
import { trackEvent } from '../../config/analytics';
import { HOME_CONTENT } from '../../data/homeContent';
import type { CasablancaPageCopy } from '../../data/casablancaPageContent';

interface CasablancaLandingSectionsProps {
  copy: CasablancaPageCopy;
  locale: Locale;
  canonicalPath: string;
}

function OfferTierIcon({ id }: { id: string }) {
  if (id === 'starter') return <Rocket size={24} aria-hidden="true" />;
  if (id === 'growth') return <TrendingUp size={24} aria-hidden="true" />;
  if (id === 'lead-engine') return <Flame size={24} aria-hidden="true" />;
  return <Award size={24} aria-hidden="true" />;
}

function SiteTypeIcon({ idx }: { idx: number }) {
  if (idx === 0) return <Globe size={22} aria-hidden="true" />;
  if (idx === 1) return <ShoppingBag size={22} aria-hidden="true" />;
  if (idx === 2) return <Layers size={22} aria-hidden="true" />;
  return <Target size={22} aria-hidden="true" />;
}

export function CasablancaLandingSections({
  copy,
  locale,
  canonicalPath,
}: CasablancaLandingSectionsProps) {
  const homeCopy = HOME_CONTENT[locale];
  const offerTiers = getOfferTiers(locale);
  const callPrefix =
    locale === 'ar' ? 'اتصل بنا' : locale === 'en' ? 'Call' : 'Appeler';

  return (
    <>
      {/* 1. Hero Casablanca */}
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

            <div className="hero-btns">
              <a href="#formulaire-audit" className="btn btn-primary">
                <Sparkles size={16} aria-hidden="true" />
                <span>{copy.heroCtaQuote}</span>
              </a>
              <a
                href={buildWhatsAppHref(copy.whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
                onClick={() =>
                  trackEvent('click_whatsapp', {
                    page: canonicalPath,
                    placement: 'casablanca_hero',
                  })
                }
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="btn btn-outline"
                onClick={() =>
                  trackEvent('click_tel', {
                    page: canonicalPath,
                    placement: 'casablanca_hero',
                  })
                }
              >
                <Phone size={15} aria-hidden="true" />
                <span>
                  {callPrefix} · <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 3 Piliers clés + Bannière Refonte */}
      <section className="difference-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">{copy.pillarsSectionBadge}</span>
            <h2 className="diff-title-single-line">
              <span className="nowrap-phrase">{copy.pillarsTitlePart1}</span>{' '}
              <span className="nowrap-phrase neon">
                {copy.pillarsTitlePart2Neon}
              </span>
            </h2>
          </div>

          <div className="alc-casa-three-grid">
            {copy.pillars.map((pillar) => (
              <article key={pillar.title} className="alc-casa-card">
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
                {pillar.ctaLabel && pillar.ctaHref && (
                  <a href={pillar.ctaHref} className="btn btn-outline btn-sm alc-casa-card-cta">
                    <span>{pillar.ctaLabel}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>
                )}
              </article>
            ))}
          </div>

          <div className="alc-casa-banner">
            <div className="alc-casa-banner-copy">
              <span className="badge">
                <RefreshCw size={14} aria-hidden="true" />
                <span>{copy.refonteBannerBadge}</span>
              </span>
              <h3>{copy.refonteBannerTitle}</h3>
              <p>{copy.refonteBannerBody}</p>
              <p className="alc-casa-banner-sub">{copy.refonteBannerSub}</p>
            </div>
            <div className="alc-casa-banner-actions">
              <a href="#formulaire-audit" className="btn btn-primary">
                <span>{copy.refonteBannerCta}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Un site web professionnel pour développer votre activité */}
      <section className="methode-section">
        <ZelligeTechCanvas subtle />
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">{copy.editorialBadge}</span>
            <h2>
              {copy.editorialTitlePart1}{' '}
              <span className="neon">{copy.editorialTitlePart2Neon}</span>
            </h2>
          </div>

          <div className="alc-casa-editorial-panel">
            {copy.editorialParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Quel type de site web créer pour votre activité ? */}
      <section className="difference-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">{copy.siteTypesBadge}</span>
            <h2>
              {copy.siteTypesTitlePart1}{' '}
              <span className="neon">{copy.siteTypesTitlePart2Neon}</span>
            </h2>
            <p>{copy.siteTypesIntro}</p>
          </div>

          <div className="alc-casa-two-grid">
            {copy.siteTypes.map((siteType, idx) => (
              <article key={siteType.title} className="alc-casa-type-card">
                <div className="alc-casa-type-head">
                  <div className="card-icon">
                    <SiteTypeIcon idx={idx} />
                  </div>
                  <div>
                    <span className="alc-casa-kicker">{siteType.badge}</span>
                    <h3>{siteType.title}</h3>
                  </div>
                </div>
                <p className="alc-casa-type-desc">{siteType.description}</p>
                <ul className="alc-casa-bullet-list">
                  {siteType.bullets.map((bullet) => (
                    <li key={bullet}>
                      <CheckCircle2 size={15} aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Formules claires AssurLead Communication */}
      <section id="formules-casablanca" className="offers">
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
                      placement: `casablanca_offer_${tier.id}`,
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

      {/* 6. Les 6 étapes de création de votre site web */}
      <section className="methode-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">{copy.stepsBadge}</span>
            <h2>
              {copy.stepsTitlePart1}{' '}
              <span className="neon">{copy.stepsTitlePart2Neon}</span>
            </h2>
            <p>{copy.stepsIntro}</p>
          </div>

          <div className="alc-casa-three-grid">
            {copy.steps.map((step) => (
              <div key={step.num} className="methode-step-card">
                <span className="methode-step-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Refonte de site web à Casablanca & Pourquoi refaire */}
      <section className="difference-section">
        <div className="container">
          <div className="alc-casa-refonte-grid">
            <div className="alc-casa-refonte-copy">
              <span className="badge">{copy.refonteBadge}</span>
              <h2>
                {copy.refonteTitlePart1}{' '}
                <span className="neon">{copy.refonteTitlePart2Neon}</span>
              </h2>
              {copy.refonteParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
              <Link
                to={getLocalizedPath('/realisations', locale)}
                className="btn btn-outline"
              >
                <span>{copy.refontePortfolioCta}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <aside className="alc-casa-reasons-box">
              <h3>{copy.refonteReasonsTitle}</h3>
              <ul className="alc-casa-bullet-list">
                {copy.refonteReasons.map((reason) => (
                  <li key={reason}>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* 8. Les fondations d'un site web professionnel */}
      <section className="methode-section">
        <ZelligeTechCanvas subtle />
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">{copy.foundationsBadge}</span>
            <h2>
              {copy.foundationsTitlePart1}{' '}
              <span className="neon">{copy.foundationsTitlePart2Neon}</span>
            </h2>
            <p>{copy.foundationsIntro}</p>
          </div>

          <div className="alc-casa-three-grid">
            {copy.foundations.map((item) => (
              <article key={item.title} className="alc-casa-card">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Casablanca & partout au Maroc + Expertises complémentaires */}
      <section className="difference-section">
        <div className="container">
          <div className="alc-casa-two-grid">
            <article className="alc-casa-card">
              <span className="badge">{copy.moroccoBadge}</span>
              <h2>
                {copy.moroccoTitlePart1}{' '}
                <span className="neon">{copy.moroccoTitlePart2Neon}</span>
              </h2>
              {copy.moroccoParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </article>

            <article className="alc-casa-card">
              <h3>{copy.marketTitle}</h3>
              {copy.marketParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </article>
          </div>

          <div className="alc-casa-complementary-wrap">
            <h3 className="alc-casa-complementary-title">
              {copy.complementaryTitle}
            </h3>
            <div className="alc-casa-three-grid">
              {copy.complementaryCards.map((card) => (
                <article key={card.title} className="alc-casa-card">
                  <h4>{card.title}</h4>
                  <p>{card.body}</p>
                  <Link
                    to={getLocalizedPath(card.frPath, locale)}
                    className="btn btn-outline btn-sm alc-casa-card-cta"
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. Questions fréquentes Casablanca (10 questions) */}
      <section className="faq-section">
        <ZelligeTechCanvas subtle />
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">{copy.faqBadge}</span>
            <h2>
              {copy.faqTitlePart1}{' '}
              <span className="neon">{copy.faqTitlePart2Neon}</span>
            </h2>
          </div>

          <FaqAccordion
            items={copy.faqItems}
            idPrefix={`landing-creation-site-web-casablanca-${locale}`}
          />
        </div>
      </section>

      {/* 11. Formulaire projet & Signature AssurLead Communication */}
      <section className="contact">
        <div className="contact-canvas" aria-hidden="true">
          <FibonacciWave3DCanvas subtle />
        </div>
        <div className="container">
          <div className="section-header text-center">
            <span className="badge">{copy.contactBadge}</span>
            <h2>{copy.contactTitle}</h2>
            <p>{copy.contactSub}</p>
          </div>
          <div className="alc-single-form-wrap">
            <LeadForm
              pageSlug={canonicalPath}
              locale={locale}
              defaultCityOrCompany="Casablanca"
            />
          </div>

          <div className="alc-casa-signature-bar">
            <p className="alc-casa-signature-tagline">{copy.signatureTagline}</p>
            <div className="alc-sibling-links">
              {copy.footerLinks.map((item) => (
                <Link
                  key={item.frPath + item.label}
                  to={getLocalizedPath(item.frPath, locale)}
                  className="alc-sibling-pill"
                >
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
