import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Download,
  Loader2,
  Mail,
  MessageCircle,
  RotateCw,
  Send,
  Share2,
  UserPlus,
  X,
} from 'lucide-react';
import { SITE_CONFIG, type Locale } from '../../config/site';
import { trackEvent } from '../../config/analytics';

const CARD_RECTO_PATH = '/assets/aistudio/AssurLead_Recto_85x55mm_300dpi_bf1f45ed.png';
const CARD_VERSO_PATH = '/assets/aistudio/AssurLead_Verso_85x55mm_300dpi_d1994546.png';
const CARD_RECTO_PUBLIC_URL = `${SITE_CONFIG.domain}${CARD_RECTO_PATH}`;
const CARD_VERSO_PUBLIC_URL = `${SITE_CONFIG.domain}${CARD_VERSO_PATH}`;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface BusinessCardModalProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  pageSlug: string;
}

const MODAL_COPY = {
  fr: {
    badge: 'CARTE DE VISITE OFFICIELLE',
    title: 'Recevoir la carte AssurLead Communication',
    closeAria: 'Fermer la carte de visite',
    front: 'Recto',
    back: 'Verso',
    flipBtn: 'Retourner la carte',
    cardFrontAlt: 'Carte de visite AssurLead Communication — Recto',
    cardBackAlt: 'Carte de visite AssurLead Communication — Verso',
    tabEmail: 'Par E-mail',
    tabWhatsapp: 'Par WhatsApp',
    emailLabel: 'Votre adresse e-mail',
    emailPlaceholder: 'Ex. nom@entreprise.ma',
    emailSendBtn: 'Recevoir la carte par e-mail',
    emailSendingBtn: 'Envoi en cours...',
    emailError: 'Merci de saisir une adresse e-mail valide.',
    emailSuccessTitle: 'Carte envoyée avec succès',
    emailSuccessBody:
      'Le recto et le verso haute définition (300 dpi) ont été envoyés à votre adresse e-mail.',
    emailFallbackTitle: 'Envoi direct indisponible — fichiers prêts ci-dessous',
    emailFallbackBody:
      'L’envoi automatique par e-mail n’est pas encore activé sur le serveur. Vous pouvez télécharger instantanément les fichiers HD ci-dessous ou les ouvrir via votre messagerie.',
    openMailClient: 'Ouvrir dans ma messagerie',
    emailGenericError:
      'Une erreur est survenue lors de l’envoi. Téléchargez la carte directement ci-dessous.',
    waLabel: 'Votre numéro WhatsApp',
    waPlaceholder: 'Ex. 06 12 34 56 78 ou +212 6 12 34 56 78',
    waHint:
      'Ouvre WhatsApp avec les liens HD du recto, du verso et nos coordonnées prêts à envoyer sur ce numéro.',
    waSendBtn: 'Recevoir sur ce numéro WhatsApp',
    waError: 'Merci de saisir un numéro WhatsApp valide (au moins 8 chiffres).',
    waShareFilesBtn: 'Partager les 2 images (Mobile / WhatsApp)',
    waSharingBtn: 'Préparation des images...',
    directLabel: 'Téléchargement direct',
    dlRecto: 'Recto (PNG)',
    dlVerso: 'Verso (PNG)',
    dlVcard: 'Contact (.vcf)',
  },
  ar: {
    badge: 'بطاقة العمل الرسمية',
    title: 'استلام بطاقة عمل AssurLead Communication',
    closeAria: 'إغلاق بطاقة العمل',
    front: 'الواجهة الأمامية',
    back: 'الواجهة الخلفية',
    flipBtn: 'قلب البطاقة',
    cardFrontAlt: 'بطاقة عمل AssurLead Communication — الواجهة الأمامية',
    cardBackAlt: 'بطاقة عمل AssurLead Communication — الواجهة الخلفية',
    tabEmail: 'عبر البريد الإلكتروني',
    tabWhatsapp: 'عبر واتساب',
    emailLabel: 'بريدك الإلكتروني',
    emailPlaceholder: 'مثال: contact@company.ma',
    emailSendBtn: 'إرسال البطاقة إلى بريدي',
    emailSendingBtn: 'جاري الإرسال...',
    emailError: 'يرجى إدخال بريد إلكتروني صحيح.',
    emailSuccessTitle: 'تم إرسال البطاقة بنجاح',
    emailSuccessBody:
      'تم إرسال الواجهة الأمامية والخلفية عالية الدقة (300 dpi) إلى بريدك الإلكتروني.',
    emailFallbackTitle: 'الإرسال الآلي غير متاح حالياً — الملفات جاهزة بالأسفل',
    emailFallbackBody:
      'لم يتم تفعيل الإرسال المباشر عبر الخادم بعد. يمكنك تحميل ملفات البطاقة عالية الدقة فوراً بالأسفل أو فتحها عبر تطبيق البريد.',
    openMailClient: 'فتح عبر تطبيق البريد',
    emailGenericError:
      'حدث خطأ أثناء الإرسال. يمكنك تحميل البطاقة مباشرة بالأسفل.',
    waLabel: 'رقم واتساب الخاص بك',
    waPlaceholder: 'مثال: 06 12 34 56 78 أو ‎+212 6 12 34 56 78',
    waHint:
      'يفتح تطبيق واتساب مع روابط التحميل المباشرة للبطاقة ومعلومات الاتصال جاهزة للإرسال لهذا الرقم.',
    waSendBtn: 'إرسال إلى رقم واتساب هذا',
    waError: 'يرجى إدخال رقم واتساب صحيح (8 أرقام على الأقل).',
    waShareFilesBtn: 'مشاركة الصورتين (الهاتف / واتساب)',
    waSharingBtn: 'جاري تحضير الصورتين...',
    directLabel: 'تحميل مباشر',
    dlRecto: 'الأمامية (PNG)',
    dlVerso: 'الخلفية (PNG)',
    dlVcard: 'جهة اتصال (.vcf)',
  },
  en: {
    badge: 'OFFICIAL BUSINESS CARD',
    title: 'Receive the AssurLead Communication card',
    closeAria: 'Close business card',
    front: 'Front',
    back: 'Back',
    flipBtn: 'Flip card',
    cardFrontAlt: 'AssurLead Communication business card — Front',
    cardBackAlt: 'AssurLead Communication business card — Back',
    tabEmail: 'By Email',
    tabWhatsapp: 'By WhatsApp',
    emailLabel: 'Your email address',
    emailPlaceholder: 'e.g. name@company.ma',
    emailSendBtn: 'Send card to my email',
    emailSendingBtn: 'Sending...',
    emailError: 'Please enter a valid email address.',
    emailSuccessTitle: 'Card sent successfully',
    emailSuccessBody:
      'The high-resolution front and back files (300 dpi) have been sent to your email address.',
    emailFallbackTitle: 'Direct email unavailable — files ready below',
    emailFallbackBody:
      'Automated direct email delivery is not enabled on the server yet. Download both high-res files below or open them in your mail app.',
    openMailClient: 'Open in mail app',
    emailGenericError:
      'Could not send automatically right now. Download the card directly below.',
    waLabel: 'Your WhatsApp number',
    waPlaceholder: 'e.g. +212 6 12 34 56 78',
    waHint:
      'Opens WhatsApp pre-filled with direct HD links to both card sides and our contact details for this number.',
    waSendBtn: 'Send to this WhatsApp number',
    waError: 'Please enter a valid WhatsApp number (at least 8 digits).',
    waShareFilesBtn: 'Share both images (Mobile / WhatsApp)',
    waSharingBtn: 'Preparing images...',
    directLabel: 'Direct download',
    dlRecto: 'Front (PNG)',
    dlVerso: 'Back (PNG)',
    dlVcard: 'Save Contact (.vcf)',
  },
} as const;

