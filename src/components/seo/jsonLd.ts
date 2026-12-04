import { SITE_CONFIG } from '../../config/site';
import type { BreadcrumbItem, FaqItem, JsonLdNode } from '../../types/seo';

export function buildOrganizationSchema(): JsonLdNode {
  return {
    '@type': 'Organization',
    '@id': `${SITE_CONFIG.domain}/#organization`,
    name: SITE_CONFIG.brandName,
    url: `${SITE_CONFIG.domain}/`,
    logo: `${SITE_CONFIG.domain}/logo-premium.svg`,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.legal.telephonePlaceholder,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.legal.address,
      addressLocality: 'Casablanca',
      addressCountry: 'MA',
    },
    sameAs: [SITE_CONFIG.facebookUrl, SITE_CONFIG.googleMapsUrl],
  };
}

export function buildWebSiteSchema(): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.domain}/#website`,
    url: `${SITE_CONFIG.domain}/`,
    name: SITE_CONFIG.brandName,
    inLanguage: ['fr-MA', 'ar-MA', 'en'],
    publisher: { '@id': `${SITE_CONFIG.domain}/#organization` },
  };
}

export function buildLocalBusinessSchema(areaServed = 'Casablanca'): JsonLdNode {
  return {
    '@type': 'ProfessionalService',
    '@id': `${SITE_CONFIG.domain}/#localbusiness-${areaServed.toLowerCase().replace(/\s+/g, '-')}`,
    name: SITE_CONFIG.brandName,
    url: `${SITE_CONFIG.domain}/`,
    image: `${SITE_CONFIG.domain}/logo-premium.png`,
    telephone: SITE_CONFIG.legal.telephonePlaceholder,
    email: SITE_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.legal.address,
      addressLocality: areaServed,
      addressCountry: 'MA',
    },
    areaServed: {
      '@type': 'City',
      name: areaServed,
    },
    openingHours: 'Mo-Fr 09:00-18:00',
    priceRange: '2000 MAD - 12000+ MAD',
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): JsonLdNode {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      ...(item.to ? { item: `${SITE_CONFIG.domain}${item.to}` } : {}),
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[]): JsonLdNode {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildServiceSchema(params: {
  name: string;
  description: string;
  urlPath: string;
  locale: 'fr' | 'ar' | 'en';
}): JsonLdNode {
  return {
    '@type': 'Service',
    '@id': `${SITE_CONFIG.domain}${params.urlPath}#service`,
    name: params.name,
    description: params.description,
    serviceType: params.name,
    url: `${SITE_CONFIG.domain}${params.urlPath}`,
    inLanguage:
      params.locale === 'ar'
        ? 'ar-MA'
        : params.locale === 'en'
          ? 'en'
          : 'fr-MA',
    areaServed: {
      '@type': 'Country',
      name: 'Morocco',
    },
    provider: {
      '@id': `${SITE_CONFIG.domain}/#organization`,
    },
  };
}
