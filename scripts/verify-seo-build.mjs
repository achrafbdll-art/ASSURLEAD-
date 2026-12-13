import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { gzipSync } from 'node:zlib';

const DIST_DIR = resolve(process.cwd(), 'dist');
const ASSETS_DIR = join(DIST_DIR, 'assets');

const EXPERTISE_SLUGS = [
  'core-web-vitals',
  'seo-local-google-maps',
  'tunnels-whatsapp-appels',
  'design-conceptuel-canvas-2d',
  'accessibilite-multilingue',
  'tracking-pilotage-continu',
];

const PRIMARY_BASE_PATHS = [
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
  'realisations',
  'realisations/assurances-el-omrani',
  'blog',
  'a-propos',
  'contact',
  'mentions-legales',
  'confidentialite',
  'cgv',
];

const PAGES_TO_CHECK = [
  { file: 'index.html', expectedCanonical: 'https://www.assurleadcom.com/', checkTitleLength: true, allowNoindex: false },
  { file: 'ar.html', expectedCanonical: 'https://www.assurleadcom.com/ar', checkTitleLength: true, allowNoindex: false },
  { file: 'en.html', expectedCanonical: 'https://www.assurleadcom.com/en', checkTitleLength: true, allowNoindex: false },
  { file: 'expertise.html', expectedCanonical: 'https://www.assurleadcom.com/expertise', checkTitleLength: true, allowNoindex: false },
  { file: 'ar/expertise.html', expectedCanonical: 'https://www.assurleadcom.com/ar/expertise', checkTitleLength: true, allowNoindex: false },
  { file: 'en/expertise.html', expectedCanonical: 'https://www.assurleadcom.com/en/expertise', checkTitleLength: true, allowNoindex: false },
  ...EXPERTISE_SLUGS.flatMap((slug) => [
    { file: `expertise/${slug}.html`, expectedCanonical: `https://www.assurleadcom.com/expertise/${slug}`, checkTitleLength: true, allowNoindex: false },
    { file: `ar/expertise/${slug}.html`, expectedCanonical: `https://www.assurleadcom.com/ar/expertise/${slug}`, checkTitleLength: true, allowNoindex: false },
    { file: `en/expertise/${slug}.html`, expectedCanonical: `https://www.assurleadcom.com/en/expertise/${slug}`, checkTitleLength: true, allowNoindex: false },
  ]),
  ...PRIMARY_BASE_PATHS.flatMap((slug) => [
    { file: `${slug}.html`, expectedCanonical: `https://www.assurleadcom.com/${slug}`, checkTitleLength: true, allowNoindex: false },
    { file: `ar/${slug}.html`, expectedCanonical: `https://www.assurleadcom.com/ar/${slug}`, checkTitleLength: true, allowNoindex: false },
    { file: `en/${slug}.html`, expectedCanonical: `https://www.assurleadcom.com/en/${slug}`, checkTitleLength: true, allowNoindex: false },
  ]),
  { file: '404.html', expectedCanonical: 'https://www.assurleadcom.com/404', checkTitleLength: true, allowNoindex: true },
  { file: 'ar/404.html', expectedCanonical: 'https://www.assurleadcom.com/ar/404', checkTitleLength: true, allowNoindex: true },
  { file: 'en/404.html', expectedCanonical: 'https://www.assurleadcom.com/en/404', checkTitleLength: true, allowNoindex: true },
];

const FORBIDDEN_PATTERNS = [
  'ASSURLEADCOM',
  'Top 3 garanti',
  'Répond en 1s',
  'me-preloader',
  '+42 leads',
  'PlannedPageStub',
  'À RÉDIGER EN',
];

let failed = false;
const seenTitles = new Set();
const seenDescriptions = new Set();

function fail(msg) {
  console.error(`FAIL: ${msg}`);
  failed = true;
}

