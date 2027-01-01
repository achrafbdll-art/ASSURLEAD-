import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Loader2, Mail, MessageCircle, Send } from 'lucide-react';
import {
  buildWhatsAppHref,
  getLocalizedPath,
  type Locale,
} from '../../config/site';
import { trackEvent } from '../../config/analytics';

interface LeadFormProps {
  pageSlug: string;
  locale?: Locale;
  defaultCityOrCompany?: string;
  defaultGoal?: string;
  requireEmail?: boolean;
}

type InvalidField = 'name' | 'phone' | 'email' | 'company' | 'consent' | null;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DIRECT_EMAIL_RECIPIENT = 'achrafbdll@gmail.com';
const FORMSUBMIT_STANDARD_ENDPOINT = `https://formsubmit.co/${DIRECT_EMAIL_RECIPIENT}`;
const FORMSUBMIT_AJAX_ENDPOINT = `https://formsubmit.co/ajax/${DIRECT_EMAIL_RECIPIENT}`;

const FORM_COPY = {
  fr: {
    nameError: 'Merci d’indiquer votre nom complet (au moins 2 caractères).',
    phoneError: 'Merci d’indiquer un numéro de téléphone ou WhatsApp valide (au moins 8 chiffres).',
    emailRequiredError: 'Merci d’indiquer une adresse e-mail valide pour recevoir votre réponse.',
    emailInvalidError: 'L’adresse e-mail saisie semble invalide.',
    companyError:
      'Merci d’indiquer votre ville et le nom de votre entreprise.',
    consentError:
      'Veuillez cocher la case d’acceptation conforme à la loi 09-08 avant l’envoi.',
    deliveryError:
      'L’envoi automatique par e-mail n’a pas pu être confirmé pour le moment. Merci de réessayer dans un instant ou de nous écrire directement sur WhatsApp.',
    activationError:
      'Activation FormSubmit en attente sur achrafbdll@gmail.com : cliquez sur le lien de confirmation reçu dans votre boîte mail (ou Spams), puis utilisez le bouton ci-dessous pour envoyer le tableau détaillé.',
    successTitle: 'Demande d’audit envoyée',
    successEmailDeliveredBody:
      'Votre demande a bien été transmise par e-mail pour traitement sous 48 h ouvrées. Pour une réponse immédiate, ouvrez la discussion WhatsApp :',
    successActivationNote:
      'Première activation : vérifiez la boîte de réception achrafbdll@gmail.com pour valider le lien de confirmation si nécessaire.',
    successBody:
      'Votre demande a bien été enregistrée pour traitement sous 48 h ouvrées. Pour échanger directement dès maintenant, ouvrez la discussion WhatsApp :',
    sendWaNow: 'Discuter sur WhatsApp maintenant',
    sendEmailDirectNow: 'Envoyer directement par e-mail',
    sendFormSubmitDirect: 'Activer / Envoyer via FormSubmit',
    editInfo: 'Modifier mes informations',
    nameLabel: 'Nom complet *',
    namePlaceholder: 'Ex. Salma El Idrissi',
    phoneLabel: 'Téléphone / WhatsApp *',
    phonePlaceholder: '06 00 00 00 00',
    emailLabel: 'E-mail (optionnel)',
    emailRequiredLabel: 'E-mail professionnel *',
    emailPlaceholder: 'Ex. nom@entreprise.ma',
    companyLabel: 'Ville & Entreprise *',
    companyPlaceholder: 'Ex. Casablanca · Cabinet / Entreprise',
    goalLabel: 'Votre besoin (optionnel)',
    goalPlaceholder:
      'Ex. Création de site vitrine à Casablanca, référencement local...',
    consentPrefix:
      'J’accepte que mes données soient utilisées pour me recontacter dans le cadre de ma demande d’audit, conformément à la',
    consentLink: 'politique de confidentialité (Loi 09-08)',
    submitBtn: 'Demander mon audit gratuit sous 48 h ouvrées',
    submittingBtn: 'Envoi en cours...',
  },
  ar: {
    nameError: 'يرجى إدخال الاسم الكامل (حرفين على الأقل).',
    phoneError: 'يرجى إدخال رقم هاتف أو واتساب صحيح (8 أرقام على الأقل).',
    emailRequiredError: 'يرجى إدخال بريد إلكتروني صحيح للتوصل بالرد والروابط.',
    emailInvalidError: 'صيغة البريد الإلكتروني المدخل غير صحيحة.',
    companyError: 'يرجى تحديد المدينة واسم النشاط أو الشركة.',
    consentError:
      'يرجى تحديد خانة الموافقة على معالجة بياناتك وفق القانون 09-08 قبل الإرسال.',
    deliveryError:
      'تعذر تأكيد الإرسال التلقائي عبر البريد الإلكتروني حالياً. يرجى المحاولة مجدداً أو التواصل عبر واتساب.',
    activationError:
      'تفعيل FormSubmit قيد الانتظار على achrafbdll@gmail.com: يرجى تأكيد رابط التفعيل في البريد الوارد أو الرسائل غير المرغوب فيها ثم الضغط على الزر أدناه.',
    successTitle: 'تم إرسال طلب التدقيق المجاني',
    successEmailDeliveredBody:
      'تم إرسال طلبك بنجاح عبر البريد الإلكتروني للمعالجة خلال 48 ساعة عمل. وللرد الفوري، افتح محادثة واتساب:',
    successActivationNote:
      'في أول استخدام: يرجى تأكيد رابط التفعيل المرسل إلى achrafbdll@gmail.com عند الحاجة.',
    successBody:
      'تم تسجيل طلبك بنجاح للمعالجة خلال 48 ساعة عمل. وللتواصل الفوري معنا، افتح محادثة واتساب:',
    sendWaNow: 'التواصل عبر واتساب الآن',
    sendEmailDirectNow: 'الإرسال مباشرة عبر البريد الإلكتروني',
    sendFormSubmitDirect: 'تفعيل / إرسال مباشرة عبر البريد',
    editInfo: 'تعديل المعلومات',
    nameLabel: 'الاسم الكامل *',
    namePlaceholder: 'مثال: سلمى الإدريسي',
    phoneLabel: 'رقم الهاتف أو واتساب *',
    phonePlaceholder: '06 00 00 00 00',
    emailLabel: 'البريد الإلكتروني (اختياري)',
    emailRequiredLabel: 'البريد الإلكتروني المهني *',
    emailPlaceholder: 'مثال: contact@company.ma',
    companyLabel: 'المدينة واسم الشركة *',
    companyPlaceholder: 'مثال: الدار البيضاء · مكتب / شركة',
    goalLabel: 'احتياجك (اختياري)',
    goalPlaceholder:
      'مثال: تصميم موقع تعريفي في الدار البيضاء، تحسين السيو المحلي...',
    consentPrefix:
      'أوافق على استخدام بياناتي للتواصل معي بخصوص طلب التدقيق المجاني، وفقاً لـ',
    consentLink: 'سياسة الخصوصية (القانون 09-08)',
    submitBtn: 'طلب تدقيق مجاني خلال 48 ساعة عمل',
    submittingBtn: 'جاري الإرسال...',
  },
  en: {
    nameError: 'Please enter your full name (at least 2 characters).',
    phoneError: 'Please enter a valid phone or WhatsApp number (at least 8 digits).',
    emailRequiredError: 'Please enter a valid email address to receive our reply.',
    emailInvalidError: 'The email address provided appears to be invalid.',
    companyError: 'Please enter your city and company name.',
    consentError:
      'Please check the Law 09-08 privacy consent box before sending.',
    deliveryError:
      'Automatic email confirmation could not be verified right now. Please try again or reach us directly on WhatsApp.',
    activationError:
      'FormSubmit activation is pending on achrafbdll@gmail.com: please confirm the activation link in your Inbox/Spam, then submit via the direct button below.',
    successTitle: 'Free Audit Request Sent',
    successEmailDeliveredBody:
      'Your request has been sent by email for review within 48 business hours. For immediate discussion, open WhatsApp below:',
    successActivationNote:
      'First-time setup: please confirm the one-time activation link sent to achrafbdll@gmail.com if prompted.',
    successBody:
      'Your request has been received for review within 48 business hours. For immediate assistance, chat with us directly on WhatsApp:',
    sendWaNow: 'Chat on WhatsApp now',
    sendEmailDirectNow: 'Send directly by email',
    sendFormSubmitDirect: 'Activate / Send via FormSubmit',
    editInfo: 'Edit my details',
    nameLabel: 'Full Name *',
    namePlaceholder: 'e.g. Salma El Idrissi',
    phoneLabel: 'Phone / WhatsApp *',
    phonePlaceholder: '+212 6 00 00 00 00',
    emailLabel: 'Email (optional)',
    emailRequiredLabel: 'Business Email *',
    emailPlaceholder: 'e.g. name@company.ma',
    companyLabel: 'City & Company *',
    companyPlaceholder: 'e.g. Casablanca · Practice / Company',
    goalLabel: 'Your goal (optional)',
    goalPlaceholder:
      'e.g. Business website design in Casablanca, local SEO...',
    consentPrefix:
      'I agree that my contact details may be used to respond to my audit request in accordance with the',
    consentLink: 'privacy policy (Law 09-08)',
    submitBtn: 'Request my free audit within 48 business hours',
    submittingBtn: 'Sending...',
  },
} as const;

