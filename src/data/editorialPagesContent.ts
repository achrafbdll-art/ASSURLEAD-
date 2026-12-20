import type { Locale } from '../config/site';
import type { FaqItem } from '../types/seo';
import type { ShowcaseCategory, ShowcaseWorkItem } from './homeContent';

export interface PortfolioPageCopy {
  badge: string;
  crumb: string;
  h1: string;
  h1Highlight: string;
  intro: string;
  filterAll: string;
  filters: ReadonlyArray<{ id: 'all' | ShowcaseCategory; label: string }>;
  works: ReadonlyArray<
    ShowcaseWorkItem & {
      highlightTag?: string;
      summary: string;
      deliverables: string[];
    }
  >;
  requestAccessCta: string;
  accessGoalPrefix: string;
  auditCta: string;
  waMsg: string;
  faq: FaqItem[];
}

export interface ElOmraniCaseCopy {
  badge: string;
  crumbParent: string;
  crumb: string;
  h1: string;
  h1Highlight: string;
  intro: string;
  highlightTag: string;
  contextTitle: string;
  contextBody: string;
  metrics: ReadonlyArray<{ label: string; value: string }>;
  steps: ReadonlyArray<{
    num: string;
    title: string;
    body: string;
    tag: string;
  }>;
  waMsg: string;
  liveUrl: string;
  liveLabel: string;
  faq: FaqItem[];
}

export interface BlogArticleItem {
  id: string;
  category: 'pricing' | 'seo' | 'whatsapp';
  categoryLabel: string;
  readTime: string;
  updatedLabel: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  takeaways: string[];
  relatedPath: string;
  relatedLabel: string;
}

export interface BlogPageCopy {
  badge: string;
  crumb: string;
  h1: string;
  h1Highlight: string;
  intro: string;
  filters: ReadonlyArray<{
    id: 'all' | 'pricing' | 'seo' | 'whatsapp';
    label: string;
  }>;
  readBtn: string;
  closeBtn: string;
  articles: BlogArticleItem[];
  waMsg: string;
}

export interface AboutPageCopy {
  badge: string;
  crumb: string;
  h1: string;
  h1Highlight: string;
  intro: string;
  pillars: ReadonlyArray<{
    num: string;
    title: string;
    body: string;
    tag: string;
  }>;
  commitmentsTitle: string;
  commitments: ReadonlyArray<{ title: string; detail: string }>;
  waMsg: string;
}

export interface ContactPageCopy {
  badge: string;
  crumb: string;
  h1: string;
  h1Highlight: string;
  intro: string;
  exclusivityTitle: string;
  exclusivityBody: string;
  emailLabel: string;
  whatsappLabel: string;
  phoneLabel: string;
  addressLabel: string;
  addressValue: string;
  citiesHeading: string;
  waMsg: string;
  faq: FaqItem[];
}

export type LegalSlug = 'mentions-legales' | 'confidentialite' | 'cgv';

export interface LegalPageCopy {
  slug: LegalSlug;
  badge: string;
  crumb: string;
  h1: string;
  h1Highlight: string;
  intro: string;
  sections: ReadonlyArray<{
    heading: string;
    paragraphs: string[];
  }>;
  waMsg: string;
}

