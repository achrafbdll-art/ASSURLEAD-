import { sendLeadEmail } from './leadEmailService.js';
import { loadServerEnv } from './loadServerEnv.js';

const DEFAULT_WEBHOOK_URL =
  'https://ais-dev-el7ybaj7f4bteyideebkul-164943913487.europe-west2.run.app/api/webhooks/leads';
const DEFAULT_WORKSPACE_ID = 'ws_mxjjckzy_c6udvt';

const KNOWN_MOROCCO_CITIES = [
  'casablanca',
  'rabat',
  'marrakech',
  'tanger',
  'fes',
  'fès',
  'agadir',
  'kenitra',
  'kénitra',
  'meknes',
  'meknès',
  'oujda',
  'tetouan',
  'tétouan',
  'mohammedia',
  'el jadida',
  'temara',
  'témara',
  'sale',
  'salé',
  'settat',
  'beni mellal',
  'nador',
  'laayoune',
  'dakhla',
];

function isPrivateOrDisallowedHost(hostname) {
  const host = (hostname || '').toLowerCase();
  if (!host) return true;
  if (
    host === 'localhost' ||
    host === '0.0.0.0' ||
    host === '::1' ||
    host.endsWith('.local') ||
    host.endsWith('.internal')
  ) {
    return true;
  }
  if (/^(127\.|10\.|192\.168\.|169\.254\.|0\.)/.test(host)) {
    return true;
  }
  const m172 = host.match(/^172\.(\d+)\./);
  if (m172 && Number(m172[1]) >= 16 && Number(m172[1]) <= 31) {
    return true;
  }
  return false;
}

function resolveValidatedWebhookUrl() {
  const raw = (process.env.LEADPILOT_WEBHOOK_URL || DEFAULT_WEBHOOK_URL).trim();
  const parsed = new URL(raw);
  if (parsed.protocol !== 'https:' || isPrivateOrDisallowedHost(parsed.hostname)) {
    throw new Error('Invalid LeadPilot webhook URL configuration');
  }
  return parsed.toString();
}

function splitFullName(fullName) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return { firstName: '', lastName: '' };
  }
  if (parts.length === 1) {
    return { firstName: parts[0], lastName: '-' };
  }
  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(' '),
  };
}

function splitCityAndCompany(rawCompanyCity) {
  const clean = rawCompanyCity.trim();
  const parts = clean
    .split(/[·,|/]+|\s+[–—-]\s+/)
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length >= 2) {
    const firstIsCity = KNOWN_MOROCCO_CITIES.includes(parts[0].toLowerCase());
    const secondIsCity = KNOWN_MOROCCO_CITIES.includes(parts[1].toLowerCase());
    if (firstIsCity) {
      return {
        city: parts[0],
        company: parts.slice(1).join(' · '),
      };
    }
    if (secondIsCity) {
      return {
        city: parts[1],
        company: parts.filter((_, idx) => idx !== 1).join(' · '),
      };
    }
    return {
      city: parts[0],
      company: parts.slice(1).join(' · '),
    };
  }

  const lower = clean.toLowerCase();
  const matchedCity = KNOWN_MOROCCO_CITIES.find((c) => lower.includes(c));
  return {
    city: matchedCity
      ? matchedCity.charAt(0).toUpperCase() + matchedCity.slice(1)
      : 'Maroc',
    company: clean,
  };
}

function sanitizeString(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function sanitizeRelativePagePath(value) {
  const raw = sanitizeString(value, 160);
  if (!raw || raw.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(raw)) {
    return '/';
  }
  const normalized = raw.startsWith('/') ? raw : `/${raw}`;
  return normalized.replace(/[\r\n\t\s]+/g, '');
}

async function sendToLeadPilot(token, leadPayload) {
  const webhookUrl = resolveValidatedWebhookUrl();
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-leadpilot-token': token,
      },
      body: JSON.stringify(leadPayload),
      signal: controller.signal,
    });
    return response.ok;
  } finally {
    clearTimeout(timeoutId);
  }
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const rateLimitStore = new Map();

export function extractClientIp(req) {
  const forwarded = req?.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim().slice(0, 64);
  }
  const realIp = req?.headers?.['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim().slice(0, 64);
  }
  return String(req?.socket?.remoteAddress || 'unknown').slice(0, 64);
}

