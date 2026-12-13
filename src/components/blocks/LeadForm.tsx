import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, MessageCircle } from 'lucide-react';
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
}

type InvalidField = 'name' | 'phone' | 'company' | 'consent' | null;

const FORM_COPY = {
  fr: {
    nameError: 'Merci d’indiquer votre nom complet.',
    phoneError: 'Merci d’indiquer un numéro de téléphone ou WhatsApp valide.',
    companyError:
      'Merci d’indiquer votre ville et le nom de votre entreprise.',
    consentError:
      'Veuillez accepter le traitement de vos données conformément à la loi 09-08.',
    successTitle: 'Demande d’audit enregistrée',
    successEmailDeliveredBody:
      'Votre demande a bien été transmise par e-mail pour traitement sous 48 h ouvrées. Pour une réponse immédiate, ouvrez la discussion WhatsApp pré-remplie :',
    successBody:
      'Votre demande est prête : vous recevrez un audit gratuit sous 48 h ouvrées. Pour un traitement immédiat, envoyez-la directement sur WhatsApp ou par e-mail :',
    sendWaNow: 'Envoyer sur WhatsApp maintenant',
    sendEmailNow: 'Envoyer directement par e-mail',
    editInfo: 'Modifier mes informations',
    nameLabel: 'Nom complet *',
    namePlaceholder: 'Ex. Salma El Idrissi',
    phoneLabel: 'Téléphone / WhatsApp *',
    phonePlaceholder: '06 00 00 00 00',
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
    nameError: 'يرجى إدخال الاسم الكامل.',
    phoneError: 'يرجى إدخال رقم هاتف أو واتساب صحيح.',
    companyError: 'يرجى تحديد المدينة واسم النشاط أو الشركة.',
    consentError:
      'يرجى الموافقة على معالجة بياناتك وفق مقتضيات القانون 09-08 قبل الإرسال.',
    successTitle: 'تم تسجيل طلب التدقيق المجاني',
    successEmailDeliveredBody:
      'تم إرسال طلبك بنجاح عبر البريد الإلكتروني للمعالجة خلال 48 ساعة عمل. وللرد الفوري، افتح محادثة واتساب المعبأة مسبقاً:',
    successBody:
      'طلبك جاهز: ستتلقى تدقيقاً مجانياً خلال 48 ساعة عمل. وللمعالجة الفورية، أرسله مباشرة عبر واتساب أو عبر البريد الإلكتروني:',
    sendWaNow: 'إرسال عبر واتساب الآن',
    sendEmailNow: 'إرسال مباشرة عبر البريد الإلكتروني',
    editInfo: 'تعديل المعلومات',
    nameLabel: 'الاسم الكامل *',
    namePlaceholder: 'مثال: سلمى الإدريسي',
    phoneLabel: 'رقم الهاتف أو واتساب *',
    phonePlaceholder: '06 00 00 00 00',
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
    nameError: 'Please enter your full name.',
    phoneError: 'Please enter a valid phone or WhatsApp number.',
    companyError: 'Please enter your city and company name.',
    consentError:
      'Please accept the processing of your data in accordance with Law 09-08.',
    successTitle: 'Free Audit Request Saved',
    successEmailDeliveredBody:
      'Your request has been delivered directly by email for review within 48 business hours. For immediate discussion, open the pre-filled WhatsApp conversation below:',
    successBody:
      'Your request is ready: you will receive a free audit within 48 business hours. For immediate review, send it via WhatsApp or directly by email below:',
    sendWaNow: 'Send via WhatsApp now',
    sendEmailNow: 'Send directly by email',
    editInfo: 'Edit my details',
    nameLabel: 'Full Name *',
    namePlaceholder: 'e.g. Salma El Idrissi',
    phoneLabel: 'Phone / WhatsApp *',
    phonePlaceholder: '+212 6 00 00 00 00',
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

export function LeadForm({
  pageSlug,
  locale = 'fr',
  defaultCityOrCompany = '',
}: LeadFormProps) {
  const t = FORM_COPY[locale];
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [companyCity, setCompanyCity] = useState(defaultCityOrCompany);
  const [goal, setGoal] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [invalidField, setInvalidField] = useState<InvalidField>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [emailDelivered, setEmailDelivered] = useState(false);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const companyRef = useRef<HTMLInputElement | null>(null);
  const consentRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setCompanyCity(defaultCityOrCompany);
  }, [defaultCityOrCompany]);

  useEffect(() => {
    setSubmitted(false);
    setEmailDelivered(false);
    setError(null);
    setInvalidField(null);
  }, [pageSlug]);

  const clearFieldError = (field: InvalidField) => {
    if (invalidField === field) {
      setError(null);
      setInvalidField(null);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== '' || submitting) return;

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanCompany = companyCity.trim();
    const cleanGoal = goal.trim();

    if (cleanName.length < 2) {
      setError(t.nameError);
      setInvalidField('name');
      nameRef.current?.focus();
      return;
    }

    if (cleanPhone.replace(/[^\d+]/g, '').length < 8) {
      setError(t.phoneError);
      setInvalidField('phone');
      phoneRef.current?.focus();
      return;
    }

    if (!cleanCompany) {
      setError(t.companyError);
      setInvalidField('company');
      companyRef.current?.focus();
      return;
    }

    if (!consent) {
      setError(t.consentError);
      setInvalidField('consent');
      consentRef.current?.focus();
      return;
    }

    setError(null);
    setInvalidField(null);
    setEmailDelivered(false);
    setSubmitting(true);

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          phone: cleanPhone,
          companyCity: cleanCompany,
          goal: cleanGoal,
          page: pageSlug,
          locale,
          consent: true,
          honeypot,
        }),
      });
      const data = await response.json().catch(() => null);
      setEmailDelivered(Boolean(response.ok && data?.emailSent));
    } catch {
      setEmailDelivered(false);
    } finally {
      setSubmitting(false);
      trackEvent('submit_form', { page: pageSlug });
      setSubmitted(true);
    }
  };

  const cleanName = name.trim();
  const cleanPhone = phone.trim();
  const cleanCompany = companyCity.trim();
  const cleanGoal = goal.trim();

  const whatsappSummary =
    locale === 'ar'
      ? `مرحباً AssurLeadCom، أرغب في تدقيق مجاني خلال 48 ساعة عمل.\nالاسم: ${cleanName}\nالهاتف: ${cleanPhone}\nالمدينة/الشركة: ${cleanCompany}${cleanGoal ? `\nالهدف: ${cleanGoal}` : ''}`
      : locale === 'en'
        ? `Hello AssurLeadCom, I am requesting my free audit within 48 business hours.\nName: ${cleanName}\nPhone: ${cleanPhone}\nCity / Company: ${cleanCompany}${cleanGoal ? `\nGoal: ${cleanGoal}` : ''}`
        : `Bonjour AssurLeadCom, je demande mon audit gratuit sous 48 h ouvrées.\nNom : ${cleanName}\nTéléphone : ${cleanPhone}\nVille / Entreprise : ${cleanCompany}${cleanGoal ? `\nObjectif : ${cleanGoal}` : ''}`;

  const emailSubject =
    locale === 'ar'
      ? `[طلب تدقيق جديد] ${cleanName} - ${cleanCompany}`
      : locale === 'en'
        ? `[New Lead AssurLeadCom] ${cleanName} - ${cleanCompany}`
        : `[Nouveau Lead AssurLeadCom] ${cleanName} - ${cleanCompany}`;

  const emailBody = `${whatsappSummary}\nPage: ${pageSlug}`;
  const mailtoHref = `mailto:achrafbdll@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  if (submitted) {
    return (
      <div className="contact-form-container alc-form-success" role="status" aria-live="polite">
        <div className="alc-form-success-icon">
          <CheckCircle2 size={28} aria-hidden="true" />
        </div>
        <h3>{t.successTitle}</h3>
        <p>{emailDelivered ? t.successEmailDeliveredBody : t.successBody}</p>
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
          {!emailDelivered && (
            <a
              href={mailtoHref}
              className="btn btn-outline full-width"
              onClick={() =>
                trackEvent('click_email_fallback', {
                  page: pageSlug,
                  placement: 'form_confirmation',
                })
              }
            >
              <Mail size={17} aria-hidden="true" />
              <span>{t.sendEmailNow}</span>
            </a>
          )}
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
    <div className="contact-form-container">
      <form
        id="formulaire-audit"
        className="questionnaire alc-short-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <input
          type="text"
          name="_gotcha"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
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

        <label className="alc-consent-row" htmlFor="alc-consent">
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
          <p id="alc-form-error" className="alc-form-error" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="btn btn-primary full-width"
          disabled={submitting}
        >
          <MessageCircle size={17} aria-hidden="true" />
          <span>{submitting ? t.submittingBtn : t.submitBtn}</span>
        </button>
      </form>
    </div>
  );
}