export const PORTFOLIO_COPY: Record<Locale, PortfolioPageCopy> = {
  fr: {
    badge: 'RÉALISATIONS & DÉPLOIEMENTS MAROC',
    crumb: 'Réalisations',
    h1: 'Réalisations web & SEO local',
    h1Highlight: 'au Maroc',
    intro:
      'Découvrez les architectures web, pages locales Google Maps et tunnels WhatsApp déployés pour des cabinets d’assurance, cliniques dentaires et entreprises marocaines.',
    filterAll: 'Tous les projets',
    filters: [
      { id: 'all', label: 'Tous' },
      { id: 'web', label: 'Site Web' },
      { id: 'seo', label: 'SEO Local' },
      { id: 'whatsapp', label: 'WhatsApp & Devis' },
    ],
    works: [
      {
        id: 'elomrani',
        index: '01',
        to: '#demande-acces-realisations',
        categories: ['web', 'seo', 'whatsapp'],
        meta: 'CASABLANCA · ASSURANCE & COURTAGE',
        title: 'Domaine : Assurance & Courtage — Casablanca',
        highlightTag: 'Première page Google — Assurances AXA Casablanca',
        metric: 'Parcours Auto, Santé & Pro connectés à WhatsApp',
        imageKey: 'elomrani',
        imageAlt:
          'Aperçu d’une réalisation web dans le domaine de l’assurance à Casablanca',
        summary:
          'Refonte complète orientée devis par branche d’assurance, optimisation Google Business Profile Casablanca et suivi mensuel des demandes. Accès au site complet sur demande.',
        deliverables: [
          'Pages dédiées Auto, Santé, Habitation & Multirisque Pro',
          'Boutons WhatsApp pré-remplis par branche',
          'Alignement Google Maps Casablanca & Schema.org',
        ],
      },
      {
        id: 'sechkili',
        index: '02',
        to: '#demande-acces-realisations',
        categories: ['web', 'seo', 'whatsapp'],
        meta: 'MARRAKECH · ASSURANCE & COURTAGE',
        title: 'Domaine : Assurance & Courtage — Marrakech',
        highlightTag: 'Première page Google — Assurances AXA Marrakech',
        metric: 'Devis Auto, Santé & Pro connectés à WhatsApp',
        imageKey: 'sechkili',
        imageAlt:
          'Aperçu d’une réalisation web dans le domaine de l’assurance à Marrakech',
        summary:
          'Plateforme dédiée aux assurances Auto, Santé, Habitation et Risques Pro à Marrakech avec demande de devis rapide et accès WhatsApp en un clic. Accès au site complet sur demande.',
        deliverables: [
          'Parcours devis clairs par branche (Auto, Santé, Pro)',
          'Affichage rapide sur mobile (< 2,5 s LCP)',
          'Connexion itinéraire Google Maps Marrakech & WhatsApp direct',
        ],
      },
      {
        id: 'nordair',
        index: '03',
        to: '#demande-acces-realisations',
        categories: ['web', 'whatsapp'],
        meta: 'TANGER · B2B & GÉNIE CLIMATIQUE',
        title: 'Domaine : Génie Climatique & Industrie B2B — Tanger',
        metric: 'Demandes de devis B2B qualifiées sur Tanger Med',
        imageKey: 'nordair',
        imageAlt:
          'Aperçu d’une réalisation web dans le domaine du génie climatique B2B à Tanger',
        summary:
          'Site vitrine B2B structuré par secteurs industriels et tertiaires pour faciliter les demandes d’étude technique dans le Nord. Accès au site complet sur demande.',
        deliverables: [
          'Pages solutions B2B claires en français et anglais',
          'Formulaire court de demande de devis technique',
          'Routage direct vers le bureau d’études sur WhatsApp',
        ],
      },
      {
        id: 'anfa',
        index: '04',
        to: '#demande-acces-realisations',
        categories: ['seo', 'whatsapp'],
        meta: 'CASABLANCA · SOINS DENTAIRES & SANTÉ',
        title: 'Domaine : Cabinet Dentaire & Santé — Casablanca Anfa',
        metric: 'Visibilité locale Anfa & agenda WhatsApp',
        imageKey: 'anfa',
        imageAlt:
          'Aperçu d’une réalisation web dans le domaine dentaire et santé à Casablanca',
        summary:
          'Présence locale optimisée pour le quartier Anfa avec présentation claire des soins et prise de rendez-vous simplifiée. Accès au site complet sur demande.',
        deliverables: [
          'SEO local Casablanca Anfa & balisage médical',
          'Parcours patient bilingue FR / AR fluide',
          'Bouton secrétariat WhatsApp & appel immédiat',
        ],
      },
    ],
    requestAccessCta: 'Demander l’accès pour consulter',
    accessGoalPrefix: 'Demande d’accès pour consulter la réalisation :',
    auditCta: 'Demander l’accès & audit gratuit',
    waMsg: 'Bonjour AssurLead Communication, je souhaite demander l’accès pour consulter vos réalisations.',
    faq: [
      {
        question: 'Pourquoi demandez-vous une inscription pour consulter les liens ?',
        answer:
          'Par discrétion envers nos clients et pour vous orienter vers les exemples les plus pertinents selon votre secteur et votre ville au Maroc, les liens directs sont envoyés après validation via le formulaire.',
      },
      {
        question: 'Quel délai faut-il compter pour un déploiement similaire ?',
        answer:
          'Entre 10 et 14 jours ouvrés (selon formule), avec audit gratuit préalable sous 48 h ouvrées.',
      },
    ],
  },
  ar: {
    badge: 'الأعمال والمشاريع المنجزة بالمغرب',
    crumb: 'الأعمال',
    h1: 'نماذج مواقع ويب وسيو محلي',
    h1Highlight: 'في المغرب',
    intro:
      'اكتشف مجالات البنيات الرقمية وصفحات خرائط جوجل ومسارات واتساب المنجزة بالمغرب، واطلب الوصول عبر النموذج للاطلاع على الروابط الحية.',
    filterAll: 'كل المشاريع',
    filters: [
      { id: 'all', label: 'الكل' },
      { id: 'web', label: 'تصميم موقع' },
      { id: 'seo', label: 'سيو محلي' },
      { id: 'whatsapp', label: 'واتساب وعروض' },
    ],
    works: [
      {
        id: 'elomrani',
        index: '01',
        to: '#demande-acces-realisations',
        categories: ['web', 'seo', 'whatsapp'],
        meta: 'الدار البيضاء · التأمين والوساطة',
        title: 'المجال: التأمين والوساطة — الدار البيضاء',
        highlightTag: 'الصفحة الأولى على جوجل — تأمينات AXA الدار البيضاء',
        metric: 'مسارات تأمين السيارات والصحة والمقاولات عبر واتساب',
        imageKey: 'elomrani',
        imageAlt: 'نموذج موقع إلكتروني في مجال التأمين والوساطة بالدار البيضاء',
        summary:
          'تصميم متكامل موجه لطلب عروض الأسعار حسب كل فرع تأميني مع تهيئة ملف Google Business Profile بالدار البيضاء. رابط المشروع متاح عند طلب الوصول.',
        deliverables: [
          'صفحات مستقلة لتأمين السيارات، الصحة، السكن والمقاولات',
          'أزرار واتساب معبأة مسبقاً حسب الضمان المطلوب',
          'مواءمة خرائط جوجل وترميز Schema.org المحلي',
        ],
      },
      {
        id: 'sechkili',
        index: '02',
        to: '#demande-acces-realisations',
        categories: ['web', 'seo', 'whatsapp'],
        meta: 'مراكش · التأمين والوساطة',
        title: 'المجال: التأمين والوساطة — مراكش',
        highlightTag: 'الصفحة الأولى على جوجل — تأمينات AXA مراكش',
        metric: 'طلبات عروض أسعار السيارات والصحة عبر واتساب',
        imageKey: 'sechkili',
        imageAlt: 'نموذج موقع إلكتروني في مجال التأمين بمراكش',
        summary:
          'موقع احترافي وسريع على الهاتف لخدمات تأمين السيارات، الصحة، السكن والمقاولات بمراكش مع طلب عرض سعر مباشر عبر واتساب. الرابط متاح عند طلب الوصول.',
        deliverables: [
          'صفحات واضحة لعروض تأمين السيارات، الصحة والمقاولات',
          'تحميل فوري على الجوال (< 2.5 ثانية)',
          'ربط خرائط جوجل مراكش وتواصل مباشر عبر واتساب',
        ],
      },
      {
        id: 'nordair',
        index: '03',
        to: '#demande-acces-realisations',
        categories: ['web', 'whatsapp'],
        meta: 'طنجة · شركات B2B والهندسة المناخية',
        title: 'المجال: الهندسة المناخية والصناعة B2B — طنجة',
        metric: 'طلبات عروض تقنية للشركات في جهة الشمال',
        imageKey: 'nordair',
        imageAlt: 'نموذج موقع إلكتروني لشركات الهندسة المناخية B2B في طنجة',
        summary:
          'واجهة B2B واضحة لعرض الحلول الصناعية وتسهيل طلب الدراسات التقنية عبر واتساب والنموذج القصير. رابط الموقع متاح عند طلب الوصول.',
        deliverables: [
          'عرض مهني للخدمات بالفرنسية والإنجليزية',
          'نموذج مختصر لطلب عرض سعر تقني',
          'توجيه مباشر إلى الفريق التجاري عبر واتساب',
        ],
      },
      {
        id: 'anfa',
        index: '04',
        to: '#demande-acces-realisations',
        categories: ['seo', 'whatsapp'],
        meta: 'الدار البيضاء · طب الأسنان والصحة',
        title: 'المجال: طب الأسنان والعيادات — الدار البيضاء أنفا',
        metric: 'ظهور محلي في حي أنفا وحجز واتساب',
        imageKey: 'anfa',
        imageAlt: 'نموذج موقع إلكتروني في مجال طب الأسنان والصحة بالدار البيضاء',
        summary:
          'حضور محلي محسن لحي أنفا مع عرض واضح للعلاجات وتسهيل التواصل لحجز المواعيد. رابط الموقع متاح عند طلب الوصول.',
        deliverables: [
          'سيو محلي للدار البيضاء وأنفا مع بيانات منظمة',
          'تجربة ثنائية اللغة عربية وفرنسية مريحة',
          'تواصل فوري عبر واتساب والاتصال الهاتفي',
        ],
      },
    ],
    requestAccessCta: 'طلب الوصول للاطلاع على المشروع',
    accessGoalPrefix: 'طلب الوصول للاطلاع على مشروع:',
    auditCta: 'طلب الوصول والتدقيق المجاني',
    waMsg: 'مرحباً AssurLead Communication، أود طلب الوصول للاطلاع على أعمالكم وطلب التدقيق المجاني.',
    faq: [
      {
        question: 'لماذا يتطلب الاطلاع على الروابط المباشرة تقديم طلب عبر النموذج؟',
        answer:
          'حرصاً على خصوصية عملائنا ولتزويدك بالنماذج الأقرب لمجال نشاطك ومدينتك في المغرب، يتم إرسال الروابط الكاملة مباشرة بعد ملء النموذج.',
      },
      {
        question: 'كم يستغرق إنجاز مشروع مماثل؟',
        answer:
          'ما بين 10 إلى 14 يوم عمل (حسب الباقة)، بعد تقديم التدقيق المجاني خلال 48 ساعة عمل.',
      },
    ],
  },
  en: {
    badge: 'PORTFOLIO & DEPLOYMENTS IN MOROCCO',
    crumb: 'Case Studies',
    h1: 'Web architecture & local SEO',
    h1Highlight: 'case studies in Morocco',
    intro:
      'Review the core details of our delivered business domains across Morocco. Request access via the form below to consult the live links and full demos.',
    filterAll: 'All projects',
    filters: [
      { id: 'all', label: 'All' },
      { id: 'web', label: 'Website' },
      { id: 'seo', label: 'Local SEO' },
      { id: 'whatsapp', label: 'WhatsApp & Quotes' },
    ],
    works: [
      {
        id: 'elomrani',
        index: '01',
        to: '#demande-acces-realisations',
        categories: ['web', 'seo', 'whatsapp'],
        meta: 'CASABLANCA · INSURANCE BROKERAGE',
        title: 'Domain: Insurance & Brokerage — Casablanca',
        highlightTag: 'Google Page 1 — AXA Insurance Casablanca',
        metric: 'Auto, Health & Commercial WhatsApp quote flows',
        imageKey: 'elomrani',
        imageAlt:
          'Preview of a web platform in the insurance brokerage sector in Casablanca',
        summary:
          'Complete redesign oriented around quote conversion per policy line, paired with Casablanca Google Business Profile alignment. Full link provided upon access request.',
        deliverables: [
          'Dedicated Auto, Health, Home & Commercial policy pages',
          'Pre-filled WhatsApp intent routing per insurance line',
          'Casablanca Google Maps alignment & Schema.org markup',
        ],
      },
      {
        id: 'sechkili',
        index: '02',
        to: '#demande-acces-realisations',
        categories: ['web', 'seo', 'whatsapp'],
        meta: 'MARRAKECH · INSURANCE BROKERAGE',
        title: 'Domain: Insurance & Brokerage — Marrakech',
        highlightTag: 'Google Page 1 — AXA Insurance Marrakech',
        metric: 'Auto, Health & Business WhatsApp quote flows',
        imageKey: 'sechkili',
        imageAlt:
          'Preview of a fast mobile insurance brokerage website in Marrakech',
        summary:
          'Fast mobile insurance portal covering Auto, Health, Home, and Commercial policies in Marrakech with one-click WhatsApp quote routing. Full link provided upon access request.',
        deliverables: [
          'Clear quote funnels by policy line (Auto, Health, Pro)',
          'Sub-2.5s mobile load performance',
          'Marrakech Google Maps directions & direct WhatsApp routing',
        ],
      },
      {
        id: 'nordair',
        index: '03',
        to: '#demande-acces-realisations',
        categories: ['web', 'whatsapp'],
        meta: 'TANGIER · B2B HVAC ENGINEERING',
        title: 'Domain: B2B HVAC & Industrial Engineering — Tangier',
        metric: 'B2B technical quote capture in North Morocco',
        imageKey: 'nordair',
        imageAlt: 'Preview of a B2B HVAC engineering website in Tangier',
        summary:
          'Clean bilingual B2B showcase presenting industrial capabilities and routing engineering RFQs directly to technical sales. Full link provided upon access request.',
        deliverables: [
          'Crisp bilingual B2B service & capability pages',
          'Short RFQ intake form with Law 09-08 compliance',
          'Instant WhatsApp routing to engineering desk',
        ],
      },
      {
        id: 'anfa',
        index: '04',
        to: '#demande-acces-realisations',
        categories: ['seo', 'whatsapp'],
        meta: 'CASABLANCA · DENTAL & HEALTHCARE',
        title: 'Domain: Dental Care & Healthcare — Casablanca Anfa',
        metric: 'Local Anfa SEO & WhatsApp scheduling',
        imageKey: 'anfa',
        imageAlt:
          'Preview of a dental and healthcare website in Casablanca',
        summary:
          'Neighborhood-targeted visibility across Anfa with clear dental treatment explanations and seamless WhatsApp scheduling. Full link provided upon access request.',
        deliverables: [
          'Anfa & Greater Casablanca local SEO markup',
          'Smooth French / Arabic RTL patient navigation',
          'Direct WhatsApp & clinic reception call triggers',
        ],
      },
    ],
    requestAccessCta: 'Request access to view',
    accessGoalPrefix: 'Access request to view case study:',
    auditCta: 'Request access & free audit',
    waMsg: 'Hello AssurLead Communication, I would like to request access to consult your case studies.',
    faq: [
      {
        question: 'Why do I need to request access to view live project links?',
        answer:
          'To protect client confidentiality and share the most relevant examples for your industry and city in Morocco, direct links are sent after submitting the access request form.',
      },
      {
        question: 'How long does a similar project take to launch?',
        answer:
          'Between 10 and 14 business days (depending on plan), starting with a free audit within 48 business hours.',
      },
    ],
  },
};

