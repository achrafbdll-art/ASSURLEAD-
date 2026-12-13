import { Head } from 'vite-react-ssg';
import { getFrBasePath, getLocalizedPath, SITE_CONFIG, type Locale } from '../../config/site';
import type { PageSeoProps } from '../../types/seo';
import { buildBreadcrumbSchema, buildWebPageSchema } from './jsonLd';

const OG_LOCALE_MAP = {
  fr: 'fr_MA',
  ar: 'ar_MA',
  en: 'en_US',
} as const;

const DEFAULT_KEYWORDS: Record<Locale, string> = {
  fr: 'création site internet Casablanca, création site internet Maroc, référencement, génération de leads, assurance Maroc, SEO local, AssurLeadCom',
  ar: 'تصميم مواقع الويب الدار البيضاء, تصميم مواقع الويب المغرب, السيو المحلي, استقطاب العملاء, تأمين المغرب, AssurLeadCom',
  en: 'website design Casablanca, website design Morocco, local SEO Morocco, lead generation Morocco, insurance Morocco, AssurLeadCom',
};

export function SeoHead({
  title,
  description,
  canonicalPath,
  locale = 'fr',
  frPath,
  arPath,
  enPath,
  ogType = 'website',
  pageType = 'WebPage',
  keywords,
  noindex = false,
  breadcrumbs,
  schemas = [],
}: PageSeoProps) {
  const normalizedCanonical =
    canonicalPath === '/' ? '/' : canonicalPath.replace(/\/+$/, '');
  const canonicalUrl = `${SITE_CONFIG.domain}${normalizedCanonical}`;

  const resolvedFrPath = frPath || getFrBasePath(normalizedCanonical);
  const resolvedArPath = arPath || getLocalizedPath(resolvedFrPath, 'ar');
  const resolvedEnPath = enPath || getLocalizedPath(resolvedFrPath, 'en');

  const frUrl = `${SITE_CONFIG.domain}${resolvedFrPath}`;
  const arUrl = `${SITE_CONFIG.domain}${resolvedArPath}`;
  const enUrl = `${SITE_CONFIG.domain}${resolvedEnPath}`;
  const resolvedKeywords = (keywords && keywords.trim()) || DEFAULT_KEYWORDS[locale];
  const alternateOgLocales = (['fr', 'ar', 'en'] as const)
    .filter((loc) => loc !== locale)
    .map((loc) => OG_LOCALE_MAP[loc]);

  const hasBreadcrumb = Boolean(breadcrumbs && breadcrumbs.length > 0);
  const graphNodes = [
    buildWebPageSchema({
      urlPath: normalizedCanonical,
      name: title,
      description,
      locale,
      keywords: resolvedKeywords,
      pageType,
      hasBreadcrumb,
    }),
    ...schemas,
  ];
  if (breadcrumbs && breadcrumbs.length > 0) {
    graphNodes.push(buildBreadcrumbSchema(breadcrumbs, canonicalUrl));
  }

  const jsonLdPayload =
    graphNodes.length > 0
      ? JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': graphNodes,
        })
      : null;

  return (
    <Head
      htmlAttributes={{
        lang: locale,
        dir: locale === 'ar' ? 'rtl' : 'ltr',
      }}
    >
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={resolvedKeywords} />
      <meta name="author" content={SITE_CONFIG.brandName} />
      <meta
        name="robots"
        content={
          noindex
            ? 'noindex, follow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        }
      />
      <link rel="canonical" href={canonicalUrl} />
      <link rel="alternate" hrefLang="fr-MA" href={frUrl} />
      <link rel="alternate" hrefLang="ar-MA" href={arUrl} />
      <link rel="alternate" hrefLang="en" href={enUrl} />
      <link rel="alternate" hrefLang="x-default" href={frUrl} />
      <link
        rel="alternate"
        type="text/plain"
        title="LLMs Context"
        href={`${SITE_CONFIG.domain}/llms.txt`}
      />
      <link
        rel="alternate"
        type="text/plain"
        title="LLMs Full Context"
        href={`${SITE_CONFIG.domain}/llms-full.txt`}
      />

      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={SITE_CONFIG.brandName} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${SITE_CONFIG.domain}/logo-premium.png`} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content="512" />
      <meta property="og:image:height" content="512" />
      <meta property="og:image:alt" content={title} />
      <meta property="og:locale" content={OG_LOCALE_MAP[locale]} />
      {alternateOgLocales.map((altLocale) => (
        <meta key={altLocale} property="og:locale:alternate" content={altLocale} />
      ))}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${SITE_CONFIG.domain}/logo-premium.png`} />
      <meta name="twitter:image:alt" content={title} />

      {jsonLdPayload && (
        <script type="application/ld+json">{jsonLdPayload}</script>
      )}
    </Head>
  );
}
