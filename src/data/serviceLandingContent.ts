import type { Locale } from '../config/site';
import type { FaqItem } from '../types/seo';

export type ServiceLandingSlug =
  | 'creation-site-web-casablanca'
  | 'creation-site-web-maroc'
  | 'prix-creation-site-web-maroc'
  | 'creation-site-vitrine-maroc'
  | 'creation-site-ecommerce-maroc'
  | 'referencement-seo-casablanca'
  | 'creation-site-web-rabat'
  | 'creation-site-web-marrakech'
  | 'creation-site-web-tanger'
  | 'creation-site-web-fes'
  | 'creation-site-web-agadir'
  | 'secteurs/assurance'
  | 'secteurs/cabinet-medical'
  | 'secteurs/avocat'
  | 'secteurs/immobilier'
  | 'secteurs/restaurant';

export type ServiceLandingCategory = 'pillar' | 'city' | 'offer' | 'sector';

export interface ServiceDeliverable {
  num: string;
  title: string;
  body: string;
  tag: string;
}

export interface ServiceLandingCopy {
  slug: ServiceLandingSlug;
  frPath: string;
  category: ServiceLandingCategory;
  areaServed: string;
  showOffers: boolean;
  showWhiteFriday?: boolean;
  heroBadge: string;
  breadcrumbLabel: string;
  h1: string;
  h1Highlight: string;
  intro: string;
  mechanismSteps: ReadonlyArray<{ label: string; highlight?: boolean }>;
  whatsappMsg: string;
  comparison: {
    badge: string;
    titlePart1: string;
    titlePart2Neon: string;
    subtitle: string;
    cards: ReadonlyArray<{
      label: string;
      standard: string;
      assurlead: string;
    }>;
  };
  deliverables: {
    badge: string;
    titlePart1: string;
    titlePart2Neon: string;
    subtitle: string;
    cards: ReadonlyArray<ServiceDeliverable>;
  };
  faq: {
    badge: string;
    titlePart1: string;
    titlePart2Neon: string;
    items: FaqItem[];
  };
  relatedLinks: ReadonlyArray<{
    frPath: string;
    label: string;
  }>;
}

type RelatedSlug =
  | ServiceLandingSlug
  | 'contact'
  | 'realisations'
  | 'realisations/assurances-el-omrani';

interface SeedEntry {
  slug: ServiceLandingSlug;
  category: ServiceLandingCategory;
  areaServed: string;
  showOffers: boolean;
  showWhiteFriday?: boolean;
  related: RelatedSlug[];
  fr: {
    badge: string;
    crumb: string;
    h1: string;
    highlight: string;
    intro: string;
    focus: string;
    audience: string;
    useCase: string;
    deliverables: [string, string, string, string];
    deliverableTags: [string, string, string, string];
    faqs: FaqItem[];
  };
  ar: {
    badge: string;
    crumb: string;
    h1: string;
    highlight: string;
    intro: string;
    focus: string;
    audience: string;
    useCase: string;
    deliverables: [string, string, string, string];
    deliverableTags: [string, string, string, string];
    faqs: FaqItem[];
  };
  en: {
    badge: string;
    crumb: string;
    h1: string;
    highlight: string;
    intro: string;
    focus: string;
    audience: string;
    useCase: string;
    deliverables: [string, string, string, string];
    deliverableTags: [string, string, string, string];
    faqs: FaqItem[];
  };
}