export const EL_OMRANI_COPY: Record<Locale, ElOmraniCaseCopy> = {
  fr: {
    badge: 'ÉTUDE DE CAS DÉTAILLÉE · CASABLANCA',
    crumbParent: 'Réalisations',
    crumb: 'Assurances El Omrani',
    h1: 'Étude de cas : Assurances El Omrani',
    h1Highlight: 'à Casablanca',
    intro:
      'Comment le cabinet Assurances El Omrani a structuré sa présence digitale à Casablanca pour transformer les recherches locales en demandes de devis qualifiées via WhatsApp et téléphone.',
    highlightTag: 'Première page Google — Assurances AXA Casablanca',
    contextTitle: 'Problématique & Architecture déployée',
    contextBody:
      'Avant intervention, les prospects devaient téléphoner sans contexte précis sur la garantie recherchée (Auto, Santé, Multirisque Pro). AssurLeadCom a déployé une architecture rapide en 10 à 14 jours ouvrés avec parcours dédiés par branche, messages WhatsApp pré-remplis et fiche Google Business Profile alignée sur Casablanca.',
    metrics: [
      { label: 'Délai de mise en ligne', value: '12 jours ouvrés' },
      { label: 'Parcours qualifiés', value: 'Auto · Santé · Pro' },
      { label: 'Vitesse cible mobile', value: '< 2,5 s LCP' },
      { label: 'Pilotage', value: 'Suivi mensuel' },
    ],
    steps: [
      {
        num: '01',
        title: 'Pages dédiées par branche d’assurance',
        body: 'Séparation claire des offres Auto, Santé/AMO, Habitation et Entreprises avec FAQ ciblées.',
        tag: 'Architecture Devis',
      },
      {
        num: '02',
        title: 'WhatsApp pré-rempli par garantie',
        body: 'Chaque bouton injecte automatiquement la branche choisie pour accélérer la réponse du conseiller.',
        tag: 'Qualification Directe',
      },
      {
        num: '03',
        title: 'SEO Local Casablanca & Google Maps',
        body: 'Balisage LocalBusiness, horaires synchronisés et cohérence NAP sur Casablanca.',
        tag: 'Visibilité Locale',
      },
      {
        num: '04',
        title: 'Formulaire court conforme Loi 09-08',
        body: 'Saisie rapide en 4 champs maximum avec consentement explicite et suivi des conversions.',
        tag: 'Conformité & Mesure',
      },
    ],
    waMsg: 'Bonjour AssurLeadCom, je dirige un cabinet d’assurance et je souhaite un dispositif similaire à Assurances El Omrani.',
    liveUrl: 'https://www.assuranceselomrani.com',
    liveLabel: 'Visiter assuranceselomrani.com',
    faq: [
      {
        question: 'Cette architecture convient-elle aux autres cabinets d’assurance au Maroc ?',
        answer:
          'Oui, elle s’adapte à chaque ville (Casablanca, Rabat, Marrakech, Tanger, Fès, Agadir) et à votre portefeuille de compagnies partenaires.',
      },
      {
        question: 'Combien de temps dure le déploiement d’un tel site ?',
        answer:
          'Entre 10 et 14 jours ouvrés (selon formule), après audit gratuit sous 48 h ouvrées.',
      },
    ],
  },
  ar: {
    badge: 'دراسة حالة مفصلة · الدار البيضاء',
    crumbParent: 'الأعمال',
    crumb: 'التأمينات العمراني',
    h1: 'دراسة حالة: مكتب التأمينات العمراني',
    h1Highlight: 'في الدار البيضاء',
    intro:
      'كيف أعاد مكتب التأمينات العمراني هيكلة حضوره الرقمي في الدار البيضاء لتحويل عمليات البحث المحلية إلى طلبات تسعير مؤهلة عبر واتساب والهاتف.',
    highlightTag: 'الصفحة الأولى على جوجل — تأمينات AXA الدار البيضاء',
    contextTitle: 'التحدي والحل التقني المعتمد',
    contextBody:
      'بنت AssurLeadCom منصة سريعة خلال 12 يوم عمل تفصل بوضوح بين فروع التأمين (السيارات، الصحة، السكن، تأمين المقاولات) مع رسائل واتساب معبأة مسبقاً وملف خرائط جوجل مضبوط لمدينة الدار البيضاء.',
    metrics: [
      { label: 'مدة التنفيذ', value: '12 يوم عمل' },
      { label: 'المسارات المؤهلة', value: 'سيارات · صحة · شركات' },
      { label: 'السرعة على الجوال', value: '< 2.5 ثانية LCP' },
      { label: 'المواكبة', value: 'متابعة شهرية' },
    ],
    steps: [
      {
        num: '01',
        title: 'صفحات مستقلة لكل منتج تأميني',
        body: 'فصل واضح بين تأمين السيارات، التأمين الصحي، السكن وتأمين المقاولات.',
        tag: 'هيكلة التحويل',
      },
      {
        num: '02',
        title: 'واتساب معبأ مسبقاً حسب الضمان',
        body: 'كل زر يرسل تلقائياً نوع التأمين المطلوب لتسريع رد المستشار.',
        tag: 'تأهيل الطلبات',
      },
      {
        num: '03',
        title: 'السيو المحلي بالدار البيضاء وخرائط جوجل',
        body: 'ترميز LocalBusiness وتوحيد العنوان وأوقات العمل على خرائط جوجل.',
        tag: 'الظهور المحلي',
      },
      {
        num: '04',
        title: 'نموذج قصير مطابق للقانون 09-08',
        body: '4 حقول واضحة مع موافقة صريحة وقياس دقيق للنقرات.',
        tag: 'الملاءمة والقياس',
      },
    ],
    waMsg: 'مرحباً AssurLeadCom، أدير مكتباً للتأمين وأرغب في منظومة مشابهة لمشروع التأمينات العمراني.',
    liveUrl: 'https://www.assuranceselomrani.com',
    liveLabel: 'زيارة موقع assuranceselomrani.com',
    faq: [
      {
        question: 'هل يناسب هذا النموذج وكالات التأمين في مدن أخرى بالمغرب؟',
        answer:
          'نعم، يتم تكييف البنية المحلية مع مدينتك وفروع التأمين المعتمدة في وكالتك.',
      },
      {
        question: 'ما هي المدة اللازمة لإطلاق المشروع؟',
        answer:
          'خلال 10 إلى 14 يوم عمل بعد التدقيق المجاني خلال 48 ساعة عمل.',
      },
    ],
  },
  en: {
    badge: 'DETAILED CASE STUDY · CASABLANCA',
    crumbParent: 'Case Studies',
    crumb: 'Assurances El Omrani',
    h1: 'Case study: Assurances El Omrani',
    h1Highlight: 'in Casablanca',
    intro:
      'How Casablanca brokerage Assurances El Omrani structured its digital presence to turn local search intent into pre-qualified WhatsApp and phone quote requests.',
    highlightTag: 'Google Page 1 — AXA Insurance Casablanca',
    contextTitle: 'Challenge & Deployed Architecture',
    contextBody:
      'AssurLeadCom built a fast static architecture within 12 business days separating Auto, Health, Home, and Commercial quote flows, paired with pre-filled WhatsApp intents and an aligned Casablanca Google Business Profile.',
    metrics: [
      { label: 'Delivery Timeline', value: '12 business days' },
      { label: 'Qualified Lines', value: 'Auto · Health · Pro' },
      { label: 'Mobile Speed Target', value: '< 2.5s LCP' },
      { label: 'Tracking', value: 'Monthly follow-up' },
    ],
    steps: [
      {
        num: '01',
        title: 'Dedicated Coverage Line Pages',
        body: 'Clear separation of Auto, Health/AMO, Home, and Commercial Multi-Risk policies.',
        tag: 'Quote Structure',
      },
      {
        num: '02',
        title: 'Pre-Filled WhatsApp by Policy',
        body: 'Each CTA passes policy context straight to advisors for rapid follow-up.',
        tag: 'Lead Qualification',
      },
      {
        num: '03',
        title: 'Casablanca Local SEO & Maps',
        body: 'LocalBusiness Schema and synchronized hours/NAP on Google Maps.',
        tag: 'Local Visibility',
      },
      {
        num: '04',
        title: 'Law 09-08 Compliant Short Form',
        body: 'Four-field mobile quote intake with explicit consent and click tracking.',
        tag: 'Compliance & Tracking',
      },
    ],
    waMsg: 'Hello AssurLeadCom, I run an insurance agency and would like a setup similar to Assurances El Omrani.',
    liveUrl: 'https://www.assuranceselomrani.com',
    liveLabel: 'Visit assuranceselomrani.com',
    faq: [
      {
        question: 'Can this blueprint be tailored to agencies in other Moroccan cities?',
        answer:
          'Yes—we localize every page and Google Maps signal to your city and partner insurers.',
      },
      {
        question: 'How long does implementation take?',
        answer:
          '10 to 14 business days after your free 48-hour initial audit.',
      },
    ],
  },
};

