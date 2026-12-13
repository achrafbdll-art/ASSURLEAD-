import { SITE_CONFIG, type Locale } from '../../config/site';
import type { BreadcrumbItem, FaqItem, JsonLdNode } from '../../types/seo';

const LANG_TAG_MAP: Record<Locale, string> = {
  fr: 'fr-MA',
  ar: 'ar-MA',
  en: 'en',
};

const CITY_GEO_MAP: Record<
  string,
  { region: string; postalCode: string; lat: number; lng: number }
> = {
  Casablanca: {
    region: 'Casablanca-Settat',
    postalCode: '20000',
    lat: 33.5731,
    lng: -7.5898,
  },
  Rabat: {
    region: 'Rabat-Salé-Kénitra',
    postalCode: '10000',
    lat: 34.0209,
    lng: -6.8416,
  },
  Marrakech: {
    region: 'Marrakech-Safi',
    postalCode: '40000',
    lat: 31.6295,
    lng: -7.9811,
  },
  Tanger: {
    region: 'Tanger-Tétouan-Al Hoceïma',
    postalCode: '90000',
    lat: 35.7595,
    lng: -5.834,
  },
  Fès: {
    region: 'Fès-Meknès',
    postalCode: '30000',
    lat: 34.0181,
    lng: -5.0078,
  },
  Agadir: {
    region: 'Souss-Massa',
    postalCode: '80000',
    lat: 30.4278,
    lng: -9.5981,
  },
  Maroc: {
    region: 'Casablanca-Settat',
    postalCode: '20000',
    lat: 33.5731,
    lng: -7.5898,
  },
};

const OFFER_CATALOG_NODES: JsonLdNode[] = [
  {
    '@type': 'Offer',
    name: 'Starter — Site vitrine professionnel & SEO technique',
    price: '2000',
    priceCurrency: 'MAD',
    availability: 'https://schema.org/InStock',
    eligibleRegion: { '@type': 'Country', name: 'Morocco' },
    url: `${SITE_CONFIG.domain}/prix-creation-site-web-maroc`,
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: '2000',
      priceCurrency: 'MAD',
      valueAddedTaxIncluded: false,
    },
    itemOffered: {
      '@type': 'Service',
      name: 'Création site vitrine professionnel au Maroc',
      serviceType: 'Web Design & Technical SEO',
    },
  },
  {
    '@type': 'Offer',
    name: 'Growth — Création site internet multi-pages, SEO local & Google Business Profile',
    price: '4500',
    priceCurrency: 'MAD',
    availability: 'https://schema.org/InStock',
    eligibleRegion: { '@type': 'Country', name: 'Morocco' },
    url: `${SITE_CONFIG.domain}/prix-creation-site-web-maroc`,
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: '4500',
      priceCurrency: 'MAD',
      valueAddedTaxIncluded: false,
    },
    itemOffered: {
      '@type': 'Service',
      name: 'Création site multi-pages SEO local & Google Maps Maroc',
      serviceType: 'Local SEO & Web Development',
    },
  },
  {
    '@type': 'Offer',
    name: 'Lead Engine — Acquisition SEO locale/nationale & génération de leads',
    price: '8000',
    priceCurrency: 'MAD',
    availability: 'https://schema.org/InStock',
    eligibleRegion: { '@type': 'Country', name: 'Morocco' },
    url: `${SITE_CONFIG.domain}/creation-site-web-maroc`,
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: '8000',
      priceCurrency: 'MAD',
      valueAddedTaxIncluded: false,
    },
    itemOffered: {
      '@type': 'Service',
      name: 'Architecture commerciale digitale, SEO national & génération de leads WhatsApp',
      serviceType: 'Lead Generation & National SEO Morocco',
    },
  },
  {
    '@type': 'Offer',
    name: 'Acquisition — Dispositif multi-villes, assurance Maroc & e-commerce sur mesure',
    price: '12000',
    priceCurrency: 'MAD',
    availability: 'https://schema.org/InStock',
    eligibleRegion: { '@type': 'Country', name: 'Morocco' },
    url: `${SITE_CONFIG.domain}/secteurs/assurance`,
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: '12000',
      priceCurrency: 'MAD',
      valueAddedTaxIncluded: false,
    },
    itemOffered: {
      '@type': 'Service',
      name: 'Dispositif digital multi-villes, assurance Maroc & e-commerce sur mesure',
      serviceType: 'Enterprise Web Architecture & Insurance Lead Generation',
    },
  },
];