function normalizeWhatsAppDigits(raw: string): string {
  const digits = raw.replace(/[^\d]/g, '');
  if (digits.startsWith('00')) return digits.slice(2);
  if (digits.startsWith('0') && digits.length === 10) return `212${digits.slice(1)}`;
  return digits;
}

function buildCardMessageText(locale: Locale): string {
  if (locale === 'ar') {
    return [
      'بطاقة العمل — AssurLead Communication',
      'الهاتف / واتساب: +212 7 07 57 31 62',
      'الموقع: https://www.assurleadcom.com',
      '',
      `الواجهة الأمامية (HD): ${CARD_RECTO_PUBLIC_URL}`,
      `الواجهة الخلفية (HD): ${CARD_VERSO_PUBLIC_URL}`,
    ].join('\n');
  }
  if (locale === 'en') {
    return [
      'Business Card — AssurLead Communication',
      'Phone / WhatsApp: +212 7 07 57 31 62',
      'Website: https://www.assurleadcom.com',
      '',
      `Front (HD): ${CARD_RECTO_PUBLIC_URL}`,
      `Back (HD): ${CARD_VERSO_PUBLIC_URL}`,
    ].join('\n');
  }
  return [
    'Carte de visite — AssurLead Communication',
    'Téléphone / WhatsApp : +212 7 07 57 31 62',
    'Site web : https://www.assurleadcom.com',
    '',
    `Recto (HD) : ${CARD_RECTO_PUBLIC_URL}`,
    `Verso (HD) : ${CARD_VERSO_PUBLIC_URL}`,
  ].join('\n');
}

