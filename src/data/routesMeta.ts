import type { RouteMetaEntry } from '../types/seo';
import type { Locale } from '../config/site';

export const ROUTES_META: RouteMetaEntry[] = [
  {
    path: '/',
    arPath: '/ar',
    enPath: '/en',
    title: 'Création de site web au Maroc & SEO local | AssurLeadCom',
    description:
      'Agence de création de site web à Casablanca et partout au Maroc : site rapide, SEO local, WhatsApp intégré. Audit gratuit sous 48 h ouvrées.',
    arTitle: 'تصميم مواقع الويب في المغرب والسيو المحلي | AssurLeadCom',
    arDescription:
      'وكالة تصميم مواقع الويب في الدار البيضاء والمغرب: موقع سريع متوافق مع الجوال، سيو محلي وربط واتساب. تدقيق مجاني خلال 48 ساعة عمل.',
    enTitle: 'Web Design Morocco & Local SEO | AssurLeadCom',
    enDescription:
      'Web design agency in Casablanca and across Morocco: fast websites, local SEO, and WhatsApp integration. Free audit within 48 business hours.',
    priority: 1.0,
    changefreq: 'weekly',
    inSitemap: true,
  },
  {
    path: '/ar',
    arPath: '/ar',
    enPath: '/en',
    title: 'تصميم مواقع الويب في المغرب والسيو المحلي | AssurLeadCom',
    description:
      'وكالة تصميم مواقع الويب في الدار البيضاء والمغرب: موقع سريع متوافق مع الجوال، سيو محلي وربط واتساب. تدقيق مجاني خلال 48 ساعة عمل.',
    arTitle: 'تصميم مواقع الويب في المغرب والسيو المحلي | AssurLeadCom',
    arDescription:
      'وكالة تصميم مواقع الويب في الدار البيضاء والمغرب: موقع سريع متوافق مع الجوال، سيو محلي وربط واتساب. تدقيق مجاني خلال 48 ساعة عمل.',
    enTitle: 'Web Design Morocco & Local SEO | AssurLeadCom',
    enDescription:
      'Web design agency in Casablanca and across Morocco: fast websites, local SEO, and WhatsApp integration. Free audit within 48 business hours.',
    priority: 0.9,
    changefreq: 'weekly',
    inSitemap: true,
  },
  {
    path: '/en',
    arPath: '/ar',
    enPath: '/en',
    title: 'Web Design Morocco & Local SEO | AssurLeadCom',
    description:
      'Web design agency in Casablanca and across Morocco: fast websites, local SEO, and WhatsApp integration. Free audit within 48 business hours.',
    arTitle: 'تصميم مواقع الويب في المغرب والسيو المحلي | AssurLeadCom',
    arDescription:
      'وكالة تصميم مواقع الويب في الدار البيضاء والمغرب: موقع سريع متوافق مع الجوال، سيو محلي وربط واتساب. تدقيق مجاني خلال 48 ساعة عمل.',
    enTitle: 'Web Design Morocco & Local SEO | AssurLeadCom',
    enDescription:
      'Web design agency in Casablanca and across Morocco: fast websites, local SEO, and WhatsApp integration. Free audit within 48 business hours.',
    priority: 0.9,
    changefreq: 'weekly',
    inSitemap: true,
  },
  {
    path: '/creation-site-web-casablanca',
    arPath: '/ar/creation-site-web-casablanca',
    enPath: '/en/creation-site-web-casablanca',
    title: 'Création de site web Casablanca | AssurLeadCom',
    description:
      'Agence de création de site web à Casablanca : site vitrine ou e-commerce rapide, SEO local et WhatsApp intégré. Audit gratuit sous 48 h.',
    arTitle: 'تصميم مواقع الويب الدار البيضاء | AssurLeadCom',
    arDescription:
      'وكالة تصميم مواقع الويب في الدار البيضاء: موقع تعريفي أو متجر إلكتروني سريع مع سيو محلي وربط واتساب. تدقيق مجاني خلال 48 ساعة عمل.',
    enTitle: 'Website Design Casablanca | AssurLeadCom',
    enDescription:
      'Website design agency in Casablanca: fast business or e-commerce websites with local SEO and WhatsApp integration. Free 48h business audit.',
    priority: 0.95,
    changefreq: 'weekly',
    inSitemap: false,
  },
  {
    path: '/creation-site-web-maroc',
    arPath: '/ar/creation-site-web-maroc',
    enPath: '/en/creation-site-web-maroc',
    title: 'Création de site web au Maroc : vitrine, e-commerce | AssurLeadCom',
    description:
      'Création de site web au Maroc pour PME et cabinets : devis clair, livraison en 10 à 14 jours, SEO local et WhatsApp. Audit gratuit sous 48 h.',
    arTitle: 'تصميم موقع إلكتروني في المغرب: تعريفي ومتاجر | AssurLeadCom',
    arDescription:
      'إنشاء مواقع الويب في المغرب للشركات والمكاتب: تسليم خلال 10 إلى 14 يوم عمل، سيو محلي وربط واتساب. تدقيق مجاني خلال 48 ساعة عمل.',
    enTitle: 'Website Design in Morocco: Corporate & SEO | AssurLeadCom',
    enDescription:
      'Website design in Morocco for SMEs and practices: transparent quotes, 10–14 business day delivery, local SEO & WhatsApp. Free 48h audit.',
    priority: 0.95,
    changefreq: 'weekly',
    inSitemap: false,
  },
  {
    path: '/prix-creation-site-web-maroc',
    arPath: '/ar/prix-creation-site-web-maroc',
    enPath: '/en/prix-creation-site-web-maroc',
    title: 'Prix création site web Maroc : tarifs clairs | AssurLeadCom',
    description:
      'Découvrez les tarifs de création de site web au Maroc de 2 000 DH à 12 000 DH+ avec maintenance transparente. Audit gratuit sous 48 h ouvrées.',
    arTitle: 'أسعار تصميم مواقع الويب في المغرب | AssurLeadCom',
    arDescription:
      'اكتشف أسعار إنشاء المواقع في المغرب من 2 000 إلى 12 000+ درهم مع صيانة شهرية شفافة. تدقيق مجاني خلال 48 ساعة عمل.',
    enTitle: 'Website Design Pricing in Morocco | AssurLeadCom',
    enDescription:
      'Transparent website design pricing in Morocco from 2,000 MAD to 12,000 MAD+ with clear monthly maintenance. Free audit within 48h.',
    priority: 0.9,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/creation-site-vitrine-maroc',
    arPath: '/ar/creation-site-vitrine-maroc',
    enPath: '/en/creation-site-vitrine-maroc',
    title: 'Création site vitrine Maroc rapide et SEO | AssurLeadCom',
    description:
      'Création de site vitrine professionnel au Maroc livré en 10 à 14 jours ouvrés avec WhatsApp direct et structure SEO locale.',
    arTitle: 'تصميم موقع تعريفي احترافي في المغرب | AssurLeadCom',
    arDescription:
      'تصميم موقع تعريفي سريع في المغرب يُسلم خلال 10 إلى 14 يوم عمل مع ربط مباشر بواتساب وبنية سيو محلية.',
    enTitle: 'Business Website Design Morocco & Local SEO | AssurLeadCom',
    enDescription:
      'Professional business website in Morocco delivered in 10–14 business days with direct WhatsApp click-to-chat and local SEO architecture.',
    priority: 0.85,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/creation-site-ecommerce-maroc',
    arPath: '/ar/creation-site-ecommerce-maroc',
    enPath: '/en/creation-site-ecommerce-maroc',
    title: 'Création site e-commerce Maroc performant | AssurLeadCom',
    description:
      'Développement de boutique e-commerce au Maroc rapide sur mobile, paiement local, fiches SEO et commande WhatsApp.',
    arTitle: 'إنشاء متجر إلكتروني سريع في المغرب | AssurLeadCom',
    arDescription:
      'تطوير متاجر إلكترونية في المغرب سريعة على الجوال مع وسائل الدفع المحلية وصفحات سيو والطلب عبر واتساب.',
    enTitle: 'E-Commerce Website Development Morocco | AssurLeadCom',
    enDescription:
      'High-speed e-commerce store development in Morocco for mobile shoppers: local checkout, SEO product pages, and WhatsApp ordering.',
    priority: 0.85,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/referencement-seo-casablanca',
    arPath: '/ar/referencement-seo-casablanca',
    enPath: '/en/referencement-seo-casablanca',
    title: 'Référencement SEO Casablanca & Google Maps | AssurLeadCom',
    description:
      'Optimisation SEO technique et locale à Casablanca : structure sémantique, fiche Google Business Profile et suivi mensuel.',
    arTitle: 'تحسين محركات البحث سيو الدار البيضاء | AssurLeadCom',
    arDescription:
      'تحسين السيو التقني والمحلي في الدار البيضاء: بنية دلالية نظيفة، تهيئة ملف Google Business Profile ومتابعة شهرية.',
    enTitle: 'Local SEO Casablanca & Google Maps | AssurLeadCom',
    enDescription:
      'Technical and local SEO in Casablanca: semantic structure, Google Business Profile alignment, and transparent monthly reporting.',
    priority: 0.85,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/creation-site-web-rabat',
    arPath: '/ar/creation-site-web-rabat',
    enPath: '/en/creation-site-web-rabat',
    title: 'Création de site web Rabat pour cabinets & PME | AssurLeadCom',
    description:
      'Création de site web à Rabat rapide, structuré pour le SEO local et l’intégration WhatsApp. Audit gratuit sous 48 h ouvrées.',
    arTitle: 'تصميم مواقع الويب في الرباط للمكاتب والشركات | AssurLeadCom',
    arDescription:
      'إنشاء مواقع ويب سريعة في الرباط مهيكلة للسيو المحلي وربط واتساب المباشر. تدقيق مجاني خلال 48 ساعة عمل.',
    enTitle: 'Website Design in Rabat for Practices & SMEs | AssurLeadCom',
    enDescription:
      'Fast website design in Rabat built for local SEO visibility and direct WhatsApp inquiries. Free audit within 48 business hours.',
    priority: 0.8,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/creation-site-web-marrakech',
    arPath: '/ar/creation-site-web-marrakech',
    enPath: '/en/creation-site-web-marrakech',
    title: 'Création de site web Marrakech rapide & SEO | AssurLeadCom',
    description:
      'Agence création de site web à Marrakech pour hôtellerie, immobilier, santé et PME. Livraison en 10 à 14 jours ouvrés.',
    arTitle: 'تصميم مواقع الويب في مراكش سريع ومهيأ للسيو | AssurLeadCom',
    arDescription:
      'وكالة تصميم مواقع الويب في مراكش لقطاعات الضيافة والعقار والصحة والشركات. التسليم خلال 10 إلى 14 يوم عمل.',
    enTitle: 'Website Design in Marrakech: Fast & SEO | AssurLeadCom',
    enDescription:
      'Website design agency in Marrakech for hospitality, real estate, healthcare, and SMEs. Delivered in 10 to 14 business days.',
    priority: 0.8,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/creation-site-web-tanger',
    arPath: '/ar/creation-site-web-tanger',
    enPath: '/en/creation-site-web-tanger',
    title: 'Création de site web Tanger B2B & services | AssurLeadCom',
    description:
      'Conception de sites web rapides à Tanger pour entreprises B2B, logistique et services locaux avec WhatsApp intégré.',
    arTitle: 'تصميم مواقع الويب في طنجة للشركات والخدمات | AssurLeadCom',
    arDescription:
      'تصميم مواقع سريعة في طنجة لشركات B2B واللوجستيك والخدمات المحلية مع ربط واتساب المباشر.',
    enTitle: 'Website Design in Tangier for B2B & Services | AssurLeadCom',
    enDescription:
      'Fast website design in Tangier for B2B companies, logistics, and local service providers with integrated WhatsApp routing.',
    priority: 0.8,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/creation-site-web-fes',
    arPath: '/ar/creation-site-web-fes',
    enPath: '/en/creation-site-web-fes',
    title: 'Création de site web Fès professionnel & SEO | AssurLeadCom',
    description:
      'Création de site web à Fès pour cabinets, artisans et PME : vitesse mobile, SEO local et formulaire court.',
    arTitle: 'تصميم مواقع الويب في فاس باحترافية وسيو محلي | AssurLeadCom',
    arDescription:
      'إنشاء مواقع الويب في فاس للمكاتب والحرفيين والشركات: سرعة عالية على الهاتف، سيو محلي ونموذج تواصل سريع.',
    enTitle: 'Website Design in Fez: Fast Mobile & SEO | AssurLeadCom',
    enDescription:
      'Professional website design in Fez for practices, craftsmen, and SMEs: fast mobile loading, local SEO, and concise lead forms.',
    priority: 0.8,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/creation-site-web-agadir',
    arPath: '/ar/creation-site-web-agadir',
    enPath: '/en/creation-site-web-agadir',
    title: 'Création de site web Agadir tourisme & PME | AssurLeadCom',
    description:
      'Création de site internet à Agadir : présence locale Google, parcours mobile rapide et prise de contact WhatsApp.',
    arTitle: 'تصميم مواقع الويب في أكادير للسياحة والشركات | AssurLeadCom',
    arDescription:
      'إنشاء موقع إلكتروني في أكادير: حضور قوي في بحث جوجل المحلي، تصفح سريع عبر الهاتف وتواصل مباشر عبر واتساب.',
    enTitle: 'Website Design in Agadir for Tourism & SMEs | AssurLeadCom',
    enDescription:
      'Website creation in Agadir built for local Google visibility, fast mobile navigation, and instant WhatsApp client contact.',
    priority: 0.8,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/secteurs/assurance',
    arPath: '/ar/secteurs/assurance',
    enPath: '/en/secteurs/assurance',
    title: 'Site web cabinet assurance Maroc & devis | AssurLeadCom',
    description:
      'Création de site web pour courtiers et agents d’assurance au Maroc : parcours devis, WhatsApp par branche et SEO local.',
    arTitle: 'موقع لمكاتب ووسطاء التأمين في المغرب | AssurLeadCom',
    arDescription:
      'تصميم مواقع ويب لوسطاء ووكلاء التأمين في المغرب: مسار واضح لطلب عروض الأسعار، واتساب حسب الفرع وسيو محلي.',
    enTitle: 'Insurance Broker Websites in Morocco | AssurLeadCom',
    enDescription:
      'Website design for insurance brokers and agents in Morocco: dedicated quote flows, WhatsApp per coverage line, and local SEO.',
    priority: 0.8,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/secteurs/cabinet-medical',
    arPath: '/ar/secteurs/cabinet-medical',
    enPath: '/en/secteurs/cabinet-medical',
    title: 'Site web cabinet médical Casablanca & Maroc | AssurLeadCom',
    description:
      'Site web sobre et rapide pour médecins et cliniques au Maroc : prise de rendez-vous WhatsApp, appel direct et Google Maps.',
    arTitle: 'تصميم موقع عيادة طبية في المغرب | AssurLeadCom',
    arDescription:
      'موقع طبي رصين وسريع للأطباء والعيادات في المغرب: حجز المواعيد عبر واتساب، اتصال مباشر وربط بخرائط جوجل.',
    enTitle: 'Medical Practice Websites in Morocco | AssurLeadCom',
    enDescription:
      'Fast, dignified websites for doctors and clinics in Morocco: WhatsApp appointment booking, direct calls, and Google Maps.',
    priority: 0.8,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/secteurs/avocat',
    arPath: '/ar/secteurs/avocat',
    enPath: '/en/secteurs/avocat',
    title: 'Site web cabinet avocat Casablanca & Maroc | AssurLeadCom',
    description:
      'Création de site institutionnel pour cabinets d’avocats au Maroc dans le respect déontologique et SEO local.',
    arTitle: 'تصميم موقع مكتب محاماة في المغرب | AssurLeadCom',
    arDescription:
      'تصميم مواقع مؤسساتية لمكاتب المحاماة في المغرب بما يحترم أخلاقيات المهنة مع تحسين السيو المحلي حسب التخصص.',
    enTitle: 'Law Firm Website Design in Morocco | AssurLeadCom',
    enDescription:
      'Institutional websites for law firms in Morocco compliant with professional standards and structured for local practice-area SEO.',
    priority: 0.8,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/secteurs/immobilier',
    arPath: '/ar/secteurs/immobilier',
    enPath: '/en/secteurs/immobilier',
    title: 'Site web agence immobilière Casablanca Maroc | AssurLeadCom',
    description:
      'Site web pour agences immobilières et promoteurs au Maroc : recherche mobile fluide, pages quartiers et contact WhatsApp.',
    arTitle: 'تصميم موقع وكالة عقارية في المغرب | AssurLeadCom',
    arDescription:
      'موقع احترافي للوكالات العقارية والمنعشين في المغرب: بحث سلس عبر الجوال، صفحات للأحياء وتواصل فوري عبر واتساب.',
    enTitle: 'Real Estate Agency Websites in Morocco | AssurLeadCom',
    enDescription:
      'Websites for real estate agencies and developers in Morocco: smooth mobile browsing, neighborhood pages, and WhatsApp tour booking.',
    priority: 0.8,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/secteurs/restaurant',
    arPath: '/ar/secteurs/restaurant',
    enPath: '/en/secteurs/restaurant',
    title: 'Site web restaurant Casablanca & Maroc SEO | AssurLeadCom',
    description:
      'Création de site web pour restaurants au Maroc : menu mobile ultra-rapide, réservation WhatsApp et fiche Google Maps.',
    arTitle: 'تصميم موقع مطعم في المغرب سريع ومربوط بالخرائط | AssurLeadCom',
    arDescription:
      'إنشاء مواقع للمطاعم في المغرب: قائمة طعام سريعة التصفح على الهاتف، حجز مباشر عبر واتساب وتهيئة ملف خرائط جوجل.',
    enTitle: 'Restaurant Website Design in Morocco | AssurLeadCom',
    enDescription:
      'Website design for restaurants in Morocco: ultra-fast mobile menus, direct WhatsApp table booking, and Google Maps optimization.',
    priority: 0.8,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/realisations',
    arPath: '/ar/realisations',
    enPath: '/en/realisations',
    title: 'Réalisations & études de cas web Maroc | AssurLeadCom',
    description:
      'Consultez nos déploiements web et SEO local au Maroc avec suivi mesurable des demandes de devis et appels.',
    arTitle: 'الأعمال ودراسات الحالة في المغرب | AssurLeadCom',
    arDescription:
      'اطلع على مشاريعنا في تصميم المواقع والسيو المحلي في المغرب مع تتبع موثق للمكالمات وطلبات عروض الأسعار.',
    enTitle: 'Portfolio & Client Case Studies Morocco | AssurLeadCom',
    enDescription:
      'Explore our web and local SEO deployments in Morocco with measurable tracking of calls, WhatsApp messages, and quote requests.',
    priority: 0.75,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/realisations/assurances-el-omrani',
    arPath: '/ar/realisations/assurances-el-omrani',
    enPath: '/en/realisations/assurances-el-omrani',
    title: 'Étude de cas Assurances El Omrani | AssurLeadCom',
    description:
      'Présentation du dispositif web, SEO local et WhatsApp conçu pour le cabinet Assurances El Omrani à Casablanca.',
    arTitle: 'دراسة حالة مكتب التأمينات العمراني | AssurLeadCom',
    arDescription:
      'عرض المنظومة الرقمية والسيو المحلي وربط واتساب المصممة لمكتب التأمينات العمراني في الدار البيضاء.',
    enTitle: 'Assurances El Omrani Case Study | AssurLeadCom',
    enDescription:
      'Overview of the web architecture, local SEO, and WhatsApp lead flow built for Assurances El Omrani in Casablanca.',
    priority: 0.7,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/blog',
    arPath: '/ar/blog',
    enPath: '/en/blog',
    title: 'Blog SEO local & création de site web Maroc | AssurLeadCom',
    description:
      'Guides pratiques pour dirigeants au Maroc : coûts réels d’un site web, SEO local Casablanca et conversion WhatsApp.',
    arTitle: 'مدونة السيو المحلي وتصميم المواقع بالمغرب | AssurLeadCom',
    arDescription:
      'أدلة عملية لمديري الشركات في المغرب: التكلفة الحقيقية لتصميم موقع، السيو المحلي بالدار البيضاء والتحويل عبر واتساب.',
    enTitle: 'Local SEO & Web Design Blog Morocco | AssurLeadCom',
    enDescription:
      'Practical guides for business owners in Morocco: real website costs, Casablanca local SEO, and WhatsApp lead conversion.',
    priority: 0.75,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/a-propos',
    arPath: '/ar/a-propos',
    enPath: '/en/a-propos',
    title: 'À propos d’AssurLeadCom : méthode & agence Maroc',
    description:
      'Découvrez l’équipe, la méthode en 4 étapes et les engagements d’AssurLeadCom pour la création de sites web au Maroc.',
    arTitle: 'عن وكالة AssurLeadCom: المنهجية والالتزامات بالمغرب',
    arDescription:
      'تعرف على فريق AssurLeadCom، ومنهجية العمل في 4 خطوات، والتزاماتنا الواضحة في تصميم المواقع والسيو بالمغرب.',
    enTitle: 'About AssurLeadCom: Method & Agency Morocco',
    enDescription:
      'Meet the AssurLeadCom team, explore our 4-step workflow, and review our commitments for website creation across Morocco.',
    priority: 0.7,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/contact',
    arPath: '/ar/contact',
    enPath: '/en/contact',
    title: 'Contact & audit gratuit sous 48 h ouvrées | AssurLeadCom',
    description:
      'Demandez votre audit gratuit sous 48 h ouvrées ou contactez AssurLeadCom directement par WhatsApp, téléphone ou formulaire court.',
    arTitle: 'اتصل بنا وطلب تدقيق مجاني خلال 48 ساعة | AssurLeadCom',
    arDescription:
      'اطلب تدقيقك المجاني خلال 48 ساعة عمل أو تواصل مع AssurLeadCom مباشرة عبر واتساب أو الهاتف أو النموذج السريع.',
    enTitle: 'Contact & Free 48h Business Audit | AssurLeadCom',
    enDescription:
      'Request your free audit within 48 business hours or reach AssurLeadCom directly via WhatsApp, phone, or our short inquiry form.',
    priority: 0.85,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/mentions-legales',
    arPath: '/ar/mentions-legales',
    enPath: '/en/mentions-legales',
    title: 'Mentions légales | AssurLeadCom',
    description: 'Informations légales et éditeur du site AssurLeadCom au Maroc.',
    arTitle: 'الإشعارات القانونية | AssurLeadCom',
    arDescription: 'البيانات القانونية ومعلومات الناشر الرسمية الخاصة بموقع AssurLeadCom في المغرب.',
    enTitle: 'Legal Notice | AssurLeadCom',
    enDescription: 'Official legal information and publisher details for AssurLeadCom in Morocco.',
    priority: 0.3,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/confidentialite',
    arPath: '/ar/confidentialite',
    enPath: '/en/confidentialite',
    title: 'Politique de confidentialité (Loi 09-08) | AssurLeadCom',
    description:
      'Politique de protection des données personnelles d’AssurLeadCom conforme à la loi marocaine 09-08.',
    arTitle: 'سياسة الخصوصية وحماية البيانات (القانون 09-08) | AssurLeadCom',
    arDescription:
      'سياسة حماية المعطيات الشخصية لدى AssurLeadCom المطابقة لمقتضيات القانون المغربي رقم 09-08.',
    enTitle: 'Privacy Policy (Moroccan Law 09-08) | AssurLeadCom',
    enDescription:
      'AssurLeadCom personal data protection policy compliant with Moroccan Law 09-08.',
    priority: 0.3,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/cgv',
    arPath: '/ar/cgv',
    enPath: '/en/cgv',
    title: 'Conditions générales de vente | AssurLeadCom',
    description:
      'Conditions générales de prestation, délais de livraison et maintenance d’AssurLeadCom.',
    arTitle: 'الشروط العامة للبيع والخدمات | AssurLeadCom',
    arDescription:
      'الشروط العامة لتقديم الخدمات وآجال التسليم والصيانة الشهرية لدى وكالة AssurLeadCom.',
    enTitle: 'Terms & Conditions of Service | AssurLeadCom',
    enDescription:
      'General terms of service, delivery timelines, and monthly maintenance policy for AssurLeadCom.',
    priority: 0.3,
    changefreq: 'monthly',
    inSitemap: false,
  },
  {
    path: '/expertise',
    arPath: '/ar/expertise',
    enPath: '/en/expertise',
    title: 'Expertise Web, SEO & Conversion Maroc | AssurLeadCom',
    description:
      'Découvrez la pile technologique AssurLeadCom : Core Web Vitals, SEO local Maroc, WhatsApp intégré, Canvas 2D et suivi mensuel. Audit gratuit sous 48 h.',
    arTitle: 'الخبرة التقنية والسيو والتحويل بالمغرب | AssurLeadCom',
    arDescription:
      'اكتشف التقنيات المعتمدة لدى AssurLeadCom: سرعة Core Web Vitals، السيو المحلي بالمغرب، مسارات واتساب، Canvas 2D والتتبع الشهري. تدقيق مجاني خلال 48 ساعة.',
    enTitle: 'Web Engineering, SEO & Lead Tech | AssurLeadCom',
    enDescription:
      'Explore AssurLeadCom’s technical stack: Core Web Vitals speed, Morocco local SEO, WhatsApp routing, 2D Canvas, and monthly tracking. Free 48h audit.',
    priority: 0.85,
    changefreq: 'monthly',
    inSitemap: true,
  },
  {
    path: '/ar/expertise',
    arPath: '/ar/expertise',
    enPath: '/en/expertise',
    title: 'الخبرة التقنية والسيو والتحويل بالمغرب | AssurLeadCom',
    description:
      'اكتشف التقنيات المعتمدة لدى AssurLeadCom: سرعة Core Web Vitals، السيو المحلي بالمغرب، مسارات واتساب، Canvas 2D والتتبع الشهري. تدقيق مجاني خلال 48 ساعة.',
    arTitle: 'الخبرة التقنية والسيو والتحويل بالمغرب | AssurLeadCom',
    arDescription:
      'اكتشف التقنيات المعتمدة لدى AssurLeadCom: سرعة Core Web Vitals، السيو المحلي بالمغرب، مسارات واتساب، Canvas 2D والتتبع الشهري. تدقيق مجاني خلال 48 ساعة.',
    enTitle: 'Web Engineering, SEO & Lead Tech | AssurLeadCom',
    enDescription:
      'Explore AssurLeadCom’s technical stack: Core Web Vitals speed, Morocco local SEO, WhatsApp routing, 2D Canvas, and monthly tracking. Free 48h audit.',
    priority: 0.8,
    changefreq: 'monthly',
    inSitemap: true,
  },
  {
    path: '/en/expertise',
    arPath: '/ar/expertise',
    enPath: '/en/expertise',
    title: 'Web Engineering, SEO & Lead Tech | AssurLeadCom',
    description:
      'Explore AssurLeadCom’s technical stack: Core Web Vitals speed, Morocco local SEO, WhatsApp routing, 2D Canvas, and monthly tracking. Free 48h audit.',
    arTitle: 'الخبرة التقنية والسيو والتحويل بالمغرب | AssurLeadCom',
    arDescription:
      'اكتشف التقنيات المعتمدة لدى AssurLeadCom: سرعة Core Web Vitals، السيو المحلي بالمغرب، مسارات واتساب، Canvas 2D والتتبع الشهري. تدقيق مجاني خلال 48 ساعة.',
    enTitle: 'Web Engineering, SEO & Lead Tech | AssurLeadCom',
    enDescription:
      'Explore AssurLeadCom’s technical stack: Core Web Vitals speed, Morocco local SEO, WhatsApp routing, 2D Canvas, and monthly tracking. Free 48h audit.',
    priority: 0.8,
    changefreq: 'monthly',
    inSitemap: true,
  },
  {
    path: '/expertise/core-web-vitals',
    arPath: '/ar/expertise/core-web-vitals',
    enPath: '/en/expertise/core-web-vitals',
    title: 'Web Performant & Core Web Vitals Maroc | AssurLeadCom',
    description:
      'Architecture statique rapide : LCP < 2,5 s, CLS < 0,1, polices auto-hébergées et images optimisées sur mobile au Maroc. Audit gratuit sous 48 h.',
    arTitle: 'أداء الويب ومعايير Core Web Vitals | AssurLeadCom',
    arDescription:
      'بنية مواقع سريعة في المغرب: تحميل فوري على الجوال LCP < 2.5s، ثبات التصميم CLS < 0.1 وخطوط مستضافة محلياً. تدقيق مجاني خلال 48 ساعة عمل.',
    enTitle: 'High-Speed Web & Core Web Vitals | AssurLeadCom',
    enDescription:
      'Static pre-rendered architecture in Morocco: LCP < 2.5s, CLS < 0.1, self-hosted fonts, and fast mobile loading. Free audit within 48 business hours.',
    priority: 0.8,
    changefreq: 'monthly',
    inSitemap: true,
  },
  {
    path: '/ar/expertise/core-web-vitals',
    arPath: '/ar/expertise/core-web-vitals',
    enPath: '/en/expertise/core-web-vitals',
    title: 'أداء الويب ومعايير Core Web Vitals | AssurLeadCom',
    description:
      'بنية مواقع سريعة في المغرب: تحميل فوري على الجوال LCP < 2.5s، ثبات التصميم CLS < 0.1 وخطوط مستضافة محلياً. تدقيق مجاني خلال 48 ساعة عمل.',
    arTitle: 'أداء الويب ومعايير Core Web Vitals | AssurLeadCom',
    arDescription:
      'بنية مواقع سريعة في المغرب: تحميل فوري على الجوال LCP < 2.5s، ثبات التصميم CLS < 0.1 وخطوط مستضافة محلياً. تدقيق مجاني خلال 48 ساعة عمل.',
    enTitle: 'High-Speed Web & Core Web Vitals | AssurLeadCom',
    enDescription:
      'Static pre-rendered architecture in Morocco: LCP < 2.5s, CLS < 0.1, self-hosted fonts, and fast mobile loading. Free audit within 48 business hours.',
    priority: 0.75,
    changefreq: 'monthly',
    inSitemap: true,
  },
  {
    path: '/en/expertise/core-web-vitals',
    arPath: '/ar/expertise/core-web-vitals',
    enPath: '/en/expertise/core-web-vitals',
    title: 'High-Speed Web & Core Web Vitals | AssurLeadCom',
    description:
      'Static pre-rendered architecture in Morocco: LCP < 2.5s, CLS < 0.1, self-hosted fonts, and fast mobile loading. Free audit within 48 business hours.',
    arTitle: 'أداء الويب ومعايير Core Web Vitals | AssurLeadCom',
    arDescription:
      'بنية مواقع سريعة في المغرب: تحميل فوري على الجوال LCP < 2.5s، ثبات التصميم CLS < 0.1 وخطوط مستضافة محلياً. تدقيق مجاني خلال 48 ساعة عمل.',
    enTitle: 'High-Speed Web & Core Web Vitals | AssurLeadCom',
    enDescription:
      'Static pre-rendered architecture in Morocco: LCP < 2.5s, CLS < 0.1, self-hosted fonts, and fast mobile loading. Free audit within 48 business hours.',
    priority: 0.75,
    changefreq: 'monthly',
    inSitemap: true,
  },
  {
    path: '/expertise/seo-local-google-maps',
    arPath: '/ar/expertise/seo-local-google-maps',
    enPath: '/en/expertise/seo-local-google-maps',
    title: 'SEO Local & Google Maps au Maroc | AssurLeadCom',
    description:
      'Structure Schema.org, URLs propres et fiche Google Business Profile alignée — objectif : première page locale, suivi mensuel. Audit gratuit sous 48 h.',
    arTitle: 'السيو المحلي وخرائط جوجل في المغرب | AssurLeadCom',
    arDescription:
      'ترميز Schema.org، روابط نظيفة ومواءمة Google Business Profile — الهدف: الصفحة الأولى محلياً مع متابعة شهرية. تدقيق مجاني خلال 48 ساعة عمل.',
    enTitle: 'Local SEO & Google Maps Morocco | AssurLeadCom',
    enDescription:
      'Clean Schema.org markup, extensionless URLs, and Google Business Profile alignment — goal: local first page with monthly tracking. Free 48h audit.',
    priority: 0.8,
    changefreq: 'monthly',
    inSitemap: true,
  },
  {
    path: '/ar/expertise/seo-local-google-maps',
    arPath: '/ar/expertise/seo-local-google-maps',
    enPath: '/en/expertise/seo-local-google-maps',
    title: 'السيو المحلي وخرائط جوجل في المغرب | AssurLeadCom',
    description:
      'ترميز Schema.org، روابط نظيفة ومواءمة Google Business Profile — الهدف: الصفحة الأولى محلياً مع متابعة شهرية. تدقيق مجاني خلال 48 ساعة عمل.',
    arTitle: 'السيو المحلي وخرائط جوجل في المغرب | AssurLeadCom',
    arDescription:
      'ترميز Schema.org، روابط نظيفة ومواءمة Google Business Profile — الهدف: الصفحة الأولى محلياً مع متابعة شهرية. تدقيق مجاني خلال 48 ساعة عمل.',
    enTitle: 'Local SEO & Google Maps Morocco | AssurLeadCom',
    enDescription:
      'Clean Schema.org markup, extensionless URLs, and Google Business Profile alignment — goal: local first page with monthly tracking. Free 48h audit.',
    priority: 0.75,
    changefreq: 'monthly',
    inSitemap: true,
  },
  {
    path: '/en/expertise/seo-local-google-maps',
    arPath: '/ar/expertise/seo-local-google-maps',
    enPath: '/en/expertise/seo-local-google-maps',
    title: 'Local SEO & Google Maps Morocco | AssurLeadCom',
    description:
      'Clean Schema.org markup, extensionless URLs, and Google Business Profile alignment — goal: local first page with monthly tracking. Free 48h audit.',
    arTitle: 'السيو المحلي وخرائط جوجل في المغرب | AssurLeadCom',
    arDescription:
      'ترميز Schema.org، روابط نظيفة ومواءمة Google Business Profile — الهدف: الصفحة الأولى محلياً مع متابعة شهرية. تدقيق مجاني خلال 48 ساعة عمل.',
    enTitle: 'Local SEO & Google Maps Morocco | AssurLeadCom',
    enDescription:
      'Clean Schema.org markup, extensionless URLs, and Google Business Profile alignment — goal: local first page with monthly tracking. Free 48h audit.',
    priority: 0.75,
    changefreq: 'monthly',
    inSitemap: true,
  },
  {
    path: '/expertise/tunnels-whatsapp-appels',
    arPath: '/ar/expertise/tunnels-whatsapp-appels',
    enPath: '/en/expertise/tunnels-whatsapp-appels',
    title: 'Tunnels WhatsApp & Appels Directs | AssurLeadCom',
    description:
      'Boutons WhatsApp pré-remplis par service, liens d’appel directs et formulaires courts conformes Loi 09-08 pour convertir vos visiteurs au Maroc.',
    arTitle: 'مسارات واتساب والمكالمات المباشرة | AssurLeadCom',
    arDescription:
      'أزرار واتساب معبأة مسبقاً لكل خدمة، اتصال هاتفي مباشر ونماذج قصيرة مطابقة للقانون 09-08 لتحويل زوار موقعك في المغرب.',
    enTitle: 'WhatsApp & Direct Call Conversion | AssurLeadCom',
    enDescription:
      'Pre-filled WhatsApp buttons per service, direct tel: click-to-call, and short Law 09-08 compliant forms built to convert visitors across Morocco.',
    priority: 0.8,
    changefreq: 'monthly',
    inSitemap: true,
  },
  {
    path: '/ar/expertise/tunnels-whatsapp-appels',
    arPath: '/ar/expertise/tunnels-whatsapp-appels',
    enPath: '/en/expertise/tunnels-whatsapp-appels',
    title: 'مسارات واتساب والمكالمات المباشرة | AssurLeadCom',
    description:
      'أزرار واتساب معبأة مسبقاً لكل خدمة، اتصال هاتفي مباشر ونماذج قصيرة مطابقة للقانون 09-08 لتحويل زوار موقعك في المغرب.',
    arTitle: 'مسارات واتساب والمكالمات المباشرة | AssurLeadCom',
    arDescription:
      'أزرار واتساب معبأة مسبقاً لكل خدمة، اتصال هاتفي مباشر ونماذج قصيرة مطابقة للقانون 09-08 لتحويل زوار موقعك في المغرب.',
    enTitle: 'WhatsApp & Direct Call Conversion | AssurLeadCom',
    enDescription:
      'Pre-filled WhatsApp buttons per service, direct tel: click-to-call, and short Law 09-08 compliant forms built to convert visitors across Morocco.',
    priority: 0.75,
    changefreq: 'monthly',
    inSitemap: true,
  },
  {
    path: '/en/expertise/tunnels-whatsapp-appels',
    arPath: '/ar/expertise/tunnels-whatsapp-appels',
    enPath: '/en/expertise/tunnels-whatsapp-appels',
    title: 'WhatsApp & Direct Call Conversion | AssurLeadCom',
    description:
      'Pre-filled WhatsApp buttons per service, direct tel: click-to-call, and short Law 09-08 compliant forms built to convert visitors across Morocco.',
    arTitle: 'مسارات واتساب والمكالمات المباشرة | AssurLeadCom',
    arDescription:
      'أزرار واتساب معبأة مسبقاً لكل خدمة، اتصال هاتفي مباشر ونماذج قصيرة مطابقة للقانون 09-08 لتحويل زوار موقعك في المغرب.',
    enTitle: 'WhatsApp & Direct Call Conversion | AssurLeadCom',
    enDescription:
      'Pre-filled WhatsApp buttons per service, direct tel: click-to-call, and short Law 09-08 compliant forms built to convert visitors across Morocco.',
    priority: 0.75,
    changefreq: 'monthly',
    inSitemap: true,
  },
  {
    path: '/expertise/design-conceptuel-canvas-2d',
    arPath: '/ar/expertise/design-conceptuel-canvas-2d',
    enPath: '/en/expertise/design-conceptuel-canvas-2d',
    title: 'Design Conceptuel & Canvas 2D Léger | AssurLeadCom',
    description:
      'Identité visuelle sombre, motifs Zellige et sphères d’obsidienne en Canvas 2D léger, fluides sur mobile sans préchargeur ni WebGL lourd.',
    arTitle: 'التصميم المفاهيمي و Canvas 2D الخفيف | AssurLeadCom',
    arDescription:
      'هوية بصرية داكنة وزخارف زليج تفاعلية وكرات الأوبسيديان بتقنية Canvas 2D الخفيفة والانسيابية على الجوال دون WebGL ثقيل.',
    enTitle: 'Conceptual UI & Lightweight 2D Canvas | AssurLeadCom',
    enDescription:
      'Dark obsidian identity, Zellige lattices, and interactive wave spheres built in lightweight 2D Canvas — smooth on mobile without heavy WebGL.',
    priority: 0.8,
    changefreq: 'monthly',
    inSitemap: true,
  },
  {
    path: '/ar/expertise/design-conceptuel-canvas-2d',
    arPath: '/ar/expertise/design-conceptuel-canvas-2d',
    enPath: '/en/expertise/design-conceptuel-canvas-2d',
    title: 'التصميم المفاهيمي و Canvas 2D الخفيف | AssurLeadCom',
    description:
      'هوية بصرية داكنة وزخارف زليج تفاعلية وكرات الأوبسيديان بتقنية Canvas 2D الخفيفة والانسيابية على الجوال دون WebGL ثقيل.',
    arTitle: 'التصميم المفاهيمي و Canvas 2D الخفيف | AssurLeadCom',
    arDescription:
      'هوية بصرية داكنة وزخارف زليج تفاعلية وكرات الأوبسيديان بتقنية Canvas 2D الخفيفة والانسيابية على الجوال دون WebGL ثقيل.',
    enTitle: 'Conceptual UI & Lightweight 2D Canvas | AssurLeadCom',
    enDescription:
      'Dark obsidian identity, Zellige lattices, and interactive wave spheres built in lightweight 2D Canvas — smooth on mobile without heavy WebGL.',
    priority: 0.75,
    changefreq: 'monthly',
    inSitemap: true,
  },
  {
    path: '/en/expertise/design-conceptuel-canvas-2d',
    arPath: '/ar/expertise/design-conceptuel-canvas-2d',
    enPath: '/en/expertise/design-conceptuel-canvas-2d',
    title: 'Conceptual UI & Lightweight 2D Canvas | AssurLeadCom',
    enDescription:
      'Dark obsidian identity, Zellige lattices, and interactive wave spheres built in lightweight 2D Canvas — smooth on mobile without heavy WebGL.',
    description:
      'Dark obsidian identity, Zellige lattices, and interactive wave spheres built in lightweight 2D Canvas — smooth on mobile without heavy WebGL.',
    arTitle: 'التصميم المفاهيمي و Canvas 2D الخفيف | AssurLeadCom',
    arDescription:
      'هوية بصرية داكنة وزخارف زليج تفاعلية وكرات الأوبسيديان بتقنية Canvas 2D الخفيفة والانسيابية على الجوال دون WebGL ثقيل.',
    enTitle: 'Conceptual UI & Lightweight 2D Canvas | AssurLeadCom',
    priority: 0.75,
    changefreq: 'monthly',
    inSitemap: true,
  },
  {
    path: '/expertise/accessibilite-multilingue',
    arPath: '/ar/expertise/accessibilite-multilingue',
    enPath: '/en/expertise/accessibilite-multilingue',
    title: 'Accessibilité AA & SEO Multilingue URL | AssurLeadCom',
    description:
      'Contrastes AA lisibles, navigation clavier complète et URLs séparées en français, arabe RTL (/ar) et anglais (/en) avec balises hreflang exactes.',
    arTitle: 'سهولة الوصول AA وتعدد اللغات بالروابط | AssurLeadCom',
    arDescription:
      'تباين لوني AA، تنقل كامل بلوحة المفاتيح وروابط مستقلة بالعربية RTL (/ar) والفرنسية والإنجليزية مع وسوم hreflang دقيقة.',
    enTitle: 'AA Accessibility & Multilingual URLs | AssurLeadCom',
    enDescription:
      'WCAG AA contrast, full keyboard support, and dedicated SEO URLs in French, Arabic RTL (/ar), and English (/en) with strict hreflang alternates.',
    priority: 0.8,
    changefreq: 'monthly',
    inSitemap: true,
  },
  {
    path: '/ar/expertise/accessibilite-multilingue',
    arPath: '/ar/expertise/accessibilite-multilingue',
    enPath: '/en/expertise/accessibilite-multilingue',
    title: 'سهولة الوصول AA وتعدد اللغات بالروابط | AssurLeadCom',
    description:
      'تباين لوني AA، تنقل كامل بلوحة المفاتيح وروابط مستقلة بالعربية RTL (/ar) والفرنسية والإنجليزية مع وسوم hreflang دقيقة.',
    arTitle: 'سهولة الوصول AA وتعدد اللغات بالروابط | AssurLeadCom',
    arDescription:
      'تباين لوني AA، تنقل كامل بلوحة المفاتيح وروابط مستقلة بالعربية RTL (/ar) والفرنسية والإنجليزية مع وسوم hreflang دقيقة.',
    enTitle: 'AA Accessibility & Multilingual URLs | AssurLeadCom',
    enDescription:
      'WCAG AA contrast, full keyboard support, and dedicated SEO URLs in French, Arabic RTL (/ar), and English (/en) with strict hreflang alternates.',
    priority: 0.75,
    changefreq: 'monthly',
    inSitemap: true,
  },
  {
    path: '/en/expertise/accessibilite-multilingue',
    arPath: '/ar/expertise/accessibilite-multilingue',
    enPath: '/en/expertise/accessibilite-multilingue',
    title: 'AA Accessibility & Multilingual URLs | AssurLeadCom',
    description:
      'WCAG AA contrast, full keyboard support, and dedicated SEO URLs in French, Arabic RTL (/ar), and English (/en) with strict hreflang alternates.',
    arTitle: 'سهولة الوصول AA وتعدد اللغات بالروابط | AssurLeadCom',
    arDescription:
      'تباين لوني AA، تنقل كامل بلوحة المفاتيح وروابط مستقلة بالعربية RTL (/ar) والفرنسية والإنجليزية مع وسوم hreflang دقيقة.',
    enTitle: 'AA Accessibility & Multilingual URLs | AssurLeadCom',
    enDescription:
      'WCAG AA contrast, full keyboard support, and dedicated SEO URLs in French, Arabic RTL (/ar), and English (/en) with strict hreflang alternates.',
    priority: 0.75,
    changefreq: 'monthly',
    inSitemap: true,
  },
  {
    path: '/expertise/tracking-pilotage-continu',
    arPath: '/ar/expertise/tracking-pilotage-continu',
    enPath: '/en/expertise/tracking-pilotage-continu',
    title: 'Tracking GA4 & Pilotage Mensuel | AssurLeadCom',
    description:
      'Mesure transparente des clics WhatsApp, appels téléphoniques et formulaires sous consentement Loi 09-08, avec suivi mensuel clair.',
    arTitle: 'تتبع GA4 والقيادة الشهرية للنتائج | AssurLeadCom',
    arDescription:
      'قياس شفاف لنقرات واتساب والمكالمات الهاتفية وإرسال النماذج وفق موافقة القانون 09-08 مع تقارير ومتابعة شهرية واضحة.',
    enTitle: 'GA4 Tracking & Monthly Optimization | AssurLeadCom',
    enDescription:
      'Transparent measurement of WhatsApp clicks, phone calls, and form leads under Law 09-08 consent, paired with clear monthly performance reporting.',
    priority: 0.8,
    changefreq: 'monthly',
    inSitemap: true,
  },
  {
    path: '/ar/expertise/tracking-pilotage-continu',
    arPath: '/ar/expertise/tracking-pilotage-continu',
    enPath: '/en/expertise/tracking-pilotage-continu',
    title: 'تتبع GA4 والقيادة الشهرية للنتائج | AssurLeadCom',
    description:
      'قياس شفاف لنقرات واتساب والمكالمات الهاتفية وإرسال النماذج وفق موافقة القانون 09-08 مع تقارير ومتابعة شهرية واضحة.',
    arTitle: 'تتبع GA4 والقيادة الشهرية للنتائج | AssurLeadCom',
    arDescription:
      'قياس شفاف لنقرات واتساب والمكالمات الهاتفية وإرسال النماذج وفق موافقة القانون 09-08 مع تقارير ومتابعة شهرية واضحة.',
    enTitle: 'GA4 Tracking & Monthly Optimization | AssurLeadCom',
    enDescription:
      'Transparent measurement of WhatsApp clicks, phone calls, and form leads under Law 09-08 consent, paired with clear monthly performance reporting.',
    priority: 0.75,
    changefreq: 'monthly',
    inSitemap: true,
  },
  {
    path: '/en/expertise/tracking-pilotage-continu',
    arPath: '/ar/expertise/tracking-pilotage-continu',
    enPath: '/en/expertise/tracking-pilotage-continu',
    title: 'GA4 Tracking & Monthly Optimization | AssurLeadCom',
    description:
      'Transparent measurement of WhatsApp clicks, phone calls, and form leads under Law 09-08 consent, paired with clear monthly performance reporting.',
    arTitle: 'تتبع GA4 والقيادة الشهرية للنتائج | AssurLeadCom',
    arDescription:
      'قياس شفاف لنقرات واتساب والمكالمات الهاتفية وإرسال النماذج وفق موافقة القانون 09-08 مع تقارير ومتابعة شهرية واضحة.',
    enTitle: 'GA4 Tracking & Monthly Optimization | AssurLeadCom',
    enDescription:
      'Transparent measurement of WhatsApp clicks, phone calls, and form leads under Law 09-08 consent, paired with clear monthly performance reporting.',
    priority: 0.75,
    changefreq: 'monthly',
    inSitemap: true,
  },
];

