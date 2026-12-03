import type { RouteRecord } from 'vite-react-ssg';
import { ROUTES_META } from './data/routesMeta';
import { EXPERTISE_SLUG_ORDER } from './data/expertiseContent';
import { HomePage } from './pages/HomePage';
import { ExpertiseIndexPage } from './pages/ExpertiseIndexPage';
import { ExpertisePage } from './pages/ExpertisePage';
import { PlannedPageStub } from './pages/PlannedPageStub';
import { NotFoundPage } from './pages/NotFoundPage';

function metaByPath(path: string) {
  const entry = ROUTES_META.find((item) => item.path === path);
  if (!entry) {
    throw new Error(`Route metadata missing for path: ${path}`);
  }
  return entry;
}

const ETAPE_3_PATHS = [
  '/creation-site-web-casablanca',
  '/creation-site-web-maroc',
];

const ETAPE_4_PATHS = [
  '/prix-creation-site-web-maroc',
  '/creation-site-vitrine-maroc',
  '/creation-site-ecommerce-maroc',
  '/referencement-seo-casablanca',
  '/creation-site-web-rabat',
  '/creation-site-web-marrakech',
  '/creation-site-web-tanger',
  '/creation-site-web-fes',
  '/creation-site-web-agadir',
  '/secteurs/assurance',
  '/secteurs/cabinet-medical',
  '/secteurs/avocat',
  '/secteurs/immobilier',
  '/secteurs/restaurant',
  '/realisations',
  '/realisations/assurances-el-omrani',
  '/blog',
  '/a-propos',
  '/contact',
  '/mentions-legales',
  '/confidentialite',
  '/cgv',
];

export const routes: RouteRecord[] = [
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
    element: <ExpertiseIndexPage locale="fr" />,
  },
  {
    path: '/ar/expertise',
    element: <ExpertiseIndexPage locale="ar" />,
  },
  {
    path: '/en/expertise',
    element: <ExpertiseIndexPage locale="en" />,
  },
  ...EXPERTISE_SLUG_ORDER.flatMap((slug) => [
    {
      path: `/expertise/${slug}`,
      element: <ExpertisePage slug={slug} locale="fr" />,
    },
    {
      path: `/ar/expertise/${slug}`,
      element: <ExpertisePage slug={slug} locale="ar" />,
    },
    {
      path: `/en/expertise/${slug}`,
      element: <ExpertisePage slug={slug} locale="en" />,
    },
  ]),
  ...ETAPE_3_PATHS.flatMap((path) => {
    const meta = metaByPath(path);
    return [
      {
        path: meta.path,
        element: <PlannedPageStub meta={meta} stepLabel="Étape 3" locale="fr" />,
      },
      {
        path: meta.arPath,
        element: <PlannedPageStub meta={meta} stepLabel="Étape 3" locale="ar" />,
      },
      {
        path: meta.enPath,
        element: <PlannedPageStub meta={meta} stepLabel="Étape 3" locale="en" />,
      },
    ];
  }),
  ...ETAPE_4_PATHS.flatMap((path) => {
    const meta = metaByPath(path);
    return [
      {
        path: meta.path,
        element: <PlannedPageStub meta={meta} stepLabel="Étape 4" locale="fr" />,
      },
      {
        path: meta.arPath,
        element: <PlannedPageStub meta={meta} stepLabel="Étape 4" locale="ar" />,
      },
      {
        path: meta.enPath,
        element: <PlannedPageStub meta={meta} stepLabel="Étape 4" locale="en" />,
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
