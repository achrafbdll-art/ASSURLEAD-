import type { Locale } from '../config/site';
import type {
  Expertise3DDomainKey,
  Expertise3DSpecialtyKey,
} from '../components/common/Expertise3DIcon';

export interface ExpertiseSpecialtyItem {
  id: Expertise3DSpecialtyKey;
  title: string;
  explanation: string;
  deliverable: string;
}

export interface ExpertiseDomain {
  id: Expertise3DDomainKey;
  num: string;
  title: string;
  kicker: string;
  summary: string;
  items: ReadonlyArray<ExpertiseSpecialtyItem>;
}

export interface ExpertiseCatalogCopy {
  sectionKicker: string;
  sectionTitlePart1: string;
  sectionTitleHighlight: string;
  sectionSubtitle: string;
  allTabLabel: string;
  specialtyCountWord: string;
  requestDomainCta: string;
  requestSpecialtyCta: string;
  stackSectionKicker: string;
  stackSectionTitle: string;
  stackSectionSubtitle: string;
  domains: ReadonlyArray<ExpertiseDomain>;
}

export const EXPERTISE_CATALOG: Record<Locale, ExpertiseCatalogCopy> = {
  fr: {
    sectionKicker: 'CATALOGUE COMPLET DES EXPERTISES',
    sectionTitlePart1: '6 pôles métiers & 26 spécialités',
    sectionTitleHighlight: 'expliquées sans jargon',
    sectionSubtitle:
      'Chaque spécialité répond à un objectif opérationnel clair au Maroc : attirer des prospects qualifiés, digitaliser vos processus internes, sécuriser votre infrastructure et renforcer la crédibilité de votre marque.',
    allTabLabel: 'Toutes les expertises',
    specialtyCountWord: 'spécialités',
    requestDomainCta: 'Demander un audit sur ce pôle',
    requestSpecialtyCta: 'Demander un devis / audit',
    stackSectionKicker: 'SOCLE TECHNIQUE GARANTI',
    stackSectionTitle: '6 fondations techniques intégrées à nos déploiements',
    stackSectionSubtitle:
      'Consultez les fiches d’ingénierie détaillées qui assurent la rapidité, la conformité et le référencement durable de vos plateformes.',
    domains: [
      {
        id: 'web',
        num: '01',
        title: 'Création de site web',
        kicker: 'PÔLE 01 · ARCHITECTURE WEB & CONVERSION',
        summary:
          'Des plateformes rapides, lisibles sur smartphone et orientées prise de contact (appels, WhatsApp et devis) — du site vitrine ciblé à l’application métier Laravel ou portail multilingue.',
        items: [
          {
            id: 'site-vitrine',
            title: 'Site vitrine',
            explanation:
              'Présentation structurée de votre activité, de vos services et de votre zone d’intervention au Maroc, avec boutons d’appel direct, WhatsApp pré-rempli et formulaire court optimisé pour la prise de rendez-vous.',
            deliverable: 'Livré en 10 à 14 jours ouvrés · Mobile-first & SEO local',
          },
          {
            id: 'site-ecommerce',
            title: 'Site e-commerce',
            explanation:
              'Boutique en ligne rapide avec fiches produits détaillées, gestion des stocks, commandes via panier ou WhatsApp, et intégration des paiements par carte CMI, paiement à la livraison (COD) et suivi des expéditions.',
            deliverable: 'Catalogue optimisé · Tunnel d’achat fluide & CMI / COD',
          },
          {
            id: 'refonte-site',
            title: 'Refonte de site web',
            explanation:
              'Modernisation complète d’un site lent, daté ou peu rentable : refonte ergonomique, amélioration des temps de chargement Core Web Vitals, redirections 301 propres et tunnels de conversion clairs sans perdre votre historique Google.',
            deliverable: 'Audit préalable · Redirections 301 & zéro perte SEO',
          },
          {
            id: 'laravel-app',
            title: 'Application web Laravel',
            explanation:
              'Développement d’applications web sur mesure sur framework PHP Laravel : portails clients, extranets courtiers ou partenaires, gestion de dossiers et workflows métier sécurisés avec architecture propre et évolutive.',
            deliverable: 'Code maintenable · API sécurisées & rôles utilisateurs',
          },
          {
            id: 'wordpress-site',
            title: 'Site WordPress',
            explanation:
              'Déploiement WordPress léger et sécurisé sans surcharge de plugins lourds, permettant à vos équipes de publier facilement actualités, fiches services et articles tout en conservant un affichage rapide et propre.',
            deliverable: 'Administration autonome · Thème allégé & sécurisé',
          },
          {
            id: 'multilingue-site',
            title: 'Site multilingue (FR/EN/AR)',
            explanation:
              'Architecture à URLs dédiées (/ , /en , /ar) avec vrai sens de lecture arabe droite-à-gauche (RTL), typographie adaptée (Inter & Cairo) et balisage hreflang complet pour capter vos clients francophones, arabophones et anglophones sur Google.',
            deliverable: 'URLs séparées · RTL natif & hreflang réciproques',
          },
        ],
      },
      {
        id: 'marketing',
        num: '02',
        title: 'Marketing digital & Ads',
        kicker: 'PÔLE 02 · ACQUISITION & VISIBILITÉ RENTABLE',
        summary:
          'Des leviers d’acquisition complémentaires entre recherche intentionniste, ciblage social B2B/B2C et référencement naturel durable pour générer des demandes mesurables.',
        items: [
          {
            id: 'google-ads',
            title: 'Google Ads (SEA)',
            explanation:
              'Campagnes Search et Performance Max ciblées sur vos requêtes rentables par ville au Maroc, reliées à des pages d’atterrissage dédiées et au suivi exact des appels, clics WhatsApp et formulaires envoyés.',
            deliverable: 'Ciblage intentionniste · Suivi coût par prospect réel',
          },
          {
            id: 'meta-ads',
            title: 'Facebook & Instagram Ads',
            explanation:
              'Campagnes visuelles et formulaires instantanés Meta ciblant par zone géographique, centres d’intérêt et profils clients au Maroc pour alimenter votre équipe commerciale en leads qualifiés.',
            deliverable: 'Créations ciblées · Formulaires natifs & retargeting',
          },
          {
            id: 'linkedin-tiktok-ads',
            title: 'LinkedIn & TikTok Ads',
            explanation:
              'Acquisition B2B ciblant décideurs, DRH et dirigeants sur LinkedIn, combinée à des formats vidéo courts à fort impact sur TikTok pour toucher de nouveaux segments grand public ou jeunes actifs.',
            deliverable: 'Ciblage décideurs B2B · Formats vidéo verticaux',
          },
          {
            id: 'seo-naturel',
            title: 'Référencement naturel (SEO)',
            explanation:
              'Optimisation technique, rédaction structurée de pages services et locales, maillage interne et fiche Google Business Profile pour progresser durablement en première page sans dépendre uniquement de la publicité.',
            deliverable: 'Audit SEO · Données structurées & suivi mensuel',
          },
          {
            id: 'conseil-strategie',
            title: 'Conseil en stratégie digitale',
            explanation:
              'Feuille de route priorisée sur 3 à 12 mois : positionnement de l’offre, répartition réaliste des budgets entre SEO, Ads et contenu, et choix des outils selon votre cycle de vente.',
            deliverable: 'Plan d’action chiffré · Priorisation ROI & canaux',
          },
        ],
      },
      {
        id: 'mobile',
        num: '03',
        title: 'Applications mobiles',
        kicker: 'PÔLE 03 · MOBILITÉ IOS & ANDROID',
        summary:
          'Des applications mobiles rapides et fluides pour accompagner vos clients, vos participants d’événements ou vos équipes terrain sur iOS et Android depuis une base de code maîtrisée.',
        items: [
          {
            id: 'flutter-app',
            title: 'Application Flutter iOS & Android',
            explanation:
              'Développement multiplateforme sous Flutter offrant une expérience fluide et native sur iPhone et Android avec une seule base de code maintenue, réduisant les délais et les coûts d’évolution.',
            deliverable: 'Double publication App Store & Google Play · Base unique',
          },
          {
            id: 'evenement-congres',
            title: 'Application événementielle & congrès',
            explanation:
              'Compagnon mobile pour salons, séminaires et congrès au Maroc : programme interactif, badges QR Code, notifications push en temps réel, mise en réseau des participants et espace intervenants.',
            deliverable: 'Check-in QR Code · Agenda live & notifications push',
          },
          {
            id: 'livraison-logistique',
            title: 'Application de livraison & logistique',
            explanation:
              'Outil terrain dédié aux livreurs, transporteurs et gestionnaires de flotte : tournées géolocalisées, scan de colis, preuve de livraison électronique (photo/signature) et suivi client en temps réel.',
            deliverable: 'Suivi GPS · Preuve de livraison & tableau dispatch',
          },
        ],
      },
      {
        id: 'crm',
        num: '04',
        title: 'CRM & Solutions métiers',
        kicker: 'PÔLE 04 · PRODUCTIVITÉ & AUTOMATISATION',
        summary:
          'Centralisez vos prospects, automatisez les tâches répétitives et transformez vos données commerciales en décisions concrètes grâce à des outils adaptés à vos règles métier.',
        items: [
          {
            id: 'crm-sur-mesure',
            title: 'CRM sur-mesure',
            explanation:
              'Pipelines de vente, fiches clients, historique des appels/WhatsApp, échéanciers de renouvellement (assurance, services B2B) et relances automatiques construits exactement autour de votre façon de travailler.',
            deliverable: 'Pipeline commercial clair · Zéro perte de leads',
          },
          {
            id: 'logiciel-facturation',
            title: 'Logiciel de facturation',
            explanation:
              'Gestion des devis, bons de commande, factures conformes à la réglementation fiscale marocaine (ICE, IF, TVA), avoirs, suivi des règlements et relances automatisées des impayés.',
            deliverable: 'Devis → Factures PDF · Mentions légales Maroc & relances',
          },
          {
            id: 'automatisation-ia',
            title: 'Automatisation & IA',
            explanation:
              'Connexion intelligente de vos formulaires, WhatsApp, e-mails et CRM pour qualifier instantanément les demandes, synthétiser les échanges, générer des brouillons de propositions et éliminer la double saisie.',
            deliverable: 'Workflows connectés · Gain de temps quotidien',
          },
          {
            id: 'data-bi',
            title: 'Data & Business Intelligence',
            explanation:
              'Tableaux de bord décisionnels unifiant ventes, marge, coût d’acquisition et performance par agence ou commercial afin de piloter votre croissance sur des chiffres fiables et actualisés.',
            deliverable: 'Tableaux de bord KPI · Consolidation multi-sources',
          },
        ],
      },
      {
        id: 'cloud',
        num: '05',
        title: 'Hébergement & Infogérance',
        kicker: 'PÔLE 05 · INFRASTRUCTURE & SÉCURITÉ',
        summary:
          'Disponibilité continue, rapidité serveur, noms de domaine .ma et protection rigoureuse de vos données clients selon les exigences de la loi marocaine 09-08.',
        items: [
          {
            id: 'hebergement-cloud',
            title: 'Hébergement web & Cloud',
            explanation:
              'Serveurs NVMe rapides, certificats SSL/HTTPS renouvelés automatiquement, mise en cache avancée et dimensionnement élastique pour absorber les pics de trafic publicitaire sans ralentissement.',
            deliverable: 'SSL/HTTPS actif · Haute disponibilité & vitesse serveur',
          },
          {
            id: 'domaines-ma',
            title: 'Noms de domaine .ma',
            explanation:
              'Enregistrement, renouvellement, configuration DNS (SPF, DKIM, DMARC) et protection de vos noms de domaine nationaux .ma et .com à votre propre nom légal pour préserver votre actif numérique.',
            deliverable: 'Propriété 100 % client · DNS optimisés & sécurisés',
          },
          {
            id: 'messagerie-pro',
            title: 'Messagerie professionnelle',
            explanation:
              'Déploiement d’adresses e-mail à votre nom de domaine (contact@votreentreprise.ma) avec délivrabilité renforcée anti-spam, synchronisation multi-appareils et migration propre sans perte d’archives.',
            deliverable: 'Adresses @domaine.ma · Anti-spam & synchronisation',
          },
          {
            id: 'maintenance-web',
            title: 'Maintenance de site web',
            explanation:
              'Surveillance continue, sauvegardes automatisées externalisées, mises à jour de sécurité et correctifs techniques réguliers pour garder votre site rapide, stable et protégé toute l’année.',
            deliverable: 'Sauvegardes planifiées · Monitoring & mises à jour',
          },
          {
            id: 'securite-0908',
            title: 'Sécurité & Conformité 09-08',
            explanation:
              'Durcissement applicatif contre les intrusions, gestion transparente du consentement cookies/formulaires et alignement avec les obligations de la CNDP (Loi 09-08) sur la protection des données personnelles au Maroc.',
            deliverable: 'Audit sécurité · Mentions & consentements Loi 09-08',
          },
        ],
      },
      {
        id: 'design',
        num: '06',
        title: 'Design & Vidéo',
        kicker: 'PÔLE 06 · IMAGE DE MARQUE & EXPÉRIENCE',
        summary:
          'Une identité visuelle distinctive, des interfaces pensées pour la lisibilité mobile et des contenus vidéo dynamiques qui inspirent confiance dès la première seconde.',
        items: [
          {
            id: 'identite-visuelle',
            title: 'Identité visuelle',
            explanation:
              'Création ou refonte de votre logo, palette chromatique, typographie et charte graphique complète (cartes de visite, plaquettes, signatures e-mail et habillage réseaux sociaux) pour une image cohérente et mémorable.',
            deliverable: 'Logo vectoriel · Charte graphique & supports print/web',
          },
          {
            id: 'ui-ux-design',
            title: 'UI/UX design',
            explanation:
              'Conception centrée utilisateur de vos parcours web et mobiles : arborescence claire, hiérarchie visuelle lisible, accessibilité contrastée AA et maquettes interactives testées avant développement.',
            deliverable: 'Parcours optimisés · Maquettes interactives desktop/mobile',
          },
          {
            id: 'video-motion',
            title: 'Vidéo & motion design',
            explanation:
              'Réalisation de vidéos explicatives animées, capsules publicitaires verticales pour Ads/réseaux sociaux et animations d’interface pour présenter clairement vos offres complexes en moins de 60 secondes.',
            deliverable: 'Spots publicitaires · Motion explicatif multi-formats',
          },
        ],
      },
    ],
  },

  ar: {
    sectionKicker: 'الدليل الكامل للتخصصات',
    sectionTitlePart1: '6 أقطاب رقمية و 26 تخصصاً',
    sectionTitleHighlight: 'بشرح واضح ومباشر',
    sectionSubtitle:
      'كل تخصص يستجيب لهدف عملي محدد في السوق المغربي: استقطاب عملاء محتملين، رقمنة العمليات الداخلية، تأمين البنية التحتية، وتعزيز صورة علامتك التجارية.',
    allTabLabel: 'جميع التخصصات',
    specialtyCountWord: 'تخصصات',
    requestDomainCta: 'طلب تدقيق لهذا القطب',
    requestSpecialtyCta: 'طلب عرض سعر / تدقيق',
    stackSectionKicker: 'البنية الهندسية المضمونة',
    stackSectionTitle: '6 ركائز تقنية مدمجة في مشاريعنا',
    stackSectionSubtitle:
      'اطلع على البطاقات التقنية التفصيلية التي تضمن السرعة، الامتثال القانوني، وتصدر نتائج البحث المحلية.',
    domains: [
      {
        id: 'web',
        num: '01',
        title: 'تصميم وتطوير المواقع الإلكترونية',
        kicker: 'القطب 01 · الهندسة الرقمية والتحويل',
        summary:
          'منصات ويب سريعة ومتجاوبة مع الهاتف، مصممة لتحويل الزوار إلى مكالمات ورسائل واتساب وطلبات عروض أسعار، من المواقع التعريفية إلى تطبيقات لارافيل والمنصات متعددة اللغات.',
        items: [
          {
            id: 'site-vitrine',
            title: 'موقع تعريفي (Site vitrine)',
            explanation:
              'عرض احترافي ومنظم لنشاطك وخدماتك ومناطق عملك بالمغرب، مع أزرار اتصال مباشر، ورسائل واتساب معبأة مسبقاً، ونموذج قصير لحجز المواعيد وطلب عروض الأسعار.',
            deliverable: 'تسليم خلال 10 إلى 14 يوم عمل · متوافق مع الهاتف والسيو المحلي',
          },
          {
            id: 'site-ecommerce',
            title: 'متجر إلكتروني (E-commerce)',
            explanation:
              'متجر سريع بصفحات منتجات واضحة، إدارة المخزون، الطلب عبر السلة أو واتساب، ودمج بوابات الدفع الإلكتروني CMI أو الدفع عند الاستلام مع تتبع الشحنات.',
            deliverable: 'مسار شراء سلس · دفع إلكتروني CMI والدفع عند الاستلام',
          },
          {
            id: 'refonte-site',
            title: 'إعادة تصميم موقع ويب',
            explanation:
              'تحديث شامل لموقع بطيء أو قديم: تحسين واجهة الاستخدام، تسريع مؤشرات Core Web Vitals، وإعداد تحويلات 301 سليمة للحفاظ على ترتيبك في جوجل مع رفع نسبة التحويل.',
            deliverable: 'تدقيق شامل · تحويلات 301 دون خسارة السيو',
          },
          {
            id: 'laravel-app',
            title: 'تطبيق ويب Laravel',
            explanation:
              'تطوير تطبيقات ويب مخصصة باستعمال إطار عمل Laravel: بوابات عملاء، منصات وسطاء وشركاء، إدارة الملفات، ومسارات عمل مؤمنة وقابلة للتوسع مستقبلاً.',
            deliverable: 'كود نظيف وقابل للتطوير · صلاحيات وواجهات برمجة مؤمنة',
          },
          {
            id: 'wordpress-site',
            title: 'موقع WordPress',
            explanation:
              'بناء موقع ووردبريس خفيف ومؤمن دون إضافات ثقيلة، يتيح لفريقك تحديث الخدمات ونشر المقالات بسهولة مع الحفاظ على سرعة التصفح.',
            deliverable: 'لوحة تحكم سهلة · قالب خفيف ومحسن للأداء',
          },
          {
            id: 'multilingue-site',
            title: 'موقع متعدد اللغات (FR/EN/AR)',
            explanation:
              'بنية بروابط مستقلة لكل لغة (/ و /en و /ar) مع دعم حقيقي لاتجاه اليمين إلى اليسار (RTL) وخط Cairo العربي ووسوم hreflang لضمان أرشفة كل لغة في جوجل.',
            deliverable: 'روابط مستقلة · دعم RTL كامل ووسوم hreflang',
          },
        ],
      },
      {
        id: 'marketing',
        num: '02',
        title: 'التسويق الرقمي والإعلانات',
        kicker: 'القطب 02 · الاستقطاب والظهور المربح',
        summary:
          'مزيج متكامل من إعلانات البحث المستهدفة، وحملات الشبكات الاجتماعية، والسيو الطبيعي لجلب طلبات عملاء حقيقية وقابلة للقياس.',
        items: [
          {
            id: 'google-ads',
            title: 'إعلانات جوجل (Google Ads / SEA)',
            explanation:
              'حملات بحث موجهة بدقة للكلمات الأكثر طلباً في مدينتك، مرتبطة بصفحات هبوط مخصصة وتتبع دقيق للمكالمات ونقرات واتساب ونماذج التواصل.',
            deliverable: 'استهداف نية الشراء · قياس تكلفة كل عميل محتمل',
          },
          {
            id: 'meta-ads',
            title: 'إعلانات فيسبوك وإنستغرام (Meta Ads)',
            explanation:
              'حملات بصرية ونماذج فورية تستهدف العملاء حسب الموقع الجغرافي والاهتمامات في المغرب لتزويد فريق المبيعات بطلبات مستمرة.',
            deliverable: 'تصاميم إعلانية · نماذج جمع بيانات وإعادة استهداف',
          },
          {
            id: 'linkedin-tiktok-ads',
            title: 'إعلانات لينكدإن وتيك توك',
            explanation:
              'استقطاب صناع القرار والمديرين للشركات B2B عبر LinkedIn، إلى جانب فيديوهات قصيرة عالية الانتشار على TikTok للوصول إلى شرائح أوسع.',
            deliverable: 'استهداف الشركات B2B · محتوى فيديو عمودي مؤثر',
          },
          {
            id: 'seo-naturel',
            title: 'تحسين محركات البحث (SEO)',
            explanation:
              'تحسين تقني، كتابة صفحات خدمات ومدن مهيكلة، ربط داخلي، وتقوية ملف Google Business Profile لتحقيق ظهور مستدام في الصفحة الأولى.',
            deliverable: 'تدقيق تقني · بيانات مهيكلة ومتابعة شهرية',
          },
          {
            id: 'conseil-strategie',
            title: 'استشارات الاستراتيجية الرقمية',
            explanation:
              'خطة عمل واضحة على مدى 3 إلى 12 شهراً تشمل تموضع العرض، توزيع الميزانية بذكاء بين السيو والإعلانات، واختيار الأدوات الأنسب لدورة مبيعاتك.',
            deliverable: 'خارطة طريق عملية · ترتيب الأولويات حسب العائد',
          },
        ],
      },
      {
        id: 'mobile',
        num: '03',
        title: 'تطبيقات الهواتف الذكية',
        kicker: 'القطب 03 · تطبيقات iOS و Android',
        summary:
          'تطبيقات جوال سريعة وعملية لخدمة عملائك، أو إدارة فعالياتك ومؤتمراتك، أو تتبع فرق التوصيل واللوجستيك في الميدان.',
        items: [
          {
            id: 'flutter-app',
            title: 'تطبيق Flutter لنظامي iOS و Android',
            explanation:
              'تطوير متعدد المنصات عبر تقنية Flutter بأداء سلس وتجربة قريبة من التطبيقات الأصلية على الآيفون والأندرويد انطلاقاً من قاعدة كود واحدة.',
            deliverable: 'نشر على App Store و Google Play · كود موحد',
          },
          {
            id: 'evenement-congres',
            title: 'تطبيقات الفعاليات والمؤتمرات',
            explanation:
              'رفيق رقمي للمعارض والملتقيات بالمغرب: برنامج الجلسات التفاعلي، تذاكر وشارات QR Code، إشعارات فورية، وتسهيل التواصل بين المشاركين والمتحدثين.',
            deliverable: 'دخول عبر QR Code · جدول حي وإشعارات فورية',
          },
          {
            id: 'livraison-logistique',
            title: 'تطبيقات التوصيل واللوجستيك',
            explanation:
              'حل ميداني للموزعين ومديري الأساطيل: مسارات التوزيع الجغرافية، مسح الطرود، إثبات التسليم الإلكتروني بالصورة والتوقيع، وتتبع مباشر للعميل.',
            deliverable: 'تتبع GPS · إثبات التسليم ولوحة تحكم التوزيع',
          },
        ],
      },
      {
        id: 'crm',
        num: '04',
        title: 'أنظمة CRM والحلول المهنية',
        kicker: 'القطب 04 · الإنتاجية والأتمتة الذكية',
        summary:
          'نظّم قاعدة عملائك، وأتمت المهام المتكررة، وحوّل بيانات المبيعات إلى مؤشرات دقيقة تساعدك على اتخاذ القرار الصحيح يومياً.',
        items: [
          {
            id: 'crm-sur-mesure',
            title: 'نظام CRM مخصص',
            explanation:
              'تتبع مراحل المبيعات، ملفات العملاء، سجل المكالمات والواتساب، تواريخ تجديد العقود (مثل التأمينات والخدمات)، وتنبيهات المتابعة المبنية وفق طريقة عمل شركتك.',
            deliverable: 'مسار مبيعات منظم · متابعة دقيقة دون ضياع أي طلب',
          },
          {
            id: 'logiciel-facturation',
            title: 'برنامج الفوترة والمحاسبة التجارية',
            explanation:
              'إنشاء عروض الأسعار، سندات الطلب، والفواتير المتوافقة مع الضوابط الجبائية المغربية (ICE, IF, TVA)، مع تتبع الأداءات وتذكيرات المستحقات.',
            deliverable: 'عروض وفواتير PDF · مطابقة للضوابط المغربية',
          },
          {
            id: 'automatisation-ia',
            title: 'الأتمتة والذكاء الاصطناعي',
            explanation:
              'ربط نماذج الموقع بواتساب والبريد الإلكتروني ونظام CRM لفرز الطلبات تلقائياً، تلخيص المحادثات، وتسريع إعداد الردود دون إدخال يدوي متكرر.',
            deliverable: 'مسارات عمل مؤتمتة · توفير ساعات عمل يومية',
          },
          {
            id: 'data-bi',
            title: 'البيانات وذكاء الأعمال (Data & BI)',
            explanation:
              'لوحات قيادة موحدة تجمع بيانات المبيعات وتكلفة الاستقطاب وأداء كل وكالة أو مسوق لمتابعة النمو عبر أرقام واضحة ومحدثة.',
            deliverable: 'لوحات مؤشرات KPI · تجميع بيانات متعدد المصادر',
          },
        ],
      },
      {
        id: 'cloud',
        num: '05',
        title: 'الاستضافة وإدارة الأنظمة',
        kicker: 'القطب 05 · البنية السحابية والأمان',
        summary:
          'استمرارية عمل منصاتك، سرعة الخوادم، حماية نطاقات .ma، والامتثال الصارم لقانون حماية المعطيات الشخصية رقم 09-08 بالمغرب.',
        items: [
          {
            id: 'hebergement-cloud',
            title: 'استضافة الويب والسحابة',
            explanation:
              'خوادم NVMe عالية السرعة مع شهادات SSL/HTTPS وتخزين مؤقت متقدم وقدرة استيعابية مرنة لتحمل ذروة الحملات الإعلانية دون بطء.',
            deliverable: 'حماية SSL/HTTPS · توفر مستمر وسرعة استجابة',
          },
          {
            id: 'domaines-ma',
            title: 'أسماء النطاقات .ma',
            explanation:
              'تسجيل وتجديد وضبط إعدادات DNS (SPF, DKIM, DMARC) لنطاقات .ma و .com باسم شركتك القانوني الكامل لحماية أصولك الرقمية.',
            deliverable: 'ملكية كاملة للعميل · ضبط DNS وتأمين النطاق',
          },
          {
            id: 'messagerie-pro',
            title: 'البريد الإلكتروني المهني',
            explanation:
              'إعداد عناوين بريد رسمية باسم نطاقك (contact@entreprise.ma) مع حماية قوية ضد الرسائل المزعجة ومزامنة كاملة على الحاسوب والهاتف.',
            deliverable: 'بريد باسم نطاقك · وصول موثوق ومزامنة شاملة',
          },
          {
            id: 'maintenance-web',
            title: 'صيانة المواقع الإلكترونية',
            explanation:
              'مراقبة دائمة، نسخ احتياطي آلي خارجي، تحديثات أمنية وإصلاحات تقنية دورية لضمان استقرار وسلامة موقعك طوال السنة.',
            deliverable: 'نسخ احتياطي يومي · مراقبة وتحديثات مستمرة',
          },
          {
            id: 'securite-0908',
            title: 'الأمن والامتثال لقانون 09-08',
            explanation:
              'تحصين المواقع ضد الهجمات، وتطبيق معايير الشفافية وموافقة المستخدمين في النماذج والكوكيز بما يتطابق مع القانون المغربي 09-08 و CNDP.',
            deliverable: 'حماية تقنية · نماذج وإشعارات مطابقة لقانون 09-08',
          },
        ],
      },
      {
        id: 'design',
        num: '06',
        title: 'التصميم والفيديو',
        kicker: 'القطب 06 · الهوية البصرية وتجربة المستخدم',
        summary:
          'هوية بصرية احترافية وواجهات مصممة لسهولة القراءة والاتصال، مع محتوى فيديو وموشن جرافيك يشرح قيمة خدماتك في ثوانٍ.',
        items: [
          {
            id: 'identite-visuelle',
            title: 'الهوية البصرية',
            explanation:
              'تصميم أو تحديث الشعار، نظام الألوان، الخطوط، والدليل البصري الكامل للمطبوعات والمنصات الرقمية لمنح شركتك حضوراً متناسقاً وراسخاً.',
            deliverable: 'شعار احترافي · دليل هوية ومطبوعات متكاملة',
          },
          {
            id: 'ui-ux-design',
            title: 'تصميم واجهات UI/UX',
            explanation:
              'تصميم مسارات تصفح واضحة تركز على راحة المستخدم: تدرج بصري مريح، تباين لوني مقروء، ونماذج أولية تفاعلية مختبرة للهاتف والحاسوب.',
            deliverable: 'تجربة مستخدم سلسة · نماذج تفاعلية قبل البرمجة',
          },
          {
            id: 'video-motion',
            title: 'الفيديو والموشن ديزاين',
            explanation:
              'إنتاج فيديوهات تعريفية متحركة ومقاطع إعلانية عمودية للحملات والشبكات الاجتماعية لتبسيط الخدمات المعقدة ورفع تفاعل العملاء.',
            deliverable: 'فيديوهات إعلانية · موشن جرافيك لمختلف المنصات',
          },
        ],
      },
    ],
  },

  en: {
    sectionKicker: 'FULL CAPABILITIES DIRECTORY',
    sectionTitlePart1: '6 specialized domains & 26 capabilities',
    sectionTitleHighlight: 'explained clearly',
    sectionSubtitle:
      'Every specialty is built around measurable business outcomes in Morocco: capturing qualified leads, streamlining internal operations, securing infrastructure, and elevating brand trust.',
    allTabLabel: 'All capabilities',
    specialtyCountWord: 'specialties',
    requestDomainCta: 'Request an audit for this pillar',
    requestSpecialtyCta: 'Request quote / audit',
    stackSectionKicker: 'CORE ENGINEERING FOUNDATION',
    stackSectionTitle: '6 built-in technical pillars behind every launch',
    stackSectionSubtitle:
      'Explore the technical briefs covering loading speed, local search compliance, WhatsApp conversion funnels, and long-term measurability.',
    domains: [
      {
        id: 'web',
        num: '01',
        title: 'Website Creation & Web Engineering',
        kicker: 'PILLAR 01 · WEB ARCHITECTURE & CONVERSION',
        summary:
          'Fast, mobile-first web platforms designed to drive direct calls, WhatsApp conversations, and quote requests — from focused showcase websites to custom Laravel portals.',
        items: [
          {
            id: 'site-vitrine',
            title: 'Business Showcase Website',
            explanation:
              'Clear presentation of your services, local presence in Morocco, and trust signals — paired with click-to-call buttons, context-aware WhatsApp links, and short quote forms.',
            deliverable: 'Delivered in 10–14 business days · Mobile-first & Local SEO',
          },
          {
            id: 'site-ecommerce',
            title: 'E-commerce Storefront',
            explanation:
              'High-speed online store featuring structured product catalogs, inventory management, cart or WhatsApp checkout, and Moroccan CMI card payment plus cash-on-delivery (COD) workflows.',
            deliverable: 'Fast checkout · CMI card payments & COD ready',
          },
          {
            id: 'refonte-site',
            title: 'Website Redesign',
            explanation:
              'End-to-end modernization of slow or outdated websites: UX overhaul, Core Web Vitals optimization, clean 301 redirects, and high-converting contact paths with zero SEO loss.',
            deliverable: 'Technical audit · Clean 301 redirects & faster UX',
          },
          {
            id: 'laravel-app',
            title: 'Laravel Web Application',
            explanation:
              'Custom web software engineered with Laravel: client portals, partner/broker extranets, case management dashboards, and role-based workflows built to scale reliably.',
            deliverable: 'Clean codebase · Role permissions & secure APIs',
          },
          {
            id: 'wordpress-site',
            title: 'WordPress Website',
            explanation:
              'Lean, hardened WordPress builds free from bloated plugins so your team can publish articles and service updates effortlessly without sacrificing page speed.',
            deliverable: 'Easy CMS editing · Lightweight hardened setup',
          },
          {
            id: 'multilingue-site',
            title: 'Multilingual Website (FR/EN/AR)',
            explanation:
              'Dedicated static URLs (/ , /en , /ar) with true Arabic RTL layout, Cairo & Inter typography, and reciprocal hreflang tags so every language ranks properly on Google.',
            deliverable: 'Separate URLs · Native Arabic RTL & hreflang',
          },
        ],
      },
      {
        id: 'marketing',
        num: '02',
        title: 'Digital Marketing & Paid Ads',
        kicker: 'PILLAR 02 · ACQUISITION & SEARCH VISIBILITY',
        summary:
          'Coordinated paid acquisition and organic search strategies built to generate trackable calls, qualified messages, and sustainable market share.',
        items: [
          {
            id: 'google-ads',
            title: 'Google Ads (SEA)',
            explanation:
              'High-intent Search and Performance Max campaigns geo-targeted by city in Morocco, connected to dedicated landing pages with accurate call, WhatsApp, and form conversion tracking.',
            deliverable: 'High-intent keywords · Tracked cost per lead',
          },
          {
            id: 'meta-ads',
            title: 'Facebook & Instagram Ads',
            explanation:
              'Targeted Meta ad creatives and instant lead forms segmented by city, language, and audience profile to supply your sales desk with consistent inbound inquiries.',
            deliverable: 'Localized creatives · Instant lead forms & retargeting',
          },
          {
            id: 'linkedin-tiktok-ads',
            title: 'LinkedIn & TikTok Ads',
            explanation:
              'Account-based B2B targeting for executives and procurement leads on LinkedIn, paired with short vertical video campaigns on TikTok to expand consumer brand reach.',
            deliverable: 'B2B decision-maker reach · Short-form video ads',
          },
          {
            id: 'seo-naturel',
            title: 'Search Engine Optimization (SEO)',
            explanation:
              'Technical optimization, city and service landing architecture, internal linking, and Google Business Profile alignment for sustainable first-page local visibility.',
            deliverable: 'Technical SEO · Schema.org & monthly tracking',
          },
          {
            id: 'conseil-strategie',
            title: 'Digital Strategy Consulting',
            explanation:
              'Actionable 3-to-12-month roadmap covering offer positioning, budget allocation across SEO and paid channels, and tool selection aligned with your sales cycle.',
            deliverable: 'Prioritized roadmap · Channel & ROI alignment',
          },
        ],
      },
      {
        id: 'mobile',
        num: '03',
        title: 'Mobile Applications',
        kicker: 'PILLAR 03 · IOS & ANDROID MOBILITY',
        summary:
          'Responsive cross-platform mobile apps engineered for customer engagement, live events, and field logistics operations across iOS and Android.',
        items: [
          {
            id: 'flutter-app',
            title: 'Flutter iOS & Android App',
            explanation:
              'Cross-platform Flutter engineering delivering smooth native-grade performance on iOS and Android from a single maintainable codebase, lowering build and update costs.',
            deliverable: 'App Store & Google Play ready · Single codebase',
          },
          {
            id: 'evenement-congres',
            title: 'Events & Congress App',
            explanation:
              'Interactive mobile companion for conferences, trade shows, and corporate summits: live schedules, QR Code check-in badges, push notifications, and attendee networking.',
            deliverable: 'QR check-in · Live agenda & push alerts',
          },
          {
            id: 'livraison-logistique',
            title: 'Delivery & Logistics App',
            explanation:
              'Field mobility suite for drivers and fleet dispatchers: route optimization, parcel barcode scanning, digital proof of delivery (photo/signature), and real-time status updates.',
            deliverable: 'GPS routing · Proof of delivery & dispatch panel',
          },
        ],
      },
      {
        id: 'crm',
        num: '04',
        title: 'CRM & Business Solutions',
        kicker: 'PILLAR 04 · WORKFLOWS & INTELLIGENCE',
        summary:
          'Centralize your customer pipeline, automate repetitive handoffs, and turn commercial data into reliable daily execution.',
        items: [
          {
            id: 'crm-sur-mesure',
            title: 'Custom CRM',
            explanation:
              'Tailored sales pipelines, client profiles, WhatsApp/call history, contract renewal alerts (ideal for insurance and B2B services), and structured follow-up reminders.',
            deliverable: 'Clear sales pipeline · Zero missed follow-ups',
          },
          {
            id: 'logiciel-facturation',
            title: 'Billing & Invoicing Software',
            explanation:
              'Streamlined management of quotes, purchase orders, Moroccan tax-compliant invoices (ICE, IF, VAT), credit notes, payment tracking, and automated payment reminders.',
            deliverable: 'Quotes to PDF invoices · Moroccan tax compliance',
          },
          {
            id: 'automatisation-ia',
            title: 'Automation & AI Workflows',
            explanation:
              'Connect web forms, WhatsApp, email, and your CRM to automatically qualify leads, summarize customer requests, draft proposals, and eliminate manual copy-paste.',
            deliverable: 'Connected workflows · Faster lead response',
          },
          {
            id: 'data-bi',
            title: 'Data & Business Intelligence',
            explanation:
              'Executive dashboards uniting sales revenue, acquisition costs, and branch performance so leadership operates on accurate, real-time metrics.',
            deliverable: 'Live KPI dashboards · Multi-source reporting',
          },
        ],
      },
      {
        id: 'cloud',
        num: '05',
        title: 'Hosting & Managed Infrastructure',
        kicker: 'PILLAR 05 · CLOUD RELIABILITY & COMPLIANCE',
        summary:
          'Fast NVMe cloud hosting, managed .ma domain governance, encrypted business email, and strict Moroccan Law 09-08 data protection.',
        items: [
          {
            id: 'hebergement-cloud',
            title: 'Web & Cloud Hosting',
            explanation:
              'High-speed NVMe servers, automated SSL/HTTPS certificates, edge caching, and scalable resources designed to handle ad campaign traffic spikes without slowdowns.',
            deliverable: 'Active SSL/HTTPS · High uptime & low latency',
          },
          {
            id: 'domaines-ma',
            title: '.ma Domain Names',
            explanation:
              'Registration, renewal, hardened DNS records (SPF, DKIM, DMARC), and full legal ownership of your .ma and .com brand domains.',
            deliverable: '100% client ownership · Secured DNS routing',
          },
          {
            id: 'messagerie-pro',
            title: 'Professional Business Email',
            explanation:
              'Custom domain mailboxes (contact@yourcompany.ma) configured for high inbox deliverability, anti-spam protection, and clean multi-device synchronization.',
            deliverable: 'Custom @domain.ma · High deliverability & sync',
          },
          {
            id: 'maintenance-web',
            title: 'Website Maintenance',
            explanation:
              'Continuous uptime monitoring, automated off-site backups, security patches, and regular dependency updates to keep your site fast and reliable year-round.',
            deliverable: 'Automated backups · Continuous monitoring',
          },
          {
            id: 'securite-0908',
            title: 'Security & Law 09-08 Compliance',
            explanation:
              'Application hardening against intrusions plus transparent cookie and form consent workflows aligned with Moroccan CNDP Law 09-08 personal data standards.',
            deliverable: 'Security hardening · Law 09-08 privacy compliance',
          },
        ],
      },
      {
        id: 'design',
        num: '06',
        title: 'Design & Video Production',
        kicker: 'PILLAR 06 · BRAND IDENTITY & UX',
        summary:
          'Cohesive visual systems, mobile-first interfaces, and crisp motion storytelling that make your brand immediately recognizable and trustworthy.',
        items: [
          {
            id: 'identite-visuelle',
            title: 'Visual Identity',
            explanation:
              'Logo creation or modernization, color systems, typography, and brand guidelines spanning web, social channels, stationery, and commercial brochures.',
            deliverable: 'Vector logo suite · Brand guidelines & templates',
          },
          {
            id: 'ui-ux-design',
            title: 'UI/UX Design',
            explanation:
              'User-centered web and mobile interface design featuring clear visual hierarchy, AA contrast accessibility, and interactive prototypes validated before coding.',
            deliverable: 'Conversion-focused UX · Interactive prototypes',
          },
          {
            id: 'video-motion',
            title: 'Video & Motion Design',
            explanation:
              'Animated explainer videos, vertical social ad creatives, and product UI motion clips designed to communicate complex services clearly in under 60 seconds.',
            deliverable: 'Ad creatives · Multi-format motion graphics',
          },
        ],
      },
    ],
  },
};
