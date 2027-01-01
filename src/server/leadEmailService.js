import nodemailer from 'nodemailer';
import { loadServerEnv } from './loadServerEnv.js';

const DEFAULT_NOTIFICATION_EMAIL = 'achrafbdll@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderBreaks(value) {
  return String(value || '').replace(/[\r\n]+/g, ' ').trim();
}

export function resolveNotificationRecipient() {
  const configured = stripHeaderBreaks(
    process.env.LEAD_NOTIFICATION_EMAIL || DEFAULT_NOTIFICATION_EMAIL
  );
  return EMAIL_REGEX.test(configured) ? configured : DEFAULT_NOTIFICATION_EMAIL;
}

function sanitizeRelativePagePath(value) {
  const raw = stripHeaderBreaks(value || '/');
  if (!raw || raw.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(raw)) {
    return '/';
  }
  return raw.startsWith('/') ? raw : `/${raw}`;
}

function formatCasablancaDate(isoString) {
  try {
    return new Intl.DateTimeFormat('fr-FR', {
      timeZone: 'Africa/Casablanca',
      dateStyle: 'full',
      timeStyle: 'short',
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

function buildLeadDetails(lead) {
  const safeName = stripHeaderBreaks(lead.name);
  const safeFirstName = stripHeaderBreaks(lead.firstName);
  const safeLastName = stripHeaderBreaks(lead.lastName);
  const safePhone = stripHeaderBreaks(lead.phone);
  const safeCompanyCity = stripHeaderBreaks(lead.companyCity);
  const safeCity = stripHeaderBreaks(lead.city);
  const safeCompany = stripHeaderBreaks(lead.company);
  const safePage = sanitizeRelativePagePath(lead.page);
  const fullPageUrl = `https://www.assurleadcom.com${safePage}`;
  const safeLocale = stripHeaderBreaks(lead.locale || 'fr').toUpperCase();
  const safeSource = stripHeaderBreaks(lead.source || `Site Web AssurLeadCom (${safePage})`);
  const cleanGoal = String(
    lead.need || lead.goal || 'Demande d’audit gratuit sous 48 h ouvrées'
  ).trim();
  const rawEmail = stripHeaderBreaks(lead.email);
  const safeEmail = rawEmail && EMAIL_REGEX.test(rawEmail) ? rawEmail : '';
  const safeBudget =
    typeof lead.budget === 'number' && Number.isFinite(lead.budget) && lead.budget > 0
      ? `${Math.round(lead.budget).toLocaleString('fr-FR')} MAD`
      : '';

  const digitsPhone = safePhone.replace(/[^\d]/g, '');
  const waDigits = digitsPhone.startsWith('0')
    ? `212${digitsPhone.slice(1)}`
    : digitsPhone;
  const waHref = waDigits.length >= 8 ? `https://wa.me/${waDigits}` : '';
  const telHref = digitsPhone.length >= 8 ? `tel:+${waDigits}` : '';

  const timestampIso = stripHeaderBreaks(lead.submittedAt) || new Date().toISOString();
  const dateMaroc = formatCasablancaDate(timestampIso);
  const consentLabel = lead.consent === false ? 'Non précisé' : 'Oui — accepté (Loi 09-08)';

  return {
    safeName,
    safeFirstName,
    safeLastName,
    safePhone,
    safeCompanyCity,
    safeCity,
    safeCompany,
    safePage,
    fullPageUrl,
    safeLocale,
    safeSource,
    cleanGoal,
    safeEmail,
    safeBudget,
    waHref,
    telHref,
    timestampIso,
    dateMaroc,
    consentLabel,
  };
}

export function formatLeadEmailContent(lead) {
  const d = buildLeadDetails(lead);
  const subject = stripHeaderBreaks(
    `[Nouveau Lead AssurLeadCom] ${d.safeName} — ${d.safeCity || d.safeCompanyCity} (${d.safePhone})`
  );

  const text = [
    'Nouveau prospect depuis le formulaire de contact AssurLeadCom',
    '============================================================',
    `Nom complet           : ${d.safeName}`,
    d.safeFirstName ? `Prénom                : ${d.safeFirstName}` : null,
    d.safeLastName && d.safeLastName !== '-' ? `Nom                   : ${d.safeLastName}` : null,
    `Téléphone / WhatsApp  : ${d.safePhone}`,
    d.safeEmail ? `E-mail                : ${d.safeEmail}` : 'E-mail                : Non renseigné',
    `Ville & Entreprise    : ${d.safeCompanyCity}`,
    `Ville détectée        : ${d.safeCity || 'Maroc'}`,
    `Entreprise            : ${d.safeCompany || d.safeCompanyCity}`,
    d.safeBudget ? `Budget estimé         : ${d.safeBudget}` : null,
    `Besoin / Projet       : ${d.cleanGoal}`,
    `Source                : ${d.safeSource}`,
    `Page d'origine        : ${d.fullPageUrl}`,
    `Langue                : ${d.safeLocale}`,
    `Consentement 09-08    : ${d.consentLabel}`,
    `Date (Maroc)          : ${d.dateMaroc}`,
    `Date (UTC)            : ${d.timestampIso}`,
    d.waHref ? `Répondre sur WhatsApp : ${d.waHref}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const html = `
<!doctype html>
<html lang="fr">
<body style="margin:0;padding:24px;background:#030714;color:#f8fafc;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:620px;margin:0 auto;background:#07122c;border:1px solid #1e3a5f;border-radius:12px;overflow:hidden;">
    <div style="padding:20px 24px;background:#050d24;border-bottom:1px solid #1e3a5f;">
      <p style="margin:0 0 6px;font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#00ff41;font-weight:700;">AssurLeadCom · Nouveau Prospect</p>
      <h1 style="margin:0;font-size:20px;color:#ffffff;">${escapeHtml(d.safeName)} — ${escapeHtml(d.safeCity || d.safeCompanyCity)}</h1>
    </div>
    <div style="padding:22px 24px;">
      <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.55;">
        <tr><td style="padding:8px 0;color:#94a3b8;width:165px;border-bottom:1px solid #0f2544;">Nom complet</td><td style="padding:8px 0;color:#ffffff;font-weight:700;border-bottom:1px solid #0f2544;">${escapeHtml(d.safeName)}</td></tr>
        <tr><td style="padding:8px 0;color:#94a3b8;border-bottom:1px solid #0f2544;">Téléphone / WhatsApp</td><td style="padding:8px 0;border-bottom:1px solid #0f2544;">${d.telHref ? `<a href="${escapeHtml(d.telHref)}" style="color:#00ff41;font-weight:700;text-decoration:none;">${escapeHtml(d.safePhone)}</a>` : `<span style="color:#00ff41;font-weight:700;">${escapeHtml(d.safePhone)}</span>`}</td></tr>
        <tr><td style="padding:8px 0;color:#94a3b8;border-bottom:1px solid #0f2544;">E-mail</td><td style="padding:8px 0;border-bottom:1px solid #0f2544;">${d.safeEmail ? `<a href="mailto:${escapeHtml(d.safeEmail)}" style="color:#38bdf8;text-decoration:none;">${escapeHtml(d.safeEmail)}</a>` : '<span style="color:#64748b;">Non renseigné</span>'}</td></tr>
        <tr><td style="padding:8px 0;color:#94a3b8;border-bottom:1px solid #0f2544;">Ville &amp; Entreprise</td><td style="padding:8px 0;color:#ffffff;border-bottom:1px solid #0f2544;">${escapeHtml(d.safeCompanyCity)}</td></tr>
        <tr><td style="padding:8px 0;color:#94a3b8;border-bottom:1px solid #0f2544;">Ville / Entreprise</td><td style="padding:8px 0;color:#cbd5e1;border-bottom:1px solid #0f2544;">${escapeHtml(d.safeCity || 'Maroc')} · ${escapeHtml(d.safeCompany || d.safeCompanyCity)}</td></tr>
        ${d.safeBudget ? `<tr><td style="padding:8px 0;color:#94a3b8;border-bottom:1px solid #0f2544;">Budget estimé</td><td style="padding:8px 0;color:#ffffff;border-bottom:1px solid #0f2544;">${escapeHtml(d.safeBudget)}</td></tr>` : ''}
        <tr><td style="padding:8px 0;color:#94a3b8;vertical-align:top;border-bottom:1px solid #0f2544;">Besoin / Projet</td><td style="padding:8px 0;color:#e2e8f0;border-bottom:1px solid #0f2544;">${escapeHtml(d.cleanGoal).replace(/\n/g, '<br />')}</td></tr>
        <tr><td style="padding:8px 0;color:#94a3b8;border-bottom:1px solid #0f2544;">Source</td><td style="padding:8px 0;color:#cbd5e1;border-bottom:1px solid #0f2544;">${escapeHtml(d.safeSource)}</td></tr>
        <tr><td style="padding:8px 0;color:#94a3b8;border-bottom:1px solid #0f2544;">Page d’origine</td><td style="padding:8px 0;border-bottom:1px solid #0f2544;"><a href="${escapeHtml(d.fullPageUrl)}" style="color:#38bdf8;text-decoration:none;">${escapeHtml(d.fullPageUrl)}</a> (${escapeHtml(d.safeLocale)})</td></tr>
        <tr><td style="padding:8px 0;color:#94a3b8;border-bottom:1px solid #0f2544;">Consentement Loi 09-08</td><td style="padding:8px 0;color:#cbd5e1;border-bottom:1px solid #0f2544;">${escapeHtml(d.consentLabel)}</td></tr>
        <tr><td style="padding:8px 0;color:#94a3b8;">Date (Maroc)</td><td style="padding:8px 0;color:#94a3b8;">${escapeHtml(d.dateMaroc)} (${escapeHtml(d.timestampIso)})</td></tr>
      </table>
      <div style="margin-top:20px;display:flex;gap:12px;flex-wrap:wrap;">
        ${
          d.waHref
            ? `<a href="${escapeHtml(d.waHref)}" style="display:inline-block;padding:12px 18px;border-radius:8px;background:#00ff41;color:#030714;font-weight:700;text-decoration:none;font-size:14px;">Répondre sur WhatsApp</a>`
            : ''
        }
        ${
          d.safeEmail
            ? `<a href="mailto:${escapeHtml(d.safeEmail)}" style="display:inline-block;padding:12px 18px;border-radius:8px;border:1px solid #38bdf8;color:#38bdf8;font-weight:700;text-decoration:none;font-size:14px;">Répondre par e-mail</a>`
            : ''
        }
      </div>
    </div>
  </div>
</body>
</html>`.trim();

  return {
    subject,
    text,
    html,
    replyTo: d.safeEmail || undefined,
    details: d,
  };
}

function cleanEnvSecret(rawValue) {
  return String(rawValue || '')
    .trim()
    .replace(/^['"]|['"]$/g, '')
    .trim();
}

async function sendViaSmtp(recipient, emailContent) {
  const secretCandidates = [
    cleanEnvSecret(process.env.SMTP_PASS),
    cleanEnvSecret(process.env.GMAIL_APP_PASSWORD),
    cleanEnvSecret(process.env.GOOGLE_APP_PASSWORD),
    cleanEnvSecret(process.env.SMTP_PASSWORD),
    cleanEnvSecret(process.env.EMAIL_PASS),
    cleanEnvSecret(process.env.GMAIL_PASS),
  ].filter((val, idx, arr) => Boolean(val) && arr.indexOf(val) === idx);

  if (secretCandidates.length === 0) return { attempted: false, sent: false };

  const rawHost = stripHeaderBreaks(
    cleanEnvSecret(process.env.SMTP_HOST) || 'smtp.gmail.com'
  );
  const smtpHost = /^(gmail|gmail\.com)$/i.test(rawHost)
    ? 'smtp.gmail.com'
    : rawHost;
  const configuredPort = Number(cleanEnvSecret(process.env.SMTP_PORT) || 465);
  const rawUser = stripHeaderBreaks(
    cleanEnvSecret(
      process.env.SMTP_USER || process.env.GMAIL_USER || process.env.EMAIL_USER
    )
  );
  const smtpUser = EMAIL_REGEX.test(rawUser) ? rawUser : recipient;

  const portsToTry = Number.isFinite(configuredPort)
    ? [configuredPort, configuredPort === 465 ? 587 : 465]
    : [465, 587];

  let lastError = null;
  for (const rawPass of secretCandidates) {
    const compactPass = rawPass.replace(/\s+/g, '');
    const smtpPass =
      smtpHost.toLowerCase().includes('gmail') && compactPass.length === 16
        ? compactPass
        : rawPass;

    for (const port of portsToTry) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure: port === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
        tls: {
          minVersion: 'TLSv1.2',
        },
        connectionTimeout: 6000,
        greetingTimeout: 6000,
        socketTimeout: 8000,
      });

      try {
        await transporter.sendMail({
          from: `"AssurLeadCom Formulaire" <${smtpUser}>`,
          to: recipient,
          ...(emailContent.replyTo ? { replyTo: emailContent.replyTo } : {}),
          subject: emailContent.subject,
          text: emailContent.text,
          html: emailContent.html,
        });

        return { attempted: true, sent: true, provider: 'smtp' };
      } catch (err) {
        lastError = err;
        if (err?.responseCode === 534 || err?.responseCode === 535) {
          break;
        }
      } finally {
        transporter.close();
      }
    }
  }

  return {
    attempted: true,
    sent: false,
    provider: 'smtp',
    responseCode: lastError?.responseCode || lastError?.code || undefined,
  };
}

async function sendViaResend(recipient, emailContent) {
  const apiKey = cleanEnvSecret(process.env.RESEND_API_KEY);
  if (!apiKey) return { attempted: false, sent: false };

  const configuredFrom = stripHeaderBreaks(cleanEnvSecret(process.env.RESEND_FROM_EMAIL));
  const defaultFrom = 'AssurLeadCom <onboarding@resend.dev>';
  const fromCandidates =
    configuredFrom && configuredFrom !== defaultFrom
      ? [configuredFrom, defaultFrom]
      : [defaultFrom];

  let lastStatus = 0;

  for (const from of fromCandidates) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: [recipient],
          ...(emailContent.replyTo ? { reply_to: emailContent.replyTo } : {}),
          subject: emailContent.subject,
          text: emailContent.text,
          html: emailContent.html,
        }),
        signal: controller.signal,
      });

      if (response.ok) {
        return { attempted: true, sent: true, provider: 'resend' };
      }

      lastStatus = response.status;
      if (response.status === 401) {
        break;
      }
    } finally {
      clearTimeout(timeoutId);
    }
  }

  return {
    attempted: true,
    sent: false,
    provider: 'resend',
    statusCode: lastStatus,
  };
}

async function sendViaWeb3Forms(emailContent) {
  const accessKey = cleanEnvSecret(
    process.env.WEB3FORMS_ACCESS_KEY || process.env.WEB3FORMS_KEY
  );
  if (!accessKey) return { attempted: false, sent: false };

  const d = emailContent.details;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 7000);

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: emailContent.subject,
        from_name: 'AssurLeadCom Formulaire',
        ...(d.safeEmail ? { email: d.safeEmail, replyto: d.safeEmail } : {}),
        'Nom complet': d.safeName,
        ...(d.safeFirstName ? { 'Prénom': d.safeFirstName } : {}),
        ...(d.safeLastName && d.safeLastName !== '-' ? { Nom: d.safeLastName } : {}),
        'Téléphone / WhatsApp': d.safePhone,
        'E-mail': d.safeEmail || 'Non renseigné',
        'Ville & Entreprise': d.safeCompanyCity,
        Ville: d.safeCity || 'Maroc',
        Entreprise: d.safeCompany || d.safeCompanyCity,
        ...(d.safeBudget ? { 'Budget estimé': d.safeBudget } : {}),
        'Besoin / Projet': d.cleanGoal,
        Source: d.safeSource,
        'Page d’origine': d.fullPageUrl,
        Langue: d.safeLocale,
        'Lien WhatsApp': d.waHref || '',
        'Consentement Loi 09-08': d.consentLabel,
        'Date (Maroc)': d.dateMaroc,
        message: emailContent.text,
      }),
      signal: controller.signal,
    });

    const data = await response.json().catch(() => null);
    return {
      attempted: true,
      sent: Boolean(response.ok && data?.success),
      provider: 'web3forms',
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

async function sendViaFormSubmit(recipient, emailContent, originUrl = 'https://www.assurleadcom.com') {
  const d = emailContent.details;
  const endpoint = `https://formsubmit.co/ajax/${recipient}`;
  const safeOrigin = /^https:\/\/[a-z0-9.-]+$/i.test(originUrl)
    ? originUrl
    : 'https://www.assurleadcom.com';

  const formFields = {
    'Nom complet': d.safeName,
    'Téléphone / WhatsApp': d.safePhone,
    'E-mail': d.safeEmail || 'Non renseigné',
    'Ville & Entreprise': d.safeCompanyCity,
    Ville: d.safeCity || 'Maroc',
    Entreprise: d.safeCompany || d.safeCompanyCity,
    ...(d.safeBudget ? { 'Budget estimé': d.safeBudget } : {}),
    'Besoin / Projet': d.cleanGoal,
    Source: d.safeSource,
    'Page d\'origine': `${d.fullPageUrl} (${d.safeLocale})`,
    ...(d.waHref ? { 'Lien WhatsApp': d.waHref } : {}),
    'Consentement Loi 09-08': d.consentLabel,
    'Date (Maroc)': d.dateMaroc,
    ...(d.safeEmail ? { email: d.safeEmail, _replyto: d.safeEmail } : {}),
    _subject: emailContent.subject,
    _template: 'table',
    _captcha: 'false',
  };

  const postToFormSubmit = async (asUrlEncoded) => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: asUrlEncoded
          ? {
              Accept: 'application/json',
              Origin: safeOrigin,
              Referer: `${safeOrigin}/`,
            }
          : {
              'Content-Type': 'application/json',
              Accept: 'application/json',
              Origin: safeOrigin,
              Referer: `${safeOrigin}/`,
            },
        body: asUrlEncoded
          ? new URLSearchParams(formFields)
          : JSON.stringify(formFields),
        signal: controller.signal,
      });

      const data = await response.json().catch(() => null);
      const msg = String(data?.message || '').toLowerCase();
      const confirmedSuccess =
        response.ok && (data?.success === true || data?.success === 'true');
      const activationPending =
        !confirmedSuccess && (msg.includes('activat') || msg.includes('confirm'));

      return {
        sent: confirmedSuccess,
        activationPending,
        timedOut: false,
      };
    } finally {
      clearTimeout(timeoutId);
    }
  };

  try {
    const first = await postToFormSubmit(false);
    if (first.sent || first.activationPending) {
      return {
        attempted: true,
        sent: first.sent,
        activationPending: first.activationPending,
        timedOut: false,
        provider: 'formsubmit',
      };
    }
    const second = await postToFormSubmit(true);
    return {
      attempted: true,
      sent: second.sent,
      activationPending: second.activationPending,
      timedOut: false,
      provider: 'formsubmit',
    };
  } catch (err) {
    return {
      attempted: true,
      sent: false,
      activationPending: false,
      timedOut: err?.name === 'AbortError',
      provider: 'formsubmit',
    };
  }
}

export async function sendLeadEmail(lead) {
  loadServerEnv();
  const recipient = resolveNotificationRecipient();
  const emailContent = formatLeadEmailContent(lead);

  if (
    cleanEnvSecret(
      process.env.SMTP_PASS ||
        process.env.GMAIL_APP_PASSWORD ||
        process.env.GOOGLE_APP_PASSWORD ||
        process.env.SMTP_PASSWORD ||
        process.env.EMAIL_PASS ||
        process.env.GMAIL_PASS
    )
  ) {
    try {
      const smtpResult = await sendViaSmtp(recipient, emailContent);
      if (smtpResult.sent) {
        return {
          sent: true,
          provider: 'smtp',
          recipient,
          activationPending: false,
          timedOut: false,
        };
      }
    } catch {
      // Poursuit vers les autres canaux d'envoi serveur configurés
    }
  }

  if (cleanEnvSecret(process.env.RESEND_API_KEY)) {
    try {
      const resendResult = await sendViaResend(recipient, emailContent);
      if (resendResult.sent) {
        return {
          sent: true,
          provider: 'resend',
          recipient,
          activationPending: false,
          timedOut: false,
        };
      }
    } catch {
      // Poursuit vers Web3Forms / relais
    }
  }

  if (cleanEnvSecret(process.env.WEB3FORMS_ACCESS_KEY || process.env.WEB3FORMS_KEY)) {
    try {
      const w3fResult = await sendViaWeb3Forms(emailContent);
      if (w3fResult.sent) {
        return {
          sent: true,
          provider: 'web3forms',
          recipient,
          activationPending: false,
          timedOut: false,
        };
      }
    } catch {
      // Poursuit vers le relais FormSubmit si activé
    }
  }

  if (cleanEnvSecret(process.env.DISABLE_FORMSUBMIT_RELAY) !== '1') {
    const fsResult = await sendViaFormSubmit(recipient, emailContent, lead.origin);
    if (fsResult.sent) {
      return {
        sent: true,
        provider: 'formsubmit',
        recipient,
        activationPending: Boolean(fsResult.activationPending),
        timedOut: false,
      };
    }
    return {
      sent: false,
      provider: 'formsubmit',
      recipient,
      activationPending: Boolean(fsResult.activationPending),
      timedOut: Boolean(fsResult.timedOut),
    };
  }

  return {
    sent: false,
    provider: 'none',
    recipient,
    activationPending: false,
    timedOut: false,
  };
}