export const BLOG_COPY: Record<Locale, BlogPageCopy> = {
  fr: {
    badge: 'BLOG & GUIDES PRATIQUES MAROC',
    crumb: 'Blog & Guides',
    h1: 'Guides pratiques web & SEO local',
    h1Highlight: 'pour dirigeants au Maroc',
    intro:
      'Analyses factuelles sur les coûts réels d’un site internet, le référencement local sur Google Maps et l’optimisation des conversions via WhatsApp.',
    filters: [
      { id: 'all', label: 'Tous les guides' },
      { id: 'pricing', label: 'Tarifs & ROI' },
      { id: 'seo', label: 'SEO Local' },
      { id: 'whatsapp', label: 'WhatsApp & Devis' },
    ],
    readBtn: 'Lire le guide complet',
    closeBtn: 'Réduire',
    waMsg: 'Bonjour AssurLeadCom, suite à la lecture de vos guides, je souhaite demander mon audit gratuit sous 48 h ouvrées.',
    articles: [
      {
        id: 'cout-site-web-maroc',
        category: 'pricing',
        categoryLabel: 'Tarifs & Investissement',
        readTime: '4 min de lecture',
        updatedLabel: 'Guide 2026',
        title: 'Combien coûte réellement un site web professionnel au Maroc ?',
        excerpt:
          'Évitez les écarts de prix opaques : comprendre ce que couvre chaque tranche de 2 000 DH à 12 000 DH+ et les frais mensuels réels.',
        paragraphs: [
          'Sur le marché marocain, deux devis pour « un site vitrine » peuvent varier du simple au quintuple sans explication claire. La différence vient rarement du nombre de pages, mais de la qualité de l’architecture SEO, de la vitesse sur mobile et de l’intégration réelle des tunnels de contact.',
          'Chez AssurLeadCom, quatre périmètres clairs structurent l’investissement : Starter (2 000 DH) pour poser une vitrine propre et rapide, Growth (4 500 DH) pour capter des clients localement via Google Business Profile, Lead Engine (8 000 DH) pour structurer l’acquisition complète et Acquisition (12 000 DH+) pour les dispositifs sur mesure.',
          'Enfin, exigez toujours un forfait mensuel transparent (100 à 200 DH/mois) couvrant hébergement fiable, SSL/HTTPS et sauvegardes régulières, sans dépendance cachée.',
        ],
        takeaways: [
          'Vérifiez la propriété complète du nom de domaine.',
          'Exigez un objectif de vitesse mobile (< 2,5 s LCP) écrit.',
          'Validez le montant mensuel d’hébergement et maintenance avant signature.',
        ],
        relatedPath: '/prix-creation-site-web-maroc',
        relatedLabel: 'Voir la grille tarifaire complète',
      },
      {
        id: 'seo-local-casablanca-maps',
        category: 'seo',
        categoryLabel: 'SEO Local & Google Maps',
        readTime: '5 min de lecture',
        updatedLabel: 'Guide 2026',
        title: 'SEO local à Casablanca : aligner votre site et Google Business Profile',
        excerpt:
          'Les 4 vérifications techniques qui permettent à Google d’associer durablement votre entreprise à vos quartiers cibles.',
        paragraphs: [
          'Beaucoup d’entreprises casablancaises possèdent une fiche Google Maps créée à la va-vite et un site web déconnecté de cette fiche. Résultat : Google hésite sur la zone exacte couverte et affiche les concurrents mieux structurés.',
          'L’alignement efficace repose sur une cohérence stricte : mêmes nom, adresse et téléphone (NAP), balisage Schema.org LocalBusiness ciblant la ville, URLs propres vers vos pages services et temps de chargement rapide sur les réseaux mobiles marocains.',
          'Une fois ces bases saines posées, l’objectif devient mesurable : première page locale avec suivi mensuel des appels, itinéraires et clics WhatsApp.',
        ],
        takeaways: [
          'Liez directement votre fiche Google Maps à votre page locale principale.',
          'Choisissez les catégories exactes correspondant à vos services rentables.',
          'Suivez mensuellement les appels et demandes d’itinéraire générés.',
        ],
        relatedPath: '/referencement-seo-casablanca',
        relatedLabel: 'Découvrir notre approche SEO Casablanca',
      },
      {
        id: 'conversion-whatsapp-site-maroc',
        category: 'whatsapp',
        categoryLabel: 'Conversion WhatsApp',
        readTime: '3 min de lecture',
        updatedLabel: 'Guide 2026',
        title: 'Pourquoi pré-remplir WhatsApp double la qualité des demandes entrantes',
        excerpt:
          'Au Maroc, WhatsApp est le premier réflexe de contact : comment structurer le bouton et le message pour qualifier le prospect.',
        paragraphs: [
          'Un bouton générique « Contactez-nous » mène souvent à des messages flous (« Salam, bghit nsewel ») qui obligent votre équipe à poser cinq questions avant de comprendre le besoin.',
          'En associant un message WhatsApp pré-rempli spécifique à chaque offre ou service (par exemple « Assurance Auto », « Devis Site Growth » ou « Rendez-vous Anfa »), vous identifiez immédiatement l’intention du prospect et son contexte.',
          'Couplé à un formulaire court à 4 champs conforme à la Loi 09-08, votre site capte aussi bien les appels directs que les demandes écrites hors horaires d’ouverture.',
        ],
        takeaways: [
          'Adaptez le texte WhatsApp pré-rempli sur chaque carte offre ou service.',
          'Limitez les formulaires à 4 champs essentiels.',
          'Affichez toujours le numéro cliquable en complément de WhatsApp.',
        ],
        relatedPath: '/expertise/tunnels-whatsapp-appels',
        relatedLabel: 'Voir l’expertise Tunnels WhatsApp',
      },
    ],
  },
  ar: {
    badge: 'المدونة والأدلة العملية بالمغرب',
    crumb: 'المدونة والأدلة',
    h1: 'أدلة عملية في الويب والسيو المحلي',
    h1Highlight: 'لمديري الشركات بالمغرب',
    intro:
      'شروحات واقعية حول التكلفة الحقيقية لإنشاء المواقع، وظهور النشاط على خرائط جوجل، وتحويل الزوار عبر واتساب.',
    filters: [
      { id: 'all', label: 'جميع المقالات' },
      { id: 'pricing', label: 'الأسعار والعائد' },
      { id: 'seo', label: 'السيو المحلي' },
      { id: 'whatsapp', label: 'واتساب والتحويل' },
    ],
    readBtn: 'قراءة المقال كاملاً',
    closeBtn: 'إغلاق',
    waMsg: 'مرحباً AssurLeadCom، بعد قراءة أدلتكم، أرغب في طلب التدقيق المجاني خلال 48 ساعة عمل.',
    articles: [
      {
        id: 'cout-site-web-maroc',
        category: 'pricing',
        categoryLabel: 'الأسعار والاستثمار',
        readTime: '4 دقائق قراءة',
        updatedLabel: 'دليل 2026',
        title: 'ما هي التكلفة الحقيقية لتصميم موقع احترافي في المغرب؟',
        excerpt:
          'كيف تقارن عروض الأسعار بذكاء وتفهم الفارق بين الباقات من 2 000 إلى 12 000+ درهم واشتراك الصيانة الشهري.',
        paragraphs: [
          'في السوق المغربية، تختلف أسعار المواقع بشكل كبير دون تفسير تقني واضح. الفارق الحقيقي يكمن في نظافة بنية السيو وسرعة الموقع على الجوال وجودة مسار تحويل الزوار إلى عملاء.',
          'توفر AssurLeadCom أربع باقات واضحة: Starter (2 000 درهم)، Growth (4 500 درهم) للظهور المحلي، Lead Engine (8 000 درهم)، وAcquisition (12 000+ درهم).',
          'تأكد دائماً من وضوح الاشتراك الشهري (100 إلى 200 درهم) الذي يغطي الاستضافة وشهادة الأمان SSL والنسخ الاحتياطي.',
        ],
        takeaways: [
          'تأكد من ملكيتك الكاملة لاسم النطاق.',
          'اطلب سرعة عالية على الجوال (< 2.5 ثانية).',
          'تحقق من تكلفة الصيانة والاستضافة قبل التعاقد.',
        ],
        relatedPath: '/prix-creation-site-web-maroc',
        relatedLabel: 'الاطلاع على جدول الأسعار الكامل',
      },
      {
        id: 'seo-local-casablanca-maps',
        category: 'seo',
        categoryLabel: 'السيو المحلي وخرائط جوجل',
        readTime: '5 دقائق قراءة',
        updatedLabel: 'دليل 2026',
        title: 'السيو المحلي في الدار البيضاء: ربط الموقع بملف Google Business Profile',
        excerpt:
          'الخطوات التقنية الأربع التي تساعد جوجل على ربط نشاطك التجاري بمدينتك وأحيائك المستهدفة.',
        paragraphs: [
          'العديد من الشركات تملك بطاقة على خرائط جوجل وموقعاً إلكترونياً منفصلاً عنها تماماً، مما يضعف ظهورها مقارنة بالمنافسين.',
          'يتطلب الحضور القوي توحيد الاسم والعنوان والهاتف (NAP)، مع ترميز Schema.org LocalBusiness وصفحات خدمات سريعة.',
          'بعد ضبط هذه الأساسيات يصبح الهدف واضحاً: الصفحة الأولى محلياً مع متابعة شهرية للمكالمات والنقرات.',
        ],
        takeaways: [
          'اربط بطاقة خرائط جوجل بالصفحة المحلية الرئيسية.',
          'اختر الفئات الدقيقة لخدماتك المربحة.',
          'تابع شهرياً عدد المكالمات وطلبات الاتجاهات.',
        ],
        relatedPath: '/referencement-seo-casablanca',
        relatedLabel: 'اكتشف منهجية السيو بالدار البيضاء',
      },
      {
        id: 'conversion-whatsapp-site-maroc',
        category: 'whatsapp',
        categoryLabel: 'التحويل عبر واتساب',
        readTime: '3 دقائق قراءة',
        updatedLabel: 'دليل 2026',
        title: 'لماذا يضاعف تخصيص رسالة واتساب جودة طلبات العملاء؟',
        excerpt:
          'واتساب هو قناة التواصل الأولى في المغرب: كيف تجهز الزر والرسالة المسبقة لفرز احتياجات الزوار.',
        paragraphs: [
          'الزر العام يولد رسائل غامضة تتطلب أسئلة متكررة من فريقك قبل فهم الخدمة المطلوبة.',
          'عند ربط كل خدمة برسالة واتساب معبأة مسبقاً باسم الخدمة أو الباقة، يتمكن فريقك من الرد فوراً بالمعلومات الدقيقة.',
          'ومع نموذج تواصل قصير من 4 حقول مطابق للقانون 09-08، تستقبل الطلبات حتى خارج أوقات العمل.',
        ],
        takeaways: [
          'خصص نص رسالة واتساب داخل كل خدمة أو باقة.',
          'اجعل نموذج التواصل مختصراً في 4 حقول.',
          'أبقِ رقم الهاتف قابلاً للاتصال المباشر بنقرة واحدة.',
        ],
        relatedPath: '/expertise/tunnels-whatsapp-appels',
        relatedLabel: 'استكشاف هندسة مسارات واتساب',
      },
    ],
  },
  en: {
    badge: 'BLOG & PRACTICAL GUIDES MOROCCO',
    crumb: 'Blog & Guides',
    h1: 'Practical web & local SEO guides',
    h1Highlight: 'for Moroccan business owners',
    intro:
      'Clear, factual breakdowns of real website pricing in Morocco, Google Business Profile alignment, and WhatsApp lead qualification.',
    filters: [
      { id: 'all', label: 'All guides' },
      { id: 'pricing', label: 'Pricing & ROI' },
      { id: 'seo', label: 'Local SEO' },
      { id: 'whatsapp', label: 'WhatsApp & Conversion' },
    ],
    readBtn: 'Read full guide',
    closeBtn: 'Collapse',
    waMsg: 'Hello AssurLeadCom, after reading your guides, I would like to request my free 48h business audit.',
    articles: [
      {
        id: 'cout-site-web-maroc',
        category: 'pricing',
        categoryLabel: 'Pricing & Budget',
        readTime: '4 min read',
        updatedLabel: '2026 Guide',
        title: 'What does a professional business website actually cost in Morocco?',
        excerpt:
          'Understand what each tier from 2,000 MAD to 12,000 MAD+ includes and how predictable monthly maintenance works.',
        paragraphs: [
          'Across Morocco, quotes for a "business website" vary wildly without explaining technical substance. What separates results is mobile load speed, semantic SEO architecture, and real lead capture flows.',
          'AssurLeadCom publishes four clear tiers: Starter (2,000 MAD), Growth (4,500 MAD) for local Google visibility, Lead Engine (8,000 MAD), and Acquisition (12,000 MAD+).',
          'Always verify a transparent monthly retainer (100–200 MAD/month) covering reliable hosting, SSL/HTTPS, backups, and technical upkeep.',
        ],
        takeaways: [
          'Retain 100% ownership of your domain name.',
          'Insist on fast mobile Core Web Vitals (< 2.5s LCP).',
          'Verify ongoing hosting and maintenance fees upfront.',
        ],
        relatedPath: '/prix-creation-site-web-maroc',
        relatedLabel: 'Compare transparent pricing tiers',
      },
      {
        id: 'seo-local-casablanca-maps',
        category: 'seo',
        categoryLabel: 'Local SEO & Maps',
        readTime: '5 min read',
        updatedLabel: '2026 Guide',
        title: 'Local SEO in Casablanca: syncing your website with Google Business Profile',
        excerpt:
          'The four technical signals that help Google connect your company cleanly with Casablanca district searches.',
        paragraphs: [
          'Many Casablanca businesses maintain a Google Maps profile completely disconnected from their website—leaving rankings diluted.',
          'Consistent NAP (Name, Address, Phone), structured LocalBusiness Schema, and fast mobile pages give Google unambiguous local authority.',
          'With those foundations set, monthly tracking translates into measurable calls, direction taps, and WhatsApp inquiries.',
        ],
        takeaways: [
          'Link your Google Maps profile directly to your core city page.',
          'Align primary business categories with high-margin services.',
          'Track calls and direction requests monthly.',
        ],
        relatedPath: '/referencement-seo-casablanca',
        relatedLabel: 'Explore Casablanca local SEO',
      },
      {
        id: 'conversion-whatsapp-site-maroc',
        category: 'whatsapp',
        categoryLabel: 'WhatsApp Conversion',
        readTime: '3 min read',
        updatedLabel: '2026 Guide',
        title: 'Why pre-filled WhatsApp intents double lead quality in Morocco',
        excerpt:
          'WhatsApp is Morocco’s #1 business channel—structure pre-filled intents per service to speed up advisor response.',
        paragraphs: [
          'Generic contact links yield vague inquiries that waste sales time.',
          'Attaching service-specific pre-filled WhatsApp messages lets your team know whether the visitor wants an Auto quote, a Growth package, or a clinic booking immediately.',
          'Paired with a 4-field Law 09-08 compliant form, you capture leads cleanly 24/7.',
        ],
        takeaways: [
          'Pre-fill WhatsApp copy on every tier or service card.',
          'Keep web forms to four essential fields.',
          'Always pair WhatsApp buttons with click-to-call phone links.',
        ],
        relatedPath: '/expertise/tunnels-whatsapp-appels',
        relatedLabel: 'Explore WhatsApp conversion architecture',
      },
    ],
  },
};

