import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = resolve(ROOT, 'dist');
const PUBLIC_DIR = resolve(ROOT, 'public');
const ROUTES_META_PATH = resolve(ROOT, 'src/data/routesMeta.ts');
const DOMAIN = 'https://www.assurleadcom.com';

if (!existsSync(DIST_DIR)) {
  console.error('Missing dist directory. Run vite-react-ssg build first.');
  process.exit(1);
}

const routesSource = readFileSync(ROUTES_META_PATH, 'utf-8');

const entryRegex =
  /\{\s*path:\s*'([^']+)',\s*arPath:\s*'([^']+)',\s*enPath:\s*'([^']+)',[\s\S]*?priority:\s*([\d.]+),\s*changefreq:\s*'([^']+)',\s*inSitemap:\s*(true|false)/g;
const sitemapRoutesMap = new Map();

let match;
while ((match = entryRegex.exec(routesSource)) !== null) {
  const [, path, arPath, enPath, priority, changefreq, inSitemap] = match;
  if (inSitemap === 'true') {
    const isAr = path === '/ar' || path.startsWith('/ar/');
    const isEn = path === '/en' || path.startsWith('/en/');
    const frPath = isAr
      ? path === '/ar'
        ? '/'
        : path.replace(/^\/ar/, '')
      : isEn
        ? path === '/en'
          ? '/'
          : path.replace(/^\/en/, '')
        : path;

    if (!sitemapRoutesMap.has(path)) {
      sitemapRoutesMap.set(path, {
        locPath: path,
        frPath,
        arPath,
        enPath,
        priority,
        changefreq,
      });
    }

    if (!isAr && !isEn) {
      const subPriority = Math.max(0.3, Number(priority) - 0.05).toFixed(2);
      if (!sitemapRoutesMap.has(arPath)) {
        sitemapRoutesMap.set(arPath, {
          locPath: arPath,
          frPath,
          arPath,
          enPath,
          priority: subPriority,
          changefreq,
        });
      }
      if (!sitemapRoutesMap.has(enPath)) {
        sitemapRoutesMap.set(enPath, {
          locPath: enPath,
          frPath,
          arPath,
          enPath,
          priority: subPriority,
          changefreq,
        });
      }
    }
  }
}

const sitemapRoutes = [...sitemapRoutesMap.values()];
const today = new Date().toISOString().split('T')[0];

const IMAGE_ANNOTATIONS = new Set([
  '/',
  '/ar',
  '/en',
  '/creation-site-web-casablanca',
  '/creation-site-web-maroc',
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
]);

const urlNodes = sitemapRoutes
  .map((item) => {
    const loc = `${DOMAIN}${item.locPath}`;
    const frHref = `${DOMAIN}${item.frPath}`;
    const arHref = `${DOMAIN}${item.arPath}`;
    const enHref = `${DOMAIN}${item.enPath}`;
    const imageBlock = IMAGE_ANNOTATIONS.has(item.locPath)
      ? `\n    <image:image>\n      <image:loc>${DOMAIN}/logo-premium.png</image:loc>\n      <image:title>AssurLeadCom — Création site internet Maroc, SEO et génération de leads</image:title>\n      <image:caption>Agence digitale AssurLeadCom à Casablanca : architecture commerciale digitale, SEO local et national au Maroc</image:caption>\n    </image:image>`
      : '';

    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
    <xhtml:link rel="alternate" hreflang="fr-MA" href="${frHref}" />
    <xhtml:link rel="alternate" hreflang="ar-MA" href="${arHref}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enHref}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${frHref}" />${imageBlock}
  </url>`;
  })
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlNodes}
</urlset>
`;

const robotsTxt = `# AssurLeadCom — Robots & AI Search Crawl Directives
User-agent: *
Allow: /
Allow: /llms.txt
Allow: /llms-full.txt
Allow: /sitemap.xml
Disallow: /api/

User-agent: Googlebot
Allow: /

User-agent: Googlebot-Image
Allow: /

User-agent: Bingbot
Allow: /

User-agent: DuckDuckBot
Allow: /

User-agent: Applebot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${DOMAIN}/sitemap.xml
`;

const llmsTxt = `# AssurLeadCom — Création site internet Casablanca & Maroc, Référencement SEO, Assurance Maroc & Génération de leads

> Agence digitale marocaine spécialisée dans la création de site web au Maroc (architecture commerciale digitale & SEO national), le référencement Google & Google Maps et la génération de leads qualifiés via WhatsApp, appels directs et formulaires conformes à la Loi 09-08.

- Documentation complète pour moteurs IA : ${DOMAIN}/llms-full.txt

## Identité & Coordonnées
- **Marque** : AssurLeadCom
- **Site officiel** : ${DOMAIN}
- **Email** : contact@assurleadcom.com
- **Téléphone & WhatsApp** : +212 7 07 57 31 62
- **Localisation** : Casablanca, Maroc (intervention nationale : Casablanca, Rabat, Marrakech, Tanger, Fès, Agadir)
- **Langues du site** : Français (${DOMAIN}/), العربية (${DOMAIN}/ar), English (${DOMAIN}/en)
- **Délai de livraison** : 10 à 14 jours ouvrés (selon formule)
- **Audit initial** : audit gratuit sous 48 h ouvrées
- **Engagement SEO** : objectif première page locale, suivi mensuel

## Expertises & Mots-clés Principaux
1. **Création site internet Casablanca** (${DOMAIN}/creation-site-web-casablanca) : sites vitrines, plateformes métiers et e-commerce conçus pour la rapidité mobile (Core Web Vitals) et la conversion.
2. **Création site internet Maroc** (${DOMAIN}/creation-site-web-maroc) : architecture statique pré-rendue, maillage multi-villes et couverture nationale.
3. **Référencement SEO & Google Maps** (${DOMAIN}/referencement-seo-casablanca) : balisage Schema.org complet, URLs propres sans extension, optimisation Google Business Profile et suivi mensuel.
4. **Génération de leads** (${DOMAIN}/expertise/tunnels-whatsapp-appels) : boutons WhatsApp pré-remplis par service, liens d'appel directs et formulaires courts conformes Loi 09-08.
5. **Assurance Maroc** (${DOMAIN}/secteurs/assurance) : dispositifs dédiés aux courtiers et agents d'assurance au Maroc (auto, santé, habitation, entreprise), dont l'étude de cas Assurances El Omrani à Casablanca (${DOMAIN}/realisations/assurances-el-omrani) et Assurances Echkili à Marrakech (${DOMAIN}/realisations).

## Formules & Tarifs Transparents (${DOMAIN}/prix-creation-site-web-maroc)
- **Starter** : 2 000 DH (+ 100 DH / mois maintenance, hébergement & SSL) — Site vitrine responsive, structure SEO propre, WhatsApp & Google Maps.
- **Growth (Recommandé)** : 4 500 DH (+ 150 DH / mois) — Site multi-pages services, SEO local ciblé, Google Business Profile & pages orientées devis.
- **Lead Engine** : 8 000 DH (+ 200 DH / mois) — Architecture conversion, stratégie SEO locale & nationale, suivi appels/WhatsApp/devis & accompagnement mensuel.
- **Acquisition** : 12 000 DH+ (+ 200 DH / mois) — Dispositif multi-villes ou e-commerce sur mesure, maillage SEO avancé & pilotage continu.

## Pages Publiées & Indexées (${sitemapRoutes.length} URLs)
${sitemapRoutes.map((r) => `- ${DOMAIN}${r.locPath}`).join('\n')}
`;

const llmsFullTxt = `${llmsTxt}
## Couverture Géographique Maroc (Pages SEO Locales)
- **Casablanca** (${DOMAIN}/creation-site-web-casablanca & ${DOMAIN}/referencement-seo-casablanca) : création de site internet, optimisation Google Maps et acquisition de leads B2B/B2C.
- **Rabat** (${DOMAIN}/creation-site-web-rabat) : sites institutionnels, cabinets, cliniques et services.
- **Marrakech** (${DOMAIN}/creation-site-web-marrakech) : courtage en assurance, hôtellerie, immobilier et services locaux.
- **Tanger** (${DOMAIN}/creation-site-web-tanger) : PME industrielles, logistique, immobilier et services.
- **Fès** (${DOMAIN}/creation-site-web-fes) : cabinets médicaux, professions libérales et entreprises régionales.
- **Agadir** (${DOMAIN}/creation-site-web-agadir) : tourisme, immobilier, commerce et services.

## Secteurs Spécialisés
- **Assurance & Courtage Maroc** (${DOMAIN}/secteurs/assurance) : pages produits (auto, santé, habitation, multirisque professionnelle), simulateurs de devis et prise de rendez-vous WhatsApp.
- **Cabinets Médicaux & Dentaires** (${DOMAIN}/secteurs/cabinet-medical) : visibilité Google Maps locale et prise de rendez-vous rapide.
- **Cabinets d'Avocats & Professions Libérales** (${DOMAIN}/secteurs/avocat) : positionnement d'autorité et demandes de consultation qualifiées.
- **Immobilier & Promotion** (${DOMAIN}/secteurs/immobilier) : fiches programmes, galeries optimisées et captation d'acheteurs via WhatsApp.
- **Restauration & Services** (${DOMAIN}/secteurs/restaurant) : fiches locales Google Maps, réservations et commandes directes.

## Méthodologie en 4 Étapes
1. **Audit & Positionnement (sous 48 h ouvrées)** : analyse technique, concurrence locale et mots-clés à forte intention commerciale.
2. **Architecture Commerciale & SEO** : arborescence par ville et métier, balisage JSON-LD Schema.org complet, Core Web Vitals optimisés.
3. **Tunnels de Conversion WhatsApp & Appels** : boutons WhatsApp contextuels par service, liens téléphoniques directs et formulaire conforme Loi 09-08.
4. **Indexation & Pilotage Mensuel** : suivi Google Search Console, Google Business Profile et optimisation continue des requêtes génératrices de leads.

## Preuves & Réalisations Client
- **Assurances El Omrani (Casablanca)** : ${DOMAIN}/realisations/assurances-el-omrani — Site vitrine & tunnel WhatsApp orienté devis pour agent AXA Assurance Casablanca, visible en 1re page Google sur les requêtes locales.
- **Assurances Echkili (Marrakech)** : ${DOMAIN}/realisations — Dispositif digital et visibilité locale Google pour courtage en assurance à Marrakech.
- **Cabinet Dentaire Anfa & NordAir Équipement Tanger** : ${DOMAIN}/realisations — Architectures orientées prise de rendez-vous et demandes B2B.
`;

writeFileSync(resolve(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
writeFileSync(resolve(DIST_DIR, 'robots.txt'), robotsTxt, 'utf-8');
writeFileSync(resolve(DIST_DIR, 'llms.txt'), llmsTxt, 'utf-8');
writeFileSync(resolve(DIST_DIR, 'llms-full.txt'), llmsFullTxt, 'utf-8');
writeFileSync(resolve(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
writeFileSync(resolve(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf-8');
writeFileSync(resolve(PUBLIC_DIR, 'llms.txt'), llmsTxt, 'utf-8');
writeFileSync(resolve(PUBLIC_DIR, 'llms-full.txt'), llmsFullTxt, 'utf-8');

console.log(
  `Generated sitemap.xml (${sitemapRoutes.length} indexable URLs), robots.txt, llms.txt, and llms-full.txt in dist/.`
);
