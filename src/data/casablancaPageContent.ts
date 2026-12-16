import type { Locale } from '../config/site';
import type { FaqItem } from '../types/seo';

export interface CasablancaCard {
  title: string;
  body: string;
  ctaLabel?: string;
  ctaHref?: string;
  ctaIsAnchor?: boolean;
}

export interface CasablancaSiteTypeCard {
  badge: string;
  title: string;
  description: string;
  bullets: string[];
}

export interface CasablancaStepCard {
  num: string;
  title: string;
  body: string;
}

export interface CasablancaLinkCard {
  title: string;
  body: string;
  ctaLabel: string;
  frPath: string;
}

export interface CasablancaPageCopy {
  heroBadge: string;
  breadcrumbLabel: string;
  h1: string;
  h1Highlight: string;
  intro: string;
  whatsappMsg: string;
  heroCtaQuote: string;
  pillarsSectionBadge: string;
  pillarsTitlePart1: string;
  pillarsTitlePart2Neon: string;
  pillars: CasablancaCard[];
  refonteBannerBadge: string;
  refonteBannerTitle: string;
  refonteBannerBody: string;
  refonteBannerSub: string;
  refonteBannerCta: string;
  editorialBadge: string;
  editorialTitlePart1: string;
  editorialTitlePart2Neon: string;
  editorialParagraphs: string[];
  siteTypesBadge: string;
  siteTypesTitlePart1: string;
  siteTypesTitlePart2Neon: string;
  siteTypesIntro: string;
  siteTypes: CasablancaSiteTypeCard[];
  stepsBadge: string;
  stepsTitlePart1: string;
  stepsTitlePart2Neon: string;
  stepsIntro: string;
  steps: CasablancaStepCard[];
  refonteBadge: string;
  refonteTitlePart1: string;
  refonteTitlePart2Neon: string;
  refonteParagraphs: string[];
  refontePortfolioCta: string;
  refonteReasonsTitle: string;
  refonteReasons: string[];
  foundationsBadge: string;
  foundationsTitlePart1: string;
  foundationsTitlePart2Neon: string;
  foundationsIntro: string;
  foundations: CasablancaCard[];
  moroccoBadge: string;
  moroccoTitlePart1: string;
  moroccoTitlePart2Neon: string;
  moroccoParagraphs: string[];
  marketTitle: string;
  marketParagraphs: string[];
  complementaryTitle: string;
  complementaryCards: CasablancaLinkCard[];
  faqBadge: string;
  faqTitlePart1: string;
  faqTitlePart2Neon: string;
  faqItems: FaqItem[];
  contactBadge: string;
  contactTitle: string;
  contactSub: string;
  signatureTagline: string;
  footerLinks: { label: string; frPath: string }[];
}