for (const page of PAGES_TO_CHECK) {
  const fullPath = join(DIST_DIR, page.file);
  if (!existsSync(fullPath)) {
    fail(`Missing pre-rendered HTML file: dist/${page.file}`);
    continue;
  }

  const html = readFileSync(fullPath, 'utf-8');

  // 1. Pre-rendered text check (readable without JS)
  const rootMatch = html.match(/<div id="root"[^>]*>([\s\S]*?)<\/div>\s*<script/);
  if (!rootMatch || rootMatch[1].replace(/<[^>]+>/g, '').trim().length < 80) {
    fail(`dist/${page.file}: #root has insufficient pre-rendered text without JS.`);
  }

  // 2. Single H1 check
  const h1Matches = html.match(/<h1[\s>]/g) || [];
  if (h1Matches.length !== 1) {
    fail(`dist/${page.file}: expected exactly 1 <h1>, found ${h1Matches.length}.`);
  }

  // 3. Robots / Noindex check
  const robotsContent =
    html.match(/<meta[^>]*name="robots"[^>]*content="([^"]*)"/i)?.[1] || '';
  const googlebotContent =
    html.match(/<meta[^>]*name="googlebot"[^>]*content="([^"]*)"/i)?.[1] || '';
  if (!page.allowNoindex) {
    if (
      html.includes('noindex') ||
      !robotsContent.includes('index') ||
      !robotsContent.includes('follow') ||
      googlebotContent.includes('noindex')
    ) {
      fail(
        `dist/${page.file}: public page must declare index, follow and never noindex (got robots="${robotsContent}").`
      );
    }
  } else if (!robotsContent.includes('noindex')) {
    fail(`dist/${page.file}: error page must declare noindex.`);
  }

  // 4. Title check
  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/);
  if (!titleMatch) {
    fail(`dist/${page.file}: missing <title>.`);
  } else {
    const title = titleMatch[1].trim();
    if (seenTitles.has(title)) fail(`dist/${page.file}: duplicate title "${title}".`);
    seenTitles.add(title);
    if (page.checkTitleLength && title.length > 60) {
      fail(`dist/${page.file}: title exceeds 60 chars (${title.length}): "${title}".`);
    }
  }

  // 5. Meta description check
  const descMatch = html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/);
  if (!descMatch) {
    fail(`dist/${page.file}: missing <meta name="description">.`);
  } else {
    const desc = descMatch[1].trim();
    if (seenDescriptions.has(desc)) fail(`dist/${page.file}: duplicate description.`);
    seenDescriptions.add(desc);
    if (desc.length > 155) {
      fail(`dist/${page.file}: description exceeds 155 chars (${desc.length}).`);
    }
  }

  // 5b. Meta keywords check
  const kwMatch = html.match(/<meta[^>]*name="keywords"[^>]*content="([^"]*)"/);
  if (!kwMatch || kwMatch[1].trim().length < 15) {
    fail(`dist/${page.file}: missing or empty <meta name="keywords">.`);
  }

  // 6. Canonical & hreflang check
  const canonicalMatch = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/);
  if (!canonicalMatch || canonicalMatch[1] !== page.expectedCanonical) {
    fail(
      `dist/${page.file}: canonical mismatch (expected "${page.expectedCanonical}", got "${canonicalMatch ? canonicalMatch[1] : 'none'}").`
    );
  }
  if (!html.includes('hrefLang="fr-MA"') && !html.includes('hreflang="fr-MA"')) {
    fail(`dist/${page.file}: missing hreflang="fr-MA".`);
  }
  if (!html.includes('hrefLang="ar-MA"') && !html.includes('hreflang="ar-MA"')) {
    fail(`dist/${page.file}: missing hreflang="ar-MA".`);
  }
  if (!html.includes('hrefLang="en"') && !html.includes('hreflang="en"')) {
    fail(`dist/${page.file}: missing hreflang="en".`);
  }

  // 7. JSON-LD validity & placeholder check
  const ldMatches = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  if (ldMatches.length === 0) {
    fail(`dist/${page.file}: missing JSON-LD script.`);
  } else {
    for (const m of ldMatches) {
      if (m[1].includes('[TÉLÉPHONE]') || m[1].includes('[ADRESSE]')) {
        fail(`dist/${page.file}: JSON-LD contains raw placeholder.`);
      }
      try {
        JSON.parse(m[1]);
      } catch (e) {
        fail(`dist/${page.file}: invalid JSON-LD (${e.message}).`);
      }
    }
  }

  // 8. Forbidden terms check
  for (const term of FORBIDDEN_PATTERNS) {
    if (html.includes(term)) {
      fail(`dist/${page.file}: contains forbidden string "${term}".`);
    }
  }
}

// 9. Check initial JS payload referenced by index.html (entry + modulepreload)
const indexHtml = readFileSync(join(DIST_DIR, 'index.html'), 'utf-8');
const jsRefs = new Set([
  ...[...indexHtml.matchAll(/src="(\/assets\/[^"]+\.js)"/g)].map((m) => m[1]),
  ...[...indexHtml.matchAll(/href="(\/assets\/[^"]+\.js)"/g)].map((m) => m[1]),
]);
let totalInitialJsBytes = 0;
let totalInitialJsGzipBytes = 0;
for (const rel of jsRefs) {
  const filePath = join(DIST_DIR, rel.replace(/^\//, ''));
  if (existsSync(filePath)) {
    const buf = readFileSync(filePath);
    totalInitialJsBytes += buf.length;
    totalInitialJsGzipBytes += gzipSync(buf).length;
  }
}
const totalRawKb = (totalInitialJsBytes / 1024).toFixed(1);
const totalGzipKb = (totalInitialJsGzipBytes / 1024).toFixed(1);
console.log(
  `Verified ${PAGES_TO_CHECK.length} pre-rendered HTML files. Initial JS referenced by dist/index.html: ${totalRawKb} KB raw / ${totalGzipKb} KB gzip (${jsRefs.size} file(s))`
);

if (totalInitialJsGzipBytes > 200 * 1024) {
  fail(`Initial JS gzipped (${totalGzipKb} KB) exceeds 200 KB limit.`);
}

// List generated CSS & JS sizes
if (existsSync(ASSETS_DIR)) {
  const assetFiles = readdirSync(ASSETS_DIR).filter((f) => f.endsWith('.js') || f.endsWith('.css'));
  for (const f of assetFiles) {
    const kb = (statSync(join(ASSETS_DIR, f)).size / 1024).toFixed(1);
    console.log(`  asset ${f}: ${kb} KB`);
  }
}

// 10. Verify generated SEO & AI discovery artifacts
for (const seoFile of ['sitemap.xml', 'robots.txt', 'llms.txt', 'llms-full.txt']) {
  const seoPath = join(DIST_DIR, seoFile);
  if (!existsSync(seoPath) || statSync(seoPath).size < 100) {
    fail(`Missing or empty generated SEO file: dist/${seoFile}`);
  }
}

if (failed) {
  process.exit(1);
}

console.log('ALL SEO & BUILD CHECKS PASSED.');
