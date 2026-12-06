export type Locale = 'fr' | 'ar' | 'en';

export interface OfferTier {
  id: 'starter' | 'growth' | 'lead-engine' | 'acquisition';
  name: string;
  badge: string;
  price: string;
  maintenance: string;
  highlighted?: boolean;
  features: string[];
  whatsappMessage: string;
}

export const SITE_CONFIG = {
  brandName: 'AssurLeadCom',
  domain: 'https://www.assurleadcom.com',
  email: 'contact@assurleadcom.com',
  whatsappNumber: '212707573162',
  phoneHref: 'tel:+212707573162',
  phoneDisplay: '0707573162',
  facebookUrl: 'https://web.facebook.com/profile.php?id=61561647327344&locale=fr_FR',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=AssurLeadCom+Casablanca+Maroc',
  ga4Id: (import.meta.env.VITE_GA4_ID ?? 'G-YCHLKMG73C').trim(),
  // Informations légales à compléter avec les pièces officielles de l'entreprise
  legal: {
    companyName: '[À COMPLÉTER : Raison sociale AssurLeadCom]',
    ice: '[ICE]',
    rc: '[RC]',
    address: '[ADRESSE]',
    telephonePlaceholder: '[TÉLÉPHONE]',
  },
  // Messages uniques obligatoires sur tout le site
  promises: {
    deliveryDelayFr: '10 à 14 jours ouvrés (selon formule)',
    auditDelayFr: 'audit gratuit sous 48 h ouvrées',
    seoGoalFr: 'objectif : première page locale, suivi mensuel',
    deliveryDelayAr: '10 إلى 14 يوم عمل (حسب الباقة)',
    auditDelayAr: 'تدقيق مجاني خلال 48 ساعة عمل',
    seoGoalAr: 'الهدف: الصفحة الأولى محلياً مع متابعة شهرية',
    deliveryDelayEn: '10 to 14 business days (depending on plan)',
    auditDelayEn: 'free audit within 48 business hours',
    seoGoalEn: 'goal: local first page with monthly tracking',
  },
  maintenanceSummaryFr:
    'Forfait mensuel : 100 à 200 DH / mois (hébergement, SSL/HTTPS, sauvegardes et maintenance technique).',
  maintenanceSummaryAr:
    'اشتراك شهري واضح: من 100 إلى 200 درهم / شهر (الاستضافة، شهادة الأمان SSL/HTTPS، النسخ الاحتياطي والصيانة التقنية).',
  maintenanceSummaryEn:
    'Monthly retainer: 100 to 200 MAD / month (hosting, SSL/HTTPS security, backups, and technical maintenance).',
  offerTiersFr: [
    {
      id: 'starter',
      name: 'Starter',
      badge: 'Essentiel',
      price: '2 000 DH',
      maintenance: '+ 100 DH / mois · Maintenance, hébergement & SSL',
      features: [
        'Site vitrine professionnel responsive',
        'Structure SEO technique propre',
        'Intégration WhatsApp direct',
        'Formulaire de contact court',
        'Connexion fiche Google Maps',
      ],
      whatsappMessage:
        'Bonjour, je souhaite des informations sur la formule Starter (2 000 DH).',
    },
    {
      id: 'growth',
      name: 'Growth',
      badge: 'Recommandé',
      price: '4 500 DH',
      maintenance: '+ 150 DH / mois · Maintenance, hébergement & SSL',
      highlighted: true,
      features: [
        'Site complet multi-pages services',
        'Optimisation SEO local ciblée',
        'Optimisation Google Business Profile',
        'Pages services orientées devis',
        'Parcours mobile & WhatsApp par service',
      ],
      whatsappMessage:
        'Bonjour, je souhaite des informations sur la formule Growth (4 500 DH).',
    },
    {
      id: 'lead-engine',
      name: 'Lead Engine',
      badge: 'Acquisition',
      price: '8 000 DH',
      maintenance: '+ 200 DH / mois · Maintenance, hébergement & SSL',
      features: [
        'Architecture web orientée conversion',
        'Stratégie SEO locale & nationale',
        'Rédaction structurée par intention',
        'Suivi des appels, WhatsApp & devis',
        'Accompagnement mensuel prioritaire',
      ],
      whatsappMessage:
        'Bonjour, je souhaite des informations sur la formule Lead Engine (8 000 DH).',
    },
    {
      id: 'acquisition',
      name: 'Acquisition',
      badge: 'Sur mesure',
      price: '12 000 DH+',
      maintenance: '+ 200 DH / mois · Maintenance, hébergement & SSL',
      features: [
        'Dispositif sur mesure multi-villes ou e-commerce',
        'Maillage SEO avancé par secteurs',
        'Contenus éditoriaux stratégiques',
        'Mesure avancée et tableaux de suivi',
        'Optimisation continue post-lancement',
      ],
      whatsappMessage:
        'Bonjour, je souhaite un devis sur mesure pour la formule Acquisition (12 000 DH+).',
    },
  ] satisfies OfferTier[],
  offerTiersAr: [
    {
      id: 'starter',
      name: 'Starter',
      badge: 'الباقة الأساسية',
      price: '2 000 DH',
      maintenance: '+ 100 DH / شهر · الصيانة، الاستضافة وشهادة SSL',
      features: [
        'موقع تعريفي احترافي متجاوب مع جميع الشاشات',
        'بنية تقنية نظيفة ومهيأة لمحركات البحث (SEO)',
        'ربط مباشر بزر واتساب للتواصل الفوري',
        'نموذج تواصل مختصر وسريع',
        'ربط الموقع بملف خرائط جوجل',
      ],
      whatsappMessage:
        'مرحباً AssurLeadCom، أرغب في معرفة تفاصيل باقة Starter (2 000 درهم).',
    },
    {
      id: 'growth',
      name: 'Growth',
      badge: 'الأكثر طلباً',
      price: '4 500 DH',
      maintenance: '+ 150 DH / شهر · الصيانة، الاستضافة وشهادة SSL',
      highlighted: true,
      features: [
        'موقع متكامل متعدد الصفحات لجميع خدماتك',
        'تحسين السيو المحلي لاستهداف مدينتك بدقة',
        'إعداد وتحسين ملف Google Business Profile',
        'صفحات خدمات مصممة لطلب عروض الأسعار',
        'تجربة جوال سريعة وزر واتساب مخصص لكل خدمة',
      ],
      whatsappMessage:
        'مرحباً AssurLeadCom، أرغب في معرفة تفاصيل باقة Growth (4 500 درهم).',
    },
    {
      id: 'lead-engine',
      name: 'Lead Engine',
      badge: 'استقطاب العملاء',
      price: '8 000 DH',
      maintenance: '+ 200 DH / شهر · الصيانة، الاستضافة وشهادة SSL',
      features: [
        'هيكلة موقع موجهة لتحويل الزوار إلى عملاء',
        'استراتيجية سيو محلية ووطنية في المغرب',
        'تحرير محتوى مبني حسب نية البحث الفعلية',
        'تتبع المكالمات ورسائل واتساب وطلبات الأسعار',
        'مواكبة شهرية بأولوية ودعم مستمر',
      ],
      whatsappMessage:
        'مرحباً AssurLeadCom، أرغب في معرفة تفاصيل باقة Lead Engine (8 000 درهم).',
    },
    {
      id: 'acquisition',
      name: 'Acquisition',
      badge: 'حسب الطلب',
      price: '12 000 DH+',
      maintenance: '+ 200 DH / شهر · الصيانة، الاستضافة وشهادة SSL',
      features: [
        'منظومة مخصصة متعددة المدن أو متجر إلكتروني متكامل',
        'ربط داخلي متقدم للسيو حسب القطاعات',
        'محتوى تحريري استراتيجي لكل خدمة',
        'قياس دقيق ولوحات متابعة للأداء التجاري',
        'تحسين مستمر بعد الإطلاق لتحقيق نمو متواصل',
      ],
      whatsappMessage:
        'مرحباً AssurLeadCom، أرغب في طلب عرض سعر مخصص لباقة Acquisition (12 000 درهم+).',
    },
  ] satisfies OfferTier[],
  offerTiersEn: [
    {
      id: 'starter',
      name: 'Starter',
      badge: 'Essential',
      price: '2,000 MAD',
      maintenance: '+ 100 MAD / month · Maintenance, hosting & SSL',
      features: [
        'Responsive professional business website',
        'Clean technical SEO architecture',
        'Direct WhatsApp click-to-chat integration',
        'Short conversion-focused contact form',
        'Google Maps listing connection',
      ],
      whatsappMessage:
        'Hello AssurLeadCom, I would like details about the Starter plan (2,000 MAD).',
    },
    {
      id: 'growth',
      name: 'Growth',
      badge: 'Recommended',
      price: '4,500 MAD',
      maintenance: '+ 150 MAD / month · Maintenance, hosting & SSL',
      highlighted: true,
      features: [
        'Complete multi-page service website',
        'Targeted local SEO optimization',
        'Google Business Profile optimization',
        'Quote-oriented service landing pages',
        'Mobile-first flow & WhatsApp per service',
      ],
      whatsappMessage:
        'Hello AssurLeadCom, I would like details about the Growth plan (4,500 MAD).',
    },
    {
      id: 'lead-engine',
      name: 'Lead Engine',
      badge: 'Acquisition',
      price: '8,000 MAD',
      maintenance: '+ 200 MAD / month · Maintenance, hosting & SSL',
      features: [
        'Conversion-driven web architecture',
        'Local & nationwide Morocco SEO strategy',
        'Search-intent structured copywriting',
        'Call, WhatsApp & quote tracking setup',
        'Priority monthly optimization support',
      ],
      whatsappMessage:
        'Hello AssurLeadCom, I would like details about the Lead Engine plan (8,000 MAD).',
    },
    {
      id: 'acquisition',
      name: 'Acquisition',
      badge: 'Custom',
      price: '12,000 MAD+',
      maintenance: '+ 200 MAD / month · Maintenance, hosting & SSL',
      features: [
        'Tailored multi-city system or e-commerce store',
        'Advanced sector & city SEO linking',
        'Strategic editorial content architecture',
        'Advanced analytics & performance dashboards',
        'Continuous post-launch conversion tuning',
      ],
      whatsappMessage:
        'Hello AssurLeadCom, I would like a custom quote for the Acquisition plan (12,000 MAD+).',
    },
  ] satisfies OfferTier[],
} as const;

export function buildWhatsAppHref(prefilledText: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(prefilledText)}`;
}

export function getOfferTiers(locale: Locale): OfferTier[] {
  if (locale === 'ar') return SITE_CONFIG.offerTiersAr;
  if (locale === 'en') return SITE_CONFIG.offerTiersEn;
  return SITE_CONFIG.offerTiersFr;
}

export function getLocalizedPath(frPath: string, locale: Locale): string {
  const cleanFr = frPath === '/' ? '/' : frPath.replace(/\/+$/, '');
  if (locale === 'fr') return cleanFr;
  return cleanFr === '/' ? `/${locale}` : `/${locale}${cleanFr}`;
}

export function getFrBasePath(pathname: string): string {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (normalized === '/ar' || normalized === '/en') return '/';
  if (normalized.startsWith('/ar/')) return normalized.replace(/^\/ar/, '') || '/';
  if (normalized.startsWith('/en/')) return normalized.replace(/^\/en/, '') || '/';
  return normalized;
}
