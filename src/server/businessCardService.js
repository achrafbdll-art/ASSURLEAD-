import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';
import { resolveNotificationRecipient } from './leadEmailService.js';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const ASSETS_BASE_DIR = path.resolve(__dirname, '../../public/assets/aistudio');

const CARD_FILES = {
  recto: {
    filename: 'AssurLead_Recto_85x55mm_300dpi_bf1f45ed.png',
    downloadName: 'AssurLead-Communication-Recto.png',
    publicUrl: 'https://www.assurleadcom.com/assets/aistudio/AssurLead_Recto_85x55mm_300dpi_bf1f45ed.png',
  },
  verso: {
    filename: 'AssurLead_Verso_85x55mm_300dpi_d1994546.png',
    downloadName: 'AssurLead-Communication-Verso.png',
    publicUrl: 'https://www.assurleadcom.com/assets/aistudio/AssurLead_Verso_85x55mm_300dpi_d1994546.png',
  },
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const cardRateLimitStore = new Map();

function cleanEnvSecret(rawValue) {
  return String(rawValue || '')
    .trim()
    .replace(/^['"]|['"]$/g, '')
    .trim();
}

function stripHeaderBreaks(value) {
  return String(value || '').replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function checkCardRateLimit(clientIp) {
  const key = clientIp || 'unknown';
  const now = Date.now();
  const entry = cardRateLimitStore.get(key);
  if (!entry || now >= entry.resetAt) {
    if (cardRateLimitStore.size > 500) {
      for (const [k, v] of cardRateLimitStore.entries()) {
        if (now >= v.resetAt) cardRateLimitStore.delete(k);
      }
    }
    cardRateLimitStore.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function loadCardAttachments() {
  const attachments = [];
  for (const key of ['recto', 'verso']) {
    const meta = CARD_FILES[key];
    const resolvedPath = path.resolve(ASSETS_BASE_DIR, meta.filename);
    if (!resolvedPath.startsWith(ASSETS_BASE_DIR + path.sep)) {
      throw new Error('Invalid card asset path');
    }
    if (!fs.existsSync(resolvedPath)) {
      throw new Error(`Missing card asset: ${meta.filename}`);
    }
    const content = fs.readFileSync(resolvedPath);
    attachments.push({
      filename: meta.downloadName,
      content,
      contentType: 'image/png',
    });
  }
  return attachments;
}

function buildCardEmailContent(locale) {
  const safeLocale = ['fr', 'ar', 'en'].includes(locale) ? locale : 'fr';
  const copy = {
    fr: {
      subject: 'Carte de visite — AssurLead Communication',
      title: 'Voici la carte de visite AssurLead Communication',
      intro:
        'Vous trouverez en pièces jointes le recto et le verso haute définition (300 dpi) de notre carte de visite.',
      contactLine: 'Téléphone / WhatsApp : +212 7 07 57 31 62 · Site : www.assurleadcom.com',
      btnRecto: 'Télécharger le Recto',
      btnVerso: 'Télécharger le Verso',
      btnWa: 'Écrire sur WhatsApp',
    },
    ar: {
      subject: 'بطاقة العمل — AssurLead Communication',
      title: 'إليك بطاقة العمل الخاصة بـ AssurLead Communication',
      intro:
        'ستجد في المرفقات الواجهة الأمامية والخلفية عالية الدقة (300 dpi) لبطاقة العمل الخاصة بنا.',
      contactLine: 'الهاتف / واتساب: ‎+212 7 07 57 31 62 · الموقع: www.assurleadcom.com',
      btnRecto: 'تحميل الواجهة الأمامية',
      btnVerso: 'تحميل الواجهة الخلفية',
      btnWa: 'التواصل عبر واتساب',
    },
    en: {
      subject: 'Business Card — AssurLead Communication',
      title: 'Here is the AssurLead Communication business card',
      intro:
        'Attached you will find the high-resolution front and back files (300 dpi) of our business card.',
      contactLine: 'Phone / WhatsApp: +212 7 07 57 31 62 · Website: www.assurleadcom.com',
      btnRecto: 'Download Front',
      btnVerso: 'Download Back',
      btnWa: 'Message on WhatsApp',
    },
  }[safeLocale];

  const dir = safeLocale === 'ar' ? 'rtl' : 'ltr';
  const text = [
    copy.title,
    '',
    copy.intro,
    '',
    `Recto : ${CARD_FILES.recto.publicUrl}`,
    `Verso : ${CARD_FILES.verso.publicUrl}`,
    '',
    copy.contactLine,
    'WhatsApp : https://wa.me/212707573162',
  ].join('\n');

  const html = `
<!doctype html>
<html lang="${escapeHtml(safeLocale)}" dir="${dir}">
<body style="margin:0;padding:24px;background:#030714;color:#f8fafc;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#07122c;border:1px solid #1e3a5f;border-radius:12px;overflow:hidden;">
    <div style="padding:20px 24px;background:#050d24;border-bottom:1px solid #1e3a5f;">
      <p style="margin:0 0 6px;font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#00ff41;font-weight:700;">AssurLead Communication</p>
      <h1 style="margin:0;font-size:20px;color:#ffffff;">${escapeHtml(copy.title)}</h1>
    </div>
    <div style="padding:22px 24px;font-size:14px;line-height:1.6;color:#e2e8f0;">
      <p style="margin:0 0 16px;">${escapeHtml(copy.intro)}</p>
      <p style="margin:0 0 18px;color:#94a3b8;">${escapeHtml(copy.contactLine)}</p>
      <div style="margin-top:16px;">
        <a href="${escapeHtml(CARD_FILES.recto.publicUrl)}" style="display:inline-block;margin:0 8px 8px 0;padding:11px 16px;border-radius:8px;background:#00ff41;color:#030714;font-weight:700;text-decoration:none;">${escapeHtml(copy.btnRecto)}</a>
        <a href="${escapeHtml(CARD_FILES.verso.publicUrl)}" style="display:inline-block;margin:0 8px 8px 0;padding:11px 16px;border-radius:8px;border:1px solid #00ff41;color:#00ff41;font-weight:700;text-decoration:none;">${escapeHtml(copy.btnVerso)}</a>
        <a href="https://wa.me/212707573162" style="display:inline-block;margin:0 8px 8px 0;padding:11px 16px;border-radius:8px;border:1px solid #38bdf8;color:#38bdf8;font-weight:700;text-decoration:none;">${escapeHtml(copy.btnWa)}</a>
      </div>
    </div>
  </div>
</body>
</html>`.trim();

  return { subject: copy.subject, text, html };
}

async function sendCardViaSmtp(targetEmail, emailContent, attachments) {
  const secret =
    cleanEnvSecret(process.env.SMTP_PASS) ||
    cleanEnvSecret(process.env.GMAIL_APP_PASSWORD);
  if (!secret) return false;

  const rawHost = stripHeaderBreaks(cleanEnvSecret(process.env.SMTP_HOST) || 'smtp.gmail.com');
  const smtpHost = /^(gmail|gmail\.com)$/i.test(rawHost) ? 'smtp.gmail.com' : rawHost;
  const configuredPort = Number(cleanEnvSecret(process.env.SMTP_PORT) || 465);
  const rawUser = stripHeaderBreaks(cleanEnvSecret(process.env.SMTP_USER));
  const ownerEmail = resolveNotificationRecipient();
  const smtpUser = EMAIL_REGEX.test(rawUser) ? rawUser : ownerEmail;
  const compactPass = secret.replace(/\s+/g, '');
  const smtpPass =
    smtpHost.toLowerCase().includes('gmail') && compactPass.length === 16
      ? compactPass
      : secret;

  const ports = Number.isFinite(configuredPort)
    ? [configuredPort, configuredPort === 465 ? 587 : 465]
    : [465, 587];

  for (const port of ports) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure: port === 465,
        auth: { user: smtpUser, pass: smtpPass },
        connectionTimeout: 5000,
        greetingTimeout: 5000,
        socketTimeout: 10000,
      });

      await transporter.sendMail({
        from: `"AssurLead Communication" <${smtpUser}>`,
        to: targetEmail,
        replyTo: ownerEmail,
        subject: emailContent.subject,
        text: emailContent.text,
        html: emailContent.html,
        attachments: attachments.map((a) => ({
          filename: a.filename,
          content: a.content,
          contentType: a.contentType,
        })),
      });
      return true;
    } catch {
      // Try alternate port
    }
  }
  return false;
}

async function sendCardViaResend(targetEmail, emailContent, attachments) {
  const apiKey = cleanEnvSecret(process.env.RESEND_API_KEY);
  if (!apiKey) return false;

  const ownerEmail = resolveNotificationRecipient();
  const configuredFrom = stripHeaderBreaks(cleanEnvSecret(process.env.RESEND_FROM_EMAIL));
  const from = configuredFrom || 'AssurLead Communication <onboarding@resend.dev>';

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 9000);
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [targetEmail],
        reply_to: ownerEmail,
        subject: emailContent.subject,
        text: emailContent.text,
        html: emailContent.html,
        attachments: attachments.map((a) => ({
          filename: a.filename,
          content: a.content.toString('base64'),
        })),
      }),
      signal: controller.signal,
    });
    return response.ok;
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function handleBusinessCardRequest(rawPayload, options = {}) {
  if (options?.clientIp && !checkCardRateLimit(options.clientIp)) {
    return {
      status: 429,
      body: { ok: false, error: 'Trop de demandes récentes. Merci de réessayer dans quelques minutes.' },
    };
  }

  if (!rawPayload || typeof rawPayload !== 'object' || Array.isArray(rawPayload)) {
    return { status: 400, body: { ok: false, error: 'Requête invalide.' } };
  }

  // Honeypot anti-spam check
  if (typeof rawPayload.honeypot === 'string' && rawPayload.honeypot.trim() !== '') {
    return { status: 200, body: { ok: true, ignored: true } };
  }

  const targetEmail = stripHeaderBreaks(String(rawPayload.email || '').slice(0, 160));
  const locale = stripHeaderBreaks(String(rawPayload.locale || 'fr').slice(0, 5)).toLowerCase();

  if (!EMAIL_REGEX.test(targetEmail)) {
    return { status: 400, body: { ok: false, error: 'Adresse e-mail invalide.' } };
  }

  const hasDirectMailProvider = Boolean(
    cleanEnvSecret(process.env.SMTP_PASS) ||
      cleanEnvSecret(process.env.GMAIL_APP_PASSWORD) ||
      cleanEnvSecret(process.env.RESEND_API_KEY)
  );

  if (!hasDirectMailProvider) {
    return {
      status: 200,
      body: {
        ok: true,
        emailSent: false,
        relayUnavailable: true,
        rectoUrl: CARD_FILES.recto.publicUrl,
        versoUrl: CARD_FILES.verso.publicUrl,
      },
    };
  }

  try {
    const attachments = loadCardAttachments();
    const emailContent = buildCardEmailContent(locale);

    let sent = await sendCardViaSmtp(targetEmail, emailContent, attachments);
    if (!sent) {
      sent = await sendCardViaResend(targetEmail, emailContent, attachments);
    }

    return {
      status: 200,
      body: {
        ok: true,
        emailSent: sent,
        relayUnavailable: !sent,
        rectoUrl: CARD_FILES.recto.publicUrl,
        versoUrl: CARD_FILES.verso.publicUrl,
      },
    };
  } catch {
    return {
      status: 500,
      body: {
        ok: false,
        emailSent: false,
        error: 'Impossible de préparer la carte de visite pour le moment.',
      },
    };
  }
}
