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
    .split(/[·,|/\-]+/)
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

export async function forwardLeadToWebhook(rawPayload) {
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
  const page = sanitizeString(rawPayload.page, 160) || '/';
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

  const token = (process.env.LEADPILOT_TOKEN || '').trim();
  if (!token) {
    return {
      status: 503,
      body: { ok: false, error: 'LEADPILOT_TOKEN non configuré sur le serveur.' },
    };
  }

  const workspaceId =
    (process.env.LEADPILOT_WORKSPACE_ID || DEFAULT_WORKSPACE_ID).trim();
  const webhookUrl = resolveValidatedWebhookUrl();

  const explicitFirstName = sanitizeString(rawPayload.firstName, 80);
  const explicitLastName = sanitizeString(rawPayload.lastName, 80);
  const { firstName, lastName } =
    explicitFirstName && explicitLastName
      ? { firstName: explicitFirstName, lastName: explicitLastName }
      : splitFullName(name);

  const explicitCity = sanitizeString(rawPayload.city, 80);
  const explicitCompany = sanitizeString(rawPayload.company, 120);
  const parsedCompanyCity = splitCityAndCompany(companyCity);

  const source =
    sanitizeString(rawPayload.source, 120) ||
    (page.includes('/assurance')
      ? 'Site Web Assurance'
      : `Site Web AssurLeadCom (${page})`);

  const leadPayload = {
    workspaceId,
    firstName,
    lastName,
    company: explicitCompany || parsedCompanyCity.company,
    phone,
    city: explicitCity || parsedCompanyCity.city,
    source,
    need: goal || 'Demande d’audit gratuit sous 48 h ouvrées',
  };

  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    leadPayload.email = email;
  }

  if (
    typeof rawPayload.budget === 'number' &&
    Number.isFinite(rawPayload.budget) &&
    rawPayload.budget > 0
  ) {
    leadPayload.budget = Math.round(rawPayload.budget);
  }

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

    if (!response.ok) {
      return {
        status: 502,
        body: { ok: false, error: 'Erreur lors de la transmission au CRM.' },
      };
    }

    return { status: 200, body: { ok: true } };
  } catch {
    return {
      status: 502,
      body: { ok: false, error: 'Impossible de joindre le webhook LeadPilot.' },
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