function triggerVCardDownload() {
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'FN:AssurLead Communication',
    'ORG:AssurLead Communication',
    'TITLE:Création de sites web & SEO local au Maroc',
    'TEL;TYPE=CELL,VOICE,WHATSAPP:+212707573162',
    'EMAIL;TYPE=INTERNET:contact@assurleadcom.com',
    'URL:https://www.assurleadcom.com',
    'ADR;TYPE=WORK:;;Casablanca;;;Maroc',
    'END:VCARD',
  ].join('\r\n');

  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'AssurLead-Communication.vcf';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function BusinessCardModal({
  open,
  onClose,
  locale,
  pageSlug,
}: BusinessCardModalProps) {
  const t = MODAL_COPY[locale];
  const [side, setSide] = useState<'recto' | 'verso'>('recto');
  const [channel, setChannel] = useState<'email' | 'whatsapp'>('email');
  const [email, setEmail] = useState('');
  const [waNumber, setWaNumber] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [emailStatus, setEmailStatus] = useState<
    'idle' | 'sent' | 'fallback' | 'error'
  >('idle');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [waError, setWaError] = useState<string | null>(null);
  const [canShareFiles, setCanShareFiles] = useState(false);
  const [sharingFiles, setSharingFiles] = useState(false);

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setEmailStatus('idle');
    setEmailError(null);
    setWaError(null);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const supportsShare =
      typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function' &&
      typeof navigator.canShare === 'function';
    if (supportsShare) {
      try {
        const probe = new File([''], 'card.png', { type: 'image/png' });
        setCanShareFiles(navigator.canShare({ files: [probe] }));
      } catch {
        setCanShareFiles(false);
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const waDigits = normalizeWhatsAppDigits(waNumber);
  const waIsValid = waDigits.length >= 8;
  const waMessageText = buildCardMessageText(locale);
  const waHref = waIsValid
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(waMessageText)}`
    : '#';

  const mailtoSubject =
    locale === 'ar'
      ? 'بطاقة العمل — AssurLead Communication'
      : locale === 'en'
        ? 'Business Card — AssurLead Communication'
        : 'Carte de visite — AssurLead Communication';
  const mailtoHref = `mailto:${EMAIL_REGEX.test(email.trim()) ? encodeURIComponent(email.trim()) : ''}?subject=${encodeURIComponent(mailtoSubject)}&body=${encodeURIComponent(waMessageText)}`;

  const handleEmailSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!EMAIL_REGEX.test(cleanEmail)) {
      setEmailError(t.emailError);
      return;
    }

    setEmailError(null);
    setSubmitting(true);
    setEmailStatus('idle');

    try {
      const res = await fetch('/api/business-card', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: cleanEmail,
          locale,
          honeypot,
        }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.emailSent) {
        setEmailStatus('sent');
        trackEvent('share_business_card_email', { page: pageSlug });
      } else if (res.ok && data?.relayUnavailable) {
        setEmailStatus('fallback');
      } else {
        setEmailStatus('error');
      }
    } catch {
      setEmailStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleShareCardFiles = async () => {
    if (sharingFiles) return;
    setSharingFiles(true);
    try {
      const [rectoRes, versoRes] = await Promise.all([
        fetch(CARD_RECTO_PATH),
        fetch(CARD_VERSO_PATH),
      ]);
      const [rectoBlob, versoBlob] = await Promise.all([
        rectoRes.blob(),
        versoRes.blob(),
      ]);
      const files = [
        new File([rectoBlob], 'AssurLead-Communication-Recto.png', {
          type: 'image/png',
        }),
        new File([versoBlob], 'AssurLead-Communication-Verso.png', {
          type: 'image/png',
        }),
      ];
      await navigator.share({
        title: 'AssurLead Communication',
        text: waMessageText,
        files,
      });
      trackEvent('share_business_card_files', { page: pageSlug });
    } catch {
      // User dismissed share sheet or share unavailable
    } finally {
      setSharingFiles(false);
    }
  };

  return (
    <div
      className="alc-card-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="alc-card-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="alc-card-modal-panel">
        <div className="alc-card-modal-header">
          <div>
            <span className="alc-card-modal-badge">{t.badge}</span>
            <h2 id="alc-card-modal-title">{t.title}</h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="alc-card-modal-close"
            onClick={onClose}
            aria-label={t.closeAria}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="alc-card-preview-box">
          <div className="alc-card-preview-frame">
            <img
              src={side === 'recto' ? CARD_RECTO_PATH : CARD_VERSO_PATH}
              alt={side === 'recto' ? t.cardFrontAlt : t.cardBackAlt}
              className="alc-card-preview-img"
            />
          </div>
          <div className="alc-card-side-controls">
            <button
              type="button"
              className={`alc-card-side-btn${side === 'recto' ? ' is-active' : ''}`}
              onClick={() => setSide('recto')}
            >
              {t.front}
            </button>
            <button
              type="button"
              className={`alc-card-side-btn${side === 'verso' ? ' is-active' : ''}`}
              onClick={() => setSide('verso')}
            >
              {t.back}
            </button>
            <button
              type="button"
              className="alc-card-flip-btn"
              onClick={() => setSide((prev) => (prev === 'recto' ? 'verso' : 'recto'))}
              aria-label={t.flipBtn}
              title={t.flipBtn}
            >
              <RotateCw size={14} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="alc-card-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={channel === 'email'}
            className={`alc-card-tab${channel === 'email' ? ' is-active' : ''}`}
            onClick={() => setChannel('email')}
          >
            <Mail size={15} aria-hidden="true" />
            <span>{t.tabEmail}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={channel === 'whatsapp'}
            className={`alc-card-tab${channel === 'whatsapp' ? ' is-active' : ''}`}
            onClick={() => setChannel('whatsapp')}
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>{t.tabWhatsapp}</span>
          </button>
        </div>

        {channel === 'email' ? (
          <form className="alc-card-channel-form" onSubmit={handleEmailSubmit} noValidate>
            <input
              type="text"
              name="alc_card_hp"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="alc-honeypot"
            />
            <label htmlFor="alc-card-email" className="alc-card-input-label">
              {t.emailLabel}
            </label>
            <input
              id="alc-card-email"
              type="email"
              name="email"
              autoComplete="email"
              inputMode="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError(null);
              }}
              placeholder={t.emailPlaceholder}
              className="alc-card-input"
              required
            />
            {emailError && <p className="alc-card-inline-error">{emailError}</p>}

            {emailStatus === 'sent' && (
              <div className="alc-card-status is-success" role="status">
                <CheckCircle2 size={18} aria-hidden="true" />
                <div>
                  <strong>{t.emailSuccessTitle}</strong>
                  <p>{t.emailSuccessBody}</p>
                </div>
              </div>
            )}

            {emailStatus === 'fallback' && (
              <div className="alc-card-status is-info" role="status">
                <div>
                  <strong>{t.emailFallbackTitle}</strong>
                  <p>{t.emailFallbackBody}</p>
                  <a href={mailtoHref} className="alc-card-inline-link">
                    <Mail size={14} aria-hidden="true" />
                    <span>{t.openMailClient}</span>
                  </a>
                </div>
              </div>
            )}

            {emailStatus === 'error' && (
              <p className="alc-card-inline-error">{t.emailGenericError}</p>
            )}

            <button
              type="submit"
              className="btn btn-primary full-width"
              disabled={submitting}
            >
              {submitting ? (
                <Loader2 size={16} className="alc-spin" aria-hidden="true" />
              ) : (
                <Send size={16} aria-hidden="true" />
              )}
              <span>{submitting ? t.emailSendingBtn : t.emailSendBtn}</span>
            </button>
          </form>
        ) : (
          <div className="alc-card-channel-form">
            <label htmlFor="alc-card-wa" className="alc-card-input-label">
              {t.waLabel}
            </label>
            <input
              id="alc-card-wa"
              type="tel"
              name="whatsapp"
              inputMode="tel"
              dir="ltr"
              value={waNumber}
              onChange={(e) => {
                setWaNumber(e.target.value);
                if (waError) setWaError(null);
              }}
              placeholder={t.waPlaceholder}
              className="alc-card-input"
            />
            <p className="alc-card-hint">{t.waHint}</p>
            {waError && <p className="alc-card-inline-error">{waError}</p>}

            <a
              href={waHref}
              target={waIsValid ? '_blank' : undefined}
              rel={waIsValid ? 'noopener noreferrer' : undefined}
              className="btn btn-primary full-width"
              onClick={(e) => {
                if (!waIsValid) {
                  e.preventDefault();
                  setWaError(t.waError);
                  return;
                }
                trackEvent('share_business_card_whatsapp', { page: pageSlug });
              }}
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>{t.waSendBtn}</span>
            </a>

            {canShareFiles && (
              <button
                type="button"
                className="btn btn-outline full-width"
                onClick={handleShareCardFiles}
                disabled={sharingFiles}
              >
                {sharingFiles ? (
                  <Loader2 size={15} className="alc-spin" aria-hidden="true" />
                ) : (
                  <Share2 size={15} aria-hidden="true" />
                )}
                <span>{sharingFiles ? t.waSharingBtn : t.waShareFilesBtn}</span>
              </button>
            )}
          </div>
        )}

        <div className="alc-card-direct-section">
          <span className="alc-card-direct-label">{t.directLabel}</span>
          <div className="alc-card-direct-actions">
            <a
              href={CARD_RECTO_PATH}
              download="AssurLead-Communication-Recto.png"
              className="alc-card-dl-btn"
              onClick={() =>
                trackEvent('download_business_card', {
                  page: pageSlug,
                  side: 'recto',
                })
              }
            >
              <Download size={14} aria-hidden="true" />
              <span>{t.dlRecto}</span>
            </a>
            <a
              href={CARD_VERSO_PATH}
              download="AssurLead-Communication-Verso.png"
              className="alc-card-dl-btn"
              onClick={() =>
                trackEvent('download_business_card', {
                  page: pageSlug,
                  side: 'verso',
                })
              }
            >
              <Download size={14} aria-hidden="true" />
              <span>{t.dlVerso}</span>
            </a>
            <button
              type="button"
              className="alc-card-dl-btn"
              onClick={() => {
                triggerVCardDownload();
                trackEvent('download_business_card', {
                  page: pageSlug,
                  side: 'vcard',
                });
              }}
            >
              <UserPlus size={14} aria-hidden="true" />
              <span>{t.dlVcard}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
