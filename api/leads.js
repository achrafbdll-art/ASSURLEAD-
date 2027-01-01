import { extractClientIp, forwardLeadToWebhook } from '../src/server/leadWebhookService.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const body =
      typeof req.body === 'string'
        ? JSON.parse(req.body || '{}')
        : req.body || {};
    const result = await forwardLeadToWebhook(body, {
      clientIp: extractClientIp(req),
      origin: req.headers?.origin,
    });
    return res.status(result.status).json(result.body);
  } catch {
    return res.status(400).json({ ok: false, error: 'Requête JSON invalide.' });
  }
}
