import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { extractClientIp, forwardLeadToWebhook } from './src/server/leadWebhookService.js';
import { handleBusinessCardRequest } from './src/server/businessCardService.js';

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

      server.middlewares.use('/api/business-card', (req, res, next) => {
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
            const result = await handleBusinessCardRequest(payload, {
              clientIp: extractClientIp(req),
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
