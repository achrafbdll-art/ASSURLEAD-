import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { SiteLayout } from '../components/layout/SiteLayout';
import { SeoHead } from '../components/seo/SeoHead';
import {
  buildBlogSchema,
  buildFaqSchema,
  buildLocalBusinessSchema,
  buildOrganizationSchema,
} from '../components/seo/jsonLd';
import { FaqAccordion } from '../components/blocks/FaqAccordion';
import { LeadForm } from '../components/blocks/LeadForm';
import { GoogleCircleIcon } from '../components/common/GoogleCircleIcon';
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
import { CITY_FOOTER_LINKS, getRouteMetaLocalized } from '../data/routesMeta';
import {
  ABOUT_COPY,
  BLOG_COPY,
  CONTACT_PAGE_COPY,
} from '../data/editorialPagesContent';
import type { RouteMetaEntry } from '../types/seo';

interface AgencyHubPageProps {
  mode: 'blog' | 'about' | 'contact';
  meta: RouteMetaEntry;
  locale?: Locale;
}

const LABELS = {
  fr: {
    home: 'Accueil',
    auditBtn: 'Audit gratuit sous 48 h ouvrées',
    callPrefix: 'Appeler',
    contactBadge: 'AUDIT GRATUIT SOUS 48 H OUVRÉES',
    contactTitle: 'Demander votre audit gratuit',
    contactSub:
      'Recevez votre diagnostic sous 48 h ouvrées ou lancez votre projet livré en 10 à 14 jours ouvrés.',
    faqBadge: 'QUESTIONS FRÉQUENTES',
    faqTitle1: 'Vos questions sur',
    faqTitle2: 'l’audit gratuit',
    keyPoints: 'Points clés à retenir',
  },
  ar: {
    home: 'الرئيسية',
    auditBtn: 'تدقيق مجاني خلال 48 ساعة عمل',
    callPrefix: 'اتصل بنا',
    contactBadge: 'تدقيق مجاني خلال 48 ساعة عمل',
    contactTitle: 'اطلب تدقيقك المجاني الآن',
    contactSub:
      'احصل على تشخيص خلال 48 ساعة عمل أو ابدأ تنفيذ موقعك خلال 10 إلى 14 يوم عمل.',
    faqBadge: 'الأسئلة الشائعة',
    faqTitle1: 'إجابات حول',
    faqTitle2: 'التدقيق المجاني',
    keyPoints: 'أهم النقاط العملية',
  },
  en: {
    home: 'Home',
    auditBtn: 'Free audit within 48 business hours',
    callPrefix: 'Call',
    contactBadge: 'FREE AUDIT WITHIN 48 BUSINESS HOURS',
    contactTitle: 'Request your free 48h audit',
    contactSub:
      'Receive your diagnostic within 48 business hours or launch in 10 to 14 business days.',
    faqBadge: 'FREQUENTLY ASKED QUESTIONS',
    faqTitle1: 'Questions about',
    faqTitle2: 'your free audit',
    keyPoints: 'Key Takeaways',
  },
} as const;