const SEEDS: SeedEntry[] = [
  {
    slug: 'creation-site-web-casablanca',
    category: 'city',
    areaServed: 'Casablanca',
    showOffers: true,
    related: [
      'referencement-seo-casablanca',
      'creation-site-web-maroc',
      'prix-creation-site-web-maroc',
      'secteurs/assurance',
    ],
    fr: {
      badge: 'CASABLANCA & GRAND CASABLANCA',
      crumb: 'Création site web Casablanca',
      h1: 'Création de site web à Casablanca',
      highlight: 'orienté appels, WhatsApp & devis',
      intro:
        'AssurLeadCom conçoit des sites internet rapides à Casablanca pour les agences d’assurance, cabinets et PME (Anfa, Maarif, Sidi Maarouf, Ain Sebaa) avec SEO local, Google Maps et parcours WhatsApp direct.',
      focus: 'Visibilité locale sur Grand Casablanca et conversion immédiate sur mobile',
      audience: 'Agences d’assurance, cabinets médicaux, avocats et PME casablancaises',
      useCase: 'Apparaître quand un client cherche votre service à Casablanca et déclencher l’appel ou le message WhatsApp.',
      deliverables: [
        'Architecture locale Casablanca (Anfa, Maarif, Sidi Maarouf)',
        'Vitesse mobile optimisée (< 2,5 s LCP)',
        'Boutons WhatsApp pré-remplis & appel direct',
        'Connexion fiche Google Business Profile',
      ],
      deliverableTags: ['SEO Casablanca', 'Core Web Vitals', 'WhatsApp direct', 'Google Maps'],
      faqs: [
        {
          question: 'Quel est le délai pour créer un site web à Casablanca ?',
          answer:
            'La mise en ligne complète s’effectue en 10 à 14 jours ouvrés (selon formule), avec maquette validée et audit gratuit sous 48 h ouvrées avant le démarrage.',
        },
        {
          question: 'Combien coûte un site web professionnel à Casablanca ?',
          answer:
            'Nos formules démarrent à 2 000 DH (Starter), 4 500 DH (Growth recommandé), 8 000 DH (Lead Engine) et 12 000 DH+ (Acquisition), avec maintenance claire de 100 à 200 DH/mois.',
        },
        {
          question: 'Travaillez-vous avec des rendez-vous sur Casablanca ?',
          answer:
            'Oui, nous accompagnons les entreprises de Casablanca en visioconférence ou sur rendez-vous local, avec suivi mensuel des appels, messages WhatsApp et demandes de devis.',
        },
      ],
    },
    ar: {
      badge: 'الدار البيضاء الكبرى',
      crumb: 'تصميم موقع الدار البيضاء',
      h1: 'تصميم مواقع الويب في الدار البيضاء',
      highlight: 'مصمم لجلب المكالمات وطلبات واتساب',
      intro:
        'تواكب AssurLeadCom وكالات التأمين والشركات والعيادات في الدار البيضاء (أنفا، المعاريف، سيدي معروف، عين السبع) لبناء مواقع سريعة ومربوطة بخرائط جوجل وواتساب.',
      focus: 'الظهور المحلي في الدار البيضاء الكبرى والتحويل الفوري عبر الجوال',
      audience: 'وكالات التأمين، العيادات الطبية، المحامون والشركات بالدار البيضاء',
      useCase: 'الظهور عند بحث العملاء عن خدمتك في الدار البيضاء وتحويل الزيارة إلى اتصال أو رسالة واتساب.',
      deliverables: [
        'هيكلة سيو محلية لأحياء الدار البيضاء',
        'سرعة تحميل فائقة على الجوال (< 2.5 ثانية)',
        'أزرار واتساب معبأة مسبقاً واتصال مباشر',
        'مواءمة ملف Google Business Profile',
      ],
      deliverableTags: ['سيو الدار البيضاء', 'Core Web Vitals', 'واتساب مباشر', 'خرائط جوجل'],
      faqs: [
        {
          question: 'كم يستغرق تصميم موقع إلكتروني في الدار البيضاء؟',
          answer:
            'يتم التسليم خلال 10 إلى 14 يوم عمل (حسب الباقة)، مع تقديم تدقيق مجاني خلال 48 ساعة عمل قبل إطلاق التنفيذ.',
        },
        {
          question: 'ما هي تكلفة إنشاء موقع في الدار البيضاء؟',
          answer:
            'تبدأ الباقات من 2 000 درهم (Starter)، ثم 4 500 درهم (Growth)، و8 000 درهم (Lead Engine)، وصولاً إلى 12 000 درهم+، مع صيانة شهرية من 100 إلى 200 درهم.',
        },
        {
          question: 'هل تتضمن الخدمة ربط خرائط جوجل؟',
          answer:
            'نعم، كل موقع يُبنى في الدار البيضاء يُربط بملف Google Maps مع ترميز Schema.org الدقيق لتقوية الحضور المحلي.',
        },
      ],
    },
    en: {
      badge: 'CASABLANCA & GREATER CASABLANCA',
      crumb: 'Casablanca Web Design',
      h1: 'Website design in Casablanca',
      highlight: 'built for calls, WhatsApp & quotes',
      intro:
        'AssurLeadCom builds high-speed websites in Casablanca for insurance agencies, clinics, and SMEs across Anfa, Maarif, and Sidi Maarouf—combining local SEO, Google Maps, and direct WhatsApp.',
      focus: 'Local search visibility across Greater Casablanca and instant mobile lead capture',
      audience: 'Insurance agencies, medical practices, law firms, and Casablanca SMEs',
      useCase: 'Show up when local clients search in Casablanca and turn visits into immediate calls or WhatsApp leads.',
      deliverables: [
        'Casablanca neighborhood SEO structure (Anfa, Maarif, Sidi Maarouf)',
        'Fast mobile Core Web Vitals (< 2.5s LCP)',
        'Pre-filled WhatsApp buttons & direct tel: routing',
        'Google Business Profile alignment',
      ],
      deliverableTags: ['Casablanca SEO', 'Core Web Vitals', 'Direct WhatsApp', 'Google Maps'],
      faqs: [
        {
          question: 'How long does it take to launch a website in Casablanca?',
          answer:
            'Full delivery takes 10 to 14 business days (depending on plan), starting with a free audit within 48 business hours.',
        },
        {
          question: 'How much does website design cost in Casablanca?',
          answer:
            'Plans start at 2,000 MAD (Starter), 4,500 MAD (Growth), 8,000 MAD (Lead Engine), and 12,000 MAD+ (Acquisition), with clear monthly maintenance from 100 to 200 MAD/month.',
        },
        {
          question: 'Do you connect Google Maps and WhatsApp tracking?',
          answer:
            'Yes, every Casablanca site connects Google Business Profile, structured local Schema.org markup, and Law 09-08 compliant click tracking.',
        },
      ],
    },
  },
  {
    slug: 'creation-site-web-maroc',
    category: 'pillar',
    areaServed: 'Maroc',
    showOffers: true,
    related: [
      'creation-site-web-casablanca',
      'prix-creation-site-web-maroc',
      'creation-site-vitrine-maroc',
      'creation-site-ecommerce-maroc',
    ],
    fr: {
      badge: 'AGENCE WEB & SEO AU MAROC',
      crumb: 'Création site web Maroc',
      h1: 'Création de site web au Maroc',
      highlight: 'architecture commerciale & SEO national',
      intro:
        'Nous concevons des sites web rapides au Maroc en français, arabe RTL et anglais pour transformer votre présence digitale en demandes qualifiées : visibilité Google, WhatsApp direct et formulaires courts.',
      focus: 'Architecture statique haute performance déployée partout au Maroc',
      audience: 'Agences d’assurance, PME, cabinets spécialisés et réseaux multi-villes',
      useCase: 'Structurer un site commercial capable de capter des demandes sur Casablanca, Rabat, Marrakech, Tanger, Fès et Agadir.',
      deliverables: [
        'Site multi-pages FR / AR (RTL) / EN à URLs propres',
        'Code statique ultra-léger (< 200 Ko JS)',
        'Tunnels de conversion WhatsApp, appel & devis',
        'Maillage interne par villes et secteurs',
      ],
      deliverableTags: ['Multilingue SEO', 'Vitesse Statique', 'Tunnels Leads', 'Maillage Maroc'],
      faqs: [
        {
          question: 'Pourquoi choisir une architecture statique au Maroc ?',
          answer:
            'Sur les connexions 4G/5G mobiles marocaines, un site statique pré-rendu s’affiche instantanément sans latence serveur, améliorant le taux de prise de contact.',
        },
        {
          question: 'Garantissez-vous une position #1 sur Google ?',
          answer:
            'Aucune agence sérieuse ne garantit une place précise ; notre engagement est clair : objectif première page locale, suivi mensuel des indicateurs réels.',
        },
        {
          question: 'Les sites sont-ils conformes à la loi marocaine 09-08 ?',
          answer:
            'Oui, chaque formulaire et script de mesure respecte le consentement explicite et les mentions obligatoires de la loi 09-08.',
        },
      ],
    },
    ar: {
      badge: 'وكالة تصميم مواقع الويب بالمغرب',
      crumb: 'تصميم موقع المغرب',
      h1: 'تصميم مواقع الويب في المغرب',
      highlight: 'بنية تجارية سريعة ومهيأة للسيو',
      intro:
        'نصمم مواقع إلكترونية احترافية في المغرب بالعربية RTL والفرنسية والإنجليزية لتحويل حضورك الرقمي إلى مكالمات وطلبات عروض أسعار، مع تسليم خلال 10 إلى 14 يوم عمل.',
      focus: 'بنية تقنية سريعة تغطي جميع المدن المغربية الكبرى',
      audience: 'وكالات التأمين، المقاولات الصغرى والمتوسطة، العيادات والشبكات الوطنية',
      useCase: 'بناء منصة تجارية متكاملة تجلب عملاء من الدار البيضاء والرباط ومراكش وطنجة وفاس وأكادير.',
      deliverables: [
        'موقع متعدد اللغات (عربي RTL / فرنسي / إنجليزي) بروابط نظيفة',
        'تحميل سريع وخفيف على الشبكات الهاتفية بالمغرب',
        'مسارات واضحة للاتصال وواتساب وطلب عروض الأسعار',
        'ربط داخلي احترافي حسب المدن والقطاعات',
      ],
      deliverableTags: ['تعدد اللغات', 'سرعة فائقة', 'تحويل العملاء', 'سيو وطني'],
      faqs: [
        {
          question: 'كم مدة إنجاز موقع إلكتروني في المغرب؟',
          answer:
            'مدة التسليم المعتمدة هي 10 إلى 14 يوم عمل (حسب الباقة)، تبدأ بتدقيق مجاني خلال 48 ساعة عمل.',
        },
        {
          question: 'هل تضمنون المرتبة الأولى في جوجل؟',
          answer:
            'نلتزم بالشفافية: الهدف هو الصفحة الأولى محلياً مع متابعة شهرية دقيقة دون وعود وهمية أو مضللة.',
        },
        {
          question: 'هل الموقع متوافق مع القانون المغربي 09-08؟',
          answer:
            'نعم، جميع النماذج وإعدادات القياس تحترم موافقة المستخدم ومقتضيات القانون المغربي 09-08.',
        },
      ],
    },
    en: {
      badge: 'MOROCCO WEB DESIGN & SEO',
      crumb: 'Morocco Web Design',
      h1: 'Website design across Morocco',
      highlight: 'commercial architecture & local SEO',
      intro:
        'We craft fast, pre-rendered websites in French, Arabic RTL, and English for Moroccan businesses—turning Google search visibility into phone calls, WhatsApp messages, and qualified quote requests.',
      focus: 'High-speed static architecture scaling across major Moroccan cities',
      audience: 'Insurance agencies, SMEs, medical & legal practices, multi-city brands',
      useCase: 'Establish a credible digital storefront attracting clients across Casablanca, Rabat, Marrakech, Tangier, Fez, and Agadir.',
      deliverables: [
        'Clean URLs across FR / AR (RTL) / EN locales',
        'Lightweight static rendering (< 200 KB initial JS)',
        'Service-level WhatsApp, call & short form funnels',
        'City and sector internal SEO linking',
      ],
      deliverableTags: ['Multilingual SEO', 'Static Speed', 'Lead Funnels', 'Morocco Grid'],
      faqs: [
        {
          question: 'How fast is website delivery across Morocco?',
          answer:
            'Delivery takes 10 to 14 business days (depending on plan), starting with a free audit within 48 business hours.',
        },
        {
          question: 'Do you guarantee #1 rankings on Google?',
          answer:
            'No ethical agency guarantees an exact ranking spot. Our commitment is transparent: goal local first page with monthly tracking.',
        },
        {
          question: 'Are forms compliant with Moroccan Law 09-08?',
          answer:
            'Yes, every lead form and optional analytics integration enforces explicit consent under Moroccan Law 09-08.',
        },
      ],
    },
  },
  {
    slug: 'prix-creation-site-web-maroc',
    category: 'offer',
    areaServed: 'Maroc',
    showOffers: true,
    showWhiteFriday: true,
    related: [
      'creation-site-web-maroc',
      'creation-site-vitrine-maroc',
      'creation-site-ecommerce-maroc',
      'contact',
    ],
    fr: {
      badge: 'TARIFS TRANSPARENTS AU MAROC',
      crumb: 'Prix & Tarifs',
      h1: 'Prix création site web Maroc :',
      highlight: '4 formules claires, zéro surprise',
      intro:
        'Comparez nos tarifs transparents au Maroc de 2 000 DH à 12 000 DH+, avec forfait mensuel de maintenance clair (100 à 200 DH/mois) incluant hébergement, SSL et sauvegardes.',
      focus: 'Tarification publique lisible avant tout engagement, sans coûts cachés',
      audience: 'Dirigeants souhaitant budgétiser précisément leur création ou refonte de site',
      useCase: 'Choisir le périmètre exact adapté à votre objectif : vitrine essentielle, croissance locale ou acquisition complète.',
      deliverables: [
        'Formule Starter à 2 000 DH (+ 100 DH/mois)',
        'Formule Growth recommandée à 4 500 DH (+ 150 DH/mois)',
        'Lead Engine 8 000 DH & Acquisition 12 000 DH+',
        'Offre Black December : 12 mois de maintenance offerts',
      ],
      deliverableTags: ['Starter 2 000 DH', 'Growth 4 500 DH', 'Lead Engine', 'Black December'],
      faqs: [
        {
          question: 'Que couvre le forfait mensuel de 100 à 200 DH / mois ?',
          answer:
            'Il couvre l’hébergement rapide, le certificat SSL/HTTPS, les sauvegardes régulières et la maintenance technique pour garder votre site toujours disponible.',
        },
        {
          question: 'Le nom de domaine et la propriété du site m’appartiennent-ils ?',
          answer:
            'Oui, à 100 %. Le nom de domaine et les contenus livrés vous appartiennent sans aucune clause de dépendance cachée.',
        },
        {
          question: 'Comment profiter de l’offre Black December ?',
          answer:
            'Cliquez sur le bouton Black December ou demandez votre audit gratuit sous 48 h ouvrées : les frais de maintenance sont offerts pendant 12 mois.',
        },
      ],
    },
    ar: {
      badge: 'أسعار شفافة في المغرب',
      crumb: 'الأسعار والباقات',
      h1: 'أسعار تصميم مواقع الويب في المغرب',
      highlight: '4 باقات واضحة دون تكاليف خفية',
      intro:
        'قارن باقاتنا الواضحة في المغرب من 2 000 درهم إلى 12 000+ درهم، مع اشتراك شهري شفاف للصيانة والاستضافة وشهادة الأمان SSL من 100 إلى 200 درهم شهرياً.',
      focus: 'وضوح تام في الأسعار ومستوى الخدمة قبل بدء التنفيذ',
      audience: 'المقاولون ومديرو الشركات الباحثون عن ميزانية دقيقة وعائد تجاري واضح',
      useCase: 'اختيار الباقة المناسبة لمرحلة نشاطك: انطلاقة سريعة، نمو محلي، أو منظومة استقطاب عملاء متكاملة.',
      deliverables: [
        'باقة Starter بسعر 2 000 درهم (+ 100 درهم / شهر)',
        'باقة Growth الموصى بها 4 500 درهم (+ 150 درهم / شهر)',
        'باقة Lead Engine 8 000 درهم و Acquisition 12 000+ درهم',
        'عرض Black December: 12 شهراً من الصيانة مجاناً',
      ],
      deliverableTags: ['Starter', 'Growth', 'Lead Engine', 'Black December'],
      faqs: [
        {
          question: 'ماذا يشمل الاشتراك الشهري (100 إلى 200 درهم)؟',
          answer:
            'يشمل الاستضافة السريعة، شهادة الأمان SSL/HTTPS، النسخ الاحتياطي الدوري والصيانة التقنية المستمرة.',
        },
        {
          question: 'هل أمتلك اسم النطاق والموقع بالكامل؟',
          answer:
            'نعم بنسبة 100%، اسم النطاق والمحتوى المنجز ملك خاص لمشروعك دون أي قيود مخفية.',
        },
        {
          question: 'كيف أستفيد من عرض Black December؟',
          answer:
            'اطلب التدقيق المجاني خلال 48 ساعة عمل أو تواصل عبر واتساب للاستفادة من مجانية مصاريف الصيانة لمدة 12 شهراً.',
        },
      ],
    },
    en: {
      badge: 'TRANSPARENT PRICING IN MOROCCO',
      crumb: 'Website Pricing',
      h1: 'Website design pricing in Morocco:',
      highlight: '4 clear tiers, zero hidden fees',
      intro:
        'Compare transparent website packages from 2,000 MAD to 12,000 MAD+, paired with a predictable 100–200 MAD/month retainer covering hosting, SSL security, backups, and maintenance.',
      focus: 'Upfront pricing clarity with clear deliverables and timelines',
      audience: 'Founders and managers budgeting a new website or strategic redesign',
      useCase: 'Select the right scope for your current stage: essential corporate site, local SEO growth, or full acquisition engine.',
      deliverables: [
        'Starter plan at 2,000 MAD (+ 100 MAD / month)',
        'Recommended Growth plan at 4,500 MAD (+ 150 MAD / month)',
        'Lead Engine 8,000 MAD & Custom Acquisition 12,000 MAD+',
        'Black December offer: 12 months maintenance waived',
      ],
      deliverableTags: ['Starter', 'Growth', 'Lead Engine', 'Black December'],
      faqs: [
        {
          question: 'What is included in the 100–200 MAD monthly retainer?',
          answer:
            'It covers fast hosting, SSL/HTTPS certificates, scheduled backups, and ongoing technical maintenance.',
        },
        {
          question: 'Do I own my domain name and website assets?',
          answer:
            'Yes, 100%. Your domain and delivered website remain under your full ownership.',
        },
        {
          question: 'How do I claim the Black December maintenance offer?',
          answer:
            'Use the Black December link or request your free 48h audit to get 12 months of maintenance fees waived.',
        },
      ],
    },
  },
  {
    slug: 'creation-site-vitrine-maroc',
    category: 'offer',
    areaServed: 'Maroc',
    showOffers: true,
    related: [
      'prix-creation-site-web-maroc',
      'creation-site-web-casablanca',
      'creation-site-web-maroc',
      'secteurs/assurance',
    ],
    fr: {
      badge: 'SITE VITRINE ORIENTÉ CONVERSION',
      crumb: 'Site Vitrine Maroc',
      h1: 'Création de site vitrine au Maroc',
      highlight: 'crédibilité immédiate & demandes entrantes',
      intro:
        'Un site vitrine AssurLeadCom n’est pas une simple brochure en ligne : chaque page présente clairement vos services, rassure vos prospects et facilite l’appel, le WhatsApp ou la demande de devis.',
      focus: 'Pages services structurées pour convaincre en moins de 30 secondes sur mobile',
      audience: 'Courtiers, médecins, avocats, consultants et PME de services au Maroc',
      useCase: 'Transformer les recommandations bouche-à-oreille et recherches Google en contacts concrets.',
      deliverables: [
        'Page d’accueil + pages services dédiées au devis',
        'Design responsive rapide & accessible AA',
        'WhatsApp contextualisé par prestation',
        'Balisage Schema.org & optimisation Google Maps',
      ],
      deliverableTags: ['Conversion', 'Design Responsive', 'WhatsApp', 'SEO Local'],
      faqs: [
        {
          question: 'Combien de pages contient un site vitrine ?',
          answer:
            'Selon la formule (Starter ou Growth), votre site inclut l’accueil, vos pages services ciblées, une page réalisations/preuves, une FAQ et un espace contact.',
        },
        {
          question: 'Puis-je mettre à jour mes textes ou tarifs facilement ?',
          answer:
            'Oui, nous livrons une structure claire et assurons les ajustements courants dans le cadre du suivi mensuel.',
        },
        {
          question: 'En combien de jours le site vitrine est-il prêt ?',
          answer:
            'Votre site vitrine est conçu, testé sur mobile et mis en ligne en 10 à 14 jours ouvrés.',
        },
      ],
    },
    ar: {
      badge: 'موقع تعريفي موجه لجلب العملاء',
      crumb: 'موقع تعريفي بالمغرب',
      h1: 'تصميم موقع تعريفي في المغرب',
      highlight: 'مصداقية فورية وطلبات أسعار مباشرة',
      intro:
        'الموقع التعريفي لدى AssurLeadCom ليس مجرد واجهة صامتة: كل صفحة تعرض خدماتك بوضوح، وتبني الثقة، وتوجه الزائر مباشرة للاتصال أو واتساب.',
      focus: 'صفحات خدمات منظمة لإقناع العميل على الجوال في ثوانٍ معدودة',
      audience: 'مكاتب التأمين، الأطباء، المحامون، المستشارون وشركات الخدمات',
      useCase: 'تحويل الباحثين في جوجل والتوصيات الشفهية إلى عملاء يتواصلون معك فعلياً.',
      deliverables: [
        'صفحة رئيسية + صفحات مستقلة لكل خدمة',
        'تصميم متجاوب سريع ومريح للقراءة',
        'أزرار واتساب مخصصة حسب كل خدمة',
        'ترميز Schema.org وربط خرائط جوجل',
      ],
      deliverableTags: ['إقناع وتحويل', 'متجاوب للجوال', 'واتساب', 'سيو محلي'],
      faqs: [
        {
          question: 'كم عدد الصفحات في الموقع التعريفي؟',
          answer:
            'حسب الباقة المختارة، يشمل الموقع الصفحة الرئيسية، صفحات الخدمات، صفحة الأعمال والأسئلة الشائعة وصفحة التواصل.',
        },
        {
          question: 'كم تستغرق مدة تصميم الموقع التعريفي؟',
          answer:
            'يتم التصميم والاختبار والإطلاق الكامل خلال 10 إلى 14 يوم عمل (حسب الباقة).',
        },
        {
          question: 'هل يشمل الموقع ربط واتساب ونموذج طلب عرض؟',
          answer:
            'نعم، جميع مواقعنا التعريفية تتضمن أزرار واتساب ذكية ونموذج تواصل قصير مطبق لقانون 09-08.',
        },
      ],
    },
    en: {
      badge: 'CONVERSION-FOCUSED BUSINESS WEBSITES',
      crumb: 'Corporate Websites Morocco',
      h1: 'Business website design in Morocco',
      highlight: 'instant trust & qualified inquiries',
      intro:
        'An AssurLeadCom corporate website goes beyond a static brochure: every page showcases your services clearly and routes visitors directly to calls, WhatsApp chats, or quote requests.',
      focus: 'Service-specific pages structured to convert mobile visitors within seconds',
      audience: 'Brokers, physicians, lawyers, consultants, and service SMEs across Morocco',
      useCase: 'Convert Google searchers and word-of-mouth referrals into direct conversations.',
      deliverables: [
        'Homepage + dedicated quote-oriented service pages',
        'Fast mobile-first responsive UI with AA contrast',
        'Pre-filled WhatsApp buttons per service line',
        'Local Schema.org & Google Maps alignment',
      ],
      deliverableTags: ['Conversion', 'Responsive UI', 'WhatsApp', 'Local SEO'],
      faqs: [
        {
          question: 'How many pages are included in a business website?',
          answer:
            'Depending on Starter or Growth, your site includes a homepage, targeted service pages, proof/case studies, FAQ, and a dedicated contact route.',
        },
        {
          question: 'What is the turnaround time for a corporate site?',
          answer:
            'Design, mobile QA, and launch take 10 to 14 business days.',
        },
        {
          question: 'Do you optimize for mobile 4G speeds in Morocco?',
          answer:
            'Yes—clean static delivery keeps mobile loading instantaneous.',
        },
      ],
    },
  },
  {
    slug: 'creation-site-ecommerce-maroc',
    category: 'offer',
    areaServed: 'Maroc',
    showOffers: true,
    related: [
      'prix-creation-site-web-maroc',
      'creation-site-web-maroc',
      'creation-site-web-casablanca',
      'referencement-seo-casablanca',
    ],
    fr: {
      badge: 'BOUTIQUES EN LIGNE PERFORMANTES',
      crumb: 'Site E-commerce Maroc',
      h1: 'Création site e-commerce au Maroc',
      highlight: 'commande mobile fluide, CMI & WhatsApp',
      intro:
        'Développez une boutique en ligne rapide pensée pour les acheteurs marocains : fiches produits optimisées pour Google, commande rapide sur smartphone, paiement à la livraison ou carte CMI et assistance WhatsApp.',
      focus: 'Tunnel de commande épuré réduisant les abandons de panier sur mobile',
      audience: 'Commerces, marques marocaines, showrooms et distributeurs B2B/B2C',
      useCase: 'Vendre 24 h/24 au Maroc avec un catalogue rapide et indexé sur les requêtes produits.',
      deliverables: [
        'Catalogue rapide avec filtres par catégorie et variantes',
        'Paiement à la livraison (COD) & passerelle CMI / carte',
        'Bouton commande directe WhatsApp par produit',
        'Fiches produits structurées SEO & suivi conversions',
      ],
      deliverableTags: ['Tunnel Mobile', 'COD & CMI', 'Commande WhatsApp', 'SEO Produits'],
      faqs: [
        {
          question: 'Quels modes de paiement intégrez-vous au Maroc ?',
          answer:
            'Nous intégrons le paiement à la livraison (COD), la commande assistée par WhatsApp ainsi que les passerelles carte marocaines (CMI) et internationales.',
        },
        {
          question: 'La boutique est-elle rapide avec beaucoup de photos produits ?',
          answer:
            'Oui, chaque image est compressée aux formats modernes (WebP/AVIF) et chargée de manière optimisée pour ne pas ralentir les mobiles.',
        },
        {
          question: 'Puis-je gérer mes commandes et stocks facilement ?',
          answer:
            'Oui, nous incluons une prise en main claire pour ajouter des produits, modifier les prix et suivre les commandes.',
        },
      ],
    },
    ar: {
      badge: 'متاجر إلكترونية سريعة بالمغرب',
      crumb: 'متجر إلكتروني المغرب',
      h1: 'إنشاء متجر إلكتروني في المغرب',
      highlight: 'تصفح سريع وطلب مباشر عبر الجوال وواتساب',
      intro:
        'نبني متاجر إلكترونية مصممة لسلوك المشتري المغربي: صفحات منتجات سريعة ومفهرسة في جوجل، دفع عند الاستلام أو عبر البطاقة البنكية CMI، مع زر طلب مباشر عبر واتساب.',
      focus: 'مسار شراء مبسط يقلص التخلي عن السلة على الهواتف الذكية',
      audience: 'المتاجر، العلامات التجارية المغربية، المعارض وتجار الجملة والتقسيط',
      useCase: 'البيع على مدار الساعة في مختلف مدن المغرب بكتالوج سريع ومرتب.',
      deliverables: [
        'كتالوج منتجات سريع مع تصفية حسب الفئة والخيارات',
        'الدفع عند الاستلام (COD) وربط بوابة الدفع CMI',
        'زر الطلب المباشر عبر واتساب داخل كل منتج',
        'تهيئة صفحات المنتجات للسيو وتتبع الطلبات',
      ],
      deliverableTags: ['تصفح سريع', 'COD و CMI', 'طلب واتساب', 'سيو المتاجر'],
      faqs: [
        {
          question: 'ما هي طرق الدفع المتاحة في المتجر الإلكتروني بالمغرب؟',
          answer:
            'ندعم الدفع عند الاستلام (COD)، والطلب عبر واتساب، وبوابات الدفع المغربية CMI والبطاقات الدولية.',
        },
        {
          question: 'هل يتأثر سرعة المتجر بكثرة صور المنتجات؟',
          answer:
            'لا، نضغط جميع الصور بصيغ حديثة خفيفة مع تحميل ذكي لضمان سرعة التصفح عبر الجوال.',
        },
        {
          question: 'هل يمكنني إدارة الطلبات والمخزون بنفسي؟',
          answer:
            'نعم، نسلمك لوحة إدارة واضحة مع تدريب مبسط لإضافة المنتجات وتتبع الطلبيات.',
        },
      ],
    },
    en: {
      badge: 'HIGH-SPEED MOROCCO E-COMMERCE',
      crumb: 'E-Commerce Morocco',
      h1: 'E-commerce development in Morocco',
      highlight: 'mobile checkout, COD, CMI & WhatsApp',
      intro:
        'Launch an online store built for Moroccan shoppers: SEO-indexed product pages, fast smartphone browsing, cash-on-delivery (COD) or CMI card checkout, and direct WhatsApp ordering.',
      focus: 'Friction-free mobile checkout engineered to reduce cart abandonment',
      audience: 'Retail brands, showrooms, D2C labels, and B2B distributors across Morocco',
      useCase: 'Sell 24/7 across Morocco with fast catalog filtering and search-friendly product pages.',
      deliverables: [
        'Fast product catalog with category & variant filters',
        'Cash on Delivery (COD) & CMI card integration',
        'Direct WhatsApp product order action',
        'SEO-structured product pages & conversion tracking',
      ],
      deliverableTags: ['Mobile Checkout', 'COD & CMI', 'WhatsApp Order', 'Product SEO'],
      faqs: [
        {
          question: 'Which payment methods do you support in Morocco?',
          answer:
            'We configure Cash on Delivery (COD), WhatsApp-assisted checkout, and CMI / card payment gateways.',
        },
        {
          question: 'Will product galleries stay fast on 4G mobile?',
          answer:
            'Yes, images are converted and sized cleanly with lazy loading for instant mobile performance.',
        },
        {
          question: 'Can my team easily manage stock and orders?',
          answer:
            'Yes, every store includes straightforward inventory management and staff onboarding.',
        },
      ],
    },
  },
  {
    slug: 'referencement-seo-casablanca',
    category: 'pillar',
    areaServed: 'Casablanca',
    showOffers: false,
    related: [
      'creation-site-web-casablanca',
      'creation-site-web-maroc',
      'secteurs/assurance',
      'contact',
    ],
    fr: {
      badge: 'SEO LOCAL & GOOGLE MAPS CASABLANCA',
      crumb: 'SEO Casablanca',
      h1: 'Référencement SEO à Casablanca',
      highlight: 'visibilité Google & fiche Google Maps',
      intro:
        'Positionnez votre entreprise devant les recherches locales à Casablanca grâce à une technique irréprochable, un balisage Schema.org exact et l’optimisation complète de votre fiche Google Business Profile.',
      focus: 'Objectif : première page locale, suivi mensuel sans promesses irréalistes',
      audience: 'Entreprises disposant déjà d’un site ou lançant leur présence locale casablancaise',
      useCase: 'Capter les recherches géolocalisées « près de moi » et « Casablanca » sur Google Search et Maps.',
      deliverables: [
        'Audit technique & sémantique complet sous 48 h ouvrées',
        'Optimisation Google Business Profile & cohérence NAP',
        'Balisage LocalBusiness, Service, FAQPage & Breadcrumb',
        'Tableau de suivi mensuel appels, itinéraires & clics',
      ],
      deliverableTags: ['Audit 48 h', 'Google Maps', 'Schema.org', 'Suivi Mensuel'],
      faqs: [
        {
          question: 'Sous combien de temps voit-on les premiers progrès SEO à Casablanca ?',
          answer:
            'L’indexation technique et l’optimisation Google Maps prennent quelques semaines ; la progression SEO se consolide sur plusieurs mois avec suivi mensuel.',
        },
        {
          question: 'Intervenez-vous aussi sur la fiche Google Business Profile ?',
          answer:
            'Oui, nous alignons catégories, zones desservies à Casablanca, photos et liens directs vers vos pages services.',
        },
        {
          question: 'Comment mesurez-vous l’impact réel du référencement ?',
          answer:
            'Nous mesurons les impressions locales, les clics vers le site, les clics WhatsApp, les appels et les demandes de formulaire.',
        },
      ],
    },
    ar: {
      badge: 'السيو المحلي وخرائط جوجل بالدار البيضاء',
      crumb: 'سيو الدار البيضاء',
      h1: 'تحسين محركات البحث SEO في الدار البيضاء',
      highlight: 'ظهور محلي في جوجل وخرائط Google Maps',
      intro:
        'عزز ظهور شركتك في نتائج البحث المحلية بالدار البيضاء عبر بنية تقنية نظيفة، وترميز Schema.org دقيق، وتهيئة شاملة لملف Google Business Profile.',
      focus: 'الهدف: الصفحة الأولى محلياً مع متابعة شهرية شفافة دون وعود مضللة',
      audience: 'الشركات والمكاتب الساعية لاستقطاب عملاء الدار البيضاء عبر البحث المحلي',
      useCase: 'الظهور في عمليات البحث المحلية مثل «الدار البيضاء» و«بالقرب مني» على بحث جوجل والخرائط.',
      deliverables: [
        'تدقيق تقني ودلالي شامل خلال 48 ساعة عمل',
        'تحسين ملف Google Business Profile وتوحيد البيانات',
        'ترميز LocalBusiness وService وFAQPage',
        'تقرير متابعة شهري للمكالمات والاتجاهات والنقرات',
      ],
      deliverableTags: ['تدقيق 48 ساعة', 'خرائط جوجل', 'Schema.org', 'متابعة شهرية'],
      faqs: [
        {
          question: 'متى تظهر نتائج تحسين السيو المحلي بالدار البيضاء؟',
          answer:
            'يبدأ التحسن التقني وتحديث خرائط جوجل خلال الأسابيع الأولى، ويتعزز التموضع تدريجياً مع المتابعة الشهرية المستمرة.',
        },
        {
          question: 'هل تعالجون ملف Google Business Profile؟',
          answer:
            'نعم، نضبط الفئات والمناطق والربط المباشر بصفحات الخدمات لضمان تناسق البيانات.',
        },
        {
          question: 'كيف يتم قياس نتائج السيو؟',
          answer:
            'عبر تتبع النقرات الفعلية، طلبات الاتصال الهاتفي، رسائل واتساب ونماذج الطلبات.',
        },
      ],
    },
    en: {
      badge: 'CASABLANCA LOCAL SEO & GOOGLE MAPS',
      crumb: 'SEO Casablanca',
      h1: 'Local SEO in Casablanca',
      highlight: 'Google Search & Google Business Profile',
      intro:
        'Earn high-intent visibility for Casablanca local searches with clean semantic markup, Schema.org data, and full optimization of your Google Business Profile.',
      focus: 'Goal: local first page with monthly tracking and measurable business metrics',
      audience: 'Casablanca businesses with an existing site or launching local search acquisition',
      useCase: 'Capture geo-targeted Casablanca searches on both Google Search and Google Maps.',
      deliverables: [
        'Full technical & keyword audit within 48 business hours',
        'Google Business Profile & NAP consistency cleanup',
        'LocalBusiness, Service & FAQPage Schema markup',
        'Monthly tracking of calls, map directions & inquiries',
      ],
      deliverableTags: ['48h Audit', 'Google Maps', 'Schema.org', 'Monthly Tracking'],
      faqs: [
        {
          question: 'How soon do local SEO improvements show in Casablanca?',
          answer:
            'Technical indexing and Google Maps alignment update within weeks, while organic search gains compound steadily with monthly tracking.',
        },
        {
          question: 'Do you optimize Google Business Profile directly?',
          answer:
            'Yes—we align categories, Casablanca service zones, landing links, and structured NAP signals.',
        },
        {
          question: 'What metrics do you report monthly?',
          answer:
            'We track impressions, site clicks, phone call taps, WhatsApp leads, and form submissions.',
        },
      ],
    },
  },
  {
    slug: 'creation-site-web-rabat',
    category: 'city',
    areaServed: 'Rabat',
    showOffers: false,
    related: [
      'creation-site-web-maroc',
      'creation-site-web-casablanca',
      'secteurs/avocat',
      'secteurs/cabinet-medical',
    ],
    fr: {
      badge: 'RABAT · AGDAL · HAY RIAD · SOUISSIS',
      crumb: 'Site web Rabat',
      h1: 'Création de site web à Rabat',
      highlight: 'image institutionnelle & prise de contact directe',
      intro:
        'À Rabat (Agdal, Hay Riad, Hassan, Souissi), les cabinets, cliniques et sociétés B2B exigent un site sobre, bilingue ou trilingue, rapide et structuré pour le référencement local.',
      focus: 'Design institutionnel épuré inspirant confiance aux décideurs et particuliers à Rabat',
      audience: 'Cabinets d’avocats, médecins, conseillers, ONG et entreprises de Rabat-Salé',
      useCase: 'Présenter votre expertise avec rigueur tout en facilitant la prise de rendez-vous ou d’audit.',
      deliverables: [
        'Interface institutionnelle sobre & sans surcharge visuelle',
        'Versions Français / Arabe RTL / Anglais synchronisées',
        'SEO local ciblé Rabat, Hay Riad, Agdal & Salé',
        'Prise de rendez-vous WhatsApp & formulaire court',
      ],
      deliverableTags: ['Rabat-Salé', 'Sobriété B2B', 'Multilingue', 'Rendez-vous'],
      faqs: [
        {
          question: 'Votre approche convient-elle aux professions réglementées à Rabat ?',
          answer:
            'Oui, nous adoptons une écriture factuelle et sobre adaptée aux avocats, médecins, notaires et experts-comptables.',
        },
        {
          question: 'Le site peut-il être en arabe et français pour Rabat ?',
          answer:
            'Oui, avec changement de langue fluide et balises RTL complètes pour l’arabe.',
        },
        {
          question: 'Quel est le délai de mise en ligne ?',
          answer:
            'Votre site est livré en 10 à 14 jours ouvrés après validation de la maquette.',
        },
      ],
    },
    ar: {
      badge: 'الرباط · أكدال · حي الرياض',
      crumb: 'تصميم موقع الرباط',
      h1: 'تصميم مواقع الويب في الرباط',
      highlight: 'هوية مؤسساتية رصينة وتواصل مباشر',
      intro:
        'في الرباط (أكدال، حي الرياض، حسان، السويسي)، تحتاج المكاتب والعيادات وشركات الاستشارة إلى موقع متوازن وسريع يعكس الثقة والاحترافية مع تهيئة محلية لبحث جوجل.',
      focus: 'تصميم مؤسساتي رصين يناسب المهن الحرة والخدمات في الرباط وسلا',
      audience: 'مكاتب المحاماة، العيادات الطبية، الاستشارات والشركات بالرباط',
      useCase: 'تقديم خدماتك بأسلوب منظم يسهل حجز المواعيد والتواصل السريع.',
      deliverables: [
        'تصميم مؤسساتي هادئ ومنظم الخانات',
        'تعدد اللغات (عربي RTL / فرنسي / إنجليزي)',
        'سيو محلي موجه لأحياء الرباط وسلا',
        'حجز المواعيد عبر واتساب ونموذج قصير',
      ],
      deliverableTags: ['الرباط وسلا', 'طابع مؤسساتي', 'تعدد اللغات', 'حجز مواعيد'],
      faqs: [
        {
          question: 'هل التصميم ملائم للمهن المنظمة في الرباط كالمحاماة والطب؟',
          answer:
            'نعم، نلتزم بصياغة مهنية محترمة لأخلاقيات المهنة وتقديم واضح للتخصصات.',
        },
        {
          question: 'كم مدة تسليم الموقع في الرباط؟',
          answer:
            'يُسلم الموقع خلال 10 إلى 14 يوم عمل مع متابعة عن قرب وتدقيق مجاني خلال 48 ساعة عمل.',
        },
        {
          question: 'هل تدرجون خرائط جوجل لأحياء أكدال وحي الرياض؟',
          answer:
            'نعم، نربط الموقع بملف خرائط جوجل وإحداثيات المكتب بدقة.',
        },
      ],
    },
    en: {
      badge: 'RABAT · AGDAL · HAY RIAD',
      crumb: 'Rabat Web Design',
      h1: 'Website design in Rabat',
      highlight: 'executive credibility & direct booking',
      intro:
        'Across Rabat (Agdal, Hay Riad, Hassan, Souissi), practices, clinics, and B2B firms need fast, dignified websites with crisp multilingual delivery and local SEO precision.',
      focus: 'Restrained executive UI engineered for trust and clarity across Rabat-Salé',
      audience: 'Law firms, clinics, consultancies, institutions, and Rabat SMEs',
      useCase: 'Present specialized expertise while streamlining appointment and consultation bookings.',
      deliverables: [
        'Executive typography and clean visual restraint',
        'Synchronized French / Arabic RTL / English editions',
        'Rabat, Hay Riad & Agdal local SEO structure',
        'WhatsApp & direct phone consultation triggers',
      ],
      deliverableTags: ['Rabat-Salé', 'Executive UI', 'Multilingual', 'Booking'],
      faqs: [
        {
          question: 'Is this format suitable for regulated professions in Rabat?',
          answer:
            'Yes—we write factual, restrained copy suited for legal, medical, and advisory practices.',
        },
        {
          question: 'What is the delivery timeline for Rabat clients?',
          answer:
            'Delivery completes within 10 to 14 business days following our free 48h audit.',
        },
        {
          question: 'Do you support Arabic RTL alongside French and English?',
          answer:
            'Yes, with native RTL layout switching and dedicated SEO URLs.',
        },
      ],
    },
  },
  {
    slug: 'creation-site-web-marrakech',
    category: 'city',
    areaServed: 'Marrakech',
    showOffers: false,
    related: [
      'secteurs/restaurant',
      'secteurs/immobilier',
      'creation-site-web-maroc',
      'prix-creation-site-web-maroc',
    ],
    fr: {
      badge: 'MARRAKECH · GUÉLIZ · PALMERAIE',
      crumb: 'Site web Marrakech',
      h1: 'Création de site web à Marrakech',
      highlight: 'réservations directes & visibilité touristique',
      intro:
        'À Marrakech, captez la clientèle locale et internationale sans dépendre à 100 % des plateformes commissionnées : site ultra-rapide en français, anglais et arabe avec réservation directe via WhatsApp.',
      focus: 'Autonomie commerciale pour hôtellerie, riads, restaurants, immobilier et services',
      audience: 'Riads, restaurants, agences immobilières, cliniques et prestataires à Marrakech',
      useCase: 'Transformer les recherches voyageurs et résidents à Marrakech en réservations et contacts directs.',
      deliverables: [
        'Interface trilingue FR / EN / AR adaptée à Marrakech',
        'Bouton réservation directe WhatsApp sans commission',
        'SEO local Guéliz, Hivernage, Médina & Palmeraie',
        'Optimisation Google Maps & photos légères haute qualité',
      ],
      deliverableTags: ['Trilingue FR/EN/AR', 'Sans Commission', 'Google Maps', 'Mobile Rapide'],
      faqs: [
        {
          question: 'Pourquoi créer un site direct plutôt que tout miser sur les plateformes ?',
          answer:
            'Votre site propre réduit la dépendance aux intermédiaires et convertit directement via WhatsApp, téléphone ou formulaire sans commission par contact.',
        },
        {
          question: 'Créez-vous des sites en anglais et français pour Marrakech ?',
          answer:
            'Oui, toutes nos architectures gèrent nativement le français, l’anglais et l’arabe RTL.',
        },
        {
          question: 'Quel est le délai de création ?',
          answer:
            'Livraison complète en 10 à 14 jours ouvrés (selon formule).',
        },
      ],
    },
    ar: {
      badge: 'مراكش · جليز · المدينة العتيقة',
      crumb: 'تصميم موقع مراكش',
      h1: 'تصميم مواقع الويب في مراكش',
      highlight: 'حجوزات مباشرة وظهور محلي وسياحي',
      intro:
        'في مراكش، استقطب الزبائن المحليين والسياح مباشرة عبر موقع سريع بثلاث لغات دون الاعتماد الكلي على منصات الوساطة، مع حجز فوري عبر واتساب.',
      focus: 'استقلالية تجارية لقطاعات الضيافة والمطاعم والعقار والخدمات في مراكش',
      audience: 'الرياضات، المطاعم، الوكالات العقارية، العيادات وشركات الخدمات بمراكش',
      useCase: 'تحويل بحث المسافرين والمقيمين في مراكش إلى حجوزات واتصالات مباشرة بدون عمولات.',
      deliverables: [
        'موقع سريع بثلاث لغات (فرنسية / إنجليزية / عربية)',
        'حجز واستفسار مباشر عبر واتساب بدون عمولة وساطة',
        'سيو محلي لأحياء جليز والنخيل والمدينة العتيقة',
        'ربط خرائط جوجل وتحسين عرض الصور بسرعة عالية',
      ],
      deliverableTags: ['ثلاثي اللغات', 'حجز مباشر', 'خرائط جوجل', 'سرعة الجوال'],
      faqs: [
        {
          question: 'لماذا أحتاج موقعاً خاصاً في مراكش مع وجود منصات الحجز؟',
          answer:
            'الموقع الخاص يمنحك تواصلاً مباشراً مع العميل عبر واتساب والهاتف دون اقتطاع عمولات على كل طلب.',
        },
        {
          question: 'كم يستغرق إنجاز الموقع؟',
          answer:
            'مدة الإنجاز من 10 إلى 14 يوم عمل (حسب الباقة)، تبدأ بتدقيق مجاني خلال 48 ساعة عمل.',
        },
        {
          question: 'هل يدعم الموقع اللغات الأجنبية للسياح؟',
          answer:
            'نعم، ندعم العربية والفرنسية والإنجليزية بروابط مستقلة لكل لغة.',
        },
      ],
    },
    en: {
      badge: 'MARRAKECH · GUÉLIZ · PALMERAIE',
      crumb: 'Marrakech Web Design',
      h1: 'Website design in Marrakech',
      highlight: 'direct bookings & multilingual visibility',
      intro:
        'In Marrakech, capture both local residents and international guests directly on your own fast website—reducing reliance on third-party commissions with seamless English, French, and Arabic WhatsApp flows.',
      focus: 'Direct booking independence for hospitality, dining, real estate, and local services',
      audience: 'Riads, restaurants, real estate agencies, clinics, and service operators in Marrakech',
      useCase: 'Turn travel and neighborhood searches in Marrakech into direct calls and WhatsApp bookings.',
      deliverables: [
        'Fast trilingual experience (EN / FR / AR)',
        'Commission-free direct WhatsApp & call booking',
        'Local SEO across Guéliz, Hivernage, Medina & Palmeraie',
        'Google Maps optimization & crisp fast imagery',
      ],
      deliverableTags: ['Trilingual', 'Direct Booking', 'Google Maps', 'Fast Mobile'],
      faqs: [
        {
          question: 'Why invest in a direct website alongside booking portals?',
          answer:
            'Your own site builds direct client trust and captures inquiries via WhatsApp and phone with zero per-lead commission.',
        },
        {
          question: 'What languages do you support for Marrakech?',
          answer:
            'We build dedicated French, English, and Arabic RTL URLs optimized for Google.',
        },
        {
          question: 'How long does launch take?',
          answer:
            'Typically 10 to 14 business days from kickoff.',
        },
      ],
    },
  },
  {
    slug: 'creation-site-web-tanger',
    category: 'city',
    areaServed: 'Tanger',
    showOffers: false,
    related: [
      'creation-site-web-maroc',
      'creation-site-vitrine-maroc',
      'prix-creation-site-web-maroc',
      'contact',
    ],
    fr: {
      badge: 'TANGER · TANGER MED · B2B & INDUSTRIE',
      crumb: 'Site web Tanger',
      h1: 'Création de site web à Tanger',
      highlight: 'acquisition B2B, logistique & services',
      intro:
        'Accompagnez la dynamique économique de Tanger (Zone Franche, Tanger Med, Malabata, Centre-ville) avec un site web B2B/B2C rapide, multilingue et conçu pour générer des demandes de devis qualifiées.',
      focus: 'Positionnement clair pour entreprises industrielles, logistiques, santé et services à Tanger',
      audience: 'Sociétés B2B, transitaires, cabinets, promoteurs et commerces tangérois',
      useCase: 'Inspirer confiance aux partenaires internationaux tout en captant la demande locale à Tanger.',
      deliverables: [
        'Présentation B2B claire & téléchargement fiches services',
        'Version anglaise & française optimisée pour les décideurs',
        'SEO local Tanger, Gzenaya, Tanger Med & Tétouan',
        'Contact WhatsApp Business & formulaire devis rapide',
      ],
      deliverableTags: ['B2B Tanger Med', 'Multilingue EN/FR', 'SEO Nord', 'Devis Rapide'],
      faqs: [
        {
          question: 'Créez-vous des sites B2B pour la zone de Tanger Med ?',
          answer:
            'Oui, nous structurons des sites bilingues et trilingues clairs présentant vos capacités techniques, certifications et contacts commerciaux.',
        },
        {
          question: 'Quel est le délai de réalisation ?',
          answer:
            '10 à 14 jours ouvrés (selon formule), précédés d’un audit gratuit sous 48 h ouvrées.',
        },
        {
          question: 'Peut-on inclure une fiche Google Maps Tanger ?',
          answer:
            'Oui, la connexion et l’alignement Google Business Profile sont inclus.',
        },
      ],
    },
    ar: {
      badge: 'طنجة · طنجة المتوسط · خدمات وشركات',
      crumb: 'تصميم موقع طنجة',
      h1: 'تصميم مواقع الويب في طنجة',
      highlight: 'استقطاب عملاء B2B والخدمات المحلية',
      intro:
        'واكب الحركية الاقتصادية في طنجة وطنجة المتوسط عبر موقع إلكتروني سريع ومتعدد اللغات مخصص لشركات اللوجستيك، B2B، المكاتب المهنية والخدمات.',
      focus: 'تموقع احترافي يعزز ثقة الشركاء الدوليين والزبائن المحليين في جهة الشمال',
      audience: 'شركات اللوجستيك، الصناعة، المكاتب العقارية والطبية والخدمات بطنجة',
      useCase: 'عرض قدرات الشركة بوضوح وتسهيل طلب عروض الأسعار عبر الهاتف وواتساب.',
      deliverables: [
        'هيكلة B2B واضحة لعرض الخدمات والقدرات',
        'نسخة إنجليزية وفرنسية وعربية مترابطة للسيو',
        'استهداف محلي لطنجة، اكزناية وطنجة المتوسط',
        'تواصل مباشر عبر واتساب ونموذج طلب عرض سعر',
      ],
      deliverableTags: ['شركات طنجة', 'متعدد اللغات', 'سيو الشمال', 'طلبات عروض'],
      faqs: [
        {
          question: 'هل تصممون مواقع لشركات B2B واللوجستيك في طنجة؟',
          answer:
            'نعم، نبني مواقع احترافية بعدة لغات لعرض خدمات الشركات الصناعية واللوجستية بشكل واضح وسريع.',
        },
        {
          question: 'كم مدة التسليم؟',
          answer:
            'من 10 إلى 14 يوم عمل بعد التدقيق المجاني خلال 48 ساعة عمل.',
        },
        {
          question: 'هل تربطون الموقع بخرائط جوجل في طنجة؟',
          answer:
            'نعم، ندمج بيانات الموقع الجغرافي وملف Google Business Profile بدقة.',
        },
      ],
    },
    en: {
      badge: 'TANGIER · TANGER MED · B2B & SERVICES',
      crumb: 'Tangier Web Design',
      h1: 'Website design in Tangier',
      highlight: 'B2B growth, logistics & local services',
      intro:
        'Match Tangier’s fast-growing business hub (Free Zone, Tanger Med, Malabata, City Center) with a multilingual website engineered to win B2B partners and local service inquiries.',
      focus: 'Credible B2B & local service presence connecting North Morocco with global buyers',
      audience: 'Logistics operators, industrial firms, practices, and service businesses in Tangier',
      useCase: 'Communicate capabilities clearly in English, French, and Arabic while capturing instant quote requests.',
      deliverables: [
        'Clean B2B service & capability pages',
        'English, French & Arabic SEO localization',
        'Tangier, Gzenaya & Tanger Med local SEO signals',
        'Direct WhatsApp & short quote form flows',
      ],
      deliverableTags: ['B2B Ready', 'EN / FR / AR', 'North Morocco SEO', 'Fast Quotes'],
      faqs: [
        {
          question: 'Do you build B2B websites for Tangier Med and Free Zone firms?',
          answer:
            'Yes—we create crisp multilingual corporate sites tailored for logistics, manufacturing, and professional services.',
        },
        {
          question: 'How fast can you deliver?',
          answer:
            'Delivery runs 10 to 14 business days after our free 48h initial audit.',
        },
        {
          question: 'Is Google Maps optimization included?',
          answer:
            'Yes, full NAP consistency and Google Business Profile alignment are included.',
        },
      ],
    },
  },
  {
    slug: 'creation-site-web-fes',
    category: 'city',
    areaServed: 'Fès',
    showOffers: false,
    related: [
      'creation-site-web-maroc',
      'prix-creation-site-web-maroc',
      'secteurs/cabinet-medical',
      'contact',
    ],
    fr: {
      badge: 'FÈS · VILLE NOUVELLE · MÉDINA',
      crumb: 'Site web Fès',
      h1: 'Création de site web à Fès',
      highlight: 'visibilité locale, vitesse mobile & devis',
      intro:
        'Aidez vos clients à Fès (Ville Nouvelle, Atlas, Route d’Immouzer, Médina) à vous trouver sur Google et à vous contacter en un clic sur WhatsApp grâce à un site clair, rapide et bien référencé.',
      focus: 'Visibilité locale accessible aux PME, cabinets, commerces et acteurs touristiques à Fès',
      audience: 'Médecins, courtiers d’assurance, écoles, artisans, riads et PME fassies',
      useCase: 'Transformer les recherches locales sur Fès en appels téléphoniques et messages WhatsApp.',
      deliverables: [
        'Site rapide optimisé 4G mobile à Fès',
        'Référencement local Fès & région Fès-Meknès',
        'Parcours court WhatsApp, appel & formulaire',
        'Maintenance technique accessible dès 100 DH/mois',
      ],
      deliverableTags: ['Fès-Meknès', 'Mobile 4G', 'WhatsApp', 'Maintenance Claire'],
      faqs: [
        {
          question: 'Travaillez-vous avec les entreprises basées à Fès ?',
          answer:
            'Oui, nous accompagnons nos clients à Fès avec un suivi complet à distance en visioconférence et sur WhatsApp, livré en 10 à 14 jours ouvrés.',
        },
        {
          question: 'Le site fonctionne-t-il bien même sur connexion mobile modérée ?',
          answer:
            'Oui, notre architecture statique légère garantit un affichage quasi instantané sur smartphone.',
        },
        {
          question: 'Proposez-vous un audit gratuit avant de commencer ?',
          answer:
            'Oui, vous recevez un audit gratuit sous 48 h ouvrées de votre visibilité actuelle à Fès.',
        },
      ],
    },
    ar: {
      badge: 'فاس · المدينة الجديدة · جهة فاس مكناس',
      crumb: 'تصميم موقع فاس',
      h1: 'تصميم مواقع الويب في فاس',
      highlight: 'ظهور محلي في جوجل وتواصل سريع عبر الهاتف',
      intro:
        'ساعد عملاءك في فاس (المدينة الجديدة، الأطلس، طريق إيموزار، المدينة العتيقة) على الوصول إليك بسهولة في بحث جوجل والتواصل الفوري عبر واتساب من خلال موقع سريع وواضح.',
      focus: 'حضور رقمي فعال وميسر للمقاولات والعيادات والرياضات والحرفيين في فاس',
      audience: 'الأطباء، مكاتب التأمين، المؤسسات التعليمية، الصناع التقليديون والشركات بفاس',
      useCase: 'تحويل البحث المحلي في فاس إلى اتصالات مباشرة وطلبات عروض أسعار.',
      deliverables: [
        'موقع خفيف وسريع الاستجابة على شبكات الجوال بفاس',
        'سيو محلي يستهدف فاس وجهة فاس مكناس',
        'ربط مباشر بواتساب والمكالمات الهاتفية',
        'صيانة تقنية شهرية ابتداءً من 100 درهم/شهر',
      ],
      deliverableTags: ['فاس مكناس', 'سرعة الجوال', 'واتساب مباشر', 'تكلفة واضحة'],
      faqs: [
        {
          question: 'كيف تتعاملون مع العملاء في مدينة فاس؟',
          answer:
            'نواكب شركات ومكاتب فاس باجتماعات عن بعد وتواصل مستمر عبر واتساب حتى تسليم الموقع خلال 10 إلى 14 يوم عمل.',
        },
        {
          question: 'هل يفتح الموقع بسرعة على هاتف الزائر؟',
          answer:
            'نعم، البنية الثابتة الخفيفة تجعل الصفحات تفتح فوراً حتى في التغطية الهاتفية المتوسطة.',
        },
        {
          question: 'هل هناك تدقيق مجاني قبل البدء؟',
          answer:
            'نعم، نقدم تدقيقاً مجانياً خلال 48 ساعة عمل لحضورك الرقمي في فاس.',
        },
      ],
    },
    en: {
      badge: 'FEZ · VILLE NOUVELLE · FEZ-MEKNES',
      crumb: 'Fez Web Design',
      h1: 'Website design in Fez',
      highlight: 'local Google presence & mobile speed',
      intro:
        'Help clients across Fez (Ville Nouvelle, Atlas, Route d’Immouzer, Medina) discover your business on Google and reach you in one tap via WhatsApp or direct call.',
      focus: 'Reliable local visibility tailored for Fez SMEs, clinics, craftsmen, and hospitality',
      audience: 'Doctors, insurance brokers, schools, artisan exporters, riads, and SMEs in Fez',
      useCase: 'Turn local Fez searches into direct phone inquiries and WhatsApp conversations.',
      deliverables: [
        'Ultra-lightweight pages built for mobile 4G speeds',
        'Local SEO targeting Fez and the Fez-Meknes region',
        'Direct WhatsApp, phone & short form conversion paths',
        'Predictable maintenance starting at 100 MAD/month',
      ],
      deliverableTags: ['Fez-Meknes', '4G Speed', 'WhatsApp', 'Clear Retainer'],
      faqs: [
        {
          question: 'How do you work with businesses located in Fez?',
          answer:
            'We manage discovery, design validation, and launch smoothly via video calls and WhatsApp, delivering in 10 to 14 business days.',
        },
        {
          question: 'Will my site load quickly on average mobile connections?',
          answer:
            'Yes—static pre-rendering keeps page payloads ultra-small for instant display.',
        },
        {
          question: 'Can I request a free audit first?',
          answer:
            'Yes, you receive a free audit within 48 business hours tailored to Fez.',
        },
      ],
    },
  },
  {
    slug: 'creation-site-web-agadir',
    category: 'city',
    areaServed: 'Agadir',
    showOffers: false,
    related: [
      'secteurs/restaurant',
      'secteurs/immobilier',
      'creation-site-web-maroc',
      'prix-creation-site-web-maroc',
    ],
    fr: {
      badge: 'AGADIR · SOUSS-MASSA · TOURISME & PME',
      crumb: 'Site web Agadir',
      h1: 'Création de site web à Agadir',
      highlight: 'visibilité locale & réservations directes',
      intro:
        'Que vous exerciez dans le tourisme, l’immobilier, l’agroalimentaire ou les services à Agadir et dans le Souss-Massa, obtenez un site rapide, multilingue et connecté directement à WhatsApp.',
      focus: 'Capter la clientèle résidente, B2B et touristique à Agadir sans friction mobile',
      audience: 'Hôtels, agences d’excursions, cliniques, promoteurs et PME du Souss-Massa',
      useCase: 'Être visible sur Google Maps et déclencher des contacts qualifiés en français, arabe ou anglais.',
      deliverables: [
        'Pages rapides adaptées au mobile et au multilingue',
        'Optimisation locale Agadir, Inezgane, Taghazout & Souss-Massa',
        'Intégration WhatsApp direct & localisation Google Maps',
        'Livraison en 10 à 14 jours ouvrés avec audit offert',
      ],
      deliverableTags: ['Agadir & Taghazout', 'Trilingue', 'Google Maps', 'WhatsApp'],
      faqs: [
        {
          question: 'Créez-vous des sites pour les activités touristiques à Agadir et Taghazout ?',
          answer:
            'Oui, nous concevons des sites rapides en français, anglais et arabe avec bouton de réservation WhatsApp directe.',
        },
        {
          question: 'Couvrez-vous aussi les entreprises B2B et agro-industrielles du Souss-Massa ?',
          answer:
            'Oui, nos formules incluent des pages services et catalogues clairs adaptés au B2B régional.',
        },
        {
          question: 'Quel est le délai de mise en ligne ?',
          answer:
            'Entre 10 et 14 jours ouvrés selon la formule retenue.',
        },
      ],
    },
    ar: {
      badge: 'أكادير · سوس ماسة · السياحة والشركات',
      crumb: 'تصميم موقع أكادير',
      h1: 'تصميم مواقع الويب في أكادير',
      highlight: 'حضور محلي قوي وحجوزات مباشرة',
      intro:
        'سواء كان نشاطك في السياحة أو العقار أو الفلاحة أو الخدمات في أكادير وجهة سوس ماسة، احصل على موقع سريع بعدة لغات ومربوط مباشرة بواتساب وخرائط جوجل.',
      focus: 'استقطاب الزوار المحليين والسياح وشركاء الأعمال في أكادير وتغازوت',
      audience: 'الفنادق، وكالات الأسفار، العيادات، المنعشون العقاريون وشركات سوس ماسة',
      useCase: 'الظهور في بحث جوجل وخرائط Maps وتحويل الزوار إلى اتصالات ورسائل فورية.',
      deliverables: [
        'تصميم سريع متوافق مع الجوال واللغات المتعددة',
        'سيو محلي لأكادير وإنزكان وتغازوت وسوس ماسة',
        'ربط مباشر بواتساب وتحديد الموقع على خرائط جوجل',
        'تسليم خلال 10 إلى 14 يوم عمل مع تدقيق مجاني',
      ],
      deliverableTags: ['أكادير وتغازوت', 'متعدد اللغات', 'خرائط جوجل', 'واتساب'],
      faqs: [
        {
          question: 'هل تصممون مواقع للأنشطة السياحية في أكادير وتغازوت؟',
          answer:
            'نعم، نصمم مواقع سريعة بالفرنسية والإنجليزية والعربية مع زر حجز مباشر عبر واتساب.',
        },
        {
          question: 'هل تواكبون الشركات والمصانع في جهة سوس ماسة؟',
          answer:
            'نعم، نقدم باقات مخصصة لعرض المنتجات والخدمات الصناعية والتجارية بوضوح.',
        },
        {
          question: 'ما هي مدة الإنجاز؟',
          answer:
            'من 10 إلى 14 يوم عمل (حسب الباقة).',
        },
      ],
    },
    en: {
      badge: 'AGADIR · SOUSS-MASSA · TOURISM & SMEs',
      crumb: 'Agadir Web Design',
      h1: 'Website design in Agadir',
      highlight: 'local visibility & direct bookings',
      intro:
        'Whether you operate in hospitality, real estate, agribusiness, or services in Agadir and Souss-Massa, get a fast multilingual website built for Google Maps discovery and instant WhatsApp contact.',
      focus: 'Serving local residents, regional B2B buyers, and international visitors across Agadir & Taghazout',
      audience: 'Resorts, tour operators, clinics, developers, and Souss-Massa SMEs',
      useCase: 'Turn Google Maps and local search intent into calls and direct WhatsApp messages.',
      deliverables: [
        'Fast mobile-ready multilingual architecture',
        'Local SEO targeting Agadir, Inezgane & Taghazout',
        'Direct WhatsApp buttons & Google Maps integration',
        'Delivered in 10 to 14 business days with free 48h audit',
      ],
      deliverableTags: ['Agadir & Taghazout', 'Trilingual', 'Google Maps', 'WhatsApp'],
      faqs: [
        {
          question: 'Do you build sites for tourism and surf/hospitality operators in Agadir & Taghazout?',
          answer:
            'Yes—fast English, French, and Arabic websites with zero-commission WhatsApp booking flows.',
        },
        {
          question: 'Do you also serve agribusiness and B2B exporters in Souss-Massa?',
          answer:
            'Yes, our service and catalog layouts adapt cleanly for regional B2B companies.',
        },
        {
          question: 'How long does launch take?',
          answer:
            '10 to 14 business days depending on your selected tier.',
        },
      ],
    },
  },
  {
    slug: 'secteurs/assurance',
    category: 'sector',
    areaServed: 'Maroc',
    showOffers: false,
    related: [
      'realisations',
      'creation-site-web-casablanca',
      'prix-creation-site-web-maroc',
      'contact',
    ],
    fr: {
      badge: 'SECTEUR ASSURANCE & COURTAGE AU MAROC',
      crumb: 'Agences d’Assurance',
      h1: 'Site web pour cabinet d’assurance',
      highlight: 'auto, santé, habitation & pro sur devis',
      intro:
        'AssurLeadCom conçoit des sites spécialisés pour les agents généraux et courtiers d’assurance au Maroc : parcours distincts Auto, Santé/AMO, Habitation, Multirisque Pro et RC Décennale reliés à WhatsApp.',
      focus: 'Qualification directe du besoin d’assurance dès le premier clic sur WhatsApp',
      audience: 'Agents généraux, courtiers en assurance et cabinets multi-branches au Maroc',
      useCase: 'Recevoir des demandes de devis structurées par branche d’assurance au lieu d’appels non qualifiés.',
      deliverables: [
        'Pages dédiées par branche (Auto, Santé, Habitation, Pro)',
        'Messages WhatsApp pré-remplis selon la garantie demandée',
        'SEO local « assurance + ville » & Google Maps agence',
        'Formulaire court devis conforme Loi 09-08',
      ],
      deliverableTags: ['Branches Assurance', 'WhatsApp Qualifié', 'SEO Local Agence', 'Loi 09-08'],
      faqs: [
        {
          question: 'Pourquoi séparer les parcours Auto, Santé et Multirisque Pro ?',
          answer:
            'Chaque prospect arrive avec un besoin précis ; pré-remplir le message WhatsApp selon la branche accélère le traitement par vos conseillers.',
        },
        {
          question: 'Avez-vous déjà déployé un site pour un cabinet d’assurance au Maroc ?',
          answer:
            'Oui, consultez notre étude de cas dédiée au cabinet Assurances El Omrani à Casablanca.',
        },
        {
          question: 'Combien de temps faut-il pour lancer le site de mon agence ?',
          answer:
            'Votre dispositif complet est livré en 10 à 14 jours ouvrés (selon formule).',
        },
      ],
    },
    ar: {
      badge: 'قطاع التأمين والوساطة في المغرب',
      crumb: 'مكاتب التأمين',
      h1: 'موقع إلكتروني لمكاتب ووسطاء التأمين',
      highlight: 'تأمين السيارات، الصحة، السكن والمقاولات',
      intro:
        'تصمم AssurLeadCom مواقع متخصصة لوكلاء ووسطاء التأمين في المغرب مع مسارات واضحة لكل فرع (السيارات، التغطية الصحية، السكن، تأمين المقاولات) مربوطة مباشرة بواتساب.',
      focus: 'تأهيل طلب عرض السعر حسب نوع التأمين منذ النقرة الأولى',
      audience: 'وكالات التأمين، الوسطاء المعتمدون ومكاتب الاستشارة التأمينية بالمغرب',
      useCase: 'استقبال طلبات تسعير واضحة ومرتبة عبر واتساب والهاتف حسب كل منتج تأميني.',
      deliverables: [
        'صفحات مخصصة لكل فرع تأميني (سيارات، صحة، سكن، شركات)',
        'رسائل واتساب معبأة مسبقاً حسب الضمان المطلوب',
        'سيو محلي «تأمين + المدينة» وربط بخرائط جوجل',
        'نموذج طلب تسعير قصير مطابق للقانون 09-08',
      ],
      deliverableTags: ['فروع التأمين', 'واتساب مؤهل', 'سيو الوكالة', 'القانون 09-08'],
      faqs: [
        {
          question: 'لماذا نفصل مسار تأمين السيارات عن التأمين الصحي وتأمين الشركات؟',
          answer:
            'تحديد نوع التأمين في رسالة واتساب المعبأة مسبقاً يساعد فريق الوكالة على الرد بسرعة وبالمعلومات المطلوبة.',
        },
        {
          question: 'هل لديكم نموذج عملي لوكالة تأمين في المغرب؟',
          answer:
            'نعم، يمكنك الاطلاع على دراسة حالة مكتب التأمينات العمراني بالدار البيضاء في قسم الأعمال.',
        },
        {
          question: 'ما هي مدة تسليم موقع وكالة تأمين؟',
          answer:
            'يتم التسليم خلال 10 إلى 14 يوم عمل (حسب الباقة).',
        },
      ],
    },
    en: {
      badge: 'INSURANCE BROKERS & AGENCIES MOROCCO',
      crumb: 'Insurance Websites',
      h1: 'Websites for insurance agencies',
      highlight: 'auto, health, home & commercial quote flows',
      intro:
        'AssurLeadCom builds specialized websites for Moroccan insurance brokers and general agents—featuring dedicated Auto, Health, Home, and Commercial Multi-Risk quote paths routed straight to WhatsApp.',
      focus: 'Pre-qualify coverage inquiries by insurance line from the very first tap',
      audience: 'Insurance brokers, tied agents, and multi-branch agencies across Morocco',
      useCase: 'Receive structured quote requests per policy line instead of vague generic inquiries.',
      deliverables: [
        'Dedicated pages for Auto, Health, Home & Commercial lines',
        'Pre-filled WhatsApp messages tailored by policy type',
        'Local "insurance + city" SEO & Google Maps sync',
        'Short Law 09-08 compliant quote request form',
      ],
      deliverableTags: ['Policy Flows', 'Qualified WhatsApp', 'Branch SEO', 'Law 09-08'],
      faqs: [
        {
          question: 'Why separate Auto, Health, and Commercial quote paths?',
          answer:
            'Pre-filling WhatsApp intent by insurance line lets your advisors respond immediately with the exact checklist needed.',
        },
        {
          question: 'Do you have an example Moroccan insurance deployment?',
          answer:
            'Yes—see our Assurances El Omrani Casablanca case study for full architectural details.',
        },
        {
          question: 'How fast do you launch an agency website?',
          answer:
            'Within 10 to 14 business days following your free 48h audit.',
        },
      ],
    },
  },
  {
    slug: 'secteurs/cabinet-medical',
    category: 'sector',
    areaServed: 'Maroc',
    showOffers: false,
    related: [
      'creation-site-web-casablanca',
      'creation-site-web-rabat',
      'creation-site-vitrine-maroc',
      'contact',
    ],
    fr: {
      badge: 'MÉDECINS, DENTISTES & CLINIQUES',
      crumb: 'Cabinet Médical',
      h1: 'Site web pour cabinet médical',
      highlight: 'prise de rendez-vous claire & confiance patient',
      intro:
        'Offrez à vos patients au Maroc un site sobre, rassurant et rapide : présentation des spécialités, horaires, itinéraire Google Maps et prise de rendez-vous directe par téléphone ou WhatsApp secrétariat.',
      focus: 'Information médicale claire, accès immédiat aux horaires et localisation GPS',
      audience: 'Médecins spécialistes, chirurgiens-dentistes, laboratoires et cliniques',
      useCase: 'Réduire les appels de localisation et fluidifier les demandes de rendez-vous.',
      deliverables: [
        'Présentation sobre des actes & parcours du praticien',
        'Bouton rendez-vous secrétariat (Téléphone & WhatsApp)',
        'Carte d’accès & itinéraire Google Maps optimisé',
        'Conformité stricte confidentialité & Loi 09-08',
      ],
      deliverableTags: ['Sobriété Médicale', 'Secrétariat Direct', 'Google Maps', 'Loi 09-08'],
      faqs: [
        {
          question: 'Le site respecte-t-il la sobriété attendue d’un cabinet médical ?',
          answer:
            'Oui, zéro promesse commerciale abusive : une présentation factuelle des soins, de l’équipe et des modalités de rendez-vous.',
        },
        {
          question: 'Les patients peuvent-ils trouver facilement l’adresse du cabinet ?',
          answer:
            'Oui, nous lions le site à votre fiche Google Business Profile pour guider les patients en un clic.',
        },
        {
          question: 'Faut-il saisir des données médicales dans le formulaire ?',
          answer:
            'Non, le formulaire demande uniquement les coordonnées et l’objet du rendez-vous dans le respect de la vie privée.',
        },
      ],
    },
    ar: {
      badge: 'الأطباء، أطباء الأسنان والعيادات',
      crumb: 'العيادات الطبية',
      h1: 'تصميم موقع إلكتروني لعيادة طبية',
      highlight: 'حجز مواعيد منظم وثقة المريض',
      intro:
        'قدم لمرضاك في المغرب موقعاً طبياً رصيناً وسريعاً يعرض التخصصات وأوقات العمل وموقع العيادة على خرائط جوجل مع ربط مباشر برقم السكرتارية عبر الهاتف أو واتساب.',
      focus: 'تسهيل وصول المريض للمعلومات الطبية الموثوقة والموقع الجغرافي للعيادة',
      audience: 'الأطباء الأخصائيون، أطباء الأسنان، المختبرات والمصحات الخاصة',
      useCase: 'تنظيم طلبات حجز المواعيد وتوجيه المرضى مباشرة عبر خرائط جوجل.',
      deliverables: [
        'عرض مهني رصين للتخصصات والعلاجات المعتمدة',
        'زر حجز الموعد مع السكرتارية (هاتف وواتساب)',
        'ربط مباشر بخرائط جوجل وإحداثيات العيادة',
        'احترام تام لخصوصية المريض والقانون 09-08',
      ],
      deliverableTags: ['طابع طبي رصين', 'ربط السكرتارية', 'خرائط جوجل', 'القانون 09-08'],
      faqs: [
        {
          question: 'هل يحترم الموقع ضوابط وأخلاقيات المهن الطبية؟',
          answer:
            'نعم، نعتمد أسلوباً معلوماتياً رصيناً دون أي عبارات إشهارية مبالغ فيها.',
        },
        {
          question: 'هل يظهر موقع العيادة بسهولة في خرائط جوجل؟',
          answer:
            'نعم، نربط الموقع بملف Google Business Profile لضمان ظهور دقيق على الخرائط.',
        },
        {
          question: 'هل يُطلب من المريض إدخال معطيات صحية في النموذج؟',
          answer:
            'لا، يقتصر النموذج على الاسم ورقم الهاتف وموضوع الموعد احتراماً للخصوصية.',
        },
      ],
    },
    en: {
      badge: 'PHYSICIANS, DENTISTS & CLINICS MOROCCO',
      crumb: 'Medical Practice',
      h1: 'Website design for medical practices',
      highlight: 'patient trust & direct appointment routing',
      intro:
        'Give patients across Morocco a dignified, fast website displaying your specialties, clinic hours, Google Maps directions, and one-tap appointment booking via phone or reception WhatsApp.',
      focus: 'Clear clinical overview paired with effortless directions and scheduling',
      audience: 'Medical specialists, dental clinics, diagnostic labs, and private clinics',
      useCase: 'Streamline reception scheduling while helping local patients locate your clinic.',
      deliverables: [
        'Dignified presentation of treatments and practitioner credentials',
        'Direct reception call & WhatsApp booking triggers',
        'Verified Google Maps directions & clinic hours',
        'Strict privacy protection & Law 09-08 compliance',
      ],
      deliverableTags: ['Medical Restraint', 'Direct Reception', 'Google Maps', 'Law 09-08'],
      faqs: [
        {
          question: 'Does the design respect medical professional standards?',
          answer:
            'Yes—factual, restrained copy with zero hype and clear patient guidance.',
        },
        {
          question: 'Can patients open directions in Google Maps in one tap?',
          answer:
            'Yes, your website and Google Business Profile are aligned end-to-end.',
        },
        {
          question: 'Do intake forms collect sensitive health records?',
          answer:
            'No—only basic contact details and appointment preference under Law 09-08.',
        },
      ],
    },
  },
  {
    slug: 'secteurs/avocat',
    category: 'sector',
    areaServed: 'Maroc',
    showOffers: false,
    related: [
      'creation-site-web-rabat',
      'creation-site-web-casablanca',
      'creation-site-vitrine-maroc',
      'contact',
    ],
    fr: {
      badge: 'CABINETS D’AVOCATS & JURIDIQUE',
      crumb: 'Cabinet d’Avocat',
      h1: 'Site institutionnel pour cabinet d’avocats',
      highlight: 'déontologie respectée & SEO par domaine de droit',
      intro:
        'Présentez les pôles d’intervention de votre cabinet d’avocats au Maroc (droit des affaires, immobilier, travail, contentieux) avec rigueur déontologique et prise de rendez-vous claire.',
      focus: 'Rigueur typographique et clarté juridique conformes aux règles du barreau',
      audience: 'Avocats inscrits au barreau, cabinets d’affaires et conseils juridiques',
      useCase: 'Être identifié par les dirigeants et particuliers recherchant une compétence juridique précise.',
      deliverables: [
        'Architecture sobre sans sollicitation commerciale agressive',
        'Pages par domaine d’expertise juridique',
        'Versions Français / Arabe / Anglais synchronisées',
        'Prise de rendez-vous cabinet & fiche Google Maps',
      ],
      deliverableTags: ['Déontologie', 'Pôles de Droit', 'Trilingue', 'Rendez-vous'],
      faqs: [
        {
          question: 'Le ton éditorial respecte-t-il les règles déontologiques du barreau ?',
          answer:
            'Oui, nous rédigeons des contenus purement informatifs sur vos domaines de compétence, votre parcours et vos coordonnées.',
        },
        {
          question: 'Proposez-vous le bilingue ou trilingue pour les dossiers internationaux ?',
          answer:
            'Oui, chaque domaine juridique peut être publié en français, arabe RTL et anglais.',
        },
        {
          question: 'Quel est le délai de création ?',
          answer:
            '10 à 14 jours ouvrés (selon formule) après validation du plan éditorial.',
        },
      ],
    },
    ar: {
      badge: 'مكاتب المحاماة والاستشارة القانونية',
      crumb: 'مكتب محاماة',
      h1: 'موقع مؤسساتي لمكاتب المحاماة بالمغرب',
      highlight: 'احترام أخلاقيات المهنة وسيو حسب التخصص',
      intro:
        'قدم مجالات تخصص مكتب المحاماة (قانون الأعمال، العقار، الشغل، التقاضي) بأسلوب مؤسساتي رصين يحترم أخلاقيات المهنة ويسهل حجز المواعيد القانونية.',
      focus: 'صياغة دقيقة ومهنية متوافقة مع ضوابط هيئة المحامين بالمغرب',
      audience: 'المحامون، مكاتب محاماة الأعمال والمستشارون القانونيون',
      useCase: 'تيسير تعرف الشركات والأفراد على مجالات تدخل المكتب وحجز استشارة أولية.',
      deliverables: [
        'هيكلة رصينة خالية من أي خطاب تجاري غير ملائم للمهنة',
        'صفحات واضحة لكل مجال من مجالات القانون',
        'لغات مترابطة (عربي RTL / فرنسي / إنجليزي)',
        'نموذج حجز موعد وربط خرائط جوجل للمكتب',
      ],
      deliverableTags: ['ضوابط المهنة', 'تخصصات قانونية', 'ثلاثي اللغات', 'مواعيد المكتب'],
      faqs: [
        {
          question: 'هل يراعي الموقع ضوابط وأخلاقيات مهنة المحاماة؟',
          answer:
            'نعم، يركز المحتوى على التعريف الموضوعي بتخصصات المكتب وبيانات التواصل دون أي دعاية مبالغ فيها.',
        },
        {
          question: 'هل يمكن نشر الموقع بالعربية والفرنسية والإنجليزية؟',
          answer:
            'نعم، جميع التخصصات تدعم اللغات الثلاث بوضوح وتناسق في الاتجاه RTL/LTR.',
        },
        {
          question: 'ما مدة إعداد الموقع؟',
          answer:
            'من 10 إلى 14 يوم عمل بعد تدقيق المعطيات.',
        },
      ],
    },
    en: {
      badge: 'LAW FIRMS & LEGAL COUNSEL MOROCCO',
      crumb: 'Law Firm',
      h1: 'Institutional websites for law firms',
      highlight: 'ethical restraint & practice-area SEO',
      intro:
        'Present your Moroccan law firm’s practice areas (corporate law, real estate, labor, litigation) with dignified typography, strict professional compliance, and streamlined consultation booking.',
      focus: 'Editorial precision aligned with bar association standards',
      audience: 'Licensed attorneys, corporate law firms, and legal advisors across Morocco',
      useCase: 'Help corporate leaders and individuals identify your exact legal practice area.',
      deliverables: [
        'Restrained editorial presentation compliant with bar rules',
        'Structured pages per legal practice area',
        'Synchronized French / Arabic RTL / English editions',
        'Consultation intake & Google Maps firm profile sync',
      ],
      deliverableTags: ['Bar Compliant', 'Practice Areas', 'Trilingual', 'Consultation'],
      faqs: [
        {
          question: 'Does the copy comply with Moroccan bar standards?',
          answer:
            'Yes—content stays strictly factual, detailing practice areas, attorney backgrounds, and office contact details.',
        },
        {
          question: 'Can cross-border firms publish in English, French, and Arabic?',
          answer:
            'Yes, all three languages are built on clean separate SEO paths.',
        },
        {
          question: 'What is the turnaround timeline?',
          answer:
            '10 to 14 business days from approved outline.',
        },
      ],
    },
  },
  {
    slug: 'secteurs/immobilier',
    category: 'sector',
    areaServed: 'Maroc',
    showOffers: false,
    related: [
      'creation-site-web-casablanca',
      'creation-site-web-marrakech',
      'creation-site-web-agadir',
      'contact',
    ],
    fr: {
      badge: 'AGENCES IMMOBILIÈRES & PROMOTEURS',
      crumb: 'Immobilier Maroc',
      h1: 'Site web pour agence immobilière au Maroc',
      highlight: 'biens filtrables & visites par WhatsApp',
      intro:
        'Valorisez vos programmes neufs, villas, plateaux de bureaux et biens locatifs sur un site rapide adapté au mobile, avec fiches par quartier et prise de rendez-vous visite en un clic WhatsApp.',
      focus: 'Navigation mobile fluide dans votre catalogue de biens sans lenteur d’affichage',
      audience: 'Agences immobilières, promoteurs immobiliers et gestionnaires d’actifs au Maroc',
      useCase: 'Convertir l’intérêt des acheteurs et locataires en demandes de visite qualifiées.',
      deliverables: [
        'Catalogue rapide par ville, quartier, budget et typologie',
        'Bouton demande de visite WhatsApp sur chaque fiche bien',
        'Pages SEO quartiers (Anfa, Guéliz, Hay Riad, Malabata)',
        'Optimisation photos haute définition sans ralentir le mobile',
      ],
      deliverableTags: ['Filtres Biens', 'Visite WhatsApp', 'SEO Quartiers', 'Photos Légères'],
      faqs: [
        {
          question: 'Le site reste-t-il rapide avec des dizaines de biens en photos ?',
          answer:
            'Oui, grâce au chargement progressif et aux images optimisées, la navigation reste fluide sur mobile.',
        },
        {
          question: 'Chaque annonce peut-elle ouvrir WhatsApp avec la référence du bien ?',
          answer:
            'Oui, vos commerciaux reçoivent directement le titre et la référence du bien concerné dans WhatsApp.',
        },
        {
          question: 'Créez-vous aussi des pages dédiées aux projets neufs ?',
          answer:
            'Oui, les promoteurs peuvent disposer d’une page de présentation dédiée avec plans, brochure et formulaire court.',
        },
      ],
    },
    ar: {
      badge: 'الوكالات العقارية والمنعشون بالمغرب',
      crumb: 'العقار في المغرب',
      h1: 'تصميم موقع لوكالة عقارية في المغرب',
      highlight: 'عرض سريع للعقارات وحجز زيارات عبر واتساب',
      intro:
        'اعرض مشاريعك السكنية، الفيلات، المكاتب والشقق عبر موقع عقاري سريع على الجوال، مع تصفية حسب الحي والميزانية وحجز فوري للزيارة عبر واتساب.',
      focus: 'تصفح سلس للصور والعقارات على الهاتف مع إحالة دقيقة لكل إعلان',
      audience: 'الوكالات العقارية، المنعشون العقاريون ومكاتب التسويق العقاري بالمغرب',
      useCase: 'تحويل زوار العقارات إلى طلبات زيارة ومعاينة فعلية عبر واتساب والهاتف.',
      deliverables: [
        'كتالوج سريع بالتصفية حسب المدينة، الحي ونوع العقار',
        'زر حجز زيارة عبر واتساب يحمل رقم ومرجع العقار تلقائياً',
        'صفحات سيو للأحياء (أنفا، جليز، حي الرياض، مالاباطا)',
        'عرض صور عالية الدقة بحجم مضغوط وسريع التحميل',
      ],
      deliverableTags: ['تصفية العقارات', 'زيارة واتساب', 'سيو الأحياء', 'صور سريعة'],
      faqs: [
        {
          question: 'هل يحافظ الموقع على سرعته رغم كثرة صور العقارات؟',
          answer:
            'نعم، عبر ضغط الصور والتحميل التدريجي لضمان تصفح سريع على الهواتف.',
        },
        {
          question: 'هل تصلني رسالة واتساب باسم ومرجع العقار المحدد؟',
          answer:
            'نعم، كل بطاقة عقار ترسل مرجعها تلقائياً عند الضغط على زر واتساب.',
        },
        {
          question: 'هل تصممون صفحات مخصصة للمشاريع العقارية الجديدة؟',
          answer:
            'نعم، نوفر صفحات تعريفية للمشاريع مع المخططات ونموذج طلب معلومات.',
        },
      ],
    },
    en: {
      badge: 'REAL ESTATE AGENCIES & DEVELOPERS MOROCCO',
      crumb: 'Real Estate Morocco',
      h1: 'Real estate websites in Morocco',
      highlight: 'fast property browsing & WhatsApp viewings',
      intro:
        'Showcase new developments, villas, office floors, and rentals on a fast mobile-first website with neighborhood SEO pages and one-tap WhatsApp tour scheduling.',
      focus: 'Smooth mobile browsing through high-res property galleries without lag',
      audience: 'Real estate brokerages, property developers, and commercial asset managers in Morocco',
      useCase: 'Convert property views into pre-referenced viewing requests via WhatsApp.',
      deliverables: [
        'Instant property filtering by city, district, and budget',
        'Pre-referenced WhatsApp viewing trigger per listing',
        'Neighborhood SEO pages (Anfa, Guéliz, Hay Riad, Malabata)',
        'Compressed crisp photography built for 4G mobile',
      ],
      deliverableTags: ['Property Search', 'WhatsApp Viewings', 'District SEO', 'Fast Media'],
      faqs: [
        {
          question: 'Do large property photo galleries slow down the site?',
          answer:
            'No—modern image sizing and progressive loading keep mobile browsing fast.',
        },
        {
          question: 'Can WhatsApp messages include the exact property reference?',
          answer:
            'Yes, every listing injects its title and reference directly into the WhatsApp message.',
        },
        {
          question: 'Can you build dedicated pages for new residential developments?',
          answer:
            'Yes, we design launch landing pages with floor plans and direct lead capture.',
        },
      ],
    },
  },
  {
    slug: 'secteurs/restaurant',
    category: 'sector',
    areaServed: 'Maroc',
    showOffers: false,
    related: [
      'creation-site-web-marrakech',
      'creation-site-web-casablanca',
      'creation-site-web-agadir',
      'contact',
    ],
    fr: {
      badge: 'RESTAURANTS, CAFÉS & TRAITEURS',
      crumb: 'Restaurant Maroc',
      h1: 'Site web pour restaurant au Maroc',
      highlight: 'menu mobile instantané & réservations directes',
      intro:
        'Remplacez les PDF lourds par un menu web instantané sur smartphone, connecté directement à votre fiche Google Maps et à la réservation de table par WhatsApp ou téléphone sans commission.',
      focus: 'Expérience mobile immédiate pour consulter la carte et réserver une table',
      audience: 'Restaurants gastronomiques, brasseries, cafés et traiteurs événementiels au Maroc',
      useCase: 'Capter les recherches « restaurant à proximité » et transformer la visite en réservation directe.',
      deliverables: [
        'Carte & menu HTML instantané (sans PDF lourd à télécharger)',
        'Réservation de table directe WhatsApp & appel en 1 clic',
        'Synchronisation Google Business Profile & itinéraire Maps',
        'Version multilingue FR / EN / AR pour clientèle locale & touristique',
      ],
      deliverableTags: ['Menu HTML Rapide', 'Réservation Directe', 'Google Maps', 'Multilingue'],
      faqs: [
        {
          question: 'Pourquoi préférer une carte web HTML à un menu en PDF ?',
          answer:
            'Un menu HTML s’ouvre instantanément sur smartphone sans téléchargement, est lisible sans zoomer et est indexé par Google sur vos plats.',
        },
        {
          question: 'Les réservations passent-elles sans commission ?',
          answer:
            'Oui, les clients réservent directement via votre WhatsApp ou téléphone sans frais par couvert.',
        },
        {
          question: 'Pouvez-vous mettre en avant les avis et horaires Google Maps ?',
          answer:
            'Oui, nous alignons votre site avec votre fiche Google Business Profile.',
        },
      ],
    },
    ar: {
      badge: 'المطاعم، المقاهي ومتعهدي الحفلات',
      crumb: 'موقع مطعم بالمغرب',
      h1: 'تصميم موقع إلكتروني لمطعم في المغرب',
      highlight: 'قائمة طعام سريعة وحجز طاولات عبر واتساب',
      intro:
        'استبدل ملفات PDF الثقيلة بقائمة طعام إلكترونية تفتح فوراً على الهاتف، مع ربط مباشر بملف خرائط جوجل وحجز الطاولات عبر واتساب والهاتف دون أي عمولة.',
      focus: 'تجربة سريعة للزائر لتصفح الأطباق ومعرفة العنوان والحجز في ثوانٍ',
      audience: 'المطاعم، المقاهي، المخابز الراقية ومتعهدو الحفلات بالمغرب',
      useCase: 'الظهور في نتائج «مطعم قريب مني» وتحويل المشاهدات إلى حجوزات طاولات مباشرة.',
      deliverables: [
        'قائمة طعام HTML سريعة ومريحة للقراءة على الجوال',
        'حجز طاولة مباشر عبر واتساب أو الهاتف بدون عمولة',
        'ربط وتناسق مع ملف Google Business Profile وخرائط جوجل',
        'لغات متعددة للزبائن المحليين والسياح',
      ],
      deliverableTags: ['قائمة سريعة', 'حجز بدون عمولة', 'خرائط جوجل', 'لغات متعددة'],
      faqs: [
        {
          question: 'لماذا القائمة الرقمية HTML أفضل من ملف PDF؟',
          answer:
            'تفتح فوراً على الهاتف دون تحميل ملف ثقيل، كما يقرأها جوجل بسهولة لتحسين ظهور المطعم.',
        },
        {
          question: 'هل هناك عمولة على الحجوزات؟',
          answer:
            'لا، تصل الحجوزات مباشرة عبر واتساب أو هاتف المطعم بدون أي عمولة.',
        },
        {
          question: 'هل تربطون الموقع بخرائط جوجل وأوقات العمل؟',
          answer:
            'نعم، يتم ربط الموقع بملف المطعم على خرائط جوجل بدقة.',
        },
      ],
    },
    en: {
      badge: 'RESTAURANTS, CAFÉS & CATERING MOROCCO',
      crumb: 'Restaurants',
      h1: 'Restaurant website design in Morocco',
      highlight: 'instant mobile menus & zero-commission booking',
      intro:
        'Replace clunky PDF menus with an instant mobile HTML menu connected straight to your Google Maps listing and one-tap table booking via WhatsApp or phone.',
      focus: 'Zero-friction mobile dining experience built for fast menu checks and bookings',
      audience: 'Restaurants, cafés, lounges, and event caterers across Morocco',
      useCase: 'Capture nearby diners on Google Maps and convert visits into direct table bookings.',
      deliverables: [
        'Instant HTML mobile menu (no slow PDF downloads)',
        'Commission-free WhatsApp & phone table booking',
        'Google Business Profile & Maps directions sync',
        'Multilingual FR / EN / AR menus for locals & travelers',
      ],
      deliverableTags: ['Fast HTML Menu', 'Direct Booking', 'Google Maps', 'Multilingual'],
      faqs: [
        {
          question: 'Why use an HTML menu instead of a downloadable PDF?',
          answer:
            'HTML menus load immediately on phones with zero pinch-zooming and help Google index your cuisine.',
        },
        {
          question: 'Are there any per-cover booking commissions?',
          answer:
            'None—reservations route directly to your restaurant’s WhatsApp or phone line.',
        },
        {
          question: 'Can guests launch GPS directions in one tap?',
          answer:
            'Yes, your Google Maps link and opening hours stay prominently accessible.',
        },
      ],
    },
  },
];

