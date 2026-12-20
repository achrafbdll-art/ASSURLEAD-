import http from 'http';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';
import { extractClientIp, forwardLeadToWebhook } from './src/server/leadWebhookService.js';
import { handleBusinessCardRequest } from './src/server/businessCardService.js';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const DIST_DIR = path.join(__dirname, 'dist');
const SITE_DOMAIN = 'https://www.assurleadcom.com';

const LEGACY_HTML_REDIRECTS = new Map([
  ['/index.html', '/'],
  ['/ar/index.html', '/ar'],
  ['/en/index.html', '/en'],
  ['/creation-site-web-casablanca.html', '/creation-site-web-casablanca'],
  ['/expertise.html', '/expertise'],
  ['/ar/expertise.html', '/ar/expertise'],
  ['/en/expertise.html', '/en/expertise'],
  ['/creation-site-web-maroc.html', '/creation-site-web-maroc'],
  ['/referencement-seo-casablanca.html', '/referencement-seo-casablanca'],
  ['/rabat', '/creation-site-web-rabat'],
  ['/rabat.html', '/creation-site-web-rabat'],
  ['/marrakech', '/creation-site-web-marrakech'],
  ['/marrakech.html', '/creation-site-web-marrakech'],
  ['/tanger', '/creation-site-web-tanger'],
  ['/tanger.html', '/creation-site-web-tanger'],
  ['/fes', '/creation-site-web-fes'],
  ['/fes.html', '/creation-site-web-fes'],
  ['/agadir', '/creation-site-web-agadir'],
  ['/agadir.html', '/creation-site-web-agadir'],
  ['/generation-leads-assurance-maroc', '/secteurs/assurance'],
  ['/generation-leads-assurance-maroc.html', '/secteurs/assurance'],
  ['/realisations.html', '/realisations'],
  ['/realisation-el-omrani', '/realisations/assurances-el-omrani'],
  ['/realisation-el-omrani.html', '/realisations/assurances-el-omrani'],
  ['/realisation-sechkili', '/realisations'],
  ['/realisation-sechkili.html', '/realisations'],
  ['/approche', '/a-propos'],
  ['/approche.html', '/a-propos'],
  ['/diagnostic', '/contact'],
  ['/diagnostic.html', '/contact'],
  ['/audit-geo-local', '/referencement-seo-casablanca'],
  ['/audit-geo-local.html', '/referencement-seo-casablanca'],
  ['/seo-optimisation', '/creation-site-web-maroc'],
  ['/seo-optimisation.html', '/creation-site-web-maroc'],
  ['/referencement-google', '/referencement-seo-casablanca'],
  ['/referencement-google.html', '/referencement-seo-casablanca'],
  ['/targeting-reseaux-sociaux', '/creation-site-web-maroc'],
  ['/targeting-reseaux-sociaux.html', '/creation-site-web-maroc'],
  ['/assurance-maroc', '/secteurs/assurance'],
  ['/assurance-maroc.html', '/secteurs/assurance'],
  ['/creation-site-internet-casablanca', '/creation-site-web-casablanca'],
  ['/creation-site-internet-casablanca.html', '/creation-site-web-casablanca'],
  ['/creation-site-internet-maroc', '/creation-site-web-maroc'],
  ['/creation-site-internet-maroc.html', '/creation-site-web-maroc'],
  ['/referencement', '/referencement-seo-casablanca'],
  ['/referencement.html', '/referencement-seo-casablanca'],
  ['/referencement-maroc', '/referencement-seo-casablanca'],
  ['/referencement-maroc.html', '/referencement-seo-casablanca'],
  ['/generation-de-leads', '/creation-site-web-maroc'],
  ['/generation-de-leads.html', '/creation-site-web-maroc'],
  ['/generation-de-leads-maroc', '/creation-site-web-maroc'],
  ['/generation-de-leads-maroc.html', '/creation-site-web-maroc'],
  ['/simulateur-roi-3d', '/prix-creation-site-web-maroc'],
  ['/simulateur-roi-3d.html', '/prix-creation-site-web-maroc'],
]);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
};

const COMPRESSIBLE_EXTS = new Set([
  '.html',
  '.css',
  '.js',
  '.json',
  '.xml',
  '.txt',
  '.svg',
  '.webmanifest',
]);

function sendRedirect(res, location) {
  res.statusCode = 301;
  res.setHeader('Location', location);
  res.end();
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.end(JSON.stringify(payload));
}