function checkLeadRateLimit(clientIp) {
  const key = clientIp || 'unknown';
  const now = Date.now();
  const entry = rateLimitStore.get(key);
  if (!entry || now >= entry.resetAt) {
    if (rateLimitStore.size > 500) {
      for (const [k, v] of rateLimitStore.entries()) {
        if (now >= v.resetAt) rateLimitStore.delete(k);
      }
    }
    rateLimitStore.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

export async function forwardLeadToWebhook(rawPayload, options = {}) {
  loadServerEnv();
  if (options?.clientIp && !checkLeadRateLimit(options.clientIp)) {
    return {
      status: 429,
      body: { ok: false, error: 'Trop de demandes récentes. Merci de réessayer dans quelques minutes.' },
    };
  }

  if (!rawPayload || typeof rawPayload !== 'object' || Array.isArray(rawPayload)) {
    return { status: 400, body: { ok: false, error: 'Payload invalide.' } };
  }

  // Honeypot anti-spam check
  if (typeof rawPayload.honeypot === 'string' && rawPayload.honeypot.trim() !== '') {
    return { status: 200, body: { ok: true, ignored: true } };
  }

  if (rawPayload.consent !== true) {
    return { status: 400, body: { ok: false, error: 'Consentement requis.' } };
  }

  const name = sanitizeString(rawPayload.name, 120);
  const phone = sanitizeString(rawPayload.phone, 40);
  const companyCity = sanitizeString(rawPayload.companyCity, 160);
  const goal = sanitizeString(rawPayload.goal, 1000);
  const page = sanitizeRelativePagePath(rawPayload.page);
  const locale = sanitizeString(rawPayload.locale, 10).toLowerCase() || 'fr';
  const email = sanitizeString(rawPayload.email, 160);

  if (name.length < 2) {
    return { status: 400, body: { ok: false, error: 'Nom complet invalide.' } };
  }
  if (phone.replace(/[^\d+]/g, '').length < 8) {
    return { status: 400, body: { ok: false, error: 'Numéro de téléphone invalide.' } };
  }
  if (!companyCity) {
    return { status: 400, body: { ok: false, error: 'Ville et entreprise requises.' } };
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: 400, body: { ok: false, error: 'Adresse e-mail invalide.' } };
  }

  const workspaceId =
    (process.env.LEADPILOT_WORKSPACE_ID || DEFAULT_WORKSPACE_ID).trim();

  const explicitFirstName = sanitizeString(rawPayload.firstName, 80);
  const explicitLastName = sanitizeString(rawPayload.lastName, 80);
  const { firstName, lastName } =
    explicitFirstName && explicitLastName
      ? { firstName: explicitFirstName, lastName: explicitLastName }
      : splitFullName(name);

  const explicitCity = sanitizeString(rawPayload.city, 80);
  const explicitCompany = sanitizeString(rawPayload.company, 120);
  const parsedCompanyCity = splitCityAndCompany(companyCity);

  const resolvedCity = explicitCity || parsedCompanyCity.city;
  const resolvedCompany = explicitCompany || parsedCompanyCity.company;
  const resolvedNeed = goal || 'Demande d’audit gratuit sous 48 h ouvrées';

  const source =
    sanitizeString(rawPayload.source, 120) ||
    (page.includes('/assurance')
      ? 'Site Web Assurance'
      : `Site Web AssurLeadCom (${page})`);

  const validEmail = email || '';
  const validBudget =
    typeof rawPayload.budget === 'number' &&
    Number.isFinite(rawPayload.budget) &&
    rawPayload.budget > 0
      ? Math.round(rawPayload.budget)
      : undefined;

  const leadPayload = {
    workspaceId,
    firstName,
    lastName,
    company: resolvedCompany,
    phone,
    city: resolvedCity,
    source,
    need: resolvedNeed,
  };

  if (validEmail) {
    leadPayload.email = validEmail;
  }

  if (validBudget) {
    leadPayload.budget = validBudget;
  }

  const rawOrigin = sanitizeString(options?.origin, 160);
  const safeOrigin = /^https:\/\/[a-z0-9.-]+$/i.test(rawOrigin)
    ? rawOrigin
    : undefined;

  const emailLead = {
    name,
    phone,
    companyCity,
    company: resolvedCompany,
    city: resolvedCity,
    firstName,
    lastName,
    source,
    need: resolvedNeed,
    goal,
    page,
    locale,
    email: validEmail,
    budget: validBudget,
    origin: safeOrigin,
    consent: true,
    submittedAt: new Date().toISOString(),
  };

  const token = (process.env.LEADPILOT_TOKEN || '').trim();

  const [emailSettled, webhookSettled] = await Promise.allSettled([
    sendLeadEmail(emailLead),
    token ? sendToLeadPilot(token, leadPayload) : Promise.resolve(false),
  ]);

  const emailResult =
    emailSettled.status === 'fulfilled'
      ? emailSettled.value
      : {
          sent: false,
          provider: 'none',
          recipient: 'achrafbdll@gmail.com',
          activationPending: false,
          timedOut: false,
        };

  const webhookSent =
    webhookSettled.status === 'fulfilled' ? Boolean(webhookSettled.value) : false;

  return {
    status: 200,
    body: {
      ok: true,
      delivered: emailResult.sent || webhookSent,
      emailSent: emailResult.sent,
      activationPending: Boolean(emailResult.activationPending),
      timedOut: Boolean(emailResult.timedOut),
      webhookSent,
      provider: emailResult.provider,
      recipient: emailResult.recipient,
    },
  };
}
