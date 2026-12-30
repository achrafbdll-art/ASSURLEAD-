import type { Locale } from '../config/site';
import type { FaqItem } from '../types/seo';

export interface HomeCitySticker {
  name: string;
  cls: string;
  to: string | null;
}

export type ShowcaseCategory = 'web' | 'seo' | 'whatsapp';

export interface ShowcaseWorkItem {
  id: string;
  index: string;
  to: string;
  categories: ShowcaseCategory[];
  meta: string;
  title: string;
  metric: string;
  imageKey: 'sechkili' | 'elomrani' | 'nordair' | 'anfa';
  imageAlt: string;
}

export interface TechStackCardItem {
  num: string;
  to: string;
  icon: 'bolt' | 'map' | 'whatsapp' | 'canvas' | 'access' | 'chart';
  title: string;
  description: string;
}

export interface HomePageContent {
  pageSlug: string;
  seo: {
    title: string;
    description: string;
    keywords: string;
    canonicalPath: string;
  };
  newYear2027: {
    kicker: string;
    headline: string;
    offer: string;
    message: string;
    celebrateLabel: string;
    celebrateAria: string;
    ctaHero: string;
    ctaOffers: string;
    aria: string;
    whatsappMessage: string;
  };
  hero: {
    h1Line1: string;
    h1Line2: string;
    flagLabel: string;
    paragraphBeforeMaroc: string;
    marocLinkLabel: string;
    paragraphBeforeAudit: string;
    auditStrong: string;
    paragraphAfterAudit: string;
    mechanismSteps: ReadonlyArray<{ label: string; highlight?: boolean }>;
    primaryCta: string;
    callPrefix: string;
    heroWhatsappMsg: string;
    partnersAria: string;
    partnersLabel: string;
    marqueeItems: ReadonlyArray<string>;
  };
  statsStripe: ReadonlyArray<{ num: string; label: string }>;
  diagnosticCallout: {
    badge: string;
    title: string;
    description: string;
    cta: string;
    to: string;
  };
  difference: {
    imgAlt: string;
    badge: string;
    titlePart1: string;
    titleVs: string;
    titlePart2: string;
    subPart1: string;
    subPart2: string;
    colFeature: string;
    colClassic: string;
    colAssurlead: string;
    rows: ReadonlyArray<{
      feature: string;
      classic: string;
      assurleadStrong: string;
      assurleadRest: string;
    }>;
    mobileHint: string;
  };
  methode: {
    badge: string;
    titlePart1: string;
    titlePart2: string;
    subtitle: string;
    steps: ReadonlyArray<{
      num: string;
      title: string;
      body: string;
      tag: string;
      linkLabel: string;
      linkTo: string;
      icon: 'compass' | 'gauge' | 'mappin' | 'check';
    }>;
  };
  techShowcase: {
    badge: string;
    titlePart1: string;
    titlePart2Neon: string;
    lead: string;
    filterAria: string;
    filters: ReadonlyArray<{ id: 'all' | ShowcaseCategory; label: string }>;
    works: ReadonlyArray<ShowcaseWorkItem>;
    stackKicker: string;
    stackTitle: string;
    stackSubtitle: string;
    stackAllLabel: string;
    stackAllTo: string;
    cardCta: string;
    prevLabel: string;
    nextLabel: string;
    carouselAria: string;
    dotsAria: string;
    cards: ReadonlyArray<TechStackCardItem>;
  };
  offers: {
    titlePart1: string;
    titlePart2: string;
    chooseLabel: string;
    maintenanceTitlePrefix: string;
    maintenanceRange: string;
    maintenanceBody: string;
    quoteCta: string;
  };
  sectors: {
    badge: string;
    topLine: string;
    giantLine1: string;
    giantLine2Neon: string;
    bottomLine: string;
    ctaLabel: string;
    cards: ReadonlyArray<{
      to: string;
      icon: 'shield' | 'medical' | 'law' | 'realestate' | 'restaurant';
      title: string;
      description: string;
    }>;
    proofTitle: string;
    proofPlaceholder: string;
    proofHint: string;
  };
  faq: {
    badge: string;
    titlePart1: string;
    titlePart2Neon: string;
    items: FaqItem[];
  };
  contact: {
    badge: string;
    topLine: string;
    giantTitleNeon: string;
    bottomLine: string;
    cityPrompt: string;
    casaInlinePrefix: string;
    casaInlineLabel: string;
    anchorCta: string;
    citiesAria: string;
    cities: ReadonlyArray<HomeCitySticker>;
    cityWhatsappTemplate: (cityName: string) => string;
    exclusivityTitle: string;
    exclusivityBody: string;
    emailLabel: string;
    whatsappLabel: string;
    phoneLabel: string;
    addressLabel: string;
    addressValue: string;
  };
}

