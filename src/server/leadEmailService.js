import nodemailer from 'nodemailer';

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

function formatLeadEmailContent(lead) {
  const safeName = stripHeaderBreaks(lead.name);
  const safePhone = stripHeaderBreaks(lead.phone);
  const safeCompanyCity = stripHeaderBreaks(lead.companyCity);
  const safeCity = stripHeaderBreaks(lead.city);
  const safeCompany = stripHeaderBreaks(lead.company);
  const safePage = stripHeaderBreaks(lead.page || '/');
  const safeLocale = stripHeaderBreaks(lead.locale || 'fr').toUpperCase();
  const cleanGoal = String(lead.need || lead.goal || 'Demande d’audit gratuit sous 48 h ouvrées').trim();
  const safeEmail =
    lead.email && EMAIL_REGEX.test(stripHeaderBreaks(lead.email))
      ? stripHeaderBreaks(lead.email)
      : '';

  const digitsPhone = safePhone.replace(/[^\d]/g, '');
  const waDigits = digitsPhone.startsWith('0')
    ? `212${digitsPhone.slice(1)}`
    : digitsPhone;
  const waHref = waDigits.length >= 8 ? `https://wa.me/${waDigits}` : '';
  const timestamp = new Date().toISOString();

  const subject = `[Nouveau Lead AssurLeadCom] ${safeName} (${safeCity || safeCompanyCity})`;

  const text = [
    'Nouveau prospect depuis le formulaire de contact AssurLeadCom',
    '============================================================',
    `Nom complet      : ${safeName}`,
    `Téléphone / WA   : ${safePhone}`,
    `Ville / Entrep.  : ${safeCompanyCity}`,
    `Ville détectée   : ${safeCity}`,
    `Entreprise       : ${safeCompany}`,
    safeEmail ? `E-mail           : ${safeEmail}` : null,
    `Besoin / Projet  : ${cleanGoal}`,
    `Page source      : https://www.assurleadcom.com${safePage}`,
    `Langue           : ${safeLocale}`,
    `Date (UTC)       : ${timestamp}`,
    waHref ? `Répondre sur WA  : ${waHref}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const html = `
<!doctype html>
<html lang="fr">
<body style="margin:0;padding:24px;background:#030714;color:#f8fafc;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#07122c;border:1px solid #1e3a5f;border-radius:12px;overflow:hidden;">
    <div style="padding:20px 24px;background:#050d24;border-bottom:1px solid #1e3a5f;">
      <p style="margin:0 0 6px;font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#00ff41;font-weight:700;">AssurLeadCom · Nouveau Prospect</p>
      <h1 style="margin:0;font-size:20px;color:#ffffff;">${escapeHtml(safeName)} — ${escapeHtml(safeCity || safeCompanyCity)}</h1>
    </div>
    <div style="padding:22px 24px;">
      <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.55;">
        <tr><td style="padding:8px 0;color:#94a3b8;width:150px;">Nom complet</td><td style="padding:8px 0;color:#ffffff;font-weight:700;">${escapeHtml(safeName)}</td></tr>
        <tr><td style="padding:8px 0;color:#94a3b8;">Téléphone / WhatsApp</td><td style="padding:8px 0;color:#00ff41;font-weight:700;">${escapeHtml(safePhone)}</td></tr>
        <tr><td style="padding:8px 0;color:#94a3b8;">Ville &amp; Entreprise</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(safeCompanyCity)}</td></tr>
        ${safeEmail ? `<tr><td style="padding:8px 0;color:#94a3b8;">E-mail</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(safeEmail)}</td></tr>` : ''}
        <tr><td style="padding:8px 0;color:#94a3b8;vertical-align:top;">Besoin</td><td style="padding:8px 0;color:#e2e8f0;">${escapeHtml(cleanGoal).replace(/\n/g, '<br />')}</td></tr>
        <tr><td style="padding:8px 0;color:#94a3b8;">Page source</td><td style="padding:8px 0;color:#cbd5e1;">https://www.assurleadcom.com${escapeHtml(safePage)} (${escapeHtml(safeLocale)})</td></tr>
        <tr><td style="padding:8px 0;color:#94a3b8;">Date (UTC)</td><td style="padding:8px 0;color:#94a3b8;">${escapeHtml(timestamp)}</td></tr>
      </table>
      ${
        waHref
          ? `<div style="margin-top:20px;"><a href="${escapeHtml(waHref)}" style="display:inline-block;padding:12px 18px;border-radius:8px;background:#00ff41;color:#030714;font-weight:700;text-decoration:none;font-size:14px;">Contacter sur WhatsApp</a></div>`
          : ''
      }
    </div>
  </div>
</body>
</html>`.trim();

  return { subject, text, html, replyTo: safeEmail || undefined };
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
  ].filter((val, idx, arr) => Boolean(val) && arr.indexOf(val) === idx);

  if (secretCandidates.length === 0) return { attempted: false, sent: false };

  const rawHost = stripHeaderBreaks(
    cleanEnvSecret(process.env.SMTP_HOST) || 'smtp.gmail.com'
  );
  const smtpHost = /^(gmail|gmail\.com)$/i.test(rawHost)
    ? 'smtp.gmail.com'
    : rawHost;
  const configuredPort = Number(cleanEnvSecret(process.env.SMTP_PORT) || 465);
  const rawUser = stripHeaderBreaks(cleanEnvSecret(process.env.SMTP_USER));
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
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port,
          secure: port === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
          connectionTimeout: 5000,
          greetingTimeout: 5000,
          socketTimeout: 7000,
        });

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
      }
    }
  }

  throw lastError || new Error('SMTP delivery failed');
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

async function sendViaWeb3Forms(emailContent, lead) {
  const accessKey = cleanEnvSecret(process.env.WEB3FORMS_ACCESS_KEY);
  if (!accessKey) return { attempted: false, sent: false };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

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
        name: stripHeaderBreaks(lead.name),
        phone: stripHeaderBreaks(lead.phone),
        company: stripHeaderBreaks(lead.companyCity),
        page: stripHeaderBreaks(lead.page || '/'),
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

async function sendViaFormSubmit(recipient, emailContent, lead) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 900);

  const safeName = stripHeaderBreaks(lead.name);
  const safePhone = stripHeaderBreaks(lead.phone);
  const safeCompanyCity = stripHeaderBreaks(lead.companyCity);
  const safePage = stripHeaderBreaks(lead.page || '/');
  const safeLocale = stripHeaderBreaks(lead.locale || 'fr').toUpperCase();
  const cleanGoal = String(
    lead.need || lead.goal || 'Demande d’audit gratuit sous 48 h ouvrées'
  ).trim();

  try {
    const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: 'https://www.assurleadcom.com',
        Referer: 'https://www.assurleadcom.com/',
      },
      body: JSON.stringify({
        name: safeName,
        phone: safePhone,
        company: safeCompanyCity,
        goal: cleanGoal,
        page: `${safePage} (${safeLocale})`,
        message: [
          `Nom complet : ${safeName}`,
          `Téléphone / WhatsApp : ${safePhone}`,
          `Ville & Entreprise : ${safeCompanyCity}`,
          `Besoin / Projet : ${cleanGoal}`,
          `Page source : ${safePage} (${safeLocale})`,
        ].join('\n'),
        ...(emailContent.replyTo ? { email: emailContent.replyTo } : {}),
        _subject: emailContent.subject,
        _captcha: 'false',
      }),
      signal: controller.signal,
    });

    const data = await response.json().catch(() => null);
    const msg = String(data?.message || '').toLowerCase();
    const activationPending = msg.includes('activat') || msg.includes('confirm');
    const isSuccess =
      response.ok &&
      (data?.success === true || data?.success === 'true' || activationPending);

    return {
      attempted: true,
      sent: isSuccess,
      activationPending,
      provider: 'formsubmit',
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function sendLeadEmail(lead) {
  const recipient = resolveNotificationRecipient();
  const emailContent = formatLeadEmailContent(lead);

  if (cleanEnvSecret(process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD)) {
    try {
      const smtpResult = await sendViaSmtp(recipient, emailContent);
      if (smtpResult.sent) {
        return { sent: true, provider: 'smtp', recipient, activationPending: false };
      }
    } catch (err) {
      console.warn('[leadEmailService] SMTP delivery error:', err?.responseCode || err?.code || 'unknown');
    }
  }

  if (cleanEnvSecret(process.env.RESEND_API_KEY)) {
    try {
      const resendResult = await sendViaResend(recipient, emailContent);
      if (resendResult.sent) {
        return { sent: true, provider: 'resend', recipient, activationPending: false };
      }
      if (resendResult.statusCode) {
        console.warn('[leadEmailService] Resend HTTP status:', resendResult.statusCode);
      }
    } catch {
      console.warn('[leadEmailService] Resend delivery failed');
    }
  }

  if (cleanEnvSecret(process.env.WEB3FORMS_ACCESS_KEY)) {
    try {
      const w3fResult = await sendViaWeb3Forms(emailContent, lead);
      if (w3fResult.sent) {
        return { sent: true, provider: 'web3forms', recipient, activationPending: false };
      }
    } catch {
      console.warn('[leadEmailService] Web3Forms delivery failed');
    }
  }

  if (cleanEnvSecret(process.env.DISABLE_FORMSUBMIT_RELAY) !== '1') {
    try {
      const fsResult = await sendViaFormSubmit(recipient, emailContent, lead);
      if (fsResult.sent) {
        return {
          sent: true,
          provider: 'formsubmit',
          recipient,
          activationPending: Boolean(fsResult.activationPending),
        };
      }
    } catch {
      // Relais indisponible
    }
  }

  return { sent: false, provider: 'none', recipient, activationPending: false };
}