const LOCALE_SCAFFOLD = {
  fr: {
    compBadge: 'SPÉCIFICITÉS & AVANTAGE',
    compTitle1: 'Site générique vs',
    compTitle2: 'dispositif AssurLeadCom',
    compSub:
      'Chaque page est conçue comme un outil commercial structuré avec engagement clair : livraison en 10 à 14 jours ouvrés et audit gratuit sous 48 h ouvrées.',
    labelFocus: 'Objectif commercial',
    labelAudience: 'Public accompagné',
    labelUseCase: 'Usage concret',
    delBadge: 'LIVRABLES INCLUS',
    delTitle1: 'Ce que vous obtenez',
    delTitle2: 'dès la mise en ligne',
    delSub: 'Un déploiement clé en main avec suivi mensuel et zéro surcoût caché.',
    faqBadge: 'QUESTIONS FRÉQUENTES',
    faqTitle1: 'Vos questions sur',
    faqTitle2: 'ce dispositif',
    steps: [
      { label: 'Audit gratuit 48 h' },
      { label: 'Architecture SEO' },
      { label: 'WhatsApp & Appel' },
      { label: 'Suivi Mensuel', highlight: true },
    ],
    waPrefix: 'Bonjour AssurLeadCom, je souhaite un audit gratuit sous 48 h ouvrées pour : ',
  },
  ar: {
    compBadge: 'المميزات والقيمة المضافة',
    compTitle1: 'موقع تقليدي مقابل',
    compTitle2: 'منظومة AssurLeadCom',
    compSub:
      'كل صفحة تُصمم كأداة تجارية حقيقية وفق التزام واضح: تسليم خلال 10 إلى 14 يوم عمل وتدقيق مجاني خلال 48 ساعة عمل.',
    labelFocus: 'الهدف التجاري',
    labelAudience: 'الفئة المستهدفة',
    labelUseCase: 'الأثر العملي',
    delBadge: 'المخرجات المتضمنة',
    delTitle1: 'ما تحصل عليه',
    delTitle2: 'منذ يوم الإطلاق',
    delSub: 'تنفيذ متكامل جاهز للعمل مع متابعة شهرية شفافة.',
    faqBadge: 'الأسئلة الشائعة',
    faqTitle1: 'إجابات واضحة حول',
    faqTitle2: 'هذه الخدمة',
    steps: [
      { label: 'تدقيق مجاني 48 ساعة' },
      { label: 'بنية السيو المحلي' },
      { label: 'واتساب والمكالمات' },
      { label: 'متابعة شهرية', highlight: true },
    ],
    waPrefix: 'مرحباً AssurLeadCom، أرغب في تدقيق مجاني خلال 48 ساعة عمل بخصوص: ',
  },
  en: {
    compBadge: 'DIFFERENTIATION & VALUE',
    compTitle1: 'Generic site vs',
    compTitle2: 'AssurLeadCom system',
    compSub:
      'Every page works as a commercial asset backed by clear SLAs: 10 to 14 business day delivery and a free audit within 48 business hours.',
    labelFocus: 'Commercial Focus',
    labelAudience: 'Target Clients',
    labelUseCase: 'Practical Impact',
    delBadge: 'INCLUDED DELIVERABLES',
    delTitle1: 'What you receive',
    delTitle2: 'from launch day',
    delSub: 'Turnkey implementation with transparent monthly tracking.',
    faqBadge: 'FREQUENTLY ASKED QUESTIONS',
    faqTitle1: 'Key questions about',
    faqTitle2: 'this solution',
    steps: [
      { label: 'Free 48h Audit' },
      { label: 'SEO Architecture' },
      { label: 'WhatsApp & Calls' },
      { label: 'Monthly Tracking', highlight: true },
    ],
    waPrefix: 'Hello AssurLeadCom, I would like a free audit within 48 business hours regarding: ',
  },
} as const;