export function buildOrganizationSchema(): JsonLdNode {
  return {
    '@type': 'Organization',
    '@id': `${SITE_CONFIG.domain}/#organization`,
    name: SITE_CONFIG.brandName,
    legalName: SITE_CONFIG.brandName,
    alternateName: ['AssurLeadCom Maroc', 'AssurLeadCom Casablanca'],
    slogan: 'Création de site web au Maroc : architecture commerciale digitale & SEO national',
    url: `${SITE_CONFIG.domain}/`,
    logo: {
      '@type': 'ImageObject',
      '@id': `${SITE_CONFIG.domain}/#logo`,
      url: `${SITE_CONFIG.domain}/logo-premium.png`,
      width: 512,
      height: 512,
      caption: SITE_CONFIG.brandName,
    },
    image: `${SITE_CONFIG.domain}/logo-premium.png`,
    description:
      'Agence marocaine spécialisée en création site internet Casablanca et Maroc, référencement SEO local et national, génération de leads et solutions digitales assurance Maroc.',
    email: SITE_CONFIG.email,
    telephone: '+212707573162',
    foundingLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Casablanca',
        addressCountry: 'MA',
      },
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Casablanca, Maroc',
      addressLocality: 'Casablanca',
      addressRegion: 'Casablanca-Settat',
      postalCode: '20000',
      addressCountry: 'MA',
    },
    areaServed: [
      { '@type': 'Country', name: 'Morocco' },
      { '@type': 'City', name: 'Casablanca' },
      { '@type': 'City', name: 'Rabat' },
      { '@type': 'City', name: 'Marrakech' },
      { '@type': 'City', name: 'Tanger' },
      { '@type': 'City', name: 'Fès' },
      { '@type': 'City', name: 'Agadir' },
    ],
    knowsLanguage: ['fr-MA', 'ar-MA', 'en'],
    knowsAbout: [
      'Assurance Maroc',
      'Création site internet Casablanca',
      'Création site internet Maroc',
      'Référencement SEO Maroc',
      'Référencement local Google Maps',
      'Génération de leads Maroc',
      'Tunnels de conversion WhatsApp',
      'Core Web Vitals',
      'Schema.org JSON-LD',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: '+212707573162',
        email: SITE_CONFIG.email,
        url: `${SITE_CONFIG.domain}/contact`,
        availableLanguage: ['French', 'Arabic', 'English'],
        areaServed: 'MA',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Formules Création site internet Maroc, Référencement & Génération de leads',
      itemListElement: OFFER_CATALOG_NODES,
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
    alternateName: 'AssurLeadCom Maroc',
    description:
      'Création site internet Casablanca et Maroc, référencement SEO Google, assurance Maroc et génération de leads.',
    inLanguage: ['fr-MA', 'ar-MA', 'en'],
    publisher: { '@id': `${SITE_CONFIG.domain}/#organization` },
    copyrightHolder: { '@id': `${SITE_CONFIG.domain}/#organization` },
    significantLink: [
      `${SITE_CONFIG.domain}/creation-site-web-casablanca`,
      `${SITE_CONFIG.domain}/creation-site-web-maroc`,
      `${SITE_CONFIG.domain}/prix-creation-site-web-maroc`,
      `${SITE_CONFIG.domain}/referencement-seo-casablanca`,
      `${SITE_CONFIG.domain}/secteurs/assurance`,
      `${SITE_CONFIG.domain}/realisations`,
      `${SITE_CONFIG.domain}/contact`,
    ],
  };
}

