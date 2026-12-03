import { MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppHref, SITE_CONFIG, type Locale } from '../../config/site';
import { trackEvent } from '../../config/analytics';

interface FloatingContactActionsProps {
  whatsappText: string;
  pageSlug: string;
  locale: Locale;
}

const FLOATING_COPY = {
  fr: {
    containerAria: 'Contact rapide',
    callAria: 'Appeler AssurLeadCom',
    callText: 'Appeler',
    waAria: 'Écrire sur WhatsApp',
    waText: 'WhatsApp',
  },
  ar: {
    containerAria: 'تواصل سريع',
    callAria: 'اتصال مباشر بـ AssurLeadCom',
    callText: 'اتصل الآن',
    waAria: 'مراسلة عبر واتساب',
    waText: 'واتساب',
  },
  en: {
    containerAria: 'Quick contact',
    callAria: 'Call AssurLeadCom',
    callText: 'Call',
    waAria: 'Message on WhatsApp',
    waText: 'WhatsApp',
  },
} as const;

export function FloatingContactActions({
  whatsappText,
  pageSlug,
  locale,
}: FloatingContactActionsProps) {
  const t = FLOATING_COPY[locale];

  return (
    <div className="alc-floating-actions" aria-label={t.containerAria}>
      <a
        href={SITE_CONFIG.phoneHref}
        className="alc-float-btn alc-float-call"
        aria-label={t.callAria}
        onClick={() =>
          trackEvent('click_tel', { page: pageSlug, placement: 'floating' })
        }
      >
        <Phone size={18} aria-hidden="true" />
        <span>{t.callText}</span>
      </a>

      <a
        href={buildWhatsAppHref(whatsappText)}
        target="_blank"
        rel="noopener noreferrer"
        className="alc-float-btn alc-float-wa"
        aria-label={t.waAria}
        onClick={() =>
          trackEvent('click_whatsapp', { page: pageSlug, placement: 'floating' })
        }
      >
        <MessageCircle size={19} aria-hidden="true" />
        <span>{t.waText}</span>
      </a>
    </div>
  );
}