export function AgencyHubPage({
  mode,
  meta,
  locale = 'fr',
}: AgencyHubPageProps) {
  const localizedMeta = getRouteMetaLocalized(meta, locale);
  const ui = LABELS[locale];
  const homePath = getLocalizedPath('/', locale);
  const canonicalPath = localizedMeta.path;

  const [blogFilter, setBlogFilter] = useState<'all' | 'pricing' | 'seo' | 'whatsapp'>('all');
  const [expandedId, setExpandedId] = useState<string>('cout-site-web-maroc');

  if (mode === 'blog') {
    const c = BLOG_COPY[locale];
    const breadcrumbs = [{ label: ui.home, to: homePath }, { label: c.crumb }];
    const visibleArticles =
      blogFilter === 'all'
        ? c.articles
        : c.articles.filter((a) => a.category === blogFilter);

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
          pageType="Blog"
          canonicalPath={canonicalPath}
          locale={locale}
          frPath={meta.path}
          arPath={meta.arPath}
          enPath={meta.enPath}
          breadcrumbs={breadcrumbs}
          schemas={[
            buildOrganizationSchema(),
            buildBlogSchema({
              urlPath: canonicalPath,
              name: localizedMeta.title,
              description: localizedMeta.description,
              locale,
              posts: c.articles.map((a) => ({
                id: a.id,
                title: a.title,
                excerpt: a.excerpt,
              })),
            }),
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
                      placement: 'about_hero',
                    })
                  }
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>{ui.auditBtn}</span>
                </a>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="btn btn-outline"
                  onClick={() =>
                    trackEvent('click_tel', {
                      page: canonicalPath,
                      placement: 'about_hero',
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
                  aria-selected={blogFilter === f.id}
                  className={`me-filter-btn${blogFilter === f.id ? ' is-active' : ''}`}
                  onClick={() => setBlogFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="alc-blog-list">
              {visibleArticles.map((article) => {
                const isOpen = expandedId === article.id;
                return (
                  <article key={article.id} className="alc-blog-card">
                    <div className="alc-blog-meta">
                      <span>{article.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.updatedLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h2>{article.title}</h2>
                    <p className="alc-blog-excerpt">{article.excerpt}</p>

                    {isOpen && (
                      <div className="alc-blog-body">
                        {article.paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                        <div className="alc-blog-takeaways">
                          <h3>{ui.keyPoints}</h3>
                          <ul>
                            {article.takeaways.map((tip) => (
                              <li key={tip}>
                                <CheckCircle2 size={14} aria-hidden="true" />
                                <span>{tip}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    <div className="alc-blog-actions">
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setExpandedId(isOpen ? '' : article.id)
                        }
                      >
                        {isOpen ? c.closeBtn : c.readBtn}
                      </button>
                      <Link
                        to={getLocalizedPath(article.relatedPath, locale)}
                        className="alc-inline-seo-link"
                      >
                        {article.relatedLabel}{' '}
                        <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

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
              <LeadForm pageSlug={canonicalPath} locale={locale} />
            </div>
          </div>
        </section>
      </SiteLayout>
    );
  }

  if (mode === 'about') {
    const c = ABOUT_COPY[locale];
    const breadcrumbs = [{ label: ui.home, to: homePath }, { label: c.crumb }];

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
          pageType="AboutPage"
          canonicalPath={canonicalPath}
          locale={locale}
          frPath={meta.path}
          arPath={meta.arPath}
          enPath={meta.enPath}
          breadcrumbs={breadcrumbs}
          schemas={[buildOrganizationSchema(), buildLocalBusinessSchema('Casablanca')]}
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
                      placement: 'blog_hero',
                    })
                  }
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>{ui.auditBtn}</span>
                </a>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="btn btn-outline"
                  onClick={() =>
                    trackEvent('click_tel', {
                      page: canonicalPath,
                      placement: 'blog_hero',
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
            <MethodologyFlowDiagram locale={locale} />
            <div className="methode-grid-4">
              {c.pillars.map((pillar) => (
                <div key={pillar.num} className="methode-step-card">
                  <span className="methode-step-num">{pillar.num}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.body}</p>
                  <div className="step-tag">
                    <CheckCircle2 size={13} aria-hidden="true" /> {pillar.tag}
                  </div>
                </div>
              ))}
            </div>

            <div className="alc-siblings-panel">
              <h3>{c.commitmentsTitle}</h3>
              <div className="alc-comparison-grid">
                {c.commitments.map((item) => (
                  <div key={item.title} className="alc-comparison-card">
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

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
              <LeadForm pageSlug={canonicalPath} locale={locale} />
            </div>
          </div>
        </section>
      </SiteLayout>
    );
  }

  // mode === 'contact'
  const c = CONTACT_PAGE_COPY[locale];
  const breadcrumbs = [{ label: ui.home, to: homePath }, { label: c.crumb }];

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
        pageType="ContactPage"
        canonicalPath={canonicalPath}
        locale={locale}
        frPath={meta.path}
        arPath={meta.arPath}
        enPath={meta.enPath}
        breadcrumbs={breadcrumbs}
        schemas={[
          buildOrganizationSchema(),
          buildLocalBusinessSchema('Casablanca'),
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
          </div>
        </div>
      </section>

      <section className="contact alc-contact-primary-section">
        <div className="contact-canvas" aria-hidden="true">
          <FibonacciWave3DCanvas subtle />
        </div>
        <div className="container">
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
                    {c.exclusivityTitle}
                  </span>
                </div>
                <p className="exclusivity-text">{c.exclusivityBody}</p>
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
                    <span className="method-label">{c.emailLabel}</span>
                    <span className="method-val" dir="ltr">
                      {SITE_CONFIG.email}
                    </span>
                  </div>
                </a>

                <a
                  href={buildWhatsAppHref(c.waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-method-card"
                  onClick={() =>
                    trackEvent('click_whatsapp', {
                      page: canonicalPath,
                      placement: 'contact_page',
                    })
                  }
                >
                  <div className="method-icon whatsapp-icon">
                    <MessageCircle size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="method-label">{c.whatsappLabel}</span>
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
                      page: canonicalPath,
                      placement: 'contact_page',
                    })
                  }
                >
                  <div className="method-icon">
                    <Phone size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="method-label">{c.phoneLabel}</span>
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
                    <span className="method-label">{c.addressLabel}</span>
                    <span className="method-val">{c.addressValue}</span>
                  </div>
                </a>
              </div>
            </div>

            <LeadForm pageSlug={canonicalPath} locale={locale} />
          </div>

          <div className="alc-siblings-panel">
            <h3>{c.citiesHeading}</h3>
            <div className="alc-sibling-links">
              {CITY_FOOTER_LINKS.map((city) => (
                <Link
                  key={city.to}
                  to={getLocalizedPath(city.to, locale)}
                  className="alc-sibling-pill"
                >
                  <span>{city.labels[locale]}</span>
                </Link>
              ))}
            </div>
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
          <FaqAccordion items={c.faq} idPrefix={`contact-${locale}`} />
        </div>
      </section>
    </SiteLayout>
  );
}