export const CASABLANCA_PAGE_CONTENT: Record<Locale, CasablancaPageCopy> = {
  fr: {
    heroBadge: 'CASABLANCA & GRAND CASABLANCA',
    breadcrumbLabel: 'Création site web Casablanca',
    h1: 'Création de site web à Casablanca',
    h1Highlight: 'sites professionnels, rapides et évolutifs',
    intro:
      'Sites vitrines, sites e-commerce, refontes, hébergement et maintenance : AssurLead Communication crée des sites web professionnels, rapides et évolutifs à Casablanca, adaptés aux entreprises, commerces, associations, professions libérales et porteurs de projets.',
    whatsappMsg:
      'Bonjour AssurLead Communication, je souhaite discuter d’un projet de création ou de refonte de site web à Casablanca et recevoir un devis.',
    heroCtaQuote: 'Demander un devis',
    pillarsSectionBadge: 'SOLUTIONS CLÉ EN MAIN',
    pillarsTitlePart1: 'Des sites conçus pour',
    pillarsTitlePart2Neon: 'durer et convertir',
    pillars: [
      {
        title: 'Conception de site web vitrine, boutique en ligne ou site e-commerce',
        body: 'Nous créons des sites web ergonomiques et performants pour vous aider à attirer plus de clients. Si vous lancez votre activité ou si vous voulez refaire votre site web existant et que vous cherchez un partenaire de confiance, vous êtes sur la bonne page ! Nous sommes rapides, efficaces et sans mauvaises surprises.',
        ctaLabel: 'Demander un devis',
        ctaHref: '#formulaire-audit',
        ctaIsAnchor: true,
      },
      {
        title: 'Nom de domaine, hébergement web et email marketing',
        body: 'Nous vous proposons des packages clé en main comprenant la création de site web + nom de domaine et hébergement sur des serveurs sécurisés et performants, installés chez le n°1 en France, avec un trafic mensuel illimité de manière à ce que votre site web ne s’arrête jamais même si vous avez plus de visiteurs que prévu.',
        ctaLabel: 'Voir nos formules',
        ctaHref: '#formules-casablanca',
        ctaIsAnchor: true,
      },
      {
        title: 'Maintenance, mise à jour, transfert ou refonte de votre site web existant',
        body: 'Vous avez réalisé votre site web avec un prestataire qui ne tient pas ses engagements, qui a disparu du jour au lendemain ou vous cherchez simplement quelqu’un de plus réactif qui vous aide en étant force de proposition ? Contactez-nous et testez notre garantie satisfait ou remboursé !',
        ctaLabel: 'Contactez-nous !',
        ctaHref: '#formulaire-audit',
        ctaIsAnchor: true,
      },
    ],
    refonteBannerBadge: 'REFONTE DE SITE WEB À CASABLANCA',
    refonteBannerTitle: 'Vous souhaitez refaire votre site web ?',
    refonteBannerBody:
      'Vous n’êtes plus satisfait de votre site web car il n’offre pas le rendement désiré ? Son style ou son design est dépassé ? Vous souhaitez repenser l’ergonomie, améliorer la navigabilité et le contenu ? AssurLead Communication vous garantit une solution durable et évolutive, tout en maîtrisant votre budget.',
    refonteBannerSub: 'Créons votre site web ensemble ! C’est une solution durable et évolutive que nous vous garantissons.',
    refonteBannerCta: 'Allons-y · Demander mon devis',
    editorialBadge: 'ACCOMPAGNEMENT SUR MESURE',
    editorialTitlePart1: 'Un site web professionnel pour',
    editorialTitlePart2Neon: 'développer votre activité',
    editorialParagraphs: [
      'La création d’un site web ne consiste pas seulement à assembler quelques pages et à les mettre en ligne. Votre site doit présenter clairement votre activité, rassurer vos futurs clients, faciliter la prise de contact et accompagner le développement de votre entreprise.',
      'Basée à Casablanca, AssurLead Communication crée des sites web professionnels pour les entreprises, les commerces, les associations, les établissements, les professions libérales et les porteurs de projets. Chaque site est adapté à l’activité du client, à son positionnement, à ses objectifs et aux attentes de ses visiteurs.',
      'Le choix de l’agence est également déterminant : s’appuyer sur une agence reconnue, expérimentée et disposant de références solides permet de réduire fortement les risques de devoir reprendre le projet quelques mois plus tard. AssurLead Communication a déjà réalisé plusieurs centaines de sites web et accompagné plus de 600 clients. Nous recevons régulièrement des entreprises qui avaient d’abord choisi une solution moins chère ou un prestataire insuffisamment expérimenté, avant de devoir refaire entièrement leur site. L’économie recherchée au départ finit alors par coûter plus cher, puisque le projet doit être payé une seconde fois pour obtenir un résultat réellement professionnel, fiable et durable.',
      'Nous pouvons intervenir sur l’ensemble du projet : organisation des pages, préparation des contenus, création graphique, développement, adaptation aux mobiles, hébergement, mise en ligne, référencement naturel initial, maintenance et évolution du site.',
      'L’objectif n’est pas seulement de créer un site agréable à regarder. Il doit également être clair, rapide, crédible, facile à utiliser et capable d’accompagner vos actions commerciales et votre communication digitale.',
    ],
    siteTypesBadge: 'SOLUTIONS ADAPTÉES',
    siteTypesTitlePart1: 'Quel type de site web créer',
    siteTypesTitlePart2Neon: 'pour votre activité ?',
    siteTypesIntro:
      'Le type de site à créer dépend de votre activité, de vos objectifs commerciaux et des fonctionnalités réellement nécessaires. Nous privilégions des solutions claires et évolutives, sans ajouter d’outils complexes lorsqu’ils ne sont pas utiles au projet.',
    siteTypes: [
      {
        badge: 'VITRINE B2B & B2C',
        title: 'Création de site vitrine professionnel',
        description:
          'Un site vitrine présente votre entreprise, vos services, vos références et vos coordonnées. Il convient aux entreprises, consultants, cabinets, établissements, associations et professionnels qui souhaitent améliorer leur visibilité et recevoir davantage de demandes de contact.',
        bullets: [
          'Présentation claire de l’activité',
          'Pages consacrées aux services',
          'Formulaire de contact',
          'Affichage adapté aux mobiles',
          'Optimisation technique de base',
          'Possibilité de faire évoluer le site',
        ],
      },
      {
        badge: 'BOUTIQUE EN LIGNE',
        title: 'Création de site e-commerce et boutique en ligne',
        description:
          'Un site e-commerce permet de présenter et vendre des produits ou des services sur internet. Sa structure doit simplifier la recherche des produits, rassurer les acheteurs et rendre le processus de commande aussi fluide que possible.',
        bullets: [
          'Catalogue de produits',
          'Catégories et fiches détaillées',
          'Panier et processus de commande',
          'Solutions de paiement compatibles',
          'Organisation des livraisons',
          'Accompagnement à la prise en main',
        ],
      },
      {
        badge: 'ORGANISATIONS & RÉSEAUX',
        title: 'Création de site institutionnel ou associatif',
        description:
          'Un site institutionnel doit organiser une quantité parfois importante d’informations sans perdre le visiteur. Les contenus sont structurés afin de rendre les missions, les activités, les projets, les documents et les actualités facilement accessibles.',
        bullets: [
          'Arborescence structurée',
          'Présentation de l’organisation',
          'Projets et réalisations',
          'Actualités ou ressources',
          'Documents téléchargeables',
          'Formulaires adaptés',
        ],
      },
      {
        badge: 'ACQUISITION & ADS',
        title: 'Création de landing page et page de campagne',
        description:
          'Une landing page est créée autour d’un objectif précis : présenter une offre, lancer un service, recueillir des inscriptions ou soutenir une campagne de marketing digital. Elle doit aller à l’essentiel et conduire le visiteur vers une action clairement identifiée.',
        bullets: [
          'Argumentaire ciblé',
          'Hiérarchie visuelle claire',
          'Appel à l’action visible',
          'Formulaire optimisé',
          'Suivi des conversions',
          'Adaptation aux campagnes publicitaires',
        ],
      },
    ],
    stepsBadge: 'MÉTHODOLOGIE ÉPROUVÉE',
    stepsTitlePart1: 'Les étapes de création de',
    stepsTitlePart2Neon: 'votre site web',
    stepsIntro:
      'Chaque projet de création de site web commence par une compréhension précise de votre activité. Cette étape évite de créer un site visuellement séduisant mais mal adapté à vos clients, à votre organisation ou à vos objectifs commerciaux.',
    steps: [
      {
        num: '01',
        title: 'Analyse de votre projet web',
        body: 'Nous définissons les objectifs du site, les publics visés, les services à mettre en avant, les fonctionnalités nécessaires et les principales contraintes du projet.',
      },
      {
        num: '02',
        title: 'Création de l’arborescence',
        body: 'Nous organisons les différentes pages du site selon une structure simple et logique. Chaque page reçoit un rôle précis afin d’éviter les contenus redondants et de faciliter la navigation.',
      },
      {
        num: '03',
        title: 'Préparation des textes et des contenus',
        body: 'Les textes, images, documents et éléments de preuve sont organisés avant leur intégration. Lorsque cela est nécessaire, nous pouvons proposer une restructuration ou une amélioration des contenus existants.',
      },
      {
        num: '04',
        title: 'Création du design du site',
        body: 'L’apparence du site est adaptée à votre identité visuelle, à votre secteur d’activité et au niveau de positionnement recherché. Le design doit renforcer votre image sans nuire à la lisibilité des informations.',
      },
      {
        num: '05',
        title: 'Développement et vérifications',
        body: 'Le site est développé puis contrôlé sur différents formats d’écran. Nous vérifions notamment la navigation, les formulaires, les liens, les contenus, la lisibilité et les principales performances techniques.',
      },
      {
        num: '06',
        title: 'Mise en ligne et accompagnement',
        body: 'Après validation, le site est installé sur son hébergement et rendu accessible au public. Nous pouvons ensuite intervenir pour sa maintenance, ses mises à jour, sa sécurisation et ses évolutions.',
      },
    ],
    refonteBadge: 'MODERNISATION & PERFORMANCE',
    refonteTitlePart1: 'Refonte de site web à',
    refonteTitlePart2Neon: 'Casablanca',
    refonteParagraphs: [
      'Un site peut continuer à fonctionner tout en ne remplissant plus correctement son rôle. Un design dépassé, une navigation compliquée, un mauvais affichage sur mobile, des pages lentes ou des contenus mal organisés peuvent réduire la confiance des visiteurs et limiter les demandes de contact.',
      'La refonte d’un site web permet de repartir de l’existant sans nécessairement reconstruire toute la communication de l’entreprise. Nous analysons les contenus à conserver, les pages à simplifier, les éléments techniques à remplacer et les améliorations prioritaires.',
      'Selon l’état du site, la refonte peut concerner uniquement son apparence ou inclure une réorganisation complète de ses pages, de ses contenus, de ses fonctionnalités et de sa structure technique.',
    ],
    refontePortfolioCta: 'Découvrir nos réalisations par domaine',
    refonteReasonsTitle: 'Pourquoi refaire un site web existant ?',
    refonteReasons: [
      'Moderniser l’image de l’entreprise',
      'Améliorer l’affichage sur smartphone',
      'Clarifier les services proposés',
      'Faciliter les demandes de contact',
      'Supprimer les pages devenues inutiles',
      'Réduire les temps de chargement',
      'Améliorer les bases du référencement naturel',
      'Faciliter les futures mises à jour',
      'Adapter le site aux nouvelles activités de l’entreprise',
    ],
    foundationsBadge: 'STANDARDS DE QUALITÉ',
    foundationsTitlePart1: 'Les fondations d’un site web',
    foundationsTitlePart2Neon: 'professionnel',
    foundationsIntro:
      'La réussite d’un projet de création de site web ne dépend pas uniquement de son apparence. Plusieurs éléments doivent fonctionner ensemble afin de proposer une expérience claire aux visiteurs et de fournir aux moteurs de recherche des informations compréhensibles.',
    foundations: [
      {
        title: 'Une navigation simple',
        body: 'Le visiteur doit comprendre rapidement où trouver une information, découvrir une prestation, consulter une réalisation ou contacter l’entreprise.',
      },
      {
        title: 'Un affichage adapté aux mobiles',
        body: 'Les pages doivent rester faciles à lire et à utiliser sur ordinateur, tablette et smartphone. Les menus, boutons, images et formulaires doivent s’adapter aux différentes tailles d’écran.',
      },
      {
        title: 'Des contenus bien structurés',
        body: 'Les titres, paragraphes, images et appels à l’action doivent être organisés selon les questions et les besoins des visiteurs.',
      },
      {
        title: 'Des pages rapides à charger',
        body: 'Le poids des images, les fichiers techniques et les ressources chargées doivent être maîtrisés afin de limiter les temps d’attente.',
      },
      {
        title: 'Des formulaires fonctionnels',
        body: 'Les formulaires doivent être simples à remplir, correctement sécurisés et accompagnés d’un message de confirmation compréhensible.',
      },
      {
        title: 'Des bases SEO propres',
        body: 'Chaque page importante doit disposer d’un sujet clairement identifiable, d’un titre pertinent, d’une description adaptée, de contenus utiles et de liens internes cohérents.',
      },
    ],
    moroccoBadge: 'ANCRAGE LOCAL & RAYONNEMENT',
    moroccoTitlePart1: 'Création de site web à Casablanca',
    moroccoTitlePart2Neon: 'et partout au Maroc',
    moroccoParagraphs: [
      'Faire appel à une agence de création de site web basée à Casablanca facilite les échanges, la compréhension du marché marocain et l’adaptation du projet aux habitudes des entreprises et de leurs clients.',
      'AssurLead Communication accompagne des structures de différents secteurs à Casablanca et dans d’autres villes du Maroc. Les échanges peuvent être organisés en présentiel ou à distance selon les besoins et la localisation du client.',
      'Cette proximité ne signifie pas que le site doit se limiter à une audience locale. Selon votre activité, ses pages et ses contenus peuvent également être pensés pour toucher des visiteurs dans plusieurs villes, plusieurs pays ou plusieurs langues.',
    ],
    marketTitle: 'Un site adapté à votre marché et à vos clients',
    marketParagraphs: [
      'Le choix du ton, des contenus, des moyens de contact, des langues et des fonctionnalités doit correspondre au profil des visiteurs. Une entreprise principalement active à Casablanca n’a pas nécessairement les mêmes priorités qu’une société qui souhaite vendre dans tout le Maroc ou développer une clientèle internationale.',
      'Un site destiné à une clientèle locale peut notamment faciliter l’accès aux coordonnées, aux horaires, à l’adresse, à WhatsApp ou à un formulaire de demande de devis. Un site destiné à une audience plus large peut nécessiter davantage de pages, plusieurs langues ou une présentation plus détaillée des services.',
    ],
    complementaryTitle: 'Des expertises complémentaires à la création de site web',
    complementaryCards: [
      {
        title: 'Marketing digital',
        body: 'Développer la présence de l’entreprise sur les canaux numériques et organiser des actions cohérentes avec le site web.',
        ctaLabel: 'Découvrir notre accompagnement SEO & Ads',
        frPath: '/referencement-seo-casablanca',
      },
      {
        title: 'Création graphique & UI/UX',
        body: 'Créer ou harmoniser les supports visuels nécessaires à l’identité et à la communication de l’entreprise.',
        ctaLabel: 'Découvrir nos services & expertises',
        frPath: '/expertise',
      },
      {
        title: 'Références clients',
        body: 'Découvrir les domaines d’activité et projets confiés à AssurLead Communication au Maroc.',
        ctaLabel: 'Voir nos réalisations par domaine',
        frPath: '/realisations',
      },
    ],
    faqBadge: 'QUESTIONS FRÉQUENTES',
    faqTitlePart1: 'Questions fréquentes sur la création',
    faqTitlePart2Neon: 'de site web à Casablanca',
    faqItems: [
      {
        question: 'Combien coûte la création d’un site web à Casablanca ?',
        answer:
          'Le tarif dépend du périmètre du projet : nos formules claires démarrent à 2 000 DH pour un site vitrine Starter, 4 500 DH pour un site multi-pages Growth orienté SEO local, 8 000 DH pour un dispositif Lead Engine et 12 000 DH+ pour un site e-commerce ou sur mesure multi-villes, avec forfait maintenance, hébergement et SSL de 100 à 200 DH/mois.',
      },
      {
        question: 'Quel est le délai nécessaire pour créer un site web ?',
        answer:
          'Selon la formule choisie et la rapidité de validation des contenus, la mise en ligne complète s’effectue en 10 à 14 jours ouvrés pour un site vitrine ou d’entreprise, après remise d’un audit gratuit sous 48 h ouvrées.',
      },
      {
        question: 'Le site sera-t-il adapté aux smartphones ?',
        answer:
          'Oui. Tous les sites conçus par AssurLead Communication sont pensés en priorité pour le mobile (mobile-first), afin d’offrir une lecture confortable, une navigation fluide et des boutons d’appel et WhatsApp accessibles immédiatement sur smartphone, tablette et ordinateur.',
      },
      {
        question: 'Pouvez-vous refaire un site web existant ?',
        answer:
          'Oui. Nous intervenons régulièrement pour moderniser des sites existants devenus lents, dépassés ou peu rentables : audit de l’existant, reprise propre des contenus utiles, refonte graphique, optimisation mobile et redirections SEO propres.',
      },
      {
        question: 'Le référencement naturel est-il inclus dans la création du site ?',
        answer:
          'Oui. Chaque site intègre dès la conception des bases SEO propres : structure Hn hiérarchisée, balises titres et descriptions uniques, vitesse optimisée, données structurées Schema.org et maillage interne adapté au marché de Casablanca et du Maroc.',
      },
      {
        question: 'Pourrai-je modifier mon site après sa mise en ligne ?',
        answer:
          'Oui. Nous mettons en place une structure claire et accompagnons votre équipe pour modifier les textes, visuels ou actualités, tout en assurant la maintenance technique, les sauvegardes et les mises à jour de sécurité.',
      },
      {
        question: 'Proposez-vous l’hébergement et le nom de domaine ?',
        answer:
          'Oui. Nos packages clé en main incluent la réservation ou le transfert de votre nom de domaine (.ma, .com, etc.), l’hébergement sécurisé haute disponibilité avec certificat SSL/HTTPS, le trafic mensuel illimité et la messagerie professionnelle.',
      },
      {
        question: 'Créez-vous des sites web uniquement pour des entreprises de Casablanca ?',
        answer:
          'Non. Même si AssurLead Communication est basée à Casablanca, nous accompagnons des entreprises, cabinets et réseaux à Rabat, Marrakech, Tanger, Fès, Agadir et partout au Maroc, en présentiel comme à distance.',
      },
      {
        question: 'Créez-vous des boutiques en ligne ?',
        answer:
          'Oui. Nous concevons des sites e-commerce structurés avec catalogue produits, catégories, fiches détaillées, panier fluide, paiement en ligne compatible au Maroc et gestion des livraisons.',
      },
      {
        question: 'Quelles informations faut-il préparer avant de créer un site web ?',
        answer:
          'Il suffit de préparer une présentation simple de votre activité, la liste de vos services ou produits, vos coordonnées (téléphone, WhatsApp, adresse, horaires), votre logo si vous en avez un, et vos objectifs principaux. Nous vous aidons ensuite à structurer les textes et l’arborescence.',
      },
    ],
    contactBadge: 'VOUS AVEZ UN PROJET WEB ?',
    contactTitle: 'Vous avez un projet de création de site web ?',
    contactSub:
      'Vous préparez la création d’un site vitrine, d’une boutique en ligne ou la refonte d’un site existant ? Présentez-nous votre activité, vos objectifs et les fonctionnalités envisagées afin que nous puissions étudier votre projet.',
    signatureTagline: 'AssurLead Communication – Créateur de valeur depuis 2007',
    footerLinks: [
      { label: 'Création de site web à Casablanca', frPath: '/creation-site-web-casablanca' },
      { label: 'Création de site web au Maroc', frPath: '/creation-site-web-maroc' },
      { label: 'Marketing digital & SEO à Casablanca', frPath: '/referencement-seo-casablanca' },
      { label: 'Nos expertises digitales', frPath: '/expertise' },
      { label: 'Réalisations sites web', frPath: '/realisations' },
      { label: 'Contactez-nous', frPath: '/contact' },
    ],
  },
  ar: {
    heroBadge: 'الدار البيضاء والدار البيضاء الكبرى',
    breadcrumbLabel: 'تصميم مواقع الدار البيضاء',
    h1: 'تصميم مواقع الويب في الدار البيضاء',
    h1Highlight: 'مواقع احترافية، سريعة وقابلة للتطور',
    intro:
      'مواقع تعريفية، متاجر إلكترونية، إعادة تصميم، استضافة وصيانة: تصمم AssurLead Communication مواقع ويب احترافية، سريعة وقابلة للتطور في الدار البيضاء للشركات، المتاجر، الجمعيات، المهن الحرة وحاملي المشاريع.',
    whatsappMsg:
      'مرحباً AssurLead Communication، أود مناقشة مشروع تصميم أو إعادة تصميم موقع إلكتروني في الدار البيضاء والحصول على عرض سعر.',
    heroCtaQuote: 'طلب عرض سعر',
    pillarsSectionBadge: 'حلول متكاملة وجاهزة',
    pillarsTitlePart1: 'مواقع مصممة',
    pillarsTitlePart2Neon: 'للاستمرارية وجلب العملاء',
    pillars: [
      {
        title: 'تصميم موقع تعريفي أو متجر إلكتروني',
        body: 'نصمم مواقع إلكترونية مريحة وسريعة لمساعدتكم على استقطاب المزيد من العملاء. سواء كنتم تطلقون نشاطكم أو ترغبون في تحديث موقعكم الحالي مع شريك موثوق، نعمل بسرعة وفعالية ودون مفاجآت.',
        ctaLabel: 'طلب عرض سعر',
        ctaHref: '#formulaire-audit',
        ctaIsAnchor: true,
      },
      {
        title: 'اسم النطاق، الاستضافة والتسويق عبر البريد',
        body: 'نوفر باقات متكاملة تشمل تصميم الموقع + اسم النطاق + الاستضافة على خوادم آمنة وعالية الأداء مع ترافيك شهري غير محدود لضمان استمرارية عمل الموقع دون توقف حتى في أوقات الذروة.',
        ctaLabel: 'استعراض الباقات',
        ctaHref: '#formules-casablanca',
        ctaIsAnchor: true,
      },
      {
        title: 'الصيانة، التحديث، النقل أو إعادة التصميم',
        body: 'إذا تعاملتم سابقاً مع مزود لم يلتزم بوعوده أو تبحثون عن فريق متجاوب يقترح حلولاً عملية ويواكبكم باستمرار، تواصلوا معنا وجربوا ضمان الرضا أو الاسترداد.',
        ctaLabel: 'اتصل بنا الآن',
        ctaHref: '#formulaire-audit',
        ctaIsAnchor: true,
      },
    ],
    refonteBannerBadge: 'إعادة تصميم المواقع بالدار البيضاء',
    refonteBannerTitle: 'هل ترغب في إعادة تصميم موقعك الحالي؟',
    refonteBannerBody:
      'لم يعد موقعك يحقق العائد المطلوب أو أصبح تصميمه قديماً؟ تضمن لك AssurLead Communication حلاً متطوراً ومستداماً يحسن تجربة التصفح والمحتوى مع التحكم الكامل في الميزانية.',
    refonteBannerSub: 'لنصمم موقعك معاً! حل عملي ومستدام نلتزم به لنجاح حضورك الرقمي.',
    refonteBannerCta: 'ابدأ الآن · اطلب عرض سعر',
    editorialBadge: 'مواكبة شاملة ومخصصة',
    editorialTitlePart1: 'موقع ويب احترافي لتطوير',
    editorialTitlePart2Neon: 'نشاطك التجاري',
    editorialParagraphs: [
      'إنشاء موقع ويب لا يقتصر على تجميع بعض الصفحات ونشرها، بل يجب أن يقدم نشاطك بوضوح، ويعزز ثقة عملائك المحتملين، ويسهل التواصل المباشر لدعم نمو شركتك.',
      'انطلاقاً من الدار البيضاء، تصمم AssurLead Communication مواقع احترافية للشركات، المتاجر، الجمعيات، المؤسسات، المهن الحرة وأصحاب المشاريع بما يناسب طبيعة كل نشاط وتوقعات زواره.',
      'الاعتماد على وكالة ذات خبرة ومراجع قوية يجنبك مخاطر إعادة بناء الموقع بعد أشهر قليلة. أشرفت AssurLead Communication على مئات المواقع وواكبت أكثر من 600 عميل، وغالباً ما نساعد شركات اضطرت لإعادة بناء مواقعها بعد تجربة حلول منخفضة الجودة.',
      'نتولى المشروع بالكامل: هيكلة الصفحات، إعداد المحتوى، التصميم الجرافيكي، البرمجة، التوافق مع الهواتف، الاستضافة، النشر، السيو الأولي، الصيانة والتطوير المستمر.',
    ],
    siteTypesBadge: 'أنواع المواقع',
    siteTypesTitlePart1: 'أي نوع موقع يناسب',
    siteTypesTitlePart2Neon: 'نشاطك بالدار البيضاء؟',
    siteTypesIntro:
      'يعتمد نوع الموقع على أهدافك التجارية والمزايا المطلوبة فعلاً، مع اعتماد حلول واضحة وقابلة للتطور دون تعقيد غير ضروري.',
    siteTypes: [
      {
        badge: 'تعريفي للشركات',
        title: 'تصميم موقع تعريفي احترافي',
        description:
          'يعرف بشركتك وخدماتك وخبراتك ووسائل الاتصال بك، وهو مثالي للشركات والمستشارين والمكاتب والمهن الحرة.',
        bullets: [
          'تقديم واضح للنشاط',
          'صفحات مخصصة للخدمات',
          'نموذج تواصل مباشر',
          'توافق كامل مع الجوال',
          'تحسين تقني أساسي',
          'قابلية التطوير المستقبلي',
        ],
      },
      {
        badge: 'تجارة إلكترونية',
        title: 'تصميم متجر إلكتروني',
        description:
          'يتيح عرض وبيع المنتجات والخدمات عبر الإنترنت بهيكلة تسهل البحث عن المنتجات وتبسط إتمام الطلب.',
        bullets: [
          'كتالوج منتجات منظم',
          'تصنيفات وصفحات تفصيلية',
          'سلة ومسار طلب سلس',
          'حلول دفع متوافقة',
          'تنظيم خيارات التوصيل',
          'مواكبة على لوحة التحكم',
        ],
      },
      {
        badge: 'مؤسسات وجمعيات',
        title: 'تصميم موقع مؤسساتي أو جمعوي',
        description:
          'هيكلة واضحة لتنظيم المعلومات، المهام، المشاريع، الوثائق والأخبار بطريقة سهلة الوصول للزوار.',
        bullets: [
          'شجرة صفحات منظمة',
          'تقديم المؤسسة ومهامها',
          'عرض المشاريع والإنجازات',
          'الأخبار والموارد',
          'ملفات قابلة للتحميل',
          'نماذج تواصل مخصصة',
        ],
      },
      {
        badge: 'حملات إعلانية',
        title: 'تصميم صفحة هبوط للحملات',
        description:
          'صفحة مركزة حول هدف واحد لتقديم عرض أو دعم حملة تسويق رقمي وتحويل الزيارات إلى طلبات.',
        bullets: [
          'خطاب تسويقي مركز',
          'تدرج بصري واضح',
          'أزرار دعوة لاتخاذ إجراء',
          'نموذج طلب محسن',
          'تتبع التحويلات',
          'ملاءمة للحملات الإعلانية',
        ],
      },
    ],
    stepsBadge: 'خطوات التنفيذ',
    stepsTitlePart1: 'مراحل إنشاء',
    stepsTitlePart2Neon: 'موقعك الإلكتروني',
    stepsIntro:
      'يبدأ كل مشروع بفهم دقيق لنشاطك وأهدافك التجارية لتفادي المواقع الشكلية غير الملائمة لعملائك.',
    steps: [
      {
        num: '01',
        title: 'تحليل مشروعك الرقمي',
        body: 'تحديد أهداف الموقع والجمهور المستهدف والخدمات الرئيسية والمزايا الضرورية.',
      },
      {
        num: '02',
        title: 'تخطيط هيكل الصفحات',
        body: 'تنظيم الصفحات وفق تسلسل منطقي يمنح كل صفحة دوراً واضحاً ويسهل التصفح.',
      },
      {
        num: '03',
        title: 'إعداد النصوص والمحتوى',
        body: 'تنظيم النصوص والصور وعناصر الإثبات ومراجعتها قبل الدمج النهائي.',
      },
      {
        num: '04',
        title: 'تصميم واجهة الموقع',
        body: 'مواءمة التصميم مع هويتك البصرية وقطاعك لضمان الوضوح والاحترافية.',
      },
      {
        num: '05',
        title: 'البرمجة والفحص الشامل',
        body: 'تطوير الموقع واختباره على مختلف الشاشات ومراجعة النماذج والروابط والسرعة.',
      },
      {
        num: '06',
        title: 'الإطلاق والمواكبة',
        body: 'نشر الموقع على الاستضافة ومتابعة الصيانة والتحديثات والأمان والتطويرات.',
      },
    ],
    refonteBadge: 'تحديث وتطوير المواقع',
    refonteTitlePart1: 'إعادة تصميم المواقع في',
    refonteTitlePart2Neon: 'الدار البيضاء',
    refonteParagraphs: [
      'قد يستمر الموقع في العمل دون تحقيق نتائج بسبب بطئه أو صعوبة تصفحه على الهاتف أو تقادم تصميمه، مما يضعف ثقة الزوار ويقلص فرص التواصل.',
      'تتيح لك إعادة التصميم الاستفادة من المحتوى المفيد وتحديث الواجهة والهيكلة والسرعة والسيو بما يناسب تطور نشاطك.',
    ],
    refontePortfolioCta: 'استعراض مجالات أعمالنا',
    refonteReasonsTitle: 'لماذا تجدد موقعك الحالي؟',
    refonteReasons: [
      'تحديث صورة الشركة الرقمية',
      'تحسين العرض على الهواتف الذكية',
      'توضيح الخدمات المقدمة',
      'تسهيل طلبات التواصل',
      'إزالة الصفحات غير المفيدة',
      'تقليص زمن التحميل',
      'تحسين أسس السيو الطبيعي',
      'تسهيل التحديثات المستقبلية',
      'مواكبة الأنشطة الجديدة للشركة',
    ],
    foundationsBadge: 'معايير الجودة',
    foundationsTitlePart1: 'ركائز الموقع',
    foundationsTitlePart2Neon: 'الاحترافي الناجح',
    foundationsIntro:
      'لا يعتمد نجاح الموقع على الشكل وحده، بل على تكامل الوضوح والسرعة وسهولة الاستخدام وقابلية الفهم من محركات البحث.',
    foundations: [
      {
        title: 'تصفح بسيط وواضح',
        body: 'وصول سريع للزائر إلى الخدمات والمعلومات ووسائل الاتصال.',
      },
      {
        title: 'توافق كامل مع الجوال',
        body: 'تكيف القوائم والأزرار والنماذج مع الحاسوب واللوحي والهاتف.',
      },
      {
        title: 'محتوى منظم ومقنع',
        body: 'ترتيب العناوين والفقرات وأزرار التواصل وفق احتياجات العميل.',
      },
      {
        title: 'صفحات سريعة التحميل',
        body: 'ضغط الصور والملفات التقنية لتقليل وقت الانتظار.',
      },
      {
        title: 'نماذج تواصل موثوقة',
        body: 'نماذج قصيرة وآمنة مع تأكيد واضح عند الإرسال.',
      },
      {
        title: 'أسس سيو نظيفة',
        body: 'عناوين دقيقة ووصف مناسب ومحتوى مفيد وروابط داخلية متماسكة.',
      },
    ],
    moroccoBadge: 'حضور محلي ووطني',
    moroccoTitlePart1: 'تصميم مواقع الدار البيضاء',
    moroccoTitlePart2Neon: 'وكل مدن المغرب',
    moroccoParagraphs: [
      'العمل مع وكالة متواجدة في الدار البيضاء يسهل التواصل المباشر وفهم السوق المغربي وسلوك العملاء.',
      'تواكب AssurLead Communication مؤسسات في الدار البيضاء وباقي مدن المغرب حضورياً أو عن بعد، مع إمكانية بناء مواقع متعددة اللغات للوصول إلى أسواق أوسع.',
    ],
    marketTitle: 'موقع متكيف مع سوقك وعملائك',
    marketParagraphs: [
      'يُبنى الموقع حسب أولويات جمهورك: تسهيل العنوان والهاتف وواتساب للعملاء المحليين، أو تعدد الصفحات واللغات للشركات ذات الانتشار الوطني والدولي.',
    ],
    complementaryTitle: 'خبرات مكملة لتصميم المواقع',
    complementaryCards: [
      {
        title: 'التسويق الرقمي والسيو',
        body: 'تعزيز ظهور الشركة على جوجل وتنسيق الحملات مع الموقع.',
        ctaLabel: 'اكتشف خدمات السيو بالدار البيضاء',
        frPath: '/referencement-seo-casablanca',
      },
      {
        title: 'التصميم الجرافيكي وUI/UX',
        body: 'توحيد الهوية البصرية وتجربة المستخدم عبر مختلف الواجهات.',
        ctaLabel: 'اكتشف مجالات خبرتنا',
        frPath: '/expertise',
      },
      {
        title: 'مرجعيات ومشاريع',
        body: 'الاطلاع على القطاعات التي واكبتها AssurLead Communication في المغرب.',
        ctaLabel: 'استعراض المجالات المنجزة',
        frPath: '/realisations',
      },
    ],
    faqBadge: 'الأسئلة الشائعة',
    faqTitlePart1: 'أسئلة شائعة حول تصميم',
    faqTitlePart2Neon: 'المواقع في الدار البيضاء',
    faqItems: [
      {
        question: 'كم تكلفة تصميم موقع ويب في الدار البيضاء؟',
        answer:
          'تبدأ الباقات من 2 000 درهم للموقع التعريفي Starter و4 500 درهم لباقة Growth و8 000 درهم لباقة Lead Engine و12 000 درهم+ للمشاريع المتخصصة والمتاجر، مع صيانة واستضافة من 100 إلى 200 درهم شهرياً.',
      },
      {
        question: 'ما هي المدة اللازمة لإنجاز الموقع؟',
        answer:
          'يتم التسليم خلال 10 إلى 14 يوم عمل حسب الباقة وجاهزية المحتوى، بعد تقديم تدقيق مجاني خلال 48 ساعة عمل.',
      },
      {
        question: 'هل سيكون الموقع متوافقاً مع الهواتف الذكية؟',
        answer:
          'نعم، جميع المواقع تُصمم وفق أولوية الجوال لضمان سرعة التصفح وسهولة النقر على الهاتف وواتساب.',
      },
      {
        question: 'هل يمكنكم إعادة تصميم موقع موجود حالياً؟',
        answer:
          'نعم، ننفذ إعادة تصميم شاملة تحافظ على الصفحات المفيدة وتحدث التصميم والسرعة وتجربة المستخدم والسيو.',
      },
      {
        question: 'هل السيو الطبيعي مشمول في تصميم الموقع؟',
        answer:
          'نعم، كل موقع يُبنى بهيكلة عناوين سليمة، بيانات Schema.org، وسرعة تحميل عالية لرفع الترتيب في نتائج بحث الدار البيضاء والمغرب.',
      },
      {
        question: 'هل سأتمكن من تعديل الموقع بعد النشر؟',
        answer:
          'نعم، نهيئ لك بنية مرنة مع مواكبة للتعديلات وصيانة تقنية مستمرة.',
      },
      {
        question: 'هل توفرون الاستضافة واسم النطاق؟',
        answer:
          'نعم، تشمل الباقات اسم النطاق (.ma أو .com) والاستضافة الآمنة بشهادة SSL مع ترافيك غير محدود.',
      },
      {
        question: 'هل تصممون مواقع لشركات الدار البيضاء فقط؟',
        answer:
          'لا، رغم تمركزنا في الدار البيضاء نخدم الشركات في الرباط ومراكش وطنجة وفاس وأكادير وكل مدن المغرب.',
      },
      {
        question: 'هل تنشئون متاجر إلكترونية؟',
        answer:
          'نعم، نصمم متاجر إلكترونية بكتالوج متكامل وسلة طلب سهلة وربط الدفع الإلكتروني وخيارات التوصيل.',
      },
      {
        question: 'ما المعلومات الواجب تجهيزها قبل البدء؟',
        answer:
          'يكفي تقديم وصف مبسط لنشاطك، قائمة الخدمات أو المنتجات، بيانات التواصل والشعار إن توفر، ونساعدك في صياغة وهيكلة الباقي.',
      },
    ],
    contactBadge: 'لديك مشروع موقع إلكتروني؟',
    contactTitle: 'هل لديك مشروع إنشاء موقع ويب؟',
    contactSub:
      'سواء كنت تستعد لإنشاء موقع تعريفي أو متجر إلكتروني أو تجديد موقع قائم، شاركنا نشاطك وأهدافك لنعد لك دراسة وعرض سعر مخصصين.',
    signatureTagline: 'AssurLead Communication – صناعة القيمة الرقمية منذ 2007',
    footerLinks: [
      { label: 'تصميم مواقع الدار البيضاء', frPath: '/creation-site-web-casablanca' },
      { label: 'تصميم مواقع المغرب', frPath: '/creation-site-web-maroc' },
      { label: 'تحسين السيو الدار البيضاء', frPath: '/referencement-seo-casablanca' },
      { label: 'الخبرات الرقمية', frPath: '/expertise' },
      { label: 'الأعمال المنجزة', frPath: '/realisations' },
      { label: 'اتصل بنا', frPath: '/contact' },
    ],
  },
  en: {
    heroBadge: 'CASABLANCA & GREATER CASABLANCA',
    breadcrumbLabel: 'Casablanca Web Design',
    h1: 'Website design in Casablanca',
    h1Highlight: 'professional, fast & scalable websites',
    intro:
      'Corporate showcase sites, e-commerce stores, redesigns, hosting, and maintenance: AssurLead Communication builds professional, fast, and scalable websites in Casablanca tailored to businesses, retailers, associations, liberal professions, and project founders.',
    whatsappMsg:
      'Hello AssurLead Communication, I would like to discuss a website creation or redesign project in Casablanca and request a quote.',
    heroCtaQuote: 'Request a quote',
    pillarsSectionBadge: 'TURNKEY SOLUTIONS',
    pillarsTitlePart1: 'Websites built to',
    pillarsTitlePart2Neon: 'perform and scale',
    pillars: [
      {
        title: 'Corporate showcase, online store & e-commerce design',
        body: 'We craft ergonomic, high-performing websites that help you attract more clients. Whether launching a new venture or upgrading an existing site with a reliable partner, we deliver fast, effective results without surprises.',
        ctaLabel: 'Request a quote',
        ctaHref: '#formulaire-audit',
        ctaIsAnchor: true,
      },
      {
        title: 'Domain name, web hosting & email marketing',
        body: 'Our turnkey packages cover website creation, domain registration, and hosting on secure, high-availability infrastructure with unlimited monthly bandwidth so your site stays fast even during traffic surges.',
        ctaLabel: 'View pricing plans',
        ctaHref: '#formules-casablanca',
        ctaIsAnchor: true,
      },
      {
        title: 'Maintenance, updates, migration or redesign of your existing website',
        body: 'Dealing with an unresponsive provider or an outdated website? Reach out to AssurLead Communication for proactive support, full site migration, or a budget-controlled redesign backed by our satisfaction commitment.',
        ctaLabel: 'Contact us',
        ctaHref: '#formulaire-audit',
        ctaIsAnchor: true,
      },
    ],
    refonteBannerBadge: 'WEBSITE REDESIGN CASABLANCA',
    refonteBannerTitle: 'Looking to redesign your existing website?',
    refonteBannerBody:
      'Not getting the commercial return you expected, or dealing with an outdated layout and slow mobile navigation? AssurLead Communication guarantees a durable, scalable solution while keeping your budget under control.',
    refonteBannerSub: 'Let us build your website together — engineered for long-term commercial reliability.',
    refonteBannerCta: 'Get started · Request a quote',
    editorialBadge: 'END-TO-END SUPPORT',
    editorialTitlePart1: 'A professional website to',
    editorialTitlePart2Neon: 'grow your business',
    editorialParagraphs: [
      'Building a website goes far beyond putting a few pages online. Your website must explain your business clearly, reassure prospective buyers, make contacting you effortless, and support your sales goals.',
      'Based in Casablanca, AssurLead Communication builds tailored websites for companies, shops, institutions, liberal professions, and project leaders—adapting every architecture to your market positioning and customer expectations.',
      'Choosing an experienced agency with proven track record reduces the risk of having to rebuild from scratch months later. AssurLead Communication has delivered hundreds of websites and supported over 600 clients, often rescuing projects after low-cost initial builds fell short.',
      'We handle the complete scope: page architecture, copy structuring, visual design, development, mobile responsiveness, hosting, launch, foundational SEO, ongoing maintenance, and future upgrades.',
    ],
    siteTypesBadge: 'WEBSITE TYPES',
    siteTypesTitlePart1: 'Which website structure fits',
    siteTypesTitlePart2Neon: 'your Casablanca business?',
    siteTypesIntro:
      'Every project starts with matching features to real commercial goals—keeping architectures clear and scalable without unnecessary bloat.',
    siteTypes: [
      {
        badge: 'CORPORATE SHOWCASE',
        title: 'Professional business showcase website',
        description:
          'Presents your company, core services, credentials, and direct contact routes to win more qualified inquiries.',
        bullets: [
          'Clear presentation of your activity',
          'Dedicated service pages',
          'Short contact & quote form',
          'Responsive mobile display',
          'Clean technical SEO baseline',
          'Scalable architecture',
        ],
      },
      {
        badge: 'ONLINE STORE',
        title: 'E-commerce website & online shop',
        description:
          'Structured product discovery, reassuring buyer journey, and friction-free checkout.',
        bullets: [
          'Organized product catalog',
          'Categories & detailed product pages',
          'Shopping cart & checkout flow',
          'Compatible payment solutions',
          'Delivery & shipping workflows',
          'Admin onboarding & guidance',
        ],
      },
      {
        badge: 'INSTITUTIONS & NGOs',
        title: 'Institutional or association website',
        description:
          'Organizes substantial information cleanly so missions, projects, downloads, and news stay easy to navigate.',
        bullets: [
          'Structured navigation tree',
          'Organization & governance overview',
          'Projects & initiatives showcase',
          'News & resource center',
          'Downloadable documents',
          'Custom inquiry forms',
        ],
      },
      {
        badge: 'CAMPAIGN FUNNELS',
        title: 'Landing pages & ad campaign funnels',
        description:
          'Focused around one commercial offer or digital marketing campaign to turn paid clicks into measurable leads.',
        bullets: [
          'Targeted value proposition',
          'Clear visual hierarchy',
          'High-visibility CTAs',
          'Conversion-focused form',
          'Event & lead tracking',
          'Ready for Search & Social Ads',
        ],
      },
    ],
    stepsBadge: 'DELIVERY PROCESS',
    stepsTitlePart1: 'Six clear steps to build',
    stepsTitlePart2Neon: 'your website',
    stepsIntro:
      'Every build begins by mapping your business reality so design, copy, and technical execution serve real clients.',
    steps: [
      {
        num: '01',
        title: 'Project & goal analysis',
        body: 'Define site objectives, target audiences, key services, required features, and commercial priorities.',
      },
      {
        num: '02',
        title: 'Information architecture',
        body: 'Organize pages cleanly with a distinct purpose for every URL and effortless navigation.',
      },
      {
        num: '03',
        title: 'Content & copy preparation',
        body: 'Structure copy, visuals, and trust elements prior to integration—refining existing copy where helpful.',
      },
      {
        num: '04',
        title: 'Custom visual UI design',
        body: 'Align layout and visual identity with your sector while preserving top readability.',
      },
      {
        num: '05',
        title: 'Development & QA testing',
        body: 'Build and verify across desktop, tablet, and mobile viewports—checking forms, links, and speed.',
      },
      {
        num: '06',
        title: 'Launch & ongoing care',
        body: 'Deploy on secure hosting and support ongoing maintenance, security updates, and improvements.',
      },
    ],
    refonteBadge: 'SITE MODERNIZATION',
    refonteTitlePart1: 'Website redesign in',
    refonteTitlePart2Neon: 'Casablanca',
    refonteParagraphs: [
      'A site can stay online while failing commercially due to outdated design, poor mobile usability, slow pages, or confusing content.',
      'A structured redesign builds on your existing assets—retaining valuable copy while upgrading visuals, speed, UX, and SEO.',
    ],
    refontePortfolioCta: 'Explore our work by domain',
    refonteReasonsTitle: 'Why redesign an existing website?',
    refonteReasons: [
      'Modernize company brand image',
      'Improve smartphone usability',
      'Clarify offered services',
      'Increase direct contact inquiries',
      'Remove outdated redundant pages',
      'Cut page loading times',
      'Strengthen organic SEO foundations',
      'Simplify future content updates',
      'Align site with new services',
    ],
    foundationsBadge: 'QUALITY BENCHMARKS',
    foundationsTitlePart1: 'Six foundations of a',
    foundationsTitlePart2Neon: 'professional website',
    foundationsIntro:
      'True performance requires design, usability, speed, and search readiness working together.',
    foundations: [
      {
        title: 'Simple navigation',
        body: 'Visitors immediately locate services, proof points, and contact channels.',
      },
      {
        title: 'Mobile-ready layout',
        body: 'Menus, buttons, forms, and images adapt cleanly across desktop, tablet, and mobile.',
      },
      {
        title: 'Well-structured content',
        body: 'Headings, paragraphs, and calls-to-action follow real buyer questions.',
      },
      {
        title: 'Fast loading speed',
        body: 'Optimized media and lean bundles eliminate frustrating wait times.',
      },
      {
        title: 'Reliable contact forms',
        body: 'Short, secure forms with clear confirmation and immediate delivery.',
      },
      {
        title: 'Clean SEO foundations',
        body: 'Distinct page topics, unique titles, structured Schema.org data, and strong internal links.',
      },
    ],
    moroccoBadge: 'LOCAL & NATIONAL REACH',
    moroccoTitlePart1: 'Website design in Casablanca',
    moroccoTitlePart2Neon: 'and across Morocco',
    moroccoParagraphs: [
      'Working with a Casablanca-based agency makes collaboration smoother and ensures real familiarity with Moroccan customer expectations.',
      'AssurLead Communication supports businesses in Casablanca and across Morocco—in person or remotely—with multi-city or multilingual setups when you serve wider markets.',
    ],
    marketTitle: 'Built around your market & buyers',
    marketParagraphs: [
      'Whether prioritizing local phone/WhatsApp inquiries in Casablanca or multi-city multilingual visibility nationwide, every element is calibrated to how your buyers contact you.',
    ],
    complementaryTitle: 'Complementary digital services',
    complementaryCards: [
      {
        title: 'Digital marketing & SEO',
        body: 'Grow qualified Google visibility and align campaigns directly with your website.',
        ctaLabel: 'Explore Casablanca SEO',
        frPath: '/referencement-seo-casablanca',
      },
      {
        title: 'Graphic & UI/UX design',
        body: 'Craft consistent visual branding and user interfaces across every channel.',
        ctaLabel: 'Explore 360° expertise',
        frPath: '/expertise',
      },
      {
        title: 'Client references',
        body: 'Browse industries and domains served by AssurLead Communication.',
        ctaLabel: 'View work by domain',
        frPath: '/realisations',
      },
    ],
    faqBadge: 'FREQUENTLY ASKED QUESTIONS',
    faqTitlePart1: 'Casablanca web design',
    faqTitlePart2Neon: 'FAQ',
    faqItems: [
      {
        question: 'How much does website design cost in Casablanca?',
        answer:
          'Clear plans start at 2,000 MAD (Starter), 4,500 MAD (Growth local SEO), 8,000 MAD (Lead Engine), and 12,000 MAD+ (custom or e-commerce), with transparent monthly hosting, SSL, and maintenance from 100 to 200 MAD/month.',
      },
      {
        question: 'How long does it take to launch a website?',
        answer:
          'Complete launch takes 10 to 14 business days depending on scope and content validation, starting with a free 48-business-hour audit.',
      },
      {
        question: 'Will the website work properly on smartphones?',
        answer:
          'Yes. Every site is engineered mobile-first with instant touch-friendly WhatsApp, call, and form journeys.',
      },
      {
        question: 'Can you redesign an existing website?',
        answer:
          'Yes. We audit existing assets, modernize visuals and mobile performance, keep useful content, and preserve SEO equity.',
      },
      {
        question: 'Is SEO included when building the site?',
        answer:
          'Yes. Clean heading hierarchy, unique metadata, fast Core Web Vitals, and Schema.org markup are built in from day one.',
      },
      {
        question: 'Can I update the website after launch?',
        answer:
          'Yes, alongside full technical maintenance, backups, security monitoring, and ongoing improvements.',
      },
      {
        question: 'Do you handle hosting and domain registration?',
        answer:
          'Yes, including .ma or .com domains, high-availability SSL/HTTPS hosting, unlimited bandwidth, and business email setup.',
      },
      {
        question: 'Do you work only with Casablanca businesses?',
        answer:
          'No. From Casablanca we also serve clients across Rabat, Marrakech, Tangier, Fez, Agadir, and nationwide.',
      },
      {
        question: 'Do you build online e-commerce stores?',
        answer:
          'Yes, including product catalogs, categories, cart/checkout flows, payment integration, and delivery workflows.',
      },
      {
        question: 'What should I prepare before starting a website project?',
        answer:
          'A short overview of your services/products, contact channels, brand logo if available, and key business goals—we help organize the rest.',
      },
    ],
    contactBadge: 'HAVE A WEBSITE PROJECT?',
    contactTitle: 'Ready to launch or redesign your website?',
    contactSub:
      'Planning a corporate showcase site, online store, or website redesign? Tell us about your business, goals, and key features so we can prepare your free study.',
    signatureTagline: 'AssurLead Communication – Creating digital value since 2007',
    footerLinks: [
      { label: 'Website design Casablanca', frPath: '/creation-site-web-casablanca' },
      { label: 'Website design Morocco', frPath: '/creation-site-web-maroc' },
      { label: 'Local SEO Casablanca', frPath: '/referencement-seo-casablanca' },
      { label: 'Full technical expertise', frPath: '/expertise' },
      { label: 'Portfolio by domain', frPath: '/realisations' },
      { label: 'Contact us', frPath: '/contact' },
    ],
  },
};