export function buildLocalBusinessSchema(areaServed = 'Casablanca'): JsonLdNode {
  const cleanArea = areaServed.trim() || 'Casablanca';
  const geo = CITY_GEO_MAP[cleanArea] || CITY_GEO_MAP.Casablanca;
  const locality = cleanArea === 'Maroc' ? 'Casablanca' : cleanArea;

  return {
    '@type': 'ProfessionalService',
    '@id': `${SITE_CONFIG.domain}/#localbusiness-${cleanArea.toLowerCase().replace(/\s+/g, '-')}`,
    name: `${SITE_CONFIG.brandName} — ${cleanArea}`,
    url: `${SITE_CONFIG.domain}/`,
    image: `${SITE_CONFIG.domain}/logo-premium.png`,
    telephone: '+212707573162',
    email: SITE_CONFIG.email,
    hasMap: SITE_CONFIG.googleMapsUrl,
    sameAs: [SITE_CONFIG.facebookUrl, SITE_CONFIG.googleMapsUrl],
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${locality}, Maroc`,
      addressLocality: locality,
      addressRegion: geo.region,
      postalCode: geo.postalCode,
      addressCountry: 'MA',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: geo.lat,
      longitude: geo.lng,
    },
    areaServed:
      cleanArea === 'Maroc'
        ? { '@type': 'Country', name: 'Morocco' }
        : { '@type': 'City', name: cleanArea },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    openingHours: 'Mo-Fr 09:00-18:00',
    priceRange: '2000 MAD - 12000+ MAD',
    makesOffer: OFFER_CATALOG_NODES,
    parentOrganization: { '@id': `${SITE_CONFIG.domain}/#organization` },
  };
}

export function buildWebPageSchema(params: {
  urlPath: string;
  name: string;
  description: string;
  locale: Locale;
  keywords?: string;
  pageType?: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage' | 'Blog';
  hasBreadcrumb?: boolean;
  speakableSelectors?: string[];
}): JsonLdNode {
  const cleanUrl = `${SITE_CONFIG.domain}${params.urlPath === '/' ? '/' : params.urlPath}`;
  return {
    '@type': params.pageType || 'WebPage',
    '@id': `${cleanUrl}#webpage`,
    url: cleanUrl,
    name: params.name,
    description: params.description,
    inLanguage: LANG_TAG_MAP[params.locale],
    ...(params.keywords ? { keywords: params.keywords } : {}),
    isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
    about: { '@id': `${SITE_CONFIG.domain}/#organization` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: `${SITE_CONFIG.domain}/logo-premium.png`,
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: params.speakableSelectors || ['h1', '.hero-paragraph-glow'],
    },
    ...(params.hasBreadcrumb ? { breadcrumb: { '@id': `${cleanUrl}#breadcrumb` } } : {}),
  };
}

