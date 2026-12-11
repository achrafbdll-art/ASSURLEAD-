import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle } from 'lucide-react';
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

const FORM_COPY = {
  fr: {
    nameError: 'Merci d’indiquer votre nom complet.',
    phoneError: 'Merci d’indiquer un numéro de téléphone ou WhatsApp valide.',
    companyError:
      'Merci d’indiquer votre ville et le nom de votre entreprise.',
    consentError:
      'Veuillez accepter le traitement de vos données conformément à la loi 09-08.',
    successTitle: 'Demande d’audit enregistrée',
    successBody:
      'Votre demande est prête : vous recevrez un audit gratuit sous 48 h ouvrées. Pour un traitement immédiat, ouvrez directement la discussion WhatsApp pré-remplie :',
    sendWaNow: 'Envoyer sur WhatsApp maintenant',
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
    successBody:
      'طلبك جاهز: ستتلقى تدقيقاً مجانياً خلال 48 ساعة عمل. وللمعالجة الفورية، افتح محادثة واتساب المعبأة مسبقاً:',
    sendWaNow: 'إرسال عبر واتساب الآن',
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
    successBody:
      'Your request is ready: you will receive a free audit within 48 business hours. For immediate review, open the pre-filled WhatsApp conversation below:',
    sendWaNow: 'Send via WhatsApp now',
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
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== '' || submitting) return;

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanCompany = companyCity.trim();
    const cleanGoal = goal.trim();

    if (cleanName.length < 2) {
      setError(t.nameError);
      return;
    }

    if (cleanPhone.replace(/[^\d+]/g, '').length < 8) {
      setError(t.phoneError);
      return;
    }

    if (!cleanCompany) {
      setError(t.companyError);
      return;
    }

    if (!consent) {
      setError(t.consentError);
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      await fetch('/api/leads', {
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
    } catch {
      // Ne bloque jamais la confirmation WhatsApp en cas de latence réseau
    } finally {
      setSubmitting(false);
      trackEvent('submit_form', { page: pageSlug });
      setSubmitted(true);
    }
  };

  const whatsappSummary =
    locale === 'ar'
      ? `مرحباً AssurLeadCom، أرغب في تدقيق مجاني خلال 48 ساعة عمل.\nالاسم: ${name}\nالهاتف: ${phone}\nالمدينة/الشركة: ${companyCity}${goal ? `\nالهدف: ${goal}` : ''}`
      : locale === 'en'
        ? `Hello AssurLeadCom, I am requesting my free audit within 48 business hours.\nName: ${name}\nPhone: ${phone}\nCity / Company: ${companyCity}${goal ? `\nGoal: ${goal}` : ''}`
        : `Bonjour AssurLeadCom, je demande mon audit gratuit sous 48 h ouvrées.\nNom : ${name}\nTéléphone : ${phone}\nVille / Entreprise : ${companyCity}${goal ? `\nObjectif : ${goal}` : ''}`;

  if (submitted) {
    return (
      <div className="contact-form-container alc-form-success" role="status">
        <div className="alc-form-success-icon">
          <CheckCircle2 size={28} aria-hidden="true" />
        </div>
        <h3>{t.successTitle}</h3>
        <p>{t.successBody}</p>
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
            id="alc-name"
            type="text"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.namePlaceholder}
            required
          />
        </div>

        <div className="form-step">
          <label htmlFor="alc-phone">{t.phoneLabel}</label>
          <input
            id="alc-phone"
            type="tel"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.phonePlaceholder}
            required
          />
        </div>

        <div className="form-step">
          <label htmlFor="alc-company">{t.companyLabel}</label>
          <input
            id="alc-company"
            type="text"
            name="companyCity"
            autoComplete="organization"
            value={companyCity}
            onChange={(e) => setCompanyCity(e.target.value)}
            placeholder={t.companyPlaceholder}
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
            id="alc-consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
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
          <p className="alc-form-error" role="alert">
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