const SLUG_LABELS: Record<RelatedSlug, Record<Locale, string>> = {
  'creation-site-web-casablanca': {
    fr: 'Création site web Casablanca',
    ar: 'تصميم موقع الدار البيضاء',
    en: 'Casablanca Web Design',
  },
  'creation-site-web-maroc': {
    fr: 'Création site web Maroc',
    ar: 'تصميم موقع المغرب',
    en: 'Morocco Web Design',
  },
  'prix-creation-site-web-maroc': {
    fr: 'Prix création site web Maroc',
    ar: 'أسعار تصميم المواقع بالمغرب',
    en: 'Website Pricing Morocco',
  },
  'creation-site-vitrine-maroc': {
    fr: 'Création site vitrine Maroc',
    ar: 'موقع تعريفي بالمغرب',
    en: 'Corporate Websites Morocco',
  },
  'creation-site-ecommerce-maroc': {
    fr: 'Création site e-commerce Maroc',
    ar: 'متجر إلكتروني المغرب',
    en: 'E-Commerce Morocco',
  },
  'referencement-seo-casablanca': {
    fr: 'Référencement SEO Casablanca',
    ar: 'تحسين السيو الدار البيضاء',
    en: 'Local SEO Casablanca',
  },
  'creation-site-web-rabat': {
    fr: 'Création site web Rabat',
    ar: 'تصميم موقع الرباط',
    en: 'Rabat Web Design',
  },
  'creation-site-web-marrakech': {
    fr: 'Création site web Marrakech',
    ar: 'تصميم موقع مراكش',
    en: 'Marrakech Web Design',
  },
  'creation-site-web-tanger': {
    fr: 'Création site web Tanger',
    ar: 'تصميم موقع طنجة',
    en: 'Tangier Web Design',
  },
  'creation-site-web-fes': {
    fr: 'Création site web Fès',
    ar: 'تصميم موقع فاس',
    en: 'Fez Web Design',
  },
  'creation-site-web-agadir': {
    fr: 'Création site web Agadir',
    ar: 'تصميم موقع أكادير',
    en: 'Agadir Web Design',
  },
  'secteurs/assurance': {
    fr: 'Site web Assurance Maroc',
    ar: 'مواقع مكاتب التأمين',
    en: 'Insurance Websites',
  },
  'secteurs/cabinet-medical': {
    fr: 'Site web Cabinet Médical',
    ar: 'مواقع العيادات الطبية',
    en: 'Medical Practice Sites',
  },
  'secteurs/avocat': {
    fr: 'Site web Cabinet Avocat',
    ar: 'مواقع مكاتب المحاماة',
    en: 'Law Firm Websites',
  },
  'secteurs/immobilier': {
    fr: 'Site web Immobilier Maroc',
    ar: 'مواقع الوكالات العقارية',
    en: 'Real Estate Websites',
  },
  'secteurs/restaurant': {
    fr: 'Site web Restaurant Maroc',
    ar: 'مواقع المطاعم بالمغرب',
    en: 'Restaurant Websites',
  },
  contact: {
    fr: 'Contact & Audit 48 h',
    ar: 'اتصل بنا وتدقيق 48 ساعة',
    en: 'Contact & 48h Audit',
  },
  realisations: {
    fr: 'Réalisations par domaine',
    ar: 'الأعمال المنجزة حسب المجال',
    en: 'Portfolio by Domain',
  },
  'realisations/assurances-el-omrani': {
    fr: 'Étude de cas Assurances El Omrani',
    ar: 'دراسة حالة التأمينات العمراني',
    en: 'Assurances El Omrani Case Study',
  },
};