export const HOME_CONTENT: Record<Locale, HomePageContent> = {
  fr: {
    pageSlug: 'accueil',
    seo: {
      title: 'Création site internet Casablanca et leads | AssurLeadCom',
      description:
        'Création site internet Casablanca, assurance Maroc et génération de leads : SEO Google et WhatsApp intégré pour PME et courtiers. Audit gratuit 48 h.',
      keywords:
        'assurance Maroc, création site internet Casablanca, génération de leads, création site internet Maroc, référencement, AssurLeadCom',
      canonicalPath: '/',
    },
    newYear2027: {
      kicker: 'Édition Spéciale Fin d’Année',
      headline: 'Meilleurs vœux pour l’an 2027',
      offer: 'Frais de maintenance offerts pour 12 mois',
      message:
        'Toute l’équipe AssurLeadCom vous souhaite une année 2027 prospère, sereine et riche en nouveaux clients.',
      celebrateLabel: 'Célébrer 2027',
      celebrateAria: 'Animer le bonhomme 3D et lancer les confettis 2027',
      ctaHero: 'Découvrir nos offres 2027',
      ctaOffers: 'Profiter des 12 mois offerts',
      aria: 'Vœux de fin d’année 2027 : Meilleurs vœux pour l’an 2027 et frais de maintenance offerts pour 12 mois',
      whatsappMessage:
        'Bonjour AssurLeadCom, meilleurs vœux pour 2027 ! Je souhaite profiter de l’offre Nouvel An 2027 : frais de maintenance offerts pour 12 mois.',
    },
    hero: {
      h1Line1: 'Création de site web au Maroc',
      h1Line2: 'architecture commercial digital & SEO national',
      flagLabel: 'Maroc',
      paragraphBeforeMaroc:
        'AssurLead Communication accompagne les agences d’assurance et les entreprises marocaines pour faire de leur site Internet un véritable outil commercial — ',
      marocLinkLabel: 'création de site web Maroc',
      paragraphBeforeAudit:
        ' : meilleure visibilité sur Google, intégration directe de WhatsApp et parcours conçus pour générer des appels, messages et demandes de devis, avec ',
      auditStrong: 'audit gratuit sous 48 h ouvrées',
      paragraphAfterAudit: '.',
      mechanismSteps: [
        { label: 'Audit sous 48 h ouvrées' },
        { label: 'Site Rapide & SEO' },
        { label: 'Google & Maps' },
        { label: 'WhatsApp & Appel' },
        { label: 'Suivi Mensuel', highlight: true },
      ],
      primaryCta: 'Demander mon analyse gratuite',
      callPrefix: 'Appeler',
      heroWhatsappMsg:
        'Bonjour AssurLeadCom, je souhaite demander mon analyse gratuite (audit gratuit sous 48 h ouvrées) pour mon site web au Maroc.',
      partnersAria: 'Secteurs et entreprises accompagnés au Maroc',
      partnersLabel: 'Secteurs & Entreprises Accompagnés au Maroc',
      marqueeItems: [
        'ASSURANCE & COURTAGE',
        'SANTÉ & CLINIQUES',
        'CABINETS D’AVOCATS',
        'IMMOBILIER & PROMOTION',
        'RESTAURATION & SERVICES',
      ],
    },
    statsStripe: [
      {
        num: '24/7',
        label: 'Capture continue d’appels, WhatsApp & demandes de devis',
      },
      {
        num: '48 h',
        label: 'Audit gratuit sous 48 h ouvrées & plan d’action prioritaire',
      },
      {
        num: '10-14j',
        label: 'Livraison en 10 à 14 jours ouvrés (selon formule) · WhatsApp 1 clic',
      },
    ],
    diagnosticCallout: {
      badge: 'ANALYSE GRATUITE & DIAGNOSTIC SOUS 48 H OUVRÉES',
      title:
        'Pourquoi vos visiteurs ne se transforment-ils pas en demandes clients ?',
      description:
        'Sur smartphone au Maroc, pages lentes, manque de réassurance ou bouton WhatsApp absent font fuir vos prospects. Demandez votre audit gratuit sous 48 h ouvrées.',
      cta: 'Consulter le Diagnostic',
      to: '/contact',
    },
    difference: {
      imgAlt:
        'Infrastructure digitale professionnelle AssurLeadCom pour entreprises au Maroc',
      badge: 'Proposition Recommandée',
      titlePart1: 'Simple Vitrine',
      titleVs: 'vs',
      titlePart2: 'Système Commercial Complet',
      subPart1:
        'Chaque étape est pensée pour capter la demande locale au Maroc',
      subPart2:
        '— et transformer vos visiteurs en appels, messages WhatsApp et devis.',
      colFeature: 'Critère',
      colClassic: 'Simple Site Vitrine',
      colAssurlead: 'Système Commercial AssurLeadCom',
      rows: [
        {
          feature: 'Objectif',
          classic:
            'Exister pour la forme sans orienter le visiteur vers un appel ou un devis.',
          assurleadStrong: 'Outil commercial actif',
          assurleadRest: ' générant appels, WhatsApp et devis.',
        },
        {
          feature: 'Visibilité Google',
          classic: 'Peu visible sur les recherches « service + ville » locales.',
          assurleadStrong: 'Structure SEO locale',
          assurleadRest: ' — objectif : première page locale, suivi mensuel.',
        },
        {
          feature: 'Parcours Mobile',
          classic:
            'Pages lourdes et appels à l’action relégués en bas de page.',
          assurleadStrong: 'Conception mobile d’abord',
          assurleadRest:
            ' : appel et WhatsApp accessibles dès l’ouverture.',
        },
        {
          feature: 'WhatsApp & Devis',
          classic: 'Formulaire générique ou peu visible, sans relais WhatsApp.',
          assurleadStrong: 'WhatsApp pré-rempli par service',
          assurleadRest: ' & formulaire court qualifiant.',
        },
        {
          feature: 'Google Business Profile',
          classic: 'Fiche Google Maps déconnectée de vos pages prestations.',
          assurleadStrong: 'Cohérence fiche Google & pages locales',
          assurleadRest: ' pour capter la demande de proximité.',
        },
        {
          feature: 'Suivi & Pilotage',
          classic:
            'Aucune mesure des appels, clics WhatsApp ni formulaires envoyés.',
          assurleadStrong: 'Suivi mensuel transparent',
          assurleadRest:
            ' des clics appels, WhatsApp et demandes de devis.',
        },
      ],
      mobileHint:
        'Faites glisser horizontalement sur mobile pour comparer les colonnes',
    },
    methode: {
      badge: 'Déploiement Pragmatique',
      titlePart1: 'De l’Audit Initial',
      titlePart2: 'aux Premiers Appels Entrants.',
      subtitle:
        'Une méthodologie claire pour les dirigeants de PME et cabinets au Maroc : 10 à 14 jours ouvrés (selon formule), sans jargon ni frais cachés.',
      steps: [
        {
          num: '01 / AUDIT · 48 H OUVRÉES',
          title: 'Diagnostic & Cadrage',
          body: 'Analyse de votre présence Google, vérification mobile et remise d’un audit gratuit sous 48 h ouvrées.',
          tag: 'Sans engagement',
          linkLabel: 'Demander l’audit',
          linkTo: '/contact',
          icon: 'compass',
        },
        {
          num: '02 / CONCEPTION RAPIDE',
          title: 'Architecture Mobile & Vitesse',
          body: 'Rédaction orientée client, mise en page mobile d’abord et chargement soigné sans script lourd superflu.',
          tag: 'Core Web Vitals',
          linkLabel: 'Site vitrine Maroc',
          linkTo: '/creation-site-vitrine-maroc',
          icon: 'gauge',
        },
        {
          num: '03 / SEO LOCAL MAROC',
          title: 'Balisage & Google Maps',
          body: 'Structure sémantique Schema.org, URLs propres, maillage ville et alignement avec votre fiche Google Business Profile.',
          tag: 'Référencement Casablanca',
          linkLabel: 'Voir le SEO local',
          linkTo: '/referencement-seo-casablanca',
          icon: 'mappin',
        },
        {
          num: '04 / CONVERSION & SUIVI',
          title: 'WhatsApp, Appels & Devis',
          body: 'Bouton WhatsApp pré-rempli par service, appel direct mobile, formulaire court et objectif : première page locale, suivi mensuel.',
          tag: '10 à 14 jours ouvrés (selon formule)',
          linkLabel: 'Création de site web Maroc',
          linkTo: '/creation-site-web-maroc',
          icon: 'check',
        },
      ],
    },
    techShowcase: {
      badge: 'Architecture 360° & Dispositifs Terrain',
      titlePart1: 'Technologies Déployées',
      titlePart2Neon: '& Pile 360°.',
      lead: 'Parcourez notre pile technique déployée au Maroc : performance mobile Core Web Vitals, SEO local et tunnels WhatsApp.',
      filterAria: 'Filtrer les réalisations par technologie',
      filters: [
        { id: 'all', label: 'Tout voir' },
        { id: 'web', label: 'Web & Conversion' },
        { id: 'seo', label: 'SEO & Google Maps' },
        { id: 'whatsapp', label: 'WhatsApp & B2B' },
      ],
      works: [
        {
          id: 'sechkili',
          index: '01.',
          to: '/realisations',
          categories: ['web', 'seo', 'whatsapp'],
          meta: 'Web & Conversion · SEO Local · Marrakech',
          title: 'Assurances Echkili',
          metric: 'Détails et démo sur demande',
          imageKey: 'sechkili',
          imageAlt:
            'Aperçu du site web Assurances Echkili à Marrakech',
        },
        {
          id: 'elomrani',
          index: '02.',
          to: '/realisations/assurances-el-omrani',
          categories: ['seo', 'whatsapp'],
          meta: 'SEO Local · WhatsApp par Branche · Casablanca',
          title: 'Cabinet Assurances El Omrani',
          metric: 'Détails et démo sur demande',
          imageKey: 'elomrani',
          imageAlt:
            'Parcours mobile Google Maps et WhatsApp pour Assurances El Omrani à Casablanca',
        },
        {
          id: 'nordair',
          index: '03.',
          to: '/realisations',
          categories: ['web', 'seo'],
          meta: 'Génie Climatique B2B · Fiche Google · Tanger',
          title: 'NordAir Solutions',
          metric: 'Détails et démo sur demande',
          imageKey: 'nordair',
          imageAlt: 'Dispositif B2B génie climatique à Tanger',
        },
        {
          id: 'anfa',
          index: '04.',
          to: '/secteurs/cabinet-medical',
          categories: ['web', 'whatsapp'],
          meta: 'Parcours Mobile · WhatsApp par Soin · Casablanca Anfa',
          title: 'Secteur Santé & Cliniques Anfa',
          metric: 'Détails et démo sur demande',
          imageKey: 'anfa',
          imageAlt: 'Interface d’accueil mobile pour cabinet médical à Casablanca',
        },
      ],
      stackKicker: 'SOCLE TECHNIQUE GARANTI',
      stackTitle: '6 fondations techniques intégrées à nos déploiements',
      stackSubtitle:
        'Consultez les fiches d’ingénierie détaillées qui assurent la rapidité, la conformité et le référencement durable de vos plateformes.',
      stackAllLabel: 'Toutes nos pages expertise',
      stackAllTo: '/expertise',
      cardCta: 'Découvrir cette expertise',
      prevLabel: 'Technologie précédente',
      nextLabel: 'Technologie suivante',
      carouselAria: 'Carrousel des technologies 360 degrés',
      dotsAria: 'Pagination du carrousel',
      cards: [
        {
          num: '01',
          to: '/expertise/core-web-vitals',
          icon: 'bolt',
          title: 'Web Performant & Core Vitals',
          description:
            'Pré-rendu statique rapide sans thème lourd, polices auto-hébergées et affichage mobile fluide (LCP < 2,5 s, CLS < 0,1).',
        },
        {
          num: '02',
          to: '/expertise/seo-local-google-maps',
          icon: 'map',
          title: 'SEO Local & Google Maps',
          description:
            'Balisage Schema.org propre, URLs sans .html, maillage métier + ville et objectif : première page locale, suivi mensuel.',
        },
        {
          num: '03',
          to: '/expertise/tunnels-whatsapp-appels',
          icon: 'whatsapp',
          title: 'Tunnels WhatsApp & Appels',
          description:
            'Boutons WhatsApp pré-remplis par prestation, lien direct tel: et formulaires courts orientés demande de devis.',
        },
        {
          num: '04',
          to: '/expertise/design-conceptuel-canvas-2d',
          icon: 'canvas',
          title: 'Design Conceptuel & Canvas 2D',
          description:
            'Motifs Zellige marocains et vagues d’obsidienne en Canvas 2D natif léger, fluides sur mobile sans script WebGL lourd.',
        },
        {
          num: '05',
          to: '/expertise/accessibilite-multilingue',
          icon: 'access',
          title: 'Accessibilité AA & Multilingue URL',
          description:
            'Contrastes AA lisibles, navigation clavier complète et URLs dédiées en français, arabe RTL (/ar) et anglais (/en).',
        },
        {
          num: '06',
          to: '/expertise/tracking-pilotage-continu',
          icon: 'chart',
          title: 'Tracking & Pilotage Continu',
          description:
            'Mesure des événements clics WhatsApp, appels téléphoniques et formulaires avec suivi mensuel transparent.',
        },
      ],
    },
    offers: {
      titlePart1: '4 Formules Claires.',
      titlePart2: 'Zéro Frais Cachés.',
      chooseLabel: 'Choisir',
      maintenanceTitlePrefix: 'Frais de Maintenance, Hébergement & Sécurité :',
      maintenanceRange: '100 à 200 DH / mois',
      maintenanceBody:
        'Forfait mensuel : 100 à 200 DH / mois (hébergement, SSL/HTTPS, sauvegardes et maintenance technique). Livraison en 10 à 14 jours ouvrés (selon formule).',
      quoteCta: 'Demander un devis',
    },
    sectors: {
      badge: 'Secteurs & Preuves Clients au Maroc',
      topLine: 'Des dispositifs concrets',
      giantLine1: 'Pour les entreprises',
      giantLine2Neon: 'marocaines',
      bottomLine: 'orientées résultats',
      ctaLabel: 'Demander mon analyse gratuite',
      cards: [
        {
          to: '/secteurs/assurance',
          icon: 'shield',
          title: 'Assurance & Courtage',
          description:
            'Pages par branche (auto, santé, pro), demande de devis simplifiée et WhatsApp direct vers votre cabinet au Maroc.',
        },
        {
          to: '/secteurs/cabinet-medical',
          icon: 'medical',
          title: 'Cabinet Médical & Santé',
          description:
            'Parcours mobile simplifié, itinéraire Google Maps et prise de rendez-vous directe par spécialité.',
        },
        {
          to: '/secteurs/avocat',
          icon: 'law',
          title: 'Cabinet d’Avocats',
          description:
            'Site institutionnel sobre conforme aux règles déontologiques, avec SEO par domaine de compétence juridique.',
        },
        {
          to: '/secteurs/immobilier',
          icon: 'realestate',
          title: 'Immobilier & Promotion',
          description:
            'Pages programmes ciblées Google local par quartier et prise de rendez-vous visite via WhatsApp.',
        },
        {
          to: '/secteurs/restaurant',
          icon: 'restaurant',
          title: 'Restauration & Services',
          description:
            'Carte mobile ultra-rapide, réservation directe WhatsApp et optimisation complète de la fiche Google Maps.',
        },
      ],
      proofTitle: 'Étude de cas : Assurances El Omrani (Casablanca)',
      proofPlaceholder: 'preuve réelle',
      proofHint:
        'Bloc réservé aux captures Search Console, témoignages signés et données réelles vérifiables avec accord écrit du cabinet (/realisations/assurances-el-omrani).',
    },
    faq: {
      badge: 'Transparence & Engagements',
      titlePart1: 'Questions',
      titlePart2Neon: 'Fréquentes.',
      items: [
        {
          question:
            'En quoi un système commercial AssurLeadCom diffère-t-il d’un simple site vitrine ?',
          answer:
            'Un site vitrine classique se contente de présenter votre activité de manière passive. AssurLeadCom structure vos pages autour des recherches locales de vos prospects au Maroc, intègre des boutons WhatsApp pré-remplis par service et relie votre fiche Google Business Profile pour transformer chaque visite en appel ou demande de devis.',
        },
        {
          question: 'Que contient votre audit gratuit sous 48 h ouvrées ?',
          answer:
            'Nous passons en revue votre visibilité actuelle sur Google et Google Maps dans votre ville, la rapidité d’affichage sur mobile, la clarté de vos parcours d’appel et WhatsApp, ainsi que les actions prioritaires à mener, sans aucun engagement.',
        },
        {
          question: 'Quel est le délai de livraison de votre site web ?',
          answer:
            'La conception, la structuration SEO et la mise en ligne sécurisée HTTPS sont réalisées en 10 à 14 jours ouvrés (selon formule), dès réception de vos éléments métier.',
        },
        {
          question: 'Garantissez-vous une position Top 3 sur Google ?',
          answer:
            'Non : aucun prestataire sérieux ne peut garantir une position précise sur Google, car l’algorithme reste indépendant. Notre engagement porte sur une infrastructure technique propre et un référencement local rigoureux avec objectif : première page locale, suivi mensuel.',
        },
      ],
    },
    contact: {
      badge: 'ANALYSE GRATUITE & SANS ENGAGEMENT',
      topLine: 'Obtenez votre diagnostic',
      giantTitleNeon: 'Sous 48 h ouvrées.',
      bottomLine: 'personnalisé pour votre ville',
      cityPrompt:
        'Cliquez sur votre ville pour accéder à la page locale ou recevoir votre analyse sur WhatsApp :',
      casaInlinePrefix: 'Page dédiée ',
      casaInlineLabel: 'création de site web Casablanca',
      anchorCta: 'Recevoir mon analyse gratuite',
      citiesAria: 'Villes couvertes au Maroc',
      cities: [
        { name: 'Tétouan', cls: 'sticker-tetouan', to: null },
        { name: 'Tanger', cls: 'sticker-tanger', to: '/creation-site-web-tanger' },
        { name: 'Kénitra', cls: 'sticker-kenitra', to: null },
        { name: 'Agadir', cls: 'sticker-agadir', to: '/creation-site-web-agadir' },
        { name: 'Rabat', cls: 'sticker-rabat', to: '/creation-site-web-rabat' },
        { name: 'Mohammedia', cls: 'sticker-mohammedia', to: null },
        {
          name: 'Casablanca',
          cls: 'sticker-casablanca active',
          to: '/creation-site-web-casablanca',
        },
        { name: 'Oujda', cls: 'sticker-oujda', to: null },
        { name: 'Fès', cls: 'sticker-fes', to: '/creation-site-web-fes' },
        {
          name: 'Marrakech',
          cls: 'sticker-marrakech',
          to: '/creation-site-web-marrakech',
        },
        { name: 'Laâyoune', cls: 'sticker-laayoune', to: null },
        { name: 'Meknès', cls: 'sticker-meknes', to: null },
      ],
      cityWhatsappTemplate: (cityName: string) =>
        `Bonjour AssurLeadCom, je souhaite un audit gratuit sous 48 h ouvrées pour mon entreprise à ${cityName}.`,
      exclusivityTitle: 'Audit Offert Sans Engagement',
      exclusivityBody:
        'Vos coordonnées servent uniquement à préparer et vous transmettre votre audit gratuit sous 48 h ouvrées avec un plan d’action adapté à votre ville. Livraison de votre projet en 10 à 14 jours ouvrés (selon formule).',
      emailLabel: 'Email Dédié',
      whatsappLabel: 'Écrire sur WhatsApp',
      phoneLabel: 'Appel Direct',
      addressLabel: 'Adresse & Fiche Google',
      addressValue: 'Casablanca, Maroc · Google Maps',
    },
  },

  ar: {
    pageSlug: 'accueil-ar',
    seo: {
      title: 'تصميم مواقع الدار البيضاء واستقطاب العملاء | AssurLeadCom',
      description:
        'تصميم مواقع الدار البيضاء، تأمين المغرب واستقطاب العملاء عبر السيو وواتساب للشركات ووكلاء التأمين. تدقيق مجاني خلال 48 ساعة عمل.',
      keywords:
        'تأمين المغرب, تصميم مواقع الدار البيضاء, استقطاب العملاء, تصميم مواقع المغرب, السيو المحلي, AssurLeadCom',
      canonicalPath: '/ar',
    },
    newYear2027: {
      kicker: 'تهاني نهاية السنة',
      headline: 'أطيب التمنيات بمناسبة العام الجديد 2027',
      offer: 'مصاريف الصيانة والاستضافة مجانية لمدة 12 شهراً',
      message:
        'فريق AssurLeadCom يتمنى لكم سنة 2027 مليئة بالنجاح والنمو الرقمي واستقطاب عملاء جدد.',
      celebrateLabel: 'احتفل بـ 2027',
      celebrateAria: 'تحريك الشخصية ثلاثية الأبعاد وإطلاق الألعاب الاحتفالية لعام 2027',
      ctaHero: 'اكتشف عروض 2027',
      ctaOffers: 'استفد من 12 شهراً مجاناً',
      aria: 'تهاني نهاية السنة 2027: أطيب التمنيات للعام الجديد 2027 ومصاريف الصيانة مجانية لمدة 12 شهراً',
      whatsappMessage:
        'مرحباً AssurLeadCom، كل عام وأنتم بخير بمناسبة 2027! أرغب في الاستفادة من عرض العام الجديد: مصاريف الصيانة مجانية لمدة 12 شهراً.',
    },
    hero: {
      h1Line1: 'تصميم مواقع الويب في المغرب',
      h1Line2: 'هندسة تجارية رقمية وتحسين محركات البحث على الصعيد الوطني',
      flagLabel: 'المغرب',
      paragraphBeforeMaroc:
        'ترافق وكالة AssurLead Communication وكالات التأمين والشركات المغربية لتحويل موقعها الإلكتروني إلى أداة تجارية فعلية — ',
      marocLinkLabel: 'تصميم موقع ويب المغرب',
      paragraphBeforeAudit:
        ': حضور أقوى على محرك بحث جوجل، ربط مباشر عبر واتساب، ومسار تصفح مصمم لتوليد المكالمات والرسائل وطلبات عروض الأسعار، مع ',
      auditStrong: 'تدقيق مجاني خلال 48 ساعة عمل',
      paragraphAfterAudit: '.',
      mechanismSteps: [
        { label: 'تدقيق خلال 48 ساعة عمل' },
        { label: 'موقع سريع وسيو' },
        { label: 'جوجل والخرائط' },
        { label: 'واتساب ومكالمة' },
        { label: 'متابعة شهرية', highlight: true },
      ],
      primaryCta: 'اطلب تحليلك المجاني الآن',
      callPrefix: 'اتصل بنا',
      heroWhatsappMsg:
        'مرحباً AssurLeadCom، أرغب في طلب التحليل المجاني (تدقيق مجاني خلال 48 ساعة عمل) لموقع شركتي في المغرب.',
      partnersAria: 'القطاعات والشركات المواكبة في المغرب',
      partnersLabel: 'القطاعات والمكاتب المواكبة في المغرب',
      marqueeItems: [
        'التأمين والوساطة',
        'العيادات والمراكز الصحية',
        'مكاتب المحاماة',
        'العقار والإنعاش العقاري',
        'المطاعم والخدمات المحلية',
      ],
    },
    statsStripe: [
      {
        num: '24/7',
        label: 'استقبال متواصل للمكالمات ورسائل واتساب وطلبات الأسعار',
      },
      {
        num: '48h',
        label: 'تدقيق مجاني خلال 48 ساعة عمل مع خطة أولويات عملية',
      },
      {
        num: '10-14j',
        label: 'التسليم خلال 10 إلى 14 يوم عمل (حسب الباقة) وربط واتساب فوري',
      },
    ],
    diagnosticCallout: {
      badge: 'تحليل وتشخيص مجاني خلال 48 ساعة عمل',
      title: 'لماذا لا يتحول زوار موقعك الحالي إلى طلبات عملاء فعلية؟',
      description:
        'على الهاتف في المغرب، بطء التحميل أو غياب عناصر الثقة أو عدم وضوح زر واتساب يفقدك عملاء محتملين. اطلب تدقيقاً مجانياً خلال 48 ساعة عمل.',
      cta: 'اطلب التشخيص المجاني',
      to: '/ar/contact',
    },
    difference: {
      imgAlt: 'بنية رقمية احترافية من AssurLeadCom للشركات والمكاتب في المغرب',
      badge: 'الخيار الموصى به',
      titlePart1: 'موقع تعريفي تقليدي',
      titleVs: 'مقابل',
      titlePart2: 'نظام تجاري متكامل',
      subPart1: 'كل خطوة مصممة لاستقطاب الطلب المحلي في المغرب',
      subPart2:
        '— وتحويل الزوار إلى مكالمات هاتفية ورسائل واتساب وطلبات عروض أسعار.',
      colFeature: 'المعيار',
      colClassic: 'موقع تعريفي تقليدي',
      colAssurlead: 'نظام AssurLeadCom التجاري',
      rows: [
        {
          feature: 'الهدف التجاري',
          classic:
            'حضور شكلي على الإنترنت دون توجيه الزائر نحو الاتصال أو طلب عرض سعر.',
          assurleadStrong: 'أداة تجارية نشطة',
          assurleadRest: ' تجلب المكالمات ورسائل واتساب وطلبات الأسعار.',
        },
        {
          feature: 'الظهور على جوجل',
          classic:
            'ظهور محدود في عمليات البحث المحلية بصيغة «الخدمة + المدينة».',
          assurleadStrong: 'بنية سيو محلية مدروسة',
          assurleadRest: ' — الهدف: الصفحة الأولى محلياً مع متابعة شهرية.',
        },
        {
          feature: 'تجربة الهاتف الجوال',
          classic: 'صفحات ثقيلة وأزرار تواصل مخفية في أسفل الصفحة.',
          assurleadStrong: 'تصميم يبدأ من الجوال',
          assurleadRest:
            ': أزرار الاتصال وواتساب واضحة ومتاحة منذ اللحظة الأولى.',
        },
        {
          feature: 'واتساب وعروض الأسعار',
          classic: 'نموذج تواصل عام وغير بارز دون ربط مخصص بواتساب.',
          assurleadStrong: 'رسائل واتساب معبأة حسب الخدمة',
          assurleadRest: ' مع نموذج طلب مختصر ومؤهل.',
        },
        {
          feature: 'ملف نشاطك على جوجل',
          classic: 'بطاقة خرائط جوجل منفصلة عن صفحات خدمات الموقع.',
          assurleadStrong: 'تناسق ملف جوجل والصفحات المحلية',
          assurleadRest: ' لاستقطاب الباحثين عن خدمات قريبة في مدينتك.',
        },
        {
          feature: 'التتبع والقياس',
          classic:
            'غياب أي قياس فعلي للمكالمات أو نقرات واتساب أو النماذج المرسلة.',
          assurleadStrong: 'متابعة شهرية شفافة',
          assurleadRest: ' لنقرات الاتصال وواتساب وطلبات عروض الأسعار.',
        },
      ],
      mobileHint: 'اسحب أفقياً على الهاتف لمقارنة العمودين بوضوح',
    },
    methode: {
      badge: 'تنفيذ عملي ومنهجي',
      titlePart1: 'من التدقيق الأولي',
      titlePart2: 'إلى أولى المكالمات الواردة.',
      subtitle:
        'منهجية واضحة لمديري الشركات الصغرى والمتوسطة والمكاتب المهنية في المغرب: التسليم خلال 10 إلى 14 يوم عمل (حسب الباقة)، بدون تعقيد أو رسوم خفية.',
      steps: [
        {
          num: '01 / التدقيق · 48 ساعة عمل',
          title: 'التشخيص وتحديد الأهداف',
          body: 'تحليل حضورك على جوجل وفحص سرعة الجوال وتسليم تدقيق مجاني خلال 48 ساعة عمل.',
          tag: 'بدون أي التزام',
          linkLabel: 'اطلب التدقيق',
          linkTo: '/ar/contact',
          icon: 'compass',
        },
        {
          num: '02 / التطوير السريع',
          title: 'هيكلة الجوال والسرعة',
          body: 'صياغة موجهة للعميل، تصميم يضع الجوال أولاً وتحميل خفيف دون إضافات برمجية ثقيلة.',
          tag: 'معايير Core Web Vitals',
          linkLabel: 'موقع تعريفي بالمغرب',
          linkTo: '/ar/creation-site-vitrine-maroc',
          icon: 'gauge',
        },
        {
          num: '03 / السيو المحلي بالمغرب',
          title: 'الوسوم الدلالية وخرائط جوجل',
          body: 'بيانات Schema.org منظمة، روابط نظيفة بدون امتدادات، ربط داخلي للمدن ومواءمة Google Business Profile.',
          tag: 'سيو الدار البيضاء',
          linkLabel: 'استكشف السيو المحلي',
          linkTo: '/ar/referencement-seo-casablanca',
          icon: 'mappin',
        },
        {
          num: '04 / التحويل والمتابعة',
          title: 'واتساب، المكالمات وعروض الأسعار',
          body: 'أزرار واتساب معبأة لكل خدمة، اتصال مباشر من الهاتف، نموذج قصير وهدف: الصفحة الأولى محلياً مع متابعة شهرية.',
          tag: '10 إلى 14 يوم عمل (حسب الباقة)',
          linkLabel: 'تصميم مواقع الويب المغرب',
          linkTo: '/ar/creation-site-web-maroc',
          icon: 'check',
        },
      ],
    },
    techShowcase: {
      badge: 'هندسة 360° وبنية رقمية متكاملة',
      titlePart1: 'التقنيات المعتمدة',
      titlePart2Neon: 'والمنظومة الهندسية 360°.',
      lead: 'استكشف منظومتنا التقنية المعتمدة في المغرب: سرعة الأداء على الهاتف، السيو المحلي، ومسارات التواصل عبر واتساب.',
      filterAria: 'تصفية المشاريع حسب التقنية',
      filters: [
        { id: 'all', label: 'عرض الكل' },
        { id: 'web', label: 'الويب والتحويل' },
        { id: 'seo', label: 'السيو وخرائط جوجل' },
        { id: 'whatsapp', label: 'واتساب و B2B' },
      ],
      works: [
        {
          id: 'sechkili',
          index: '01.',
          to: '/ar/realisations',
          categories: ['web', 'seo', 'whatsapp'],
          meta: 'الويب والتحويل · السيو المحلي · مراكش',
          title: 'تأمينات الشكيلي',
          metric: 'التفاصيل والعرض عند الطلب',
          imageKey: 'sechkili',
          imageAlt: 'نموذج موقع تأمينات الشكيلي في مراكش',
        },
        {
          id: 'elomrani',
          index: '02.',
          to: '/ar/realisations/assurances-el-omrani',
          categories: ['seo', 'whatsapp'],
          meta: 'السيو المحلي · واتساب حسب الفرع · الدار البيضاء',
          title: 'مكتب التأمينات العمراني',
          metric: 'التفاصيل والعرض عند الطلب',
          imageKey: 'elomrani',
          imageAlt: 'تجربة الجوال وخرائط جوجل وواتساب لمكتب التأمينات العمراني بالدار البيضاء',
        },
        {
          id: 'nordair',
          index: '03.',
          to: '/ar/realisations',
          categories: ['web', 'seo'],
          meta: 'الهندسة المناخية B2B · خرائط جوجل · طنجة',
          title: 'NordAir Solutions',
          metric: 'التفاصيل والعرض عند الطلب',
          imageKey: 'nordair',
          imageAlt: 'بوابة شركات الهندسة المناخية B2B في طنجة',
        },
        {
          id: 'anfa',
          index: '04.',
          to: '/ar/secteurs/cabinet-medical',
          categories: ['web', 'whatsapp'],
          meta: 'مسار الجوال · واتساب حسب التخصص · الدار البيضاء أنفا',
          title: 'قطاع العيادات والمراكز الطبية',
          metric: 'التفاصيل والعرض عند الطلب',
          imageKey: 'anfa',
          imageAlt: 'تصميم تجربة المريض على الجوال للعيادات الطبية في الدار البيضاء',
        },
      ],
      stackKicker: 'البنية الهندسية المضمونة',
      stackTitle: '6 ركائز تقنية مدمجة في مشاريعنا',
      stackSubtitle:
        'اطلع على البطاقات التقنية التفصيلية التي تضمن السرعة، الامتثال القانوني، وتصدر نتائج البحث المحلية.',
      stackAllLabel: 'جميع صفحات الخبرة',
      stackAllTo: '/ar/expertise',
      cardCta: 'استكشاف التخصص التقني',
      prevLabel: 'التقنية السابقة',
      nextLabel: 'التقنية التالية',
      carouselAria: 'معرض التقنيات المعتمد في AssurLeadCom',
      dotsAria: 'تنقل صفحات المعرض',
      cards: [
        {
          num: '01',
          to: '/ar/expertise/core-web-vitals',
          icon: 'bolt',
          title: 'أداء فائق ومعايير Core Web Vitals',
          description:
            'توليد مسبق للصفحات بدون قوالب ثقيلة مع خطوط مستضافة محلياً وسرعة عرض فائقة على الجوال.',
        },
        {
          num: '02',
          to: '/ar/expertise/seo-local-google-maps',
          icon: 'map',
          title: 'السيو المحلي وخرائط جوجل',
          description:
            'ترميز Schema.org دقيق وروابط نظيفة مع ربط جغرافي للمدن بهدف الوصول إلى الصفحة الأولى محلياً مع متابعة شهرية.',
        },
        {
          num: '03',
          to: '/ar/expertise/tunnels-whatsapp-appels',
          icon: 'whatsapp',
          title: 'مسارات واتساب والمكالمات',
          description:
            'أزرار واتساب معبأة مسبقاً حسب الخدمة، اتصال مباشر عبر الهاتف ونماذج طلب أسعار مختصرة.',
        },
        {
          num: '04',
          to: '/ar/expertise/design-conceptuel-canvas-2d',
          icon: 'canvas',
          title: 'تصميم مفاهيمي وزليج رقمي Canvas 2D',
          description:
            'زخارف زليج مغربية تفاعلية ومجال الكرات الداكنة بتقنية Canvas 2D الخفيفة دون أي سكريبتات ثقيلة تبطئ الجوال.',
        },
        {
          num: '05',
          to: '/ar/expertise/accessibilite-multilingue',
          icon: 'access',
          title: 'تجربة متعددة اللغات وسهولة الوصول',
          description:
            'تباين لوني مريح للعين مع دعم كامل للعربية من اليمين إلى اليسار (/ar) والفرنسية (/) والإنجليزية (/en).',
        },
        {
          num: '06',
          to: '/ar/expertise/tracking-pilotage-continu',
          icon: 'chart',
          title: 'تتبع وقياس مستمر للنتائج',
          description:
            'قياس دقيق لنقرات واتساب والمكالمات الهاتفية وطلبات العروض مع متابعة شهرية واضحة.',
        },
      ],
    },
    offers: {
      titlePart1: '4 باقات واضحة.',
      titlePart2: 'بدون أي رسوم خفية.',
      chooseLabel: 'اختيار باقة',
      maintenanceTitlePrefix: 'مصاريف الصيانة والاستضافة والأمان:',
      maintenanceRange: '100 إلى 200 درهم / شهر',
      maintenanceBody:
        'اشتراك شهري واضح: من 100 إلى 200 درهم / شهر (الاستضافة، شهادة الأمان SSL/HTTPS، النسخ الاحتياطي والصيانة التقنية). التسليم خلال 10 إلى 14 يوم عمل (حسب الباقة).',
      quoteCta: 'اطلب عرض سعر',
    },
    sectors: {
      badge: 'القطاعات ونماذج الأعمال في المغرب',
      topLine: 'حلول رقمية ملموسة',
      giantLine1: 'للشركات والمكاتب',
      giantLine2Neon: 'المغربية',
      bottomLine: 'الموجهة نحو النتائج',
      ctaLabel: 'اطلب تحليلك المجاني',
      cards: [
        {
          to: '/ar/secteurs/assurance',
          icon: 'shield',
          title: 'التأمين والوساطة',
          description:
            'صفحات متخصصة لكل فرع (السيارات، الصحة، المهنيين)، طلب عرض سعر مبسط وربط واتساب مباشر بمكتبك في المغرب.',
        },
        {
          to: '/ar/secteurs/cabinet-medical',
          icon: 'medical',
          title: 'العيادات والمراكز الطبية',
          description:
            'مسار حجز واضح على الجوال، رابط الاتجاه عبر خرائط جوجل وحجز مواعيد مباشر حسب التخصص الطبي.',
        },
        {
          to: '/ar/secteurs/avocat',
          icon: 'law',
          title: 'مكاتب المحاماة والاستشارة',
          description:
            'موقع مؤسساتي رصين يحترم أخلاقيات المهنة، مع تحسين سيو محلي لكل تخصص قانوني.',
        },
        {
          to: '/ar/secteurs/immobilier',
          icon: 'realestate',
          title: 'العقار والوكالات العقارية',
          description:
            'صفحات للمشاريع والأحياء مستهدفة في بحث جوجل المحلي مع حجز مواعيد المعاينة عبر واتساب.',
        },
        {
          to: '/ar/secteurs/restaurant',
          icon: 'restaurant',
          title: 'المطاعم والخدمات المحلية',
          description:
            'قائمة طعام فائقة السرعة على الهاتف، حجز طاولات عبر واتساب وتحسين متكامل لبطاقة خرائط جوجل.',
        },
      ],
      proofTitle: 'دراسة حالة: مكتب التأمينات العمراني (الدار البيضاء)',
      proofPlaceholder: 'إثبات فعلي موثق',
      proofHint:
        'مساحة مخصصة للقطات Search Console والشهادات الموقعة والأرقام الحقيقية الموثقة بموافقة خطية من المكتب (/ar/realisations/assurances-el-omrani).',
    },
    faq: {
      badge: 'الشفافية والالتزامات',
      titlePart1: 'الأسئلة',
      titlePart2Neon: 'الشائعة.',
      items: [
        {
          question:
            'ما الفرق بين النظام التجاري من AssurLeadCom والموقع التعريفي التقليدي؟',
          answer:
            'الموقع التقليدي يكتفي بعرض نشاطك بشكل جامد. أما AssurLeadCom فتهيكل صفحاتك وفق عمليات البحث المحلية لعملائك في المغرب، وتدمج أزرار واتساب معبأة مسبقاً لكل خدمة وتربط ملف Google Business Profile لتحويل كل زيارة إلى اتصال أو طلب عرض سعر.',
        },
        {
          question: 'ماذا يشمل التدقيق المجاني خلال 48 ساعة عمل؟',
          answer:
            'نفحص حضورك الحالي على جوجل وخرائط جوجل في مدينتك، وسرعة تحميل الموقع على الهاتف الجوال، ووضوح مسارات الاتصال وواتساب، ثم نقدم لك خطة الأولويات العملية دون أي التزام.',
        },
        {
          question: 'ما هي المدة الزمنية لتسليم الموقع الإلكتروني؟',
          answer:
            'يتم التصميم والهيكلة التقنية للسيو والإطلاق الآمن عبر HTTPS خلال 10 إلى 14 يوم عمل (حسب الباقة)، فور استلام معطيات نشاطك.',
        },
        {
          question: 'هل تضمنون المرتبة الثالثة الأولى (Top 3) في جوجل؟',
          answer:
            'لا: لا يمكن لأي جهة مهنية ضمان ترتيب محدد على جوجل لأن خوارزمية البحث مستقلة. التزامنا الفعلي هو بناء بنية تقنية نظيفة وتحسين سيو محلي دقيق بهدف الوصول إلى الصفحة الأولى محلياً مع متابعة شهرية.',
        },
      ],
    },
    contact: {
      badge: 'تحليل مجاني وبدون أي التزام',
      topLine: 'احصل على تشخيص موقعك',
      giantTitleNeon: 'خلال 48 ساعة عمل.',
      bottomLine: 'مخصص لمدينتك ونشاطك',
      cityPrompt:
        'انقر على مدينتك للانتقال إلى صفحتها المحلية أو استلام التحليل عبر واتساب:',
      casaInlinePrefix: 'صفحة مخصصة ',
      casaInlineLabel: 'تصميم موقع ويب الدار البيضاء',
      anchorCta: 'احصل على تحليلك المجاني',
      citiesAria: 'المدن المغطاة في المغرب',
      cities: [
        { name: 'تطوان', cls: 'sticker-tetouan', to: null },
        {
          name: 'طنجة',
          cls: 'sticker-tanger',
          to: '/ar/creation-site-web-tanger',
        },
        { name: 'القنيطرة', cls: 'sticker-kenitra', to: null },
        {
          name: 'أكادير',
          cls: 'sticker-agadir',
          to: '/ar/creation-site-web-agadir',
        },
        { name: 'الرباط', cls: 'sticker-rabat', to: '/ar/creation-site-web-rabat' },
        { name: 'المحمدية', cls: 'sticker-mohammedia', to: null },
        {
          name: 'الدار البيضاء',
          cls: 'sticker-casablanca active',
          to: '/ar/creation-site-web-casablanca',
        },
        { name: 'وجدة', cls: 'sticker-oujda', to: null },
        { name: 'فاس', cls: 'sticker-fes', to: '/ar/creation-site-web-fes' },
        {
          name: 'مراكش',
          cls: 'sticker-marrakech',
          to: '/ar/creation-site-web-marrakech',
        },
        { name: 'العيون', cls: 'sticker-laayoune', to: null },
        { name: 'مكناس', cls: 'sticker-meknes', to: null },
      ],
      cityWhatsappTemplate: (cityName: string) =>
        `مرحباً AssurLeadCom، أرغب في تدقيق مجاني خلال 48 ساعة عمل لنشاطي في مدينة ${cityName}.`,
      exclusivityTitle: 'تدقيق مجاني بدون التزام',
      exclusivityBody:
        'تُستخدم بياناتك حصرياً لإعداد وإرسال التدقيق المجاني خلال 48 ساعة عمل مع خطة عمل تناسب مدينتك. تسليم المشروع خلال 10 إلى 14 يوم عمل (حسب الباقة).',
      emailLabel: 'البريد الإلكتروني المخصص',
      whatsappLabel: 'مراسلة عبر واتساب',
      phoneLabel: 'اتصال مباشر',
      addressLabel: 'العنوان وخريطة جوجل',
      addressValue: 'الدار البيضاء، المغرب · خرائط جوجل',
    },
  },

  en: {
    pageSlug: 'accueil-en',
    seo: {
      title: 'Website Design Casablanca, SEO, Leads | AssurLeadCom',
      description:
        'Website design Casablanca, insurance Morocco, and lead generation: Google SEO and WhatsApp conversion for SMEs and brokers. Free 48h audit.',
      keywords:
        'insurance Morocco, website design Casablanca, lead generation, website design Morocco, local SEO, AssurLeadCom',
      canonicalPath: '/en',
    },
    newYear2027: {
      kicker: 'Year-End Celebration',
      headline: 'Best wishes for the year 2027',
      offer: '12 months of maintenance fees waived',
      message:
        'The AssurLeadCom team wishes your business a prosperous 2027 filled with growth and qualified leads.',
      celebrateLabel: 'Celebrate 2027',
      celebrateAria: 'Animate the 3D character and launch 2027 celebration confetti',
      ctaHero: 'Explore 2027 offers',
      ctaOffers: 'Claim 12 free months',
      aria: 'New Year 2027 greetings: Best wishes for 2027 and 12 months of maintenance fees waived',
      whatsappMessage:
        'Hello AssurLeadCom, happy New Year 2027! I would like to claim the 2027 celebration offer: 12 months of maintenance fees waived.',
    },
    hero: {
      h1Line1: 'Website Creation in Morocco',
      h1Line2: 'digital commercial architecture & national SEO',
      flagLabel: 'Morocco',
      paragraphBeforeMaroc:
        'AssurLead Communication helps insurance agencies and Moroccan businesses turn their website into a practical commercial engine — ',
      marocLinkLabel: 'website design Morocco',
      paragraphBeforeAudit:
        ': stronger local Google visibility, direct WhatsApp routing, and conversion journeys built to generate calls, messages, and quote requests, with a ',
      auditStrong: 'free audit within 48 business hours',
      paragraphAfterAudit: '.',
      mechanismSteps: [
        { label: '48h Business Audit' },
        { label: 'Fast & SEO Site' },
        { label: 'Google & Maps' },
        { label: 'WhatsApp & Call' },
        { label: 'Monthly Tracking', highlight: true },
      ],
      primaryCta: 'Request my free analysis',
      callPrefix: 'Call',
      heroWhatsappMsg:
        'Hello AssurLeadCom, I would like to request my free analysis (free audit within 48 business hours) for my business website in Morocco.',
      partnersAria: 'Sectors and businesses supported in Morocco',
      partnersLabel: 'Industries & Businesses Supported in Morocco',
      marqueeItems: [
        'INSURANCE & BROKERAGE',
        'HEALTHCARE & CLINICS',
        'LAW FIRMS & LEGAL',
        'REAL ESTATE & PROPERTY',
        'HOSPITALITY & LOCAL SERVICES',
      ],
    },
    statsStripe: [
      {
        num: '24/7',
        label: 'Continuous capture of phone calls, WhatsApp chats & quote requests',
      },
      {
        num: '48h',
        label: 'Free audit within 48 business hours & prioritized action plan',
      },
      {
        num: '10-14d',
        label: '10 to 14 business days delivery (by plan) · 1-click WhatsApp',
      },
    ],
    diagnosticCallout: {
      badge: 'FREE ANALYSIS & DIAGNOSTIC WITHIN 48 BUSINESS HOURS',
      title: 'Why aren’t your current visitors turning into client inquiries?',
      description:
        'On mobile across Morocco, slow pages, weak trust signals, or missing WhatsApp buttons cost you leads. Request your free audit within 48 business hours.',
      cta: 'Review the Diagnostic',
      to: '/en/contact',
    },
    difference: {
      imgAlt:
        'AssurLeadCom professional digital infrastructure for Moroccan companies',
      badge: 'Recommended Approach',
      titlePart1: 'Basic Brochure Site',
      titleVs: 'vs',
      titlePart2: 'Complete Lead System',
      subPart1: 'Every stage is engineered to capture local demand in Morocco',
      subPart2:
        '— and turn visitors into phone calls, WhatsApp chats, and quote requests.',
      colFeature: 'Criteria',
      colClassic: 'Basic Brochure Site',
      colAssurlead: 'AssurLeadCom Lead System',
      rows: [
        {
          feature: 'Business Goal',
          classic:
            'Passive online presence with no clear path toward a call or quote.',
          assurleadStrong: 'Active commercial tool',
          assurleadRest:
            ' built to generate phone calls, WhatsApp inquiries, and quotes.',
        },
        {
          feature: 'Google Visibility',
          classic:
            'Low visibility on local “service + city” searches across Morocco.',
          assurleadStrong: 'Local SEO architecture',
          assurleadRest: ' — goal: local first page with monthly tracking.',
        },
        {
          feature: 'Mobile Journey',
          classic:
            'Heavy pages with contact actions buried at the bottom of the screen.',
          assurleadStrong: 'Mobile-first design',
          assurleadRest:
            ': direct call and WhatsApp buttons accessible immediately.',
        },
        {
          feature: 'WhatsApp & Quotes',
          classic:
            'Generic contact form with slow response flow and no WhatsApp routing.',
          assurleadStrong: 'Service-specific pre-filled WhatsApp',
          assurleadRest: ' & concise qualifying form.',
        },
        {
          feature: 'Google Business Profile',
          classic:
            'Google Maps listing disconnected from your core service pages.',
          assurleadStrong: 'Google profile & local page alignment',
          assurleadRest: ' to capture high-intent nearby searches.',
        },
        {
          feature: 'Tracking & Reporting',
          classic:
            'No reliable measurement of calls, WhatsApp taps, or form submissions.',
          assurleadStrong: 'Transparent monthly reporting',
          assurleadRest: ' on phone clicks, WhatsApp taps, and quote requests.',
        },
      ],
      mobileHint: 'Swipe horizontally on mobile to compare both columns',
    },
    methode: {
      badge: 'Pragmatic Rollout',
      titlePart1: 'From Initial Audit',
      titlePart2: 'to Your First Inbound Calls.',
      subtitle:
        'A transparent methodology for SME owners and professional practices in Morocco: 10 to 14 business days (depending on plan), with zero jargon or hidden fees.',
      steps: [
        {
          num: '01 / AUDIT · 48 BUSINESS HOURS',
          title: 'Diagnostic & Scoping',
          body: 'Review of your Google presence, mobile speed check, and delivery of a free audit within 48 business hours.',
          tag: 'No obligation',
          linkLabel: 'Request audit',
          linkTo: '/en/contact',
          icon: 'compass',
        },
        {
          num: '02 / FAST ENGINEERING',
          title: 'Mobile Architecture & Speed',
          body: 'Customer-focused copywriting, mobile-first layout, and clean loading performance free of bloated scripts.',
          tag: 'Core Web Vitals',
          linkLabel: 'Business website Morocco',
          linkTo: '/en/creation-site-vitrine-maroc',
          icon: 'gauge',
        },
        {
          num: '03 / MOROCCO LOCAL SEO',
          title: 'Structured Data & Google Maps',
          body: 'Semantic Schema.org markup, clean extensionless URLs, city internal linking, and Google Business Profile alignment.',
          tag: 'Casablanca SEO',
          linkLabel: 'Explore local SEO',
          linkTo: '/en/referencement-seo-casablanca',
          icon: 'mappin',
        },
        {
          num: '04 / CONVERSION & TRACKING',
          title: 'WhatsApp, Calls & Quotes',
          body: 'Pre-filled WhatsApp links per service, direct mobile calling, concise lead form, and goal: local first page with monthly tracking.',
          tag: '10 to 14 business days (depending on plan)',
          linkLabel: 'Website design Morocco',
          linkTo: '/en/creation-site-web-maroc',
          icon: 'check',
        },
      ],
    },
    techShowcase: {
      badge: '360° Architecture & Field Deployments',
      titlePart1: 'Deployed Technologies',
      titlePart2Neon: '& 360° Stack.',
      lead: 'Explore our technical stack deployed across Morocco: Core Web Vitals speed, local SEO, and WhatsApp lead routing.',
      filterAria: 'Filter projects by technology',
      filters: [
        { id: 'all', label: 'Show All' },
        { id: 'web', label: 'Web & Conversion' },
        { id: 'seo', label: 'SEO & Google Maps' },
        { id: 'whatsapp', label: 'WhatsApp & B2B' },
      ],
      works: [
        {
          id: 'sechkili',
          index: '01.',
          to: '/en/realisations',
          categories: ['web', 'seo', 'whatsapp'],
          meta: 'Web & Conversion · Local SEO · Marrakech',
          title: 'Assurances Echkili',
          metric: 'Details and demo on request',
          imageKey: 'sechkili',
          imageAlt: 'Website preview for Assurances Echkili in Marrakech',
        },
        {
          id: 'elomrani',
          index: '02.',
          to: '/en/realisations/assurances-el-omrani',
          categories: ['seo', 'whatsapp'],
          meta: 'Local SEO · Service-Line WhatsApp · Casablanca',
          title: 'Cabinet Assurances El Omrani',
          metric: 'Details and demo on request',
          imageKey: 'elomrani',
          imageAlt:
            'Mobile Google Maps and WhatsApp flow for Assurances El Omrani in Casablanca',
        },
        {
          id: 'nordair',
          index: '03.',
          to: '/en/realisations',
          categories: ['web', 'seo'],
          meta: 'HVAC & B2B Engineering · Google Maps · Tangier',
          title: 'NordAir Solutions',
          metric: 'Details and demo on request',
          imageKey: 'nordair',
          imageAlt: 'B2B HVAC engineering deployment in Tangier',
        },
        {
          id: 'anfa',
          index: '04.',
          to: '/en/secteurs/cabinet-medical',
          categories: ['web', 'whatsapp'],
          meta: 'Mobile Flow · Treatment WhatsApp · Casablanca Anfa',
          title: 'Healthcare & Anfa Dental Clinics',
          metric: 'Details and demo on request',
          imageKey: 'anfa',
          imageAlt: 'Mobile reception and booking flow for medical clinics in Casablanca',
        },
      ],
      stackKicker: 'CORE ENGINEERING FOUNDATION',
      stackTitle: '6 built-in technical pillars behind every launch',
      stackSubtitle:
        'Explore the technical briefs covering loading speed, local search compliance, WhatsApp conversion funnels, and long-term measurability.',
      stackAllLabel: 'All technical briefs',
      stackAllTo: '/en/expertise',
      cardCta: 'Explore expertise',
      prevLabel: 'Previous technology',
      nextLabel: 'Next technology',
      carouselAria: '360-degree technology stack carousel',
      dotsAria: 'Carousel pagination',
      cards: [
        {
          num: '01',
          to: '/en/expertise/core-web-vitals',
          icon: 'bolt',
          title: 'High-Speed Web & Core Vitals',
          description:
            'Static pre-rendering free of bloated themes, self-hosted fonts, and smooth mobile loading (LCP < 2.5s, CLS < 0.1).',
        },
        {
          num: '02',
          to: '/en/expertise/seo-local-google-maps',
          icon: 'map',
          title: 'Local SEO & Google Maps',
          description:
            'Clean Schema.org markup, extensionless URLs, service + city linking, and goal: local first page with monthly tracking.',
        },
        {
          num: '03',
          to: '/en/expertise/tunnels-whatsapp-appels',
          icon: 'whatsapp',
          title: 'WhatsApp & Direct Call Flows',
          description:
            'Pre-filled WhatsApp buttons by service line, direct tel: triggers, and concise quote intake forms.',
        },
        {
          num: '04',
          to: '/en/expertise/design-conceptuel-canvas-2d',
          icon: 'canvas',
          title: 'Conceptual Design & 2D Canvas',
          description:
            'Moroccan Zellige patterns and interactive dark obsidian wave fields built in lightweight 2D Canvas without heavy WebGL scripts.',
        },
        {
          num: '05',
          to: '/en/expertise/accessibilite-multilingue',
          icon: 'access',
          title: 'AA Accessibility & URL Localization',
          description:
            'High-contrast typography, full keyboard navigation, and dedicated SEO URLs in French, Arabic RTL (/ar), and English (/en).',
        },
        {
          num: '06',
          to: '/en/expertise/tracking-pilotage-continu',
          icon: 'chart',
          title: 'Tracking & Continuous Optimization',
          description:
            'Transparent measurement of WhatsApp clicks, phone calls, and quote submissions with clear monthly reporting.',
        },
      ],
    },
    offers: {
      titlePart1: '4 Transparent Plans.',
      titlePart2: 'Zero Hidden Fees.',
      chooseLabel: 'Choose',
      maintenanceTitlePrefix: 'Maintenance, Hosting & Security:',
      maintenanceRange: '100 to 200 MAD / month',
      maintenanceBody:
        'Monthly retainer: 100 to 200 MAD / month (hosting, SSL/HTTPS security, backups, and technical maintenance). Delivered in 10 to 14 business days (depending on plan).',
      quoteCta: 'Request a quote',
    },
    sectors: {
      badge: 'Industries & Client Evidence in Morocco',
      topLine: 'Concrete systems',
      giantLine1: 'For Moroccan',
      giantLine2Neon: 'businesses',
      bottomLine: 'focused on real leads',
      ctaLabel: 'Request my free analysis',
      cards: [
        {
          to: '/en/secteurs/assurance',
          icon: 'shield',
          title: 'Insurance & Brokerage',
          description:
            'Dedicated coverage pages (auto, health, business), streamlined quote flows, and direct WhatsApp routing to your agency.',
        },
        {
          to: '/en/secteurs/cabinet-medical',
          icon: 'medical',
          title: 'Medical & Healthcare Clinics',
          description:
            'Clean mobile navigation, Google Maps directions, and direct appointment inquiries by medical specialty.',
        },
        {
          to: '/en/secteurs/avocat',
          icon: 'law',
          title: 'Law Firms & Legal Counsel',
          description:
            'Dignified institutional website compliant with bar standards, structured around local practice-area SEO.',
        },
        {
          to: '/en/secteurs/immobilier',
          icon: 'realestate',
          title: 'Real Estate & Developers',
          description:
            'Local neighborhood and property landing pages built for Google search and fast WhatsApp viewing bookings.',
        },
        {
          to: '/en/secteurs/restaurant',
          icon: 'restaurant',
          title: 'Restaurants & Local Services',
          description:
            'Ultra-fast mobile menus, instant WhatsApp table reservations, and complete Google Maps profile optimization.',
        },
      ],
      proofTitle: 'Case Study: Assurances El Omrani (Casablanca)',
      proofPlaceholder: 'verified client proof',
      proofHint:
        'Reserved for Search Console screenshots, signed testimonials, and verifiable real figures with written client consent (/en/realisations/assurances-el-omrani).',
    },
    faq: {
      badge: 'Transparency & Commitments',
      titlePart1: 'Frequently Asked',
      titlePart2Neon: 'Questions.',
      items: [
        {
          question:
            'How does an AssurLeadCom commercial system differ from a standard brochure website?',
          answer:
            'A standard brochure site simply presents your business passively. AssurLeadCom structures every page around local Moroccan search intent, integrates service-specific pre-filled WhatsApp buttons, and aligns your Google Business Profile to convert visits into calls and quote inquiries.',
        },
        {
          question: 'What is included in your free audit within 48 business hours?',
          answer:
            'We evaluate your current Google and Google Maps visibility in your city, mobile loading speed, clarity of call and WhatsApp conversion paths, and prioritized action steps with zero obligation.',
        },
        {
          question: 'What is the delivery timeline for a new website?',
          answer:
            'Design, SEO structuring, and secure HTTPS launch are completed within 10 to 14 business days (depending on plan) once your business materials are received.',
        },
        {
          question: 'Do you guarantee a Top 3 ranking on Google?',
          answer:
            'No: no credible agency can guarantee a specific Google position because search algorithms operate independently. Our commitment is clean technical engineering and rigorous local SEO with goal: local first page with monthly tracking.',
        },
      ],
    },
    contact: {
      badge: 'FREE ANALYSIS · NO OBLIGATION',
      topLine: 'Get your website diagnostic',
      giantTitleNeon: 'Within 48 business hours.',
      bottomLine: 'tailored to your city',
      cityPrompt:
        'Select your city to open its local page or receive your analysis on WhatsApp:',
      casaInlinePrefix: 'Dedicated guide ',
      casaInlineLabel: 'website design Casablanca',
      anchorCta: 'Receive my free analysis',
      citiesAria: 'Cities covered across Morocco',
      cities: [
        { name: 'Tetouan', cls: 'sticker-tetouan', to: null },
        {
          name: 'Tangier',
          cls: 'sticker-tanger',
          to: '/en/creation-site-web-tanger',
        },
        { name: 'Kenitra', cls: 'sticker-kenitra', to: null },
        {
          name: 'Agadir',
          cls: 'sticker-agadir',
          to: '/en/creation-site-web-agadir',
        },
        { name: 'Rabat', cls: 'sticker-rabat', to: '/en/creation-site-web-rabat' },
        { name: 'Mohammedia', cls: 'sticker-mohammedia', to: null },
        {
          name: 'Casablanca',
          cls: 'sticker-casablanca active',
          to: '/en/creation-site-web-casablanca',
        },
        { name: 'Oujda', cls: 'sticker-oujda', to: null },
        { name: 'Fez', cls: 'sticker-fes', to: '/en/creation-site-web-fes' },
        {
          name: 'Marrakech',
          cls: 'sticker-marrakech',
          to: '/en/creation-site-web-marrakech',
        },
        { name: 'Laayoune', cls: 'sticker-laayoune', to: null },
        { name: 'Meknes', cls: 'sticker-meknes', to: null },
      ],
      cityWhatsappTemplate: (cityName: string) =>
        `Hello AssurLeadCom, I would like a free audit within 48 business hours for my company in ${cityName}.`,
      exclusivityTitle: 'Free Audit With Zero Obligation',
      exclusivityBody:
        'Your details are used solely to prepare and deliver your free audit within 48 business hours along with a tailored city action plan. Project delivery in 10 to 14 business days (depending on plan).',
      emailLabel: 'Dedicated Email',
      whatsappLabel: 'Message on WhatsApp',
      phoneLabel: 'Direct Call',
      addressLabel: 'Address & Google Maps',
      addressValue: 'Casablanca, Morocco · Google Maps',
    },
  },
};
