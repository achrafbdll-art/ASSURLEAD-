import { Head } from 'vite-react-ssg';
import { getFrBasePath, getLocalizedPath, SITE_CONFIG } from '../../config/site';
import type { PageSeoProps } from '../../types/seo';
import { buildBreadcrumbSchema } from './jsonLd';

const OG_LOCALE_MAP = {
  fr: 'fr_MA',
  ar: 'ar_MA',
  en: 'en_US',
} as const;

export function SeoHead({
  title,
  description,
  canonicalPath,
  locale = 'fr',
  frPath,
  arPath,
  enPath,
  ogType = 'website',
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

  const graphNodes = [...schemas];
  if (breadcrumbs && breadcrumbs.length > 0) {
    graphNodes.push(buildBreadcrumbSchema(breadcrumbs));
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

      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={SITE_CONFIG.brandName} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${SITE_CONFIG.domain}/logo-premium.png`} />
      <meta property="og:locale" content={OG_LOCALE_MAP[locale]} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${SITE_CONFIG.domain}/logo-premium.png`} />

      {jsonLdPayload && (
        <script type="application/ld+json">{jsonLdPayload}</script>
      )}
    </Head>
  );
}
