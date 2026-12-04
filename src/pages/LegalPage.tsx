import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { SiteLayout } from '../components/layout/SiteLayout';
import { SeoHead } from '../components/seo/SeoHead';
import { buildOrganizationSchema } from '../components/seo/jsonLd';
import { ObsidianSpheresCanvas } from '../components/visuals/ObsidianSpheresCanvas';
import { ZelligeTechCanvas } from '../components/visuals/ZelligeTechCanvas';
import { getLocalizedPath, type Locale } from '../config/site';
import { getRouteMetaLocalized } from '../data/routesMeta';
import {
  LEGAL_COPY,
  type LegalSlug,
} from '../data/editorialPagesContent';
import type { RouteMetaEntry } from '../types/seo';

interface LegalPageProps {
  slug: LegalSlug;
  meta: RouteMetaEntry;
  locale?: Locale;
}

const LABELS = {
  fr: {
    home: 'Accueil',
    otherLegal: 'Autres documents légaux & contact',
    contactBtn: 'Contacter AssurLeadCom',
    mentions: 'Mentions légales',
    confidentialite: 'Confidentialité (Loi 09-08)',
    cgv: 'Conditions générales de vente',
  },
  ar: {
    home: 'الرئيسية',
    otherLegal: 'الوثائق القانونية الأخرى والتواصل',
    contactBtn: 'التواصل مع AssurLeadCom',
    mentions: 'الإشعارات القانونية',
    confidentialite: 'سياسة الخصوصية (القانون 09-08)',
    cgv: 'الشروط العامة للبيع',
  },
  en: {
    home: 'Home',
    otherLegal: 'Other legal pages & direct contact',
    contactBtn: 'Contact AssurLeadCom',
    mentions: 'Legal Notice',
    confidentialite: 'Privacy Policy (Law 09-08)',
    cgv: 'Terms & Conditions',
  },
} as const;

export function LegalPage({ slug, meta, locale = 'fr' }: LegalPageProps) {
  const c = LEGAL_COPY[locale][slug];
  const localizedMeta = getRouteMetaLocalized(meta, locale);
  const ui = LABELS[locale];
  const homePath = getLocalizedPath('/', locale);
  const canonicalPath = localizedMeta.path;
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
        canonicalPath={canonicalPath}
        locale={locale}
        frPath={meta.path}
        arPath={meta.arPath}
        enPath={meta.enPath}
        breadcrumbs={breadcrumbs}
        schemas={[buildOrganizationSchema()]}
      />

      <section className="hero alc-hero-static-bg alc-subpage-hero">
        <div className="hero-canvas" aria-hidden="true">
          <ObsidianSpheresCanvas subtle />
        </div>
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="badge alc-subpage-badge">
              <ShieldCheck size={15} aria-hidden="true" />
              <span>{c.badge}</span>
            </span>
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

      <section className="methode-section">
        <ZelligeTechCanvas subtle />
        <div className="container alc-legal-container">
          <div className="alc-legal-sections">
            {c.sections.map((section) => (
              <article key={section.heading} className="alc-legal-card">
                <h2>{section.heading}</h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </article>
            ))}
          </div>

          <div className="alc-siblings-panel">
            <h3>{ui.otherLegal}</h3>
            <div className="alc-sibling-links">
              <Link
                to={getLocalizedPath('/mentions-legales', locale)}
                className="alc-sibling-pill"
              >
                <span>{ui.mentions}</span>
              </Link>
              <Link
                to={getLocalizedPath('/confidentialite', locale)}
                className="alc-sibling-pill"
              >
                <span>{ui.confidentialite}</span>
              </Link>
              <Link
                to={getLocalizedPath('/cgv', locale)}
                className="alc-sibling-pill"
              >
                <span>{ui.cgv}</span>
              </Link>
              <Link
                to={getLocalizedPath('/contact', locale)}
                className="btn btn-outline btn-sm"
              >
                <span>{ui.contactBtn}</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