export const ABOUT_COPY: Record<Locale, AboutPageCopy> = {
  fr: {
    badge: 'À propos · AssurLeadCom',
    crumb: 'À propos',
    h1: 'Une agence web conçue pour',
    h1Highlight: 'les résultats commerciaux au Maroc',
    intro:
      'AssurLeadCom accompagne les agences d’assurance, cabinets médicaux, avocats et PME marocaines pour faire de leur site internet un levier concret d’appels, de messages WhatsApp et de devis.',
    pillars: [
      {
        num: '01',
        title: 'Audit gratuit sous 48 h ouvrées',
        body: 'Avant toute proposition, nous analysons votre visibilité locale, votre vitesse mobile et vos points de friction WhatsApp.',
        tag: 'Diagnostic Initial',
      },
      {
        num: '02',
        title: 'Livraison cadrée en 10 à 14 jours ouvrés',
        body: 'Un calendrier clair et tenu (selon formule) avec validation de maquette, rédaction structurée et tests multi-appareils.',
        tag: 'Délai Engagé',
      },
      {
        num: '03',
        title: 'Transparence tarifaire & technique',
        body: 'Tarifs publics de 2 000 DH à 12 000 DH+ et forfait mensuel lisible de 100 à 200 DH/mois sans frais cachés.',
        tag: 'Zéro Surprise',
      },
      {
        num: '04',
        title: 'Objectif première page locale & suivi mensuel',
        body: 'Pas de promesse irréaliste : nous optimisons la technique, Google Maps et vos contenus avec un pilotage mensuel continu.',
        tag: 'Pilotage Réel',
      },
    ],
    commitmentsTitle: 'Nos engagements fermes envers chaque client',
    commitments: [
      {
        title: 'Propriété totale',
        detail: 'Votre nom de domaine, votre code et vos données restent 100 % votre propriété.',
      },
      {
        title: 'Conformité Loi 09-08',
        detail: 'Tous nos formulaires et traceurs respectent la protection des données au Maroc.',
      },
      {
        title: 'Interlocuteur direct',
        detail: 'Un suivi réactif par téléphone et WhatsApp au 0707573162.',
      },
    ],
    waMsg: 'Bonjour AssurLeadCom, je souhaite échanger avec votre équipe et demander mon audit gratuit sous 48 h ouvrées.',
  },
  ar: {
    badge: 'عن وكالة AssurLeadCom',
    crumb: 'عن الوكالة',
    h1: 'وكالة ويب مصممة لتحقيق',
    h1Highlight: 'نتائج تجارية ملموسة في المغرب',
    intro:
      'تواكب AssurLeadCom وكالات التأمين والعيادات والمحامين والشركات المغربية لتحويل مواقعها الإلكترونية إلى قنوات حقيقية للمكالمات ورسائل واتساب وطلبات الأسعار.',
    pillars: [
      {
        num: '01',
        title: 'تدقيق مجاني خلال 48 ساعة عمل',
        body: 'قبل أي التزام، نحلل ظهورك المحلي وسرعة موقعك على الهاتف ومسار التواصل عبر واتساب.',
        tag: 'التشخيص الأولي',
      },
      {
        num: '02',
        title: 'تسليم مضبوط خلال 10 إلى 14 يوم عمل',
        body: 'جدول زمني واضح (حسب الباقة) يشمل اعتماد التصميم وصياغة المحتوى والاختبار على الجوال.',
        tag: 'الالتزام بالآجال',
      },
      {
        num: '03',
        title: 'شفافية تامة في الأسعار والتقنية',
        body: 'باقات معلنة من 2 000 إلى 12 000+ درهم مع اشتراك صيانة شهري واضح من 100 إلى 200 درهم.',
        tag: 'بدون مفاجآت',
      },
      {
        num: '04',
        title: 'الهدف: الصفحة الأولى محلياً ومتابعة شهرية',
        body: 'دون وعود وهمية: نطور البنية التقنية وخرائط جوجل والمحتوى مع متابعة شهرية مستمرة.',
        tag: 'مواكبة فعلية',
      },
    ],
    commitmentsTitle: 'التزاماتنا الواضحة تجاه كل عميل',
    commitments: [
      {
        title: 'ملكية كاملة',
        detail: 'اسم النطاق ومحتوى الموقع والبيانات تظل ملكاً حصرياً لشركتك بنسبة 100%.',
      },
      {
        title: 'مطابقة القانون 09-08',
        detail: 'جميع النماذج وأدوات القياس تحترم حماية المعطيات الشخصية بالمغرب.',
      },
      {
        title: 'تواصل مباشر وسريع',
        detail: 'مواكبة مباشرة عبر الهاتف وواتساب على الرقم 0707573162.',
      },
    ],
    waMsg: 'مرحباً AssurLeadCom، أود التعرف على فريقكم وطلب التدقيق المجاني خلال 48 ساعة عمل.',
  },
  en: {
    badge: 'About · AssurLeadCom Morocco',
    crumb: 'About Us',
    h1: 'A web agency engineered for',
    h1Highlight: 'measurable commercial results in Morocco',
    intro:
      'AssurLeadCom partners with insurance agencies, medical practices, law firms, and Moroccan SMEs to turn websites into active drivers of phone calls, WhatsApp chats, and quote requests.',
    pillars: [
      {
        num: '01',
        title: 'Free audit within 48 business hours',
        body: 'Before any quote, we evaluate your local Google presence, mobile speed, and WhatsApp conversion flow.',
        tag: 'Initial Audit',
      },
      {
        num: '02',
        title: 'Structured 10–14 business day delivery',
        body: 'Predictable milestone schedule (depending on plan) from design sign-off through multi-device QA.',
        tag: 'Committed Timeline',
      },
      {
        num: '03',
        title: 'Transparent pricing & maintenance',
        body: 'Published packages from 2,000 MAD to 12,000 MAD+ plus an honest 100–200 MAD/month retainer.',
        tag: 'Zero Surprises',
      },
      {
        num: '04',
        title: 'Goal: local first page & monthly tracking',
        body: 'No fabricated guarantees—we improve technical SEO, Google Maps, and reporting month after month.',
        tag: 'Real Accountability',
      },
    ],
    commitmentsTitle: 'Our standing commitments to every client',
    commitments: [
      {
        title: '100% Ownership',
        detail: 'Your domain name, source code, and customer data remain fully under your control.',
      },
      {
        title: 'Law 09-08 Compliance',
        detail: 'Forms and optional analytics strictly enforce Moroccan data-privacy standards.',
      },
      {
        title: 'Direct Line',
        detail: 'Responsive collaboration via phone and WhatsApp on 0707573162.',
      },
    ],
    waMsg: 'Hello AssurLeadCom, I would like to connect with your team and request a free 48-hour audit.',
  },
};

