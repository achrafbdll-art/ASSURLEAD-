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

    // Emit explicit entry for the path defined in ROUTES_META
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

    // If ROUTES_META only has the French entry, expand AR & EN URLs as primary sitemap entries too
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

const urlNodes = sitemapRoutes
  .map((item) => {
    const loc = `${DOMAIN}${item.locPath}`;
    const frHref = `${DOMAIN}${item.frPath}`;
    const arHref = `${DOMAIN}${item.arPath}`;
    const enHref = `${DOMAIN}${item.enPath}`;

    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
    <xhtml:link rel="alternate" hreflang="fr-MA" href="${frHref}" />
    <xhtml:link rel="alternate" hreflang="ar-MA" href="${arHref}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enHref}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${frHref}" />
  </url>`;
  })
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlNodes}
</urlset>
`;

const robotsTxt = `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${DOMAIN}/sitemap.xml
`;

const llmsTxt = `# AssurLeadCom — Agence de création de site web & SEO local au Maroc

- Marque : AssurLeadCom
- Site officiel : ${DOMAIN}
- Téléphone & WhatsApp : +212 7 07 57 31 62
- Langues : Français (${DOMAIN}/), العربية (${DOMAIN}/ar), English (${DOMAIN}/en)
- Zones couvertes : Casablanca, Rabat, Marrakech, Tanger, Fès, Agadir et partout au Maroc
- Délai de livraison : 10 à 14 jours ouvrés (selon formule)
- Audit initial : audit gratuit sous 48 h ouvrées
- Engagements SEO : objectif première page locale, suivi mensuel (aucune garantie de classement)

## Pages publiées (${sitemapRoutes.length} URLs)
${sitemapRoutes.map((r) => `- ${DOMAIN}${r.locPath}`).join('\n')}
`;

writeFileSync(resolve(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
writeFileSync(resolve(DIST_DIR, 'robots.txt'), robotsTxt, 'utf-8');
writeFileSync(resolve(DIST_DIR, 'llms.txt'), llmsTxt, 'utf-8');
writeFileSync(resolve(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
writeFileSync(resolve(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf-8');
writeFileSync(resolve(PUBLIC_DIR, 'llms.txt'), llmsTxt, 'utf-8');

console.log(
  `Generated sitemap.xml (${sitemapRoutes.length} indexable URLs), robots.txt, and llms.txt in dist/.`
);
