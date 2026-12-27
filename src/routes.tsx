import type { RouteRecord } from 'vite-react-ssg';
import { ROUTES_META } from './data/routesMeta';
import { EXPERTISE_SLUG_ORDER } from './data/expertiseContent';
import type { ServiceLandingSlug } from './data/serviceLandingContent';
import type { LegalSlug } from './data/editorialPagesContent';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { RouteErrorFallback } from './components/layout/RouteErrorFallback';

function metaByPath(path: string) {
  const entry = ROUTES_META.find((item) => item.path === path);
  if (!entry) {
    throw new Error(`Route metadata missing for path: ${path}`);
  }
  return entry;
}

const SERVICE_LANDING_SLUGS: ServiceLandingSlug[] = [
  'creation-site-web-casablanca',
  'creation-site-web-maroc',
  'prix-creation-site-web-maroc',
  'creation-site-vitrine-maroc',
  'creation-site-ecommerce-maroc',
  'referencement-seo-casablanca',
  'creation-site-web-rabat',
  'creation-site-web-marrakech',
  'creation-site-web-tanger',
  'creation-site-web-fes',
  'creation-site-web-agadir',
  'secteurs/assurance',
  'secteurs/cabinet-medical',
  'secteurs/avocat',
  'secteurs/immobilier',
  'secteurs/restaurant',
];

const LEGAL_SLUGS: LegalSlug[] = [
  'mentions-legales',
  'confidentialite',
  'cgv',
];

const RAW_ROUTES: RouteRecord[] = [
  {
    path: '/',
    element: <HomePage locale="fr" />,
  },
  {
    path: '/ar',
    element: <HomePage locale="ar" />,
  },
  {
    path: '/en',
    element: <HomePage locale="en" />,
  },
  {
    path: '/expertise',
    lazy: async () => {
      const { ExpertiseIndexPage } = await import('./pages/ExpertiseIndexPage');
      return { Component: () => <ExpertiseIndexPage locale="fr" /> };
    },
  },
  {
    path: '/ar/expertise',
    lazy: async () => {
      const { ExpertiseIndexPage } = await import('./pages/ExpertiseIndexPage');
      return { Component: () => <ExpertiseIndexPage locale="ar" /> };
    },
  },
  {
    path: '/en/expertise',
    lazy: async () => {
      const { ExpertiseIndexPage } = await import('./pages/ExpertiseIndexPage');
      return { Component: () => <ExpertiseIndexPage locale="en" /> };
    },
  },
  ...EXPERTISE_SLUG_ORDER.flatMap((slug) => [
    {
      path: `/expertise/${slug}`,
      lazy: async () => {
        const { ExpertisePage } = await import('./pages/ExpertisePage');
        return { Component: () => <ExpertisePage slug={slug} locale="fr" /> };
      },
    },
    {
      path: `/ar/expertise/${slug}`,
      lazy: async () => {
        const { ExpertisePage } = await import('./pages/ExpertisePage');
        return { Component: () => <ExpertisePage slug={slug} locale="ar" /> };
      },
    },
    {
      path: `/en/expertise/${slug}`,
      lazy: async () => {
        const { ExpertisePage } = await import('./pages/ExpertisePage');
        return { Component: () => <ExpertisePage slug={slug} locale="en" /> };
      },
    },
  ]),
  ...SERVICE_LANDING_SLUGS.flatMap((slug) => {
    const meta = metaByPath(`/${slug}`);
    return [
      {
        path: meta.path,
        lazy: async () => {
          const { ServiceLandingPage } = await import('./pages/ServiceLandingPage');
          return { Component: () => <ServiceLandingPage slug={slug} meta={meta} locale="fr" /> };
        },
      },
      {
        path: meta.arPath,
        lazy: async () => {
          const { ServiceLandingPage } = await import('./pages/ServiceLandingPage');
          return { Component: () => <ServiceLandingPage slug={slug} meta={meta} locale="ar" /> };
        },
      },
      {
        path: meta.enPath,
        lazy: async () => {
          const { ServiceLandingPage } = await import('./pages/ServiceLandingPage');
          return { Component: () => <ServiceLandingPage slug={slug} meta={meta} locale="en" /> };
        },
      },
    ];
  }),
  ...[
    { path: '/realisations', mode: 'index' as const },
    { path: '/realisations/assurances-el-omrani', mode: 'el-omrani' as const },
  ].flatMap(({ path, mode }) => {
    const meta = metaByPath(path);
    return [
      {
        path: meta.path,
        lazy: async () => {
          const { CaseStudiesPage } = await import('./pages/CaseStudiesPage');
          return { Component: () => <CaseStudiesPage mode={mode} meta={meta} locale="fr" /> };
        },
      },
      {
        path: meta.arPath,
        lazy: async () => {
          const { CaseStudiesPage } = await import('./pages/CaseStudiesPage');
          return { Component: () => <CaseStudiesPage mode={mode} meta={meta} locale="ar" /> };
        },
      },
      {
        path: meta.enPath,
        lazy: async () => {
          const { CaseStudiesPage } = await import('./pages/CaseStudiesPage');
          return { Component: () => <CaseStudiesPage mode={mode} meta={meta} locale="en" /> };
        },
      },
    ];
  }),
  ...[
    { path: '/blog', mode: 'blog' as const },
    { path: '/a-propos', mode: 'about' as const },
    { path: '/contact', mode: 'contact' as const },
  ].flatMap(({ path, mode }) => {
    const meta = metaByPath(path);
    return [
      {
        path: meta.path,
        lazy: async () => {
          const { AgencyHubPage } = await import('./pages/AgencyHubPage');
          return { Component: () => <AgencyHubPage mode={mode} meta={meta} locale="fr" /> };
        },
      },
      {
        path: meta.arPath,
        lazy: async () => {
          const { AgencyHubPage } = await import('./pages/AgencyHubPage');
          return { Component: () => <AgencyHubPage mode={mode} meta={meta} locale="ar" /> };
        },
      },
      {
        path: meta.enPath,
        lazy: async () => {
          const { AgencyHubPage } = await import('./pages/AgencyHubPage');
          return { Component: () => <AgencyHubPage mode={mode} meta={meta} locale="en" /> };
        },
      },
    ];
  }),
  ...LEGAL_SLUGS.flatMap((slug) => {
    const meta = metaByPath(`/${slug}`);
    return [
      {
        path: meta.path,
        lazy: async () => {
          const { LegalPage } = await import('./pages/LegalPage');
          return { Component: () => <LegalPage slug={slug} meta={meta} locale="fr" /> };
        },
      },
      {
        path: meta.arPath,
        lazy: async () => {
          const { LegalPage } = await import('./pages/LegalPage');
          return { Component: () => <LegalPage slug={slug} meta={meta} locale="ar" /> };
        },
      },
      {
        path: meta.enPath,
        lazy: async () => {
          const { LegalPage } = await import('./pages/LegalPage');
          return { Component: () => <LegalPage slug={slug} meta={meta} locale="en" /> };
        },
      },
    ];
  }),
  {
    path: '/404',
    element: <NotFoundPage locale="fr" />,
  },
  {
    path: '/ar/404',
    element: <NotFoundPage locale="ar" />,
  },
  {
    path: '/en/404',
    element: <NotFoundPage locale="en" />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

export const routes: RouteRecord[] = RAW_ROUTES.map((route) => ({
  ...route,
  errorElement: <RouteErrorFallback />,
}));