export function getServiceLandingCopy(
  slug: ServiceLandingSlug,
  locale: Locale
): ServiceLandingCopy {
  const seed = SEEDS.find((s) => s.slug === slug);
  if (!seed) {
    throw new Error(`Unknown service landing slug: ${slug}`);
  }
  const loc = seed[locale];
  const scaffold = LOCALE_SCAFFOLD[locale];

  return {
    slug: seed.slug,
    frPath: `/${seed.slug}`,
    category: seed.category,
    areaServed: seed.areaServed,
    showOffers: seed.showOffers,
    showWhiteFriday: seed.showWhiteFriday,
    heroBadge: loc.badge,
    breadcrumbLabel: loc.crumb,
    h1: loc.h1,
    h1Highlight: loc.highlight,
    intro: loc.intro,
    mechanismSteps: scaffold.steps,
    whatsappMsg: `${scaffold.waPrefix}${loc.crumb}.`,
    comparison: {
      badge: scaffold.compBadge,
      titlePart1: scaffold.compTitle1,
      titlePart2Neon: scaffold.compTitle2,
      subtitle: scaffold.compSub,
      cards: [
        {
          label: scaffold.labelFocus,
          standard:
            locale === 'ar'
              ? 'موقع بطيء عام دون ربط تجاري محلي'
              : locale === 'en'
                ? 'Generic slow template without local intent'
                : 'Site générique lent sans ciblage local',
          assurlead: loc.focus,
        },
        {
          label: scaffold.labelAudience,
          standard:
            locale === 'ar'
              ? 'نفس القالب لجميع الأنشطة دون تخصيص'
              : locale === 'en'
                ? 'One-size-fits-all layout for every business'
                : 'Même maquette copiée quel que soit le métier',
          assurlead: loc.audience,
        },
        {
          label: scaffold.labelUseCase,
          standard:
            locale === 'ar'
              ? 'زيارات تمر دون مكالمات أو طلبات فعلية'
              : locale === 'en'
                ? 'Visits leave without calling or messaging'
                : 'Trafic passif sans appels ni demandes qualifiées',
          assurlead: loc.useCase,
        },
      ],
    },
    deliverables: {
      badge: scaffold.delBadge,
      titlePart1: scaffold.delTitle1,
      titlePart2Neon: scaffold.delTitle2,
      subtitle: scaffold.delSub,
      cards: loc.deliverables.map((title, idx) => ({
        num: `0${idx + 1}`,
        title,
        body:
          idx === 0
            ? loc.focus
            : idx === 1
              ? loc.audience
              : idx === 2
                ? loc.useCase
                : scaffold.compSub,
        tag: loc.deliverableTags[idx],
      })),
    },
    faq: {
      badge: scaffold.faqBadge,
      titlePart1: scaffold.faqTitle1,
      titlePart2Neon: scaffold.faqTitle2,
      items: loc.faqs,
    },
    relatedLinks: seed.related.map((rel) => ({
      frPath: rel === 'contact' ? '/contact' : `/${rel}`,
      label: SLUG_LABELS[rel][locale],
    })),
  };
}