async function fetchWithTimeout(
  url: string,
  options: RequestInit,
  timeoutMs: number
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    window.clearTimeout(timeoutId);
  }
}

function formatMoroccoTimestamp(): string {
  try {
    return new Intl.DateTimeFormat('fr-FR', {
      timeZone: 'Africa/Casablanca',
      dateStyle: 'full',
      timeStyle: 'short',
    }).format(new Date());
  } catch {
    return new Date().toISOString();
  }
}

function buildWhatsAppLinkFromPhone(rawPhone: string): string {
  const digitsPhone = rawPhone.replace(/[^\d]/g, '');
  const waDigits = digitsPhone.startsWith('0')
    ? `212${digitsPhone.slice(1)}`
    : digitsPhone;
  return waDigits.length >= 8 ? `https://wa.me/${waDigits}` : '';
}

export function LeadForm({
  pageSlug,
  locale = 'fr',
  defaultCityOrCompany = '',
  defaultGoal = '',
  requireEmail = false,
}: LeadFormProps) {
  const t = FORM_COPY[locale];
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [companyCity, setCompanyCity] = useState(defaultCityOrCompany);
  const [goal, setGoal] = useState(defaultGoal);
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [invalidField, setInvalidField] = useState<InvalidField>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [emailDelivered, setEmailDelivered] = useState(false);
  const [activationPending, setActivationPending] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const companyRef = useRef<HTMLInputElement | null>(null);
  const consentRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setCompanyCity(defaultCityOrCompany);
  }, [defaultCityOrCompany]);

  useEffect(() => {
    if (defaultGoal) {
      setGoal(defaultGoal);
    }
  }, [defaultGoal]);

  useEffect(() => {
    setSubmitted(false);
    setEmailDelivered(false);
    setActivationPending(false);
    setError(null);
    setInvalidField(null);
  }, [pageSlug]);

  const clearFieldError = (field: InvalidField) => {
    if (invalidField === field) {
      setError(null);
      setInvalidField(null);
    }
  };

  const focusInvalidField = (
    field: Exclude<InvalidField, null>,
    message: string,
    el: HTMLElement | null
  ) => {
    setError(message);
    setInvalidField(field);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.focus({ preventScroll: true });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    const cleanCompany = companyCity.trim();
    const cleanGoal = goal.trim();

    if (cleanName.length < 2) {
      focusInvalidField('name', t.nameError, nameRef.current);
      return;
    }

    if (cleanPhone.replace(/[^\d+]/g, '').length < 8) {
      focusInvalidField('phone', t.phoneError, phoneRef.current);
      return;
    }

    if (requireEmail && !EMAIL_REGEX.test(cleanEmail)) {
      focusInvalidField('email', t.emailRequiredError, emailRef.current);
      return;
    }

    if (cleanEmail && !EMAIL_REGEX.test(cleanEmail)) {
      focusInvalidField('email', t.emailInvalidError, emailRef.current);
      return;
    }

    if (!cleanCompany) {
      focusInvalidField('company', t.companyError, companyRef.current);
      return;
    }

    if (!consent) {
      focusInvalidField('consent', t.consentError, consentRef.current);
      return;
    }

    setError(null);
    setInvalidField(null);
    setEmailDelivered(false);
    setActivationPending(false);
    setSubmitting(true);

    let sent = false;
    let pendingActivation = false;
    let webhookDelivered = false;

    try {
      const response = await fetchWithTimeout(
        '/api/leads',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: cleanName,
            phone: cleanPhone,
            email: cleanEmail || undefined,
            companyCity: cleanCompany,
            goal: cleanGoal,
            page: pageSlug,
            locale,
            consent: true,
            honeypot,
          }),
        },
        5000
      );
      const data = await response.json().catch(() => null);
      sent = Boolean(response.ok && data?.emailSent);
      webhookDelivered = Boolean(response.ok && data?.webhookSent);
      pendingActivation = Boolean(data?.activationPending);
    } catch {
      sent = false;
    }

    // Relais direct FormSubmit si le serveur n'a pas confirmé l'envoi de l'e-mail
    if (!sent && !honeypot.trim()) {
      const resolvedGoal =
        cleanGoal || 'Demande d’audit gratuit sous 48 h ouvrées';
      const safePage =
        pageSlug.startsWith('/') && !pageSlug.startsWith('//')
          ? pageSlug
          : `/${pageSlug.replace(/^\/+/, '')}`;
      const fullPageUrl = `https://www.assurleadcom.com${safePage}`;
      const sourceLabel = `${fullPageUrl} (${locale.toUpperCase()})`;
      const waLink = buildWhatsAppLinkFromPhone(cleanPhone);
      const dateMaroc = formatMoroccoTimestamp();
      const subjectLine = `[Nouveau Lead AssurLeadCom] ${cleanName} — ${cleanCompany} (${cleanPhone})`;

      const formFields: Record<string, string> = {
        'Nom complet': cleanName,
        'Téléphone / WhatsApp': cleanPhone,
        'E-mail': cleanEmail || 'Non renseigné',
        'Ville & Entreprise': cleanCompany,
        'Besoin / Projet': resolvedGoal,
        "Page d'origine": sourceLabel,
        ...(waLink ? { 'Lien WhatsApp': waLink } : {}),
        'Consentement Loi 09-08': 'Oui — accepté',
        'Date (Maroc)': dateMaroc,
        ...(cleanEmail ? { email: cleanEmail, _replyto: cleanEmail } : {}),
        _subject: subjectLine,
        _template: 'table',
        _captcha: 'false',
      };

      const minimalFields: Record<string, string> = {
        'Nom complet': cleanName,
        'Téléphone / WhatsApp': cleanPhone,
        ...(cleanEmail ? { email: cleanEmail, _replyto: cleanEmail } : {}),
        'Ville & Entreprise': cleanCompany,
        'Besoin / Projet': resolvedGoal,
        _subject: subjectLine,
        _template: 'table',
        _captcha: 'false',
      };

      const submitFormSubmit = async (
        mode: 'urlencoded' | 'formdata' | 'json',
        fields: Record<string, string> = formFields
      ) => {
        let body: BodyInit;
        const headers: Record<string, string> = { Accept: 'application/json' };
        if (mode === 'json') {
          headers['Content-Type'] = 'application/json';
          body = JSON.stringify(fields);
        } else if (mode === 'urlencoded') {
          body = new URLSearchParams(fields);
        } else {
          const fd = new FormData();
          for (const [k, v] of Object.entries(fields)) {
            fd.append(k, v);
          }
          body = fd;
        }

        const fsRes = await fetchWithTimeout(
          FORMSUBMIT_AJAX_ENDPOINT,
          {
            method: 'POST',
            headers,
            body,
          },
          9000
        );
        const fsData = await fsRes.json().catch(() => null);
        const fsMsg = String(fsData?.message || '').toLowerCase();
        const confirmedSuccess =
          fsRes.ok &&
          (fsData?.success === true || fsData?.success === 'true');
        const fsPending =
          !confirmedSuccess &&
          (fsMsg.includes('activat') || fsMsg.includes('confirm'));

        if (confirmedSuccess) {
          sent = true;
          pendingActivation = false;
          return true;
        }
        if (fsPending) {
          pendingActivation = true;
          return false;
        }
        return false;
      };

      let timedOut = false;
      try {
        await submitFormSubmit('urlencoded', formFields);
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          timedOut = true;
        }
      }

      if (!sent && !pendingActivation && !timedOut) {
        try {
          await submitFormSubmit('formdata', formFields);
        } catch (err) {
          if (err instanceof Error && err.name === 'AbortError') {
            timedOut = true;
          }
        }
      }

      if (!sent && !pendingActivation && !timedOut) {
        try {
          await submitFormSubmit('json', minimalFields);
        } catch {
          // Garde sent = false si toutes les voies automatiques échouent
        }
      }
    }

    if (!sent && !webhookDelivered && !honeypot.trim()) {
      setSubmitting(false);
      setActivationPending(pendingActivation);
      setError(pendingActivation ? t.activationError : t.deliveryError);
      return;
    }

    setEmailDelivered(sent);
    setActivationPending(pendingActivation);
    setSubmitting(false);
    trackEvent('submit_form', { page: pageSlug });
    setSubmitted(true);
    containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const cleanName = name.trim();
  const cleanPhone = phone.trim();
  const cleanEmail = email.trim();
  const cleanCompany = companyCity.trim();
  const cleanGoal = goal.trim();

  const whatsappSummary =
    locale === 'ar'
      ? `مرحباً AssurLeadCom، أرغب في تدقيق مجاني خلال 48 ساعة عمل.\nالاسم: ${cleanName}\nالهاتف: ${cleanPhone}${cleanEmail ? `\nالبريد الإلكتروني: ${cleanEmail}` : ''}\nالمدينة/الشركة: ${cleanCompany}${cleanGoal ? `\nالهدف: ${cleanGoal}` : ''}`
      : locale === 'en'
        ? `Hello AssurLeadCom, I am requesting my free audit within 48 business hours.\nName: ${cleanName}\nPhone: ${cleanPhone}${cleanEmail ? `\nEmail: ${cleanEmail}` : ''}\nCity / Company: ${cleanCompany}${cleanGoal ? `\nGoal: ${cleanGoal}` : ''}`
        : `Bonjour AssurLeadCom, je demande mon audit gratuit sous 48 h ouvrées.\nNom : ${cleanName}\nTéléphone : ${cleanPhone}${cleanEmail ? `\nE-mail : ${cleanEmail}` : ''}\nVille / Entreprise : ${cleanCompany}${cleanGoal ? `\nObjectif : ${cleanGoal}` : ''}`;

  const directMailtoHref = `mailto:${DIRECT_EMAIL_RECIPIENT}?subject=${encodeURIComponent(
    `[Audit AssurLeadCom] ${cleanName || 'Nouveau contact'} — ${cleanCompany || 'Maroc'}`
  )}&body=${encodeURIComponent(whatsappSummary)}`;

  if (submitted) {
    return (
      <div
        id="formulaire-audit"
        ref={containerRef}
        className="contact-form-container alc-form-success"
        role="status"
        aria-live="polite"
      >
        <div className="alc-form-success-icon">
          <CheckCircle2 size={28} aria-hidden="true" />
        </div>
        <h3>{t.successTitle}</h3>
        <p>{emailDelivered ? t.successEmailDeliveredBody : t.successBody}</p>
        {emailDelivered && activationPending && (
          <p className="alc-form-activation-note">{t.successActivationNote}</p>
        )}
        <div className="alc-form-success-actions">
          <a
            href={buildWhatsAppHref(whatsappSummary)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary full-width"
            onClick={() =>
              trackEvent('click_whatsapp', {
                page: pageSlug,
                placement: 'form_confirmation',
              })
            }
          >
            <MessageCircle size={17} aria-hidden="true" />
            <span>{t.sendWaNow}</span>
          </a>
          <button
            type="button"
            className="btn btn-outline full-width"
            onClick={() => setSubmitted(false)}
          >
            {t.editInfo}
          </button>
        </div>
      </div>
    );
  }

  const errorId = error ? 'alc-form-error' : undefined;

  return (
    <div id="formulaire-audit" ref={containerRef} className="contact-form-container">
      <form
        className="questionnaire alc-short-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <input
          type="text"
          name="alc_hp_check"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="new-password"
          data-lpignore="true"
          data-1p-ignore="true"
          aria-hidden="true"
          className="alc-honeypot"
        />

        <div className="form-step">
          <label htmlFor="alc-name">{t.nameLabel}</label>
          <input
            ref={nameRef}
            id="alc-name"
            type="text"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearFieldError('name');
            }}
            placeholder={t.namePlaceholder}
            aria-invalid={invalidField === 'name' ? 'true' : undefined}
            aria-describedby={invalidField === 'name' ? errorId : undefined}
            required
          />
        </div>

        <div className="form-step">
          <label htmlFor="alc-phone">{t.phoneLabel}</label>
          <input
            ref={phoneRef}
            id="alc-phone"
            type="tel"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearFieldError('phone');
            }}
            placeholder={t.phonePlaceholder}
            aria-invalid={invalidField === 'phone' ? 'true' : undefined}
            aria-describedby={invalidField === 'phone' ? errorId : undefined}
            required
          />
        </div>

        <div className="form-step">
          <label htmlFor="alc-email">
            {requireEmail ? t.emailRequiredLabel : t.emailLabel}
          </label>
          <input
            ref={emailRef}
            id="alc-email"
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError('email');
            }}
            placeholder={t.emailPlaceholder}
            aria-invalid={invalidField === 'email' ? 'true' : undefined}
            aria-describedby={invalidField === 'email' ? errorId : undefined}
            required={requireEmail}
          />
        </div>

        <div className="form-step">
          <label htmlFor="alc-company">{t.companyLabel}</label>
          <input
            ref={companyRef}
            id="alc-company"
            type="text"
            name="companyCity"
            autoComplete="organization"
            value={companyCity}
            onChange={(e) => {
              setCompanyCity(e.target.value);
              clearFieldError('company');
            }}
            placeholder={t.companyPlaceholder}
            aria-invalid={invalidField === 'company' ? 'true' : undefined}
            aria-describedby={invalidField === 'company' ? errorId : undefined}
            required
          />
        </div>

        <div className="form-step">
          <label htmlFor="alc-goal">{t.goalLabel}</label>
          <textarea
            id="alc-goal"
            rows={3}
            name="goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder={t.goalPlaceholder}
          />
        </div>

        <label
          className={`alc-consent-row${invalidField === 'consent' ? ' is-invalid' : ''}`}
          htmlFor="alc-consent"
        >
          <input
            ref={consentRef}
            id="alc-consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              clearFieldError('consent');
            }}
            aria-invalid={invalidField === 'consent' ? 'true' : undefined}
            aria-describedby={invalidField === 'consent' ? errorId : undefined}
            required
          />
          <span>
            {t.consentPrefix}{' '}
            <Link to={getLocalizedPath('/confidentialite', locale)}>
              {t.consentLink}
            </Link>
            .
          </span>
        </label>

        {error && (
          <div id="alc-form-error" className="alc-form-error" role="alert">
            <p>{error}</p>
            {(error === t.deliveryError || error === t.activationError) && (
              <div className="alc-form-error-actions">
                <a
                  href={directMailtoHref}
                  className="btn btn-outline full-width"
                  onClick={() =>
                    trackEvent('click_email_fallback', {
                      page: pageSlug,
                      placement: 'form_delivery_fallback',
                    })
                  }
                >
                  <Mail size={16} aria-hidden="true" />
                  <span>{t.sendEmailDirectNow}</span>
                </a>
                <a
                  href={buildWhatsAppHref(whatsappSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline full-width alc-form-error-wa"
                  onClick={() =>
                    trackEvent('click_whatsapp', {
                      page: pageSlug,
                      placement: 'form_delivery_fallback',
                    })
                  }
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>{t.sendWaNow}</span>
                </a>
              </div>
            )}
          </div>
        )}

        <button
          type="submit"
          className="btn btn-primary full-width"
          disabled={submitting}
        >
          {submitting ? (
            <Loader2 size={17} className="alc-spin" aria-hidden="true" />
          ) : (
            <Send size={17} aria-hidden="true" />
          )}
          <span>{submitting ? t.submittingBtn : t.submitBtn}</span>
        </button>
      </form>
      {(error === t.deliveryError || error === t.activationError) && (
        <form
          action={FORMSUBMIT_STANDARD_ENDPOINT}
          method="POST"
          target="_blank"
          className="alc-form-error-actions mt-2.5"
        >
          <input type="hidden" name="Nom complet" value={cleanName} />
          <input type="hidden" name="Téléphone / WhatsApp" value={cleanPhone} />
          <input
            type="hidden"
            name="E-mail"
            value={cleanEmail || 'Non renseigné'}
          />
          {cleanEmail && <input type="hidden" name="email" value={cleanEmail} />}
          {cleanEmail && (
            <input type="hidden" name="_replyto" value={cleanEmail} />
          )}
          <input type="hidden" name="Ville & Entreprise" value={cleanCompany} />
          <input
            type="hidden"
            name="Besoin / Projet"
            value={cleanGoal || 'Demande d’audit gratuit sous 48 h ouvrées'}
          />
          <input
            type="hidden"
            name="Page d'origine"
            value={`https://www.assurleadcom.com${pageSlug.startsWith('/') ? pageSlug : `/${pageSlug}`} (${locale.toUpperCase()})`}
          />
          {buildWhatsAppLinkFromPhone(cleanPhone) && (
            <input
              type="hidden"
              name="Lien WhatsApp"
              value={buildWhatsAppLinkFromPhone(cleanPhone)}
            />
          )}
          <input
            type="hidden"
            name="Consentement Loi 09-08"
            value="Oui — accepté"
          />
          <input
            type="hidden"
            name="Date (Maroc)"
            value={formatMoroccoTimestamp()}
          />
          <input
            type="hidden"
            name="_subject"
            value={`[Nouveau Lead AssurLeadCom] ${cleanName || 'Contact'} — ${cleanCompany || 'Maroc'}`}
          />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="false" />
          <button
            type="submit"
            className="btn btn-outline full-width"
            onClick={() =>
              trackEvent('click_email_fallback', {
                page: pageSlug,
                placement: 'formsubmit_direct_fallback',
              })
            }
          >
            <Mail size={16} aria-hidden="true" />
            <span>{t.sendFormSubmitDirect}</span>
          </button>
        </form>
      )}
    </div>
  );
}