function readJsonBody(req, maxBytes = 16384) {
  return new Promise((resolve, reject) => {
    let raw = '';
    let bytes = 0;
    req.on('data', (chunk) => {
      bytes += chunk.length;
      if (bytes > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      raw += chunk.toString('utf8');
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

function streamFileResponse(req, res, filePath, ext, statusCode = 200) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');

  if (statusCode === 404) {
    res.setHeader('Cache-Control', 'no-store, max-age=0');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  } else if (ext === '.html') {
    res.setHeader('Cache-Control', 'public, max-age=300, stale-while-revalidate=86400');
    res.setHeader(
      'X-Robots-Tag',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    res.setHeader('Link', `<${SITE_DOMAIN}/sitemap.xml>; rel="sitemap"`);
  } else if (filePath.includes(`${path.sep}assets${path.sep}`)) {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  } else {
    res.setHeader('Cache-Control', 'public, max-age=86400');
  }

  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  const useGzip = COMPRESSIBLE_EXTS.has(ext) && /\bgzip\b/i.test(acceptEncoding);
  if (COMPRESSIBLE_EXTS.has(ext)) {
    res.setHeader('Vary', 'Accept-Encoding');
  }

  if (req.method === 'HEAD') {
    if (useGzip) {
      res.setHeader('Content-Encoding', 'gzip');
    }
    res.end();
    return;
  }

  const fileStream = fs.createReadStream(filePath);
  if (useGzip) {
    res.setHeader('Content-Encoding', 'gzip');
    fileStream.pipe(zlib.createGzip()).pipe(res);
  } else {
    fileStream.pipe(res);
  }
}

const server = http.createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');

  const rawPath = (req.url || '/').split('?')[0];
  let decodedPath = '/';
  try {
    decodedPath = decodeURIComponent(rawPath);
  } catch {
    res.statusCode = 400;
    res.end('Bad Request');
    return;
  }

  if (decodedPath === '/api/leads' || decodedPath === '/api/leads/') {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    }
    try {
      const payload = await readJsonBody(req);
      const result = await forwardLeadToWebhook(payload, {
        clientIp: extractClientIp(req),
      });
      return sendJson(res, result.status, result.body);
    } catch (err) {
      const statusCode = err?.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400;
      return sendJson(res, statusCode, { ok: false, error: 'Requête JSON invalide.' });
    }
  }

  if (decodedPath === '/api/business-card' || decodedPath === '/api/business-card/') {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    }
    try {
      const payload = await readJsonBody(req);
      const result = await handleBusinessCardRequest(payload, {
        clientIp: extractClientIp(req),
      });
      return sendJson(res, result.status, result.body);
    } catch (err) {
      const statusCode = err?.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400;
      return sendJson(res, statusCode, { ok: false, error: 'Requête JSON invalide.' });
    }
  }

  if (LEGACY_HTML_REDIRECTS.has(decodedPath)) {
    return sendRedirect(res, LEGACY_HTML_REDIRECTS.get(decodedPath));
  }

  if (decodedPath.length > 1 && decodedPath.endsWith('/')) {
    return sendRedirect(res, decodedPath.slice(0, -1));
  }

  if (decodedPath.endsWith('.html') && decodedPath !== '/404.html') {
    const cleanTarget = decodedPath.slice(0, -5) || '/';
    return sendRedirect(res, cleanTarget);
  }

  const normalized = path.posix.normalize(decodedPath);
  const candidates = [];

  if (normalized === '/') {
    candidates.push(path.join(DIST_DIR, 'index.html'));
  } else if (path.extname(normalized)) {
    candidates.push(path.join(DIST_DIR, normalized));
  } else {
    candidates.push(path.join(DIST_DIR, `${normalized}.html`));
    candidates.push(path.join(DIST_DIR, normalized, 'index.html'));
  }

  for (const candidate of candidates) {
    if (candidate.startsWith(DIST_DIR) && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      const ext = path.extname(candidate).toLowerCase();
      streamFileResponse(req, res, candidate, ext, 200);
      return;
    }
  }

  const notFoundPath = path.join(DIST_DIR, '404.html');
  if (fs.existsSync(notFoundPath)) {
    streamFileResponse(req, res, notFoundPath, '.html', 404);
  } else {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    res.end('404 - Page introuvable');
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[AssurLeadCom Server] Running on http://0.0.0.0:${PORT}`);
});