export const HEADER_NAV_LINKS: ReadonlyArray<{
  to: string;
  labels: Record<Locale, string>;
}> = [
  {
    to: '/expertise',
    labels: {
      fr: 'Expertise',
      ar: 'الخبرة',
      en: 'Expertise',
    },
  },
  {
    to: '/creation-site-web-maroc',
    labels: {
      fr: 'Création site web Maroc',
      ar: 'تصميم موقع المغرب',
      en: 'Morocco Web Design',
    },
  },
  {
    to: '/prix-creation-site-web-maroc',
    labels: {
      fr: 'Tarifs',
      ar: 'الأسعار',
      en: 'Pricing',
    },
  },
  {
    to: '/realisations',
    labels: {
      fr: 'Réalisations',
      ar: 'الأعمال',
      en: 'Case Studies',
    },
  },
  {
    to: '/contact',
    labels: {
      fr: 'Contact',
      ar: 'اتصل بنا',
      en: 'Contact',
    },
  },
];

export const CITY_FOOTER_LINKS: ReadonlyArray<{
  to: string;
  labels: Record<Locale, string>;
}> = [
  {
    to: '/creation-site-web-casablanca',
    labels: {
      fr: 'Création site web Casablanca',
      ar: 'تصميم موقع الدار البيضاء',
      en: 'Website design Casablanca',
    },
  },
  {
    to: '/creation-site-web-rabat',
    labels: {
      fr: 'Création site web Rabat',
      ar: 'تصميم موقع الرباط',
      en: 'Website design Rabat',
    },
  },
  {
    to: '/creation-site-web-marrakech',
    labels: {
      fr: 'Création site web Marrakech',
      ar: 'تصميم موقع مراكش',
      en: 'Website design Marrakech',
    },
  },
  {
    to: '/creation-site-web-tanger',
    labels: {
      fr: 'Création site web Tanger',
      ar: 'تصميم موقع طنجة',
      en: 'Website design Tangier',
    },
  },
  {
    to: '/creation-site-web-fes',
    labels: {
      fr: 'Création site web Fès',
      ar: 'تصميم موقع فاس',
      en: 'Website design Fez',
    },
  },
  {
    to: '/creation-site-web-agadir',
    labels: {
      fr: 'Création site web Agadir',
      ar: 'تصميم موقع أكادير',
      en: 'Website design Agadir',
    },
  },
];

export function getRouteMetaLocalized(meta: RouteMetaEntry, locale: Locale) {
  if (locale === 'ar') {
    return {
      title: meta.arTitle,
      description: meta.arDescription,
      path: meta.arPath,
    };
  }
  if (locale === 'en') {
    return {
      title: meta.enTitle,
      description: meta.enDescription,
      path: meta.enPath,
    };
  }
  return {
    title: meta.title,
    description: meta.description,
    path: meta.path,
  };
}