export function buildBreadcrumbSchema(
  items: BreadcrumbItem[],
  canonicalUrl?: string
): JsonLdNode {
  return {
    '@type': 'BreadcrumbList',
    ...(canonicalUrl ? { '@id': `${canonicalUrl}#breadcrumb` } : {}),
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      ...(item.to ? { item: `${SITE_CONFIG.domain}${item.to}` } : {}),
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[], canonicalUrl?: string): JsonLdNode {
  return {
    '@type': 'FAQPage',
    ...(canonicalUrl ? { '@id': `${canonicalUrl}#faq` } : {}),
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

export function buildHowToSchema(params: {
  urlPath: string;
  name: string;
  description: string;
  locale: Locale;
  steps: ReadonlyArray<{ title: string; text: string }>;
}): JsonLdNode {
  const cleanUrl = `${SITE_CONFIG.domain}${params.urlPath === '/' ? '/' : params.urlPath}`;
  return {
    '@type': 'HowTo',
    '@id': `${cleanUrl}#howto`,
    name: params.name,
    description: params.description,
    inLanguage: LANG_TAG_MAP[params.locale],
    totalTime: 'P14D',
    step: params.steps.map((step, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: step.title,
      text: step.text,
    })),
  };
}

export function buildServiceSchema(params: {
  name: string;
  description: string;
  urlPath: string;
  locale: Locale;
  areaServed?: string;
  keywords?: string;
}): JsonLdNode {
  const cleanArea = (params.areaServed || '').trim();
  return {
    '@type': 'Service',
    '@id': `${SITE_CONFIG.domain}${params.urlPath === '/' ? '/' : params.urlPath}#service`,
    name: params.name,
    description: params.description,
    serviceType: [
      params.name,
      'Création site internet Casablanca',
      'Création site internet Maroc',
      'Référencement SEO',
      'Génération de leads',
      'Assurance Maroc',
    ],
    url: `${SITE_CONFIG.domain}${params.urlPath === '/' ? '/' : params.urlPath}`,
    inLanguage: LANG_TAG_MAP[params.locale],
    ...(params.keywords ? { category: params.keywords } : {}),
    areaServed:
      cleanArea && cleanArea !== 'Maroc'
        ? [
            { '@type': 'City', name: cleanArea },
            { '@type': 'Country', name: 'Morocco' },
          ]
        : { '@type': 'Country', name: 'Morocco' },
    provider: {
      '@id': `${SITE_CONFIG.domain}/#organization`,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Offres AssurLeadCom',
      itemListElement: OFFER_CATALOG_NODES,
    },
  };
}

export function buildCaseStudyArticleSchema(params: {
  urlPath: string;
  headline: string;
  description: string;
  locale: Locale;
  aboutName: string;
  keywords?: string;
}): JsonLdNode {
  const fullUrl = `${SITE_CONFIG.domain}${params.urlPath}`;
  return {
    '@type': 'Article',
    '@id': `${fullUrl}#article`,
    headline: params.headline,
    description: params.description,
    datePublished: '2026-01-15',
    dateModified: '2026-12-13',
    mainEntityOfPage: { '@id': `${fullUrl}#webpage` },
    inLanguage: LANG_TAG_MAP[params.locale],
    ...(params.keywords ? { keywords: params.keywords } : {}),
    image: `${SITE_CONFIG.domain}/logo-premium.png`,
    about: {
      '@type': 'Organization',
      name: params.aboutName,
    },
    author: { '@id': `${SITE_CONFIG.domain}/#organization` },
    publisher: { '@id': `${SITE_CONFIG.domain}/#organization` },
  };
}

export function buildBlogSchema(params: {
  urlPath: string;
  name: string;
  description: string;
  locale: Locale;
  posts: ReadonlyArray<{ id: string; title: string; excerpt: string }>;
}): JsonLdNode {
  const fullUrl = `${SITE_CONFIG.domain}${params.urlPath}`;
  return {
    '@type': 'Blog',
    '@id': `${fullUrl}#blog`,
    name: params.name,
    description: params.description,
    url: fullUrl,
    inLanguage: LANG_TAG_MAP[params.locale],
    publisher: { '@id': `${SITE_CONFIG.domain}/#organization` },
    blogPost: params.posts.map((post) => ({
      '@type': 'BlogPosting',
      '@id': `${fullUrl}#${post.id}`,
      headline: post.title,
      description: post.excerpt,
      url: fullUrl,
      inLanguage: LANG_TAG_MAP[params.locale],
      author: { '@id': `${SITE_CONFIG.domain}/#organization` },
      publisher: { '@id': `${SITE_CONFIG.domain}/#organization` },
    })),
  };
}

export function buildItemListSchema(params: {
  urlPath: string;
  name: string;
  items: ReadonlyArray<{ name: string; urlPath: string }>;
}): JsonLdNode {
  const fullUrl = `${SITE_CONFIG.domain}${params.urlPath}`;
  return {
    '@type': 'ItemList',
    '@id': `${fullUrl}#itemlist`,
    name: params.name,
    numberOfItems: params.items.length,
    itemListElement: params.items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      url: `${SITE_CONFIG.domain}${item.urlPath}`,
    })),
  };
}