export const CONTACT_PAGE_COPY: Record<Locale, ContactPageCopy> = {
  fr: {
    badge: 'CONTACT & AUDIT GRATUIT SOUS 48 H OUVRÉES',
    crumb: 'Contact',
    h1: 'Demandez votre audit gratuit',
    h1Highlight: 'sous 48 h ouvrées',
    intro:
      'Échangez directement avec AssurLeadCom par WhatsApp, téléphone, e-mail ou via le formulaire court ci-dessous. Réponse structurée pour votre activité partout au Maroc.',
    exclusivityTitle: 'Accompagnement dédié & sans engagement',
    exclusivityBody:
      'Chaque audit examine gratuitement votre site actuel, votre fiche Google Maps et vos canaux WhatsApp avec des recommandations concrètes sous 48 h ouvrées.',
    emailLabel: 'Email professionnel',
    whatsappLabel: 'WhatsApp Direct',
    phoneLabel: 'Téléphone',
    addressLabel: 'Adresse Google Maps',
    addressValue: 'Voir la localisation · Casablanca, Maroc',
    citiesHeading: 'Intervention directe dans tout le Maroc',
    waMsg: 'Bonjour AssurLeadCom, je souhaite demander mon audit gratuit sous 48 h ouvrées.',
    faq: [
      {
        question: 'Que contient l’audit gratuit sous 48 h ouvrées ?',
        answer:
          'Une analyse claire de votre vitesse mobile, de votre visibilité Google Maps/SEO locale, de vos boutons WhatsApp/appel et un devis précis si vous souhaitez lancer une refonte.',
      },
      {
        question: 'Intervenez-vous uniquement à Casablanca ?',
        answer:
          'Nous sommes basés sur Casablanca et accompagnons quotidiennement des entreprises à Rabat, Marrakech, Tanger, Fès, Agadir et partout au Maroc.',
      },
    ],
  },
  ar: {
    badge: 'اتصل بنا · تدقيق مجاني خلال 48 ساعة عمل',
    crumb: 'اتصل بنا',
    h1: 'اطلب تدقيقك المجاني',
    h1Highlight: 'خلال 48 ساعة عمل',
    intro:
      'تواصل مباشرة مع AssurLeadCom عبر واتساب أو الهاتف أو البريد الإلكتروني أو من خلال النموذج المختصر أدناه لتشخيص حضورك الرقمي في المغرب.',
    exclusivityTitle: 'مواكبة مهنية بدون أي التزام مسبق',
    exclusivityBody:
      'يشمل التدقيق المجاني فحص سرعة موقعك، وحضورك على خرائط جوجل، ومسار واتساب مع توصيات عملية خلال 48 ساعة عمل.',
    emailLabel: 'البريد الإلكتروني',
    whatsappLabel: 'واتساب مباشر',
    phoneLabel: 'الهاتف',
    addressLabel: 'الموقع على خرائط جوجل',
    addressValue: 'عرض العنوان · الدار البيضاء، المغرب',
    citiesHeading: 'خدماتنا تغطي جميع مدن المغرب',
    waMsg: 'مرحباً AssurLeadCom، أود طلب التدقيق المجاني خلال 48 ساعة عمل.',
    faq: [
      {
        question: 'ماذا يتضمن التدقيق المجاني خلال 48 ساعة عمل؟',
        answer:
          'يتضمن تقييم سرعة موقعك على الهاتف، وضعيتك في خرائط جوجل والسيو المحلي، وفعالية أزرار واتساب مع عرض تقني واضح.',
      },
      {
        question: 'هل تعملون في الدار البيضاء فقط؟',
        answer:
          'ننطلق من الدار البيضاء ونخدم الشركات والمكاتب في الرباط ومراكش وطنجة وفاس وأكادير وجميع المدن المغربية.',
      },
    ],
  },
  en: {
    badge: 'CONTACT & FREE AUDIT WITHIN 48 BUSINESS HOURS',
    crumb: 'Contact',
    h1: 'Request your free audit',
    h1Highlight: 'within 48 business hours',
    intro:
      'Reach AssurLeadCom directly via WhatsApp, phone, email, or the short inquiry form below for an actionable review anywhere in Morocco.',
    exclusivityTitle: 'Dedicated review with zero obligation',
    exclusivityBody:
      'Every free audit checks your mobile speed, Google Maps alignment, and WhatsApp conversion triggers with concrete recommendations in 48 business hours.',
    emailLabel: 'Business Email',
    whatsappLabel: 'Direct WhatsApp',
    phoneLabel: 'Phone',
    addressLabel: 'Google Maps Address',
    addressValue: 'Open on Maps · Casablanca, Morocco',
    citiesHeading: 'Serving clients across Morocco',
    waMsg: 'Hello AssurLeadCom, I would like to request my free audit within 48 business hours.',
    faq: [
      {
        question: 'What does the free 48-hour audit include?',
        answer:
          'A clear review of mobile speed, local Google Maps visibility, and WhatsApp/call conversion flow, plus a tailored scope estimate if needed.',
      },
      {
        question: 'Do you serve businesses outside Casablanca?',
        answer:
          'Yes—while based in Casablanca, we serve clients across Rabat, Marrakech, Tangier, Fez, Agadir, and nationwide.',
      },
    ],
  },
};

