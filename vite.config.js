import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { extractClientIp, forwardLeadToWebhook } from './src/server/leadWebhookService.js';

function leadWebhookDevPlugin() {
  return {
    name: 'lead-webhook-dev-api',
    configureServer(server) {
      server.middlewares.use('/api/leads', (req, res, next) => {
        if (req.url && req.url !== '/' && !req.url.startsWith('/?')) {
          return next();
        }
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Allow', 'POST');
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
          return;
        }
        let raw = '';
        let bytes = 0;
        req.on('data', (chunk) => {
          bytes += chunk.length;
          if (bytes > 16384) {
            res.statusCode = 413;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ ok: false, error: 'Payload too large' }));
            req.destroy();
            return;
          }
          raw += chunk.toString('utf8');
        });
        req.on('end', async () => {
          if (res.writableEnded) return;
          try {
            const payload = raw ? JSON.parse(raw) : {};
            const result = await forwardLeadToWebhook(payload, {
              clientIp: extractClientIp(req),
              origin: req.headers?.origin,
            });
            res.statusCode = result.status;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.setHeader('Cache-Control', 'no-store, max-age=0');
            res.end(JSON.stringify(result.body));
          } catch {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ ok: false, error: 'Requête JSON invalide.' }));
          }
        });
      });

      server.middlewares.use((req, res, next) => {
        if ((req.method === 'GET' || req.method === 'HEAD') && req.url) {
          const [pathname, query] = req.url.split('?');
          const suffix = query ? `?${query}` : '';
          const localeIndexMap = {
            '/index.html': '/',
            '/ar/index.html': '/ar',
            '/en/index.html': '/en',
          };
          if (localeIndexMap[pathname]) {
            res.statusCode = 302;
            res.setHeader('Location', `${localeIndexMap[pathname]}${suffix}`);
            res.end();
            return;
          }
          const isInternal =
            pathname.startsWith('/api/') ||
            pathname.startsWith('/@') ||
            pathname.startsWith('/src/') ||
            pathname.startsWith('/node_modules/') ||
            pathname.startsWith('/assets/');
          const hasExtension = /\.[a-z0-9]+$/i.test(pathname);
          const isLegacyHtml = pathname.endsWith('.html');
          if (!isInternal && (isLegacyHtml || (!hasExtension && pathname !== '/'))) {
            req.url = '/index.html';
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), leadWebhookDevPlugin()],
  server: {
    port: 3000,
    host: '0.0.0.0',
    strictPort: true,
    allowedHosts: true,
    cors: true,
    hmr: false,
  },
  preview: {
    allowedHosts: true,
  },
  ssgOptions: {
    entry: 'src/main.tsx',
    mode: 'production',
    dirStyle: 'flat',
    formatting: 'none',
    crittersOptions: false,
  },
  build: {
    outDir: 'dist',
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom') || id.includes('node_modules/react-router-dom')) {
            return 'react-vendor';
          }
        },
      },
    },
  },
});