export const LEGAL_COPY: Record<Locale, Record<LegalSlug, LegalPageCopy>> = {
  fr: {
    'mentions-legales': {
      slug: 'mentions-legales',
      badge: 'INFORMATIONS RÉGLEMENTAIRES',
      crumb: 'Mentions légales',
      h1: 'Mentions légales',
      h1Highlight: 'AssurLeadCom',
      intro:
        'Informations légales relatives à l’éditeur, à l’hébergement et à l’utilisation du site officiel www.assurleadcom.com.',
      waMsg: 'Bonjour AssurLeadCom, j’ai une question concernant les mentions légales.',
      sections: [
        {
          heading: '1. Éditeur du site',
          paragraphs: [
            'Le présent site est édité par AssurLeadCom, agence de création de sites web et référencement SEO local opérant à Casablanca et dans l’ensemble du Maroc.',
            'Contact direct : contact@assurleadcom.com · Téléphone / WhatsApp : +212 7 07 57 31 62 · Adresse : Casablanca, Maroc (coordonnées juridiques complètes ICE / RC disponibles sur devis et facture).',
          ],
        },
        {
          heading: '2. Hébergement & Disponibilité',
          paragraphs: [
            'Le site est hébergé sur infrastructure cloud HTTPS/TLS sécurisée garantissant la disponibilité des pages statiques et la protection des échanges.',
          ],
        },
        {
          heading: '3. Propriété intellectuelle',
          paragraphs: [
            'L’ensemble des textes, architectures visuelles, codes sources et éléments graphiques d’AssurLeadCom sont protégés. Toute reproduction non autorisée est interdite.',
          ],
        },
      ],
    },
    confidentialite: {
      slug: 'confidentialite',
      badge: 'PROTECTION DES DONNÉES · LOI 09-08',
      crumb: 'Confidentialité (Loi 09-08)',
      h1: 'Politique de confidentialité',
      h1Highlight: 'conforme à la Loi 09-08',
      intro:
        'AssurLeadCom s’engage à protéger les données personnelles collectées sur www.assurleadcom.com conformément à la loi marocaine n° 09-08 relative à la protection des personnes physiques.',
      waMsg: 'Bonjour AssurLeadCom, j’ai une question sur la politique de confidentialité (Loi 09-08).',
      sections: [
        {
          heading: '1. Finalité de la collecte',
          paragraphs: [
            'Les informations saisies dans le formulaire d’audit gratuit (nom complet, téléphone/WhatsApp, ville/entreprise, besoin) servent exclusivement à traiter votre demande d’audit ou de devis.',
            'Aucune donnée personnelle n’est vendue ni cédée à des tiers.',
          ],
        },
        {
          heading: '2. Consentement, cookies & CNDP D-939-2025',
          paragraphs: [
            'Le formulaire requiert votre consentement explicite avant validation. Conformément à la Loi 09-08 et à la délibération CNDP D-939-2025 du 28 novembre 2025, Google Analytics 4 (mesure anonyme des clics WhatsApp, appels et envois de formulaire, sans profilage publicitaire) reste bloqué par défaut (Google Consent Mode v2) tant que vous n’avez pas donné votre accord explicite via la bannière dédiée.',
            'Votre choix est conservé pendant 6 mois et peut être modifié ou retiré à tout moment en un clic depuis le bouton « Gérer mes cookies » en bas de chaque page.',
          ],
        },
        {
          heading: '3. Vos droits (accès, rectification, suppression)',
          paragraphs: [
            'Conformément à la Loi 09-08, vous pouvez demander l’accès, la modification ou la suppression de vos coordonnées à tout moment par e-mail à contact@assurleadcom.com.',
          ],
        },
      ],
    },
    cgv: {
      slug: 'cgv',
      badge: 'CONDITIONS DE PRESTATION',
      crumb: 'CGV',
      h1: 'Conditions générales de vente',
      h1Highlight: 'et de service',
      intro:
        'Cadre contractuel régissant la conception de sites web, le référencement SEO local et la maintenance technique AssurLeadCom au Maroc.',
      waMsg: 'Bonjour AssurLeadCom, j’ai une question concernant vos CGV.',
      sections: [
        {
          heading: '1. Périmètre & Délai de livraison',
          paragraphs: [
            'Chaque projet fait l’objet d’un devis détaillé (Starter, Growth, Lead Engine ou Acquisition). Le délai indicatif de réalisation est de 10 à 14 jours ouvrés (selon formule) à compter de la réception des éléments nécessaires.',
          ],
        },
        {
          heading: '2. Tarifs, Maintenance & Propriété',
          paragraphs: [
            'Les tarifs sont exprimés en dirhams marocains (DH). Le forfait mensuel de maintenance (100 à 200 DH/mois selon formule) couvre hébergement, SSL/HTTPS, sauvegardes et maintenance technique.',
            'Une fois le règlement intégral effectué, le client conserve l’entière propriété de son nom de domaine et des contenus livrés.',
          ],
        },
        {
          heading: '3. Obligation de moyens SEO',
          paragraphs: [
            'Les prestations de référencement SEO local et Google Business Profile constituent une obligation de moyens (objectif : première page locale, suivi mensuel) et non une garantie de position fixe sur Google.',
          ],
        },
      ],
    },
  },
  ar: {
    'mentions-legales': {
      slug: 'mentions-legales',
      badge: 'المعطيات القانونية الرسمية',
      crumb: 'الإشعارات القانونية',
      h1: 'الإشعارات القانونية',
      h1Highlight: 'AssurLeadCom',
      intro:
        'البيانات القانونية الخاصة بالناشر والاستضافة واستعمال الموقع الرسمي www.assurleadcom.com.',
      waMsg: 'مرحباً AssurLeadCom، لدي استفسار حول الإشعارات القانونية.',
      sections: [
        {
          heading: '1. الناشر',
          paragraphs: [
            'يتم نشر هذا الموقع من طرف AssurLeadCom، وكالة متخصصة في تصميم مواقع الويب والسيو المحلي في الدار البيضاء والمغرب.',
            'للتواصل: contact@assurleadcom.com · الهاتف وواتساب: 0707573162.',
          ],
        },
        {
          heading: '2. الاستضافة والأمان',
          paragraphs: [
            'الموقع مستضاف على خوادم سحابية آمنة ببروتوكول HTTPS/SSL لضمان سرعة التصفح وحماية البيانات.',
          ],
        },
        {
          heading: '3. الملكية الفكرية',
          paragraphs: [
            'جميع النصوص والتصاميم والبرمجيات المعروضة محمية، ولا يجوز نسخها أو استغلالها دون إذن مسبق.',
          ],
        },
      ],
    },
    confidentialite: {
      slug: 'confidentialite',
      badge: 'حماية المعطيات الشخصية · القانون 09-08',
      crumb: 'سياسة الخصوصية',
      h1: 'سياسة الخصوصية وحماية البيانات',
      h1Highlight: 'وفق القانون 09-08',
      intro:
        'تلتزم AssurLeadCom بحماية المعطيات الشخصية المجمعة عبر موقعها طبقاً لمقتضيات القانون المغربي رقم 09-08.',
      waMsg: 'مرحباً AssurLeadCom، لدي سؤال حول سياسة الخصوصية (القانون 09-08).',
      sections: [
        {
          heading: '1. الغاية من جمع البيانات',
          paragraphs: [
            'تُستخدم البيانات المدخلة في نموذج التدقيق المجاني حصراً للرد على طلبك وإعداد العرض المناسب، ولا تُباع أو تُشارك مع أي جهة خارجية.',
          ],
        },
        {
          heading: '2. الموافقة الصريحة والمداولة CNDP D-939-2025',
          paragraphs: [
            'يتطلب النموذج موافقتك الصريحة قبل الإرسال. ووفقاً للقانون 09-08 والمداولة D-939-2025 الصادرة عن CNDP، يبقى قياس الجمهور عبر Google Analytics 4 (نقرات واتساب والمكالمات والنماذج دون تتبع إعلاني) معطلاً افتراضياً حتى توافق صراحة عبر شريط الموافقة.',
            'يُحفظ اختيارك لمدة 6 أشهر، ويمكنك تعديله أو سحبه في أي وقت عبر زر « إدارة ملفات الارتباط » أسفل الموقع.',
          ],
        },
        {
          heading: '3. حقوق الولوج والتصحيح والحذف',
          paragraphs: [
            'طبقاً للقانون 09-08، يحق لك طلب الاطلاع على معطياتك أو تعديلها أو حذفها في أي وقت عبر البريد contact@assurleadcom.com.',
          ],
        },
      ],
    },
    cgv: {
      slug: 'cgv',
      badge: 'الشروط العامة لتقديم الخدمات',
      crumb: 'الشروط العامة',
      h1: 'الشروط العامة للبيع',
      h1Highlight: 'وتقديم الخدمات',
      intro:
        'الإطار التعاقدي المنظم لخدمات تصميم المواقع، والسيو المحلي، والصيانة الشهرية لدى AssurLeadCom في المغرب.',
      waMsg: 'مرحباً AssurLeadCom، لدي سؤال حول الشروط العامة للخدمة.',
      sections: [
        {
          heading: '1. نطاق الخدمة وآجال التسليم',
          paragraphs: [
            'يخضع كل مشروع لعرض سعر واضح. تتراوح مدة التسليم بين 10 و14 يوم عمل (حسب الباقة) بعد استلام المعطيات المطلوبة.',
          ],
        },
        {
          heading: '2. الأسعار والصيانة والملكية',
          paragraphs: [
            'تشمل الصيانة الشهرية (من 100 إلى 200 درهم/شهر) الاستضافة وشهادة SSL والنسخ الاحتياطي، مع احتفاظ العميل بالملكية الكاملة للنطاق والمحتوى.',
          ],
        },
        {
          heading: '3. التزام الوسائل في السيو',
          paragraphs: [
            'تخضع خدمات السيو المحلي لالتزام ببذل العناية المهنية والهدف هو الصفحة الأولى محلياً مع متابعة شهرية.',
          ],
        },
      ],
    },
  },
  en: {
    'mentions-legales': {
      slug: 'mentions-legales',
      badge: 'REGULATORY INFORMATION',
      crumb: 'Legal Notice',
      h1: 'Legal Notice',
      h1Highlight: 'AssurLeadCom',
      intro:
        'Official publisher, hosting, and intellectual property details for www.assurleadcom.com.',
      waMsg: 'Hello AssurLeadCom, I have a question regarding your legal notice.',
      sections: [
        {
          heading: '1. Publisher',
          paragraphs: [
            'This website is published by AssurLeadCom, a web engineering and local SEO agency serving Casablanca and all of Morocco.',
            'Direct contact: contact@assurleadcom.com · Phone / WhatsApp: +212 7 07 57 31 62.',
          ],
        },
        {
          heading: '2. Hosting & Security',
          paragraphs: [
            'Hosted over HTTPS/TLS cloud infrastructure ensuring reliable static delivery and encrypted communication.',
          ],
        },
        {
          heading: '3. Intellectual Property',
          paragraphs: [
            'All copy, UI layouts, graphics, and source code remain protected under applicable intellectual property law.',
          ],
        },
      ],
    },
    confidentialite: {
      slug: 'confidentialite',
      badge: 'DATA PROTECTION · MOROCCAN LAW 09-08',
      crumb: 'Privacy Policy (Law 09-08)',
      h1: 'Privacy Policy',
      h1Highlight: 'under Moroccan Law 09-08',
      intro:
        'AssurLeadCom protects personal data collected through www.assurleadcom.com in compliance with Moroccan Law 09-08.',
      waMsg: 'Hello AssurLeadCom, I have a question regarding your Law 09-08 privacy policy.',
      sections: [
        {
          heading: '1. Purpose of Collection',
          paragraphs: [
            'Details submitted through our audit form are used strictly to deliver your free 48h audit and requested scope. Personal data is never sold or shared with third-party brokers.',
          ],
        },
        {
          heading: '2. Explicit Consent & CNDP D-939-2025',
          paragraphs: [
            'Every inquiry form enforces explicit consent prior to submission. Under Law 09-08 and CNDP Deliberation D-939-2025 (28 November 2025), Google Analytics 4 (anonymous measurement of WhatsApp clicks, calls, and form submissions, with no ad profiling) stays denied by default via Google Consent Mode v2 until you expressly opt in.',
            'Your preference is stored for 6 months and can be updated or withdrawn at any time from the "Cookie settings" button in the footer.',
          ],
        },
        {
          heading: '3. Access, Rectification & Erasure',
          paragraphs: [
            'Under Law 09-08, you may request access, update, or deletion of your information at any time via contact@assurleadcom.com.',
          ],
        },
      ],
    },
    cgv: {
      slug: 'cgv',
      badge: 'TERMS OF SERVICE',
      crumb: 'Terms & Conditions',
      h1: 'General Terms',
      h1Highlight: 'of Service',
      intro:
        'Contractual framework governing AssurLeadCom website creation, local SEO, and monthly maintenance across Morocco.',
      waMsg: 'Hello AssurLeadCom, I have a question regarding your terms of service.',
      sections: [
        {
          heading: '1. Scope & Delivery Timeline',
          paragraphs: [
            'Each engagement follows a written scope (Starter, Growth, Lead Engine, or Acquisition) with standard delivery in 10 to 14 business days (depending on plan).',
          ],
        },
        {
          heading: '2. Pricing, Retainer & Ownership',
          paragraphs: [
            'All prices are listed in MAD. Monthly maintenance (100–200 MAD/month) covers hosting, SSL/HTTPS, and backups while clients retain 100% ownership of their domain and assets.',
          ],
        },
        {
          heading: '3. SEO Best-Efforts Standard',
          paragraphs: [
            'Local SEO and Google Business Profile services follow a best-efforts standard (goal: local first page with monthly tracking), without artificial fixed-rank promises.',
          ],
        },
      ],
    },
  },
};
