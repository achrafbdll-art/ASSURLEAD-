import type { Locale } from '../config/site';
import type { FaqItem } from '../types/seo';

export type ExpertiseSlug =
  | 'core-web-vitals'
  | 'seo-local-google-maps'
  | 'tunnels-whatsapp-appels'
  | 'design-conceptuel-canvas-2d'
  | 'accessibilite-multilingue'
  | 'tracking-pilotage-continu';

export interface ExpertisePageCopy {
  slug: ExpertiseSlug;
  num: string;
  icon: 'bolt' | 'map' | 'whatsapp' | 'canvas' | 'access' | 'chart';
  frPath: string;
  seo: {
    title: string;
    description: string;
    keywords?: string;
  };
  breadcrumbLabel: string;
  heroBadge: string;
  h1: string;
  h1Highlight: string;
  intro: string;
  whatsappMsg: string;
  mechanismSteps: ReadonlyArray<{ label: string; highlight?: boolean }>;
  comparison: {
    badge: string;
    titlePart1: string;
    titleVs: string;
    titlePart2Neon: string;
    subtitle: string;
    colCriteria: string;
    colStandard: string;
    colAssurlead: string;
    rows: ReadonlyArray<{
      criteria: string;
      standard: string;
      assurleadStrong: string;
      assurleadRest: string;
    }>;
  };
  deliverables: {
    badge: string;
    titlePart1: string;
    titlePart2Neon: string;
    subtitle: string;
    cards: ReadonlyArray<{
      num: string;
      title: string;
      body: string;
      tag: string;
    }>;
  };
  proof: {
    title: string;
    placeholderLabel: string;
    hint: string;
  };
  faq: {
    badge: string;
    titlePart1: string;
    titlePart2Neon: string;
    items: FaqItem[];
  };
}

export interface ExpertiseIndexCopy {
  seo: {
    title: string;
    description: string;
    keywords?: string;
  };
  breadcrumbHome: string;
  breadcrumbExpertise: string;
  heroBadge: string;
  h1: string;
  h1Highlight: string;
  intro: string;
  whatsappMsg: string;
  primaryCta: string;
  callPrefix: string;
  cardExploreLabel: string;
  relatedHeading: string;
  relatedCasablancaLabel: string;
  relatedMoroccoLabel: string;
  relatedPricingLabel: string;
  contactHeading: string;
  contactSub: string;
}

export const EXPERTISE_INDEX_COPY: Record<Locale, ExpertiseIndexCopy> = {
  fr: {
    seo: {
      title: 'Expertise site web, assurance, leads | AssurLeadCom',
      description:
        'Pile technique AssurLeadCom : création site internet Casablanca, solutions assurance Maroc, SEO Core Web Vitals et génération de leads WhatsApp.',
      keywords:
        'expertise AssurLeadCom, création site internet Casablanca, assurance Maroc, génération de leads, Core Web Vitals',
    },
    breadcrumbHome: 'Accueil',
    breadcrumbExpertise: 'Expertise & Pile Technique',
    heroBadge: 'Ingénierie 360° AssurLeadCom',
    h1: 'La pile technologique',
    h1Highlight: 'derrière vos résultats au Maroc',
    intro:
      'Chaque site livré par AssurLeadCom en 10 à 14 jours ouvrés (selon formule) repose sur six briques d’ingénierie indépendantes : vitesse Core Web Vitals, SEO local Google Maps, tunnels WhatsApp, Canvas 2D léger, multilingue par URL et pilotage mesurable.',
    whatsappMsg:
      'Bonjour AssurLeadCom, je souhaite découvrir votre pile technologique et demander un audit gratuit sous 48 h ouvrées.',
    primaryCta: 'Audit gratuit sous 48 h ouvrées',
    callPrefix: 'Appeler',
    cardExploreLabel: 'Voir la fiche technique',
    relatedHeading: 'Pages clés & tarifs associés',
    relatedCasablancaLabel: 'Création de site web Casablanca',
    relatedMoroccoLabel: 'Création de site web Maroc',
    relatedPricingLabel: 'Prix création site web Maroc',
    contactHeading: 'Parlons de votre architecture digitale',
    contactSub:
      'Recevez votre audit gratuit sous 48 h ouvrées avec plan d’action prioritaire pour votre ville et votre secteur.',
  },
  ar: {
    seo: {
      title: 'الخبرة التقنية لمواقع الدار البيضاء | AssurLeadCom',
      description:
        'البنية التقنية لدى AssurLeadCom: تصميم مواقع الدار البيضاء السريعة، تأمين المغرب، السيو واستقطاب العملاء عبر واتساب.',
      keywords:
        'الخبرة التقنية المغرب, تصميم مواقع الدار البيضاء, تأمين المغرب, استقطاب العملاء',
    },
    breadcrumbHome: 'الرئيسية',
    breadcrumbExpertise: 'الخبرة والبنية التقنية',
    heroBadge: 'هندسة 360° من AssurLeadCom',
    h1: 'البنية التقنية',
    h1Highlight: 'التي تدعم نتائج موقعك في المغرب',
    intro:
      'كل موقع تسلمه وكالة AssurLeadCom خلال 10 إلى 14 يوم عمل (حسب الباقة) يرتكز على ست ركائز تقنية مستقلة: أداء Core Web Vitals، السيو المحلي وخرائط جوجل، مسارات واتساب، Canvas 2D الخفيف، تعدد اللغات عبر الروابط، والتتبع الشهري.',
    whatsappMsg:
      'مرحباً AssurLeadCom، أرغب في التعرف على بنيتكم التقنية وطلب تدقيق مجاني خلال 48 ساعة عمل.',
    primaryCta: 'تدقيق مجاني خلال 48 ساعة عمل',
    callPrefix: 'اتصل بنا',
    cardExploreLabel: 'استكشاف التخصص التقني',
    relatedHeading: 'صفحات وأسعار ذات صلة',
    relatedCasablancaLabel: 'تصميم موقع ويب الدار البيضاء',
    relatedMoroccoLabel: 'تصميم موقع ويب المغرب',
    relatedPricingLabel: 'أسعار تصميم المواقع بالمغرب',
    contactHeading: 'لنناقش البنية الرقمية لمشروعك',
    contactSub:
      'احصل على تدقيق مجاني خلال 48 ساعة عمل مع خطة أولويات مخصصة لمدينتك وقطاعك.',
  },
  en: {
    seo: {
      title: 'Web Engineering, Insurance SEO & Leads | AssurLeadCom',
      description:
        'AssurLeadCom technical stack powering website design Casablanca, insurance Morocco platforms, Core Web Vitals, and lead generation.',
      keywords:
        'web engineering Morocco, website design Casablanca, insurance Morocco, lead generation',
    },
    breadcrumbHome: 'Home',
    breadcrumbExpertise: 'Technical Expertise',
    heroBadge: 'AssurLeadCom 360° Engineering',
    h1: 'The technology stack',
    h1Highlight: 'powering your results in Morocco',
    intro:
      'Every website delivered by AssurLeadCom in 10 to 14 business days (depending on plan) relies on six dedicated engineering layers: Core Web Vitals speed, Google Maps local SEO, WhatsApp routing, lightweight 2D Canvas, URL localization, and measurable tracking.',
    whatsappMsg:
      'Hello AssurLeadCom, I would like to review your technology stack and request a free audit within 48 business hours.',
    primaryCta: 'Free audit within 48 business hours',
    callPrefix: 'Call',
    cardExploreLabel: 'Explore technical brief',
    relatedHeading: 'Key pages & transparent pricing',
    relatedCasablancaLabel: 'Casablanca Web Design',
    relatedMoroccoLabel: 'Morocco Web Design',
    relatedPricingLabel: 'Website Design Pricing Morocco',
    contactHeading: 'Let’s review your technical architecture',
    contactSub:
      'Receive a free audit within 48 business hours tailored to your city and business sector.',
  },
};

export const EXPERTISE_PAGES: Record<Locale, Record<ExpertiseSlug, ExpertisePageCopy>> = {
  fr: {
    'core-web-vitals': {
      slug: 'core-web-vitals',
      num: '01',
      icon: 'bolt',
      frPath: '/expertise/core-web-vitals',
      seo: {
        title: 'Core Web Vitals site web Casablanca | AssurLeadCom',
        description:
          'Vitesse LCP < 2,5 s pour création site internet Casablanca, portails assurance Maroc, référencement mobile Google et génération de leads rapides.',
        keywords:
          'Core Web Vitals, création site internet Casablanca, assurance Maroc, génération de leads, vitesse mobile',
      },
      breadcrumbLabel: 'Core Web Vitals & Performance',
      heroBadge: 'EXPERTISE 01 · CORE WEB VITALS & PRÉ-RENDU STATIQUE',
      h1: 'Web Performant &',
      h1Highlight: 'Core Web Vitals mobiles au Maroc',
      intro:
        'Sur smartphone en 4G au Maroc, chaque seconde d’attente coûte des appels et des messages WhatsApp. AssurLeadCom compile vos pages en HTML statique pré-rendu avec moins de 200 Ko de JavaScript initial pour afficher l’essentiel sans latence.',
      whatsappMsg:
        'Bonjour AssurLeadCom, je souhaite améliorer la vitesse mobile et les Core Web Vitals de mon site web (audit gratuit sous 48 h ouvrées).',
      mechanismSteps: [
        { label: 'HTML Pré-rendu' },
        { label: 'LCP < 2,5 s' },
        { label: 'CLS < 0,1' },
        { label: 'INP < 200 ms' },
        { label: 'JS < 200 Ko', highlight: true },
      ],
      comparison: {
        badge: 'ARCHITECTURE TECHNIQUE',
        titlePart1: 'Thème Lourd Classique',
        titleVs: 'vs',
        titlePart2Neon: 'Pré-rendu Statique AssurLeadCom',
        subtitle:
          'Comparer le comportement réel sur connexion mobile marocaine avant de choisir votre socle technique.',
        colCriteria: 'Paramètre Technique',
        colStandard: 'CMS surchargé / Page Builder',
        colAssurlead: 'Socle Statique AssurLeadCom',
        rows: [
          {
            criteria: 'Rendu initial navigateur',
            standard: 'Dépend de requêtes PHP/BDD et dizaines d’extensions CSS/JS.',
            assurleadStrong: 'HTML complet généré au build',
            assurleadRest: ' : texte et CTA lisibles immédiatement.',
          },
          {
            criteria: 'Poids JavaScript initial',
            standard: 'Souvent supérieur à 500 Ko avec scripts de sliders et plugins.',
            assurleadStrong: 'Budget strict < 200 Ko',
            assurleadRest: ' compressés pour préserver l’INP < 200 ms.',
          },
          {
            criteria: 'Polices typographiques',
            standard: 'Appels externes multiples retardant le premier affichage texte.',
            assurleadStrong: 'Polices auto-hébergées',
            assurleadRest: ' avec font-display: swap, zéro saut visuel.',
          },
          {
            criteria: 'Images & Stabilité (CLS)',
            standard: 'Photos non dimensionnées provoquant des décalages au défilement.',
            assurleadStrong: 'Dimensions explicites & lazy loading',
            assurleadRest: ' hors image LCP pour tenir CLS < 0,1.',
          },
        ],
      },
      deliverables: {
        badge: 'CE QUE NOUS DÉPLOYONS',
        titlePart1: '4 garanties techniques',
        titlePart2Neon: 'mesurables dès la mise en ligne',
        subtitle:
          'Chaque page livrée en 10 à 14 jours ouvrés (selon formule) est auditée sur smartphone avant mise en production.',
        cards: [
          {
            num: '01 / PRÉ-RENDU HTML',
            title: 'Génération statique complète',
            body: 'Les robots Google et les navigateurs mobiles reçoivent immédiatement un document HTML complet sans attendre l’exécution d’un script client.',
            tag: 'Indexation immédiate',
          },
          {
            num: '02 / POLICES LOCALES',
            title: 'Typographie auto-hébergée',
            body: 'Inter et Cairo sont servies directement depuis votre domaine avec font-display: swap afin d’éviter toute requête bloquante externe.',
            tag: 'Zero FOUT/FOIT',
          },
          {
            num: '03 / IMAGES MAÎTRISÉES',
            title: 'Formats modernes & dimensions fixes',
            body: 'Attributs width/height systématiques, compression adaptée et chargement différé hors image principale pour éviter tout décalage.',
            tag: 'CLS < 0,1',
          },
          {
            num: '04 / CONTRÔLE BUILD',
            title: 'Vérification automatique avant publication',
            body: 'Contrôle strict du poids des bundles JS/CSS, de la propreté HTML et des métadonnées SEO avant chaque déploiement.',
            tag: 'LCP < 2,5 s',
          },
        ],
      },
      proof: {
        title: 'Rapports Lighthouse & Core Web Vitals en production',
        placeholderLabel: 'À COMPLÉTER : preuve réelle',
        hint: 'Emplacement réservé aux captures Google PageSpeed Insights / Search Console de sites clients livrés avec accord écrit.',
      },
      faq: {
        badge: 'QUESTIONS TECHNIQUES',
        titlePart1: 'Performance &',
        titlePart2Neon: 'Core Web Vitals',
        items: [
          {
            question: 'Pourquoi les Core Web Vitals influencent-ils vos prises de contact au Maroc ?',
            answer:
              'La majorité des recherches locales à Casablanca, Rabat ou Marrakech s’effectue sur smartphone. Une page qui bloque ou saute au chargement pousse le prospect à revenir sur Google et cliquer chez un concurrent.',
          },
          {
            question: 'Quelle différence entre une SPA React classique et votre architecture pré-rendue ?',
            answer:
              'Une SPA classique envoie une coquille HTML vide que le téléphone doit assembler. Notre pré-rendu statique produit directement le HTML complet de chaque URL au build tout en gardant la fluidité d’interface.',
          },
          {
            question: 'Mes images actuelles risquent-elles de ralentir le site ?',
            answer:
              'Lors de la conception en 10 à 14 jours ouvrés (selon formule), nous optimisons vos visuels, fixons leurs dimensions et activons le chargement différé sous la ligne de flottaison.',
          },
          {
            question: 'Pouvez-vous vérifier la vitesse de mon site existant avant de refaire quoi que ce soit ?',
            answer:
              'Oui : notre audit gratuit sous 48 h ouvrées mesure votre LCP, votre CLS et vos scripts bloquants actuels sans engagement.',
          },
        ],
      },
    },

    'seo-local-google-maps': {
      slug: 'seo-local-google-maps',
      num: '02',
      icon: 'map',
      frPath: '/expertise/seo-local-google-maps',
      seo: {
        title: 'SEO local Casablanca et assurance Maroc | AssurLeadCom',
        description:
          'Référencement Google Maps et Schema.org pour création site internet Casablanca, courtiers assurance Maroc et génération de leads locaux.',
        keywords:
          'SEO local Google Maps, création site internet Casablanca, assurance Maroc, génération de leads, Schema.org',
      },
      breadcrumbLabel: 'SEO Local & Google Maps',
      heroBadge: 'EXPERTISE 02 · RÉFÉRENCEMENT LOCAL & GOOGLE BUSINESS',
      h1: 'SEO Local &',
      h1Highlight: 'Google Business Profile au Maroc',
      intro:
        'Être trouvé sur des recherches précises « métier + ville » demande une architecture sémantique propre et une cohérence exacte entre votre site web et votre fiche Google Maps — avec pour objectif : première page locale, suivi mensuel, sans promesse irréaliste.',
      whatsappMsg:
        'Bonjour AssurLeadCom, je souhaite optimiser mon référencement local Google et ma fiche Google Maps (audit gratuit sous 48 h ouvrées).',
      mechanismSteps: [
        { label: 'URLs sans .html' },
        { label: 'Schema.org JSON-LD' },
        { label: 'Google Maps NAP' },
        { label: 'Maillage Villes' },
        { label: 'Suivi Mensuel', highlight: true },
      ],
      comparison: {
        badge: 'VISIBILITÉ LOCALE',
        titlePart1: 'Bricolage SEO',
        titleVs: 'vs',
        titlePart2Neon: 'Architecture Locale AssurLeadCom',
        subtitle:
          'Des fondations saines plutôt que du bourrage de mots-clés ou des promesses de classement impossibles.',
        colCriteria: 'Pilier SEO',
        colStandard: 'Site générique non structuré',
        colAssurlead: 'Architecture Locale AssurLeadCom',
        rows: [
          {
            criteria: 'Structure des URLs',
            standard: 'Pages en .html, doublons avec paramètres ou pages orphelines.',
            assurleadStrong: 'URLs propres sans .html',
            assurleadRest: ' avec redirections 301 et canonical exacte.',
          },
          {
            criteria: 'Données structurées',
            standard: 'Absence de balisage Schema.org ou données erronées.',
            assurleadStrong: 'JSON-LD complet par page',
            assurleadRest: ' : LocalBusiness, BreadcrumbList et FAQPage synchronisée.',
          },
          {
            criteria: 'Pages Villes & Secteurs',
            standard: 'Même texte dupliqué en remplaçant seulement le nom de ville.',
            assurleadStrong: 'Contenu 100 % unique par ville',
            assurleadRest: ' relié à la page pilier et aux quartiers réels.',
          },
          {
            criteria: 'Engagement de résultats',
            standard: 'Promesses marketing irréalistes de position fixe garantie.',
            assurleadStrong: 'Discours transparent',
            assurleadRest: ' : objectif première page locale, suivi mensuel (4 à 8 sem. sur requêtes précises).',
          },
        ],
      },
      deliverables: {
        badge: 'PLAN D’EXÉCUTION SEO',
        titlePart1: '4 leviers locaux',
        titlePart2Neon: 'structurés pour Google Maroc',
        subtitle:
          'Tout est paramétré proprement dès la livraison en 10 à 14 jours ouvrés (selon formule).',
        cards: [
          {
            num: '01 / ON-PAGE PROPRE',
            title: 'Balises uniques & fil d’Ariane',
            body: 'Un seul H1 par page, title ≤ 60 caractères, meta description ≤ 155 caractères et fil d’Ariane visible sur toutes les pages internes.',
            tag: 'Zéro contenu dupliqué',
          },
          {
            num: '02 / SCHEMA.ORG',
            title: 'Balisage JSON-LD vérifié',
            body: 'Déclaration claire de votre zone desservie, horaires, services et questions fréquentes exactement alignées avec le texte visible.',
            tag: 'Compréhension Google',
          },
          {
            num: '03 / FICHE GOOGLE MAPS',
            title: 'Cohérence Google Business Profile',
            body: 'Harmonisation des catégories, téléphone, adresse et liens directs vers les pages prestations correspondantes sur votre site.',
            tag: 'Appels locaux',
          },
          {
            num: '04 / MAILLAGE & SITEMAP',
            title: 'Indexation XML & zéro page orpheline',
            body: 'Génération automatique de sitemap.xml et robots.txt, avec au moins 3 liens internes pertinents pointant vers chaque page clé.',
            tag: 'Crawl optimisé',
          },
        ],
      },
      proof: {
        title: 'Suivi Search Console & progressions locales réelles',
        placeholderLabel: 'À COMPLÉTER : preuve réelle',
        hint: 'Bloc destiné aux courbes d’impressions locales Google Search Console et appels Google Maps validés par nos clients.',
      },
      faq: {
        badge: 'TRANSPARENCE SEO',
        titlePart1: 'Questions sur le',
        titlePart2Neon: 'SEO local au Maroc',
        items: [
          {
            question: 'En combien de temps voit-on des signaux concrets en référencement local ?',
            answer:
              'Sur des requêtes locales précises (« spécialité + quartier/ville »), les premiers signaux apparaissent généralement sous 4 à 8 semaines. Sur les requêtes très concurrentielles à Casablanca, il faut compter 3 à 6 mois de travail régulier.',
          },
          {
            question: 'Pourquoi refusez-vous de promettre une position fixe sur Google ?',
            answer:
              'Parce que Google reste seul maître de son algorithme. Nous garantissons la qualité technique, le maillage interne et la rigueur éditoriale avec un engagement honnête : objectif première page locale, suivi mensuel.',
          },
          {
            question: 'Traitez-vous les redirections si j’avais déjà un ancien site en .html ?',
            answer:
              'Oui : nous configurons les redirections 301 de vos anciennes URLs .html vers le nouveau format propre afin de ne perdre aucun historique d’indexation.',
          },
          {
            question: 'Le SEO local inclut-il plusieurs villes comme Rabat, Marrakech ou Tanger ?',
            answer:
              'Oui, uniquement lorsque chaque page ville apporte une valeur réelle et un contenu rédactionnel unique adapté aux besoins locaux.',
          },
        ],
      },
    },

    'tunnels-whatsapp-appels': {
      slug: 'tunnels-whatsapp-appels',
      num: '03',
      icon: 'whatsapp',
      frPath: '/expertise/tunnels-whatsapp-appels',
      seo: {
        title: 'Génération de leads WhatsApp Maroc | AssurLeadCom',
        description:
          'Conversion directe par WhatsApp et appels : création site internet Casablanca, tunnels assurance Maroc et génération de leads qualifiés Loi 09-08.',
        keywords:
          'génération de leads, WhatsApp conversion Maroc, création site internet Casablanca, assurance Maroc',
      },
      breadcrumbLabel: 'Tunnels WhatsApp & Appels',
      heroBadge: 'EXPERTISE 03 · CONVERSION WHATSAPP, TEL & FORMULAIRES',
      h1: 'Tunnels WhatsApp &',
      h1Highlight: 'Appels directs sans friction',
      intro:
        'Au Maroc, un prospect pressé préfère envoyer un message WhatsApp contextualisé ou passer un appel direct plutôt que remplir un questionnaire de dix champs. Nous structurons chaque page pour déclencher le bon canal de prise de contact en un geste.',
      whatsappMsg:
        'Bonjour AssurLeadCom, je souhaite mettre en place des parcours WhatsApp pré-remplis et appels directs sur mon site (audit gratuit sous 48 h ouvrées).',
      mechanismSteps: [
        { label: 'Bouton par Service' },
        { label: 'Message Pré-rempli' },
        { label: 'Appel Direct tel:' },
        { label: 'Formulaire Court' },
        { label: 'Qualification Claire', highlight: true },
      ],
      comparison: {
        badge: 'PARCOURS DE CONVERSION',
        titlePart1: 'Formulaire Passif',
        titleVs: 'vs',
        titlePart2Neon: 'Tunnels AssurLeadCom',
        subtitle:
          'Supprimer les frictions sans jamais installer de faux widget de discussion « en ligne » trompeur.',
        colCriteria: 'Point de Contact',
        colStandard: 'Page Contact Isolée',
        colAssurlead: 'Conversion AssurLeadCom',
        rows: [
          {
            criteria: 'Messages WhatsApp',
            standard: 'Simple numéro affiché en texte, difficile à copier sur mobile.',
            assurleadStrong: 'Message pré-rempli par page',
            assurleadRest: ' indiquant la ville et la prestation souhaitée.',
          },
          {
            criteria: 'Appels téléphoniques',
            standard: 'Numéro non cliquable ou masqué dans le pied de page.',
            assurleadStrong: 'Bouton d’appel tel: accessible',
            assurleadRest: ' dès l’en-tête mobile et les blocs d’offre.',
          },
          {
            criteria: 'Formulaire écrit',
            standard: 'Champs trop longs sans consentement clair sur les données.',
            assurleadStrong: '3 champs essentiels + consentement',
            assurleadRest: ' explicite conforme à la loi marocaine 09-08.',
          },
          {
            criteria: 'Authenticité',
            standard: 'Faux badges « Répond en 1 s » ou faux compteurs en direct.',
            assurleadStrong: 'Zéro mise en scène factice',
            assurleadRest: ' : délai réel annoncé (audit gratuit sous 48 h ouvrées).',
          },
        ],
      },
      deliverables: {
        badge: 'ÉLÉMENTS DÉPLOYÉS',
        titlePart1: '4 mécanismes de contact',
        titlePart2Neon: 'testés pour vos équipes',
        subtitle:
          'Des points d’entrée simples à traiter pour votre secrétariat ou votre force commerciale.',
        cards: [
          {
            num: '01 / CONTEXTE SERVICE',
            title: 'Pré-remplissage intelligent par page',
            body: 'Un client qui clique depuis la page Assurance Auto ou Cabinet Médical ouvre WhatsApp avec un message déjà prêt précisant son besoin.',
            tag: 'Tri immédiat',
          },
          {
            num: '02 / MOBILE D’ABORD',
            title: 'Barre d’action flottante sobre',
            body: 'Accès permanent à l’appel téléphonique et à WhatsApp sur smartphone sans masquer le contenu ni simuler un faux chat en direct.',
            tag: 'Ergonomie pouce',
          },
          {
            num: '03 / FORMULAIRE COURT',
            title: 'Nom, téléphone, ville & consentement',
            body: 'Validation claire côté client, protection anti-spam honeypot et case de consentement explicite avant envoi.',
            tag: 'Loi 09-08',
          },
          {
            num: '04 / RELAIS SECTEUR',
            title: 'Routage adapté au métier',
            body: 'Selon votre formule, orientation vers un numéro dédié par agence ou service pour ne perdre aucune demande entrante.',
            tag: '10 à 14 jours ouvrés',
          },
        ],
      },
      proof: {
        title: 'Suivi des clics WhatsApp & appels entrants vérifiés',
        placeholderLabel: 'À COMPLÉTER : preuve réelle',
        hint: 'Bloc prévu pour les journaux d’événements réels de clics WhatsApp et appels téléphoniques mesurés chez nos clients.',
      },
      faq: {
        badge: 'QUESTIONS CONVERSION',
        titlePart1: 'Parcours WhatsApp &',
        titlePart2Neon: 'Prise de devis',
        items: [
          {
            question: 'Pourquoi ne pas installer un widget de chat automatique « En ligne » ?',
            answer:
              'Les faux widgets « répond en 1 s » déçoivent les clients lorsque personne ne répond instantanément. Un vrai bouton WhatsApp ouvre une conversation réelle directement gérée par votre entreprise.',
          },
          {
            question: 'Le message WhatsApp est-il le même sur toutes les pages du site ?',
            answer:
              'Non : chaque page ville, tarif ou secteur adapte automatiquement le message pré-rempli afin que vous sachiez immédiatement de quelle page provient la demande.',
          },
          {
            question: 'Le formulaire fonctionne-t-il aussi si un prospect n’utilise pas WhatsApp ?',
            answer:
              'Oui : chaque page offre toujours trois voies complémentaires — WhatsApp, appel direct tel: et formulaire court avec consentement explicite.',
          },
          {
            question: 'En combien de temps ce dispositif est-il opérationnel ?',
            answer:
              'L’ensemble du site et des tunnels de contact est configuré et livré en 10 à 14 jours ouvrés (selon formule), après votre audit gratuit sous 48 h ouvrées.',
          },
        ],
      },
    },

    'design-conceptuel-canvas-2d': {
      slug: 'design-conceptuel-canvas-2d',
      num: '04',
      icon: 'canvas',
      frPath: '/expertise/design-conceptuel-canvas-2d',
      seo: {
        title: 'Design web Casablanca et leads 2D | AssurLeadCom',
        description:
          'Identité visuelle Canvas 2D et Zellige pour création site internet Casablanca, cabinets assurance Maroc et génération de leads sans lourdeur mobile.',
        keywords:
          'design web Canvas 2D, création site internet Casablanca, assurance Maroc, génération de leads',
      },
      breadcrumbLabel: 'Design Conceptuel & Canvas 2D',
      heroBadge: 'EXPERTISE 04 · IDENTITÉ VISUELLE & CANVAS 2D NATIF',
      h1: 'Design Conceptuel &',
      h1Highlight: 'Canvas 2D sans script WebGL lourd',
      intro:
        'Un site B2B ou de cabinet professionnel au Maroc doit marquer les esprits dès le premier coup d’œil sans sacrifier la vitesse mobile. Notre moteur Canvas 2D crée des sphères d’obsidienne et des motifs Zellige fluides à 60 images/seconde, sans Three.js ni écran de chargement « 0 % ».',
      whatsappMsg:
        'Bonjour AssurLeadCom, je souhaite un design sur mesure performant sans lourdeur WebGL pour mon site (audit gratuit sous 48 h ouvrées).',
      mechanismSteps: [
        { label: 'Canvas 2D Natif' },
        { label: 'Sprites Offscreen' },
        { label: 'Zellige & Obsidienne' },
        { label: 'Zero Preloader' },
        { label: '60 FPS Mobile', highlight: true },
      ],
      comparison: {
        badge: 'RENDU VISUEL & POIDS',
        titlePart1: 'Scène WebGL / 3D Lourde',
        titleVs: 'vs',
        titlePart2Neon: 'Canvas 2D AssurLeadCom',
        subtitle:
          'Préserver l’impact visuel premium de votre marque tout en respectant les Core Web Vitals.',
        colCriteria: 'Critère Visuel & Perf',
        colStandard: 'Three.js / Vidéo Autoplay',
        colAssurlead: 'Moteur Canvas 2D AssurLeadCom',
        rows: [
          {
            criteria: 'Poids supplémentaire',
            standard: 'Bibliothèques 3D lourdes (+500 Ko à +1 Mo) bloquant le thread.',
            assurleadStrong: 'Quelques kilo-octets natifs',
            assurleadRest: ' sans aucune dépendance WebGL externe.',
          },
          {
            criteria: 'Affichage premier écran',
            standard: 'Préchargeur « 0 % → 100 % » masquant le texte aux visiteurs.',
            assurleadStrong: 'Titre H1 immédiatement lisible',
            assurleadRest: ' dès l’ouverture, aucun rideau d’attente.',
          },
          {
            criteria: 'Autonomie batterie mobile',
            standard: 'Calculs GPU continus même hors champ de vision.',
            assurleadStrong: 'Mise en pause automatique',
            assurleadRest: ' hors écran via IntersectionObserver.',
          },
          {
            criteria: 'Accessibilité & mouvement',
            standard: 'Animations imposées même aux utilisateurs sensibles.',
            assurleadStrong: 'Respect strict prefers-reduced-motion',
            assurleadRest: ' et contraste lisible AA sur les textes.',
          },
        ],
      },
      deliverables: {
        badge: 'SAVOIR-FAIRE GRAPHIQUE',
        titlePart1: '4 principes visuels',
        titlePart2Neon: 'au service de la lisibilité',
        subtitle:
          'L’esthétique renforce votre crédibilité sans jamais masquer vos boutons d’appel ou vos tarifs.',
        cards: [
          {
            num: '01 / IDENTITÉ AssurLeadCom',
            title: 'Fond sombre #09090b & accent #00FF41',
            body: 'Palette sobre et contrastée mettant en avant vos titres, preuves clients et appels à l’action sans surcharge chromatique.',
            tag: 'Contraste maîtrisé',
          },
          {
            num: '02 / SPRITES EN CACHE',
            title: 'Rendu haute netteté optimisé',
            body: 'Les sphères d’obsidienne sont pré-dessinées une fois sur canvas hors écran pour maintenir un affichage fluide sur mobile et desktop.',
            tag: 'CPU allégé',
          },
          {
            num: '03 / PATRIMOINE VISUEL',
            title: 'Zellige géométrique interactif',
            body: 'Des motifs inspirés du zellige marocain réagissant discrètement au survol sans perturber la lecture des offres ni des FAQ.',
            tag: 'Identité Maroc',
          },
          {
            num: '04 / LISIBILITÉ PRIORITAIRE',
            title: 'Cartes semi-opaques hiérarchisées',
            body: 'Chaque bloc texte repose sur un fond structuré et lisible pour garder un contraste confortable sur tous les écrans.',
            tag: 'Clarté commerciale',
          },
        ],
      },
      proof: {
        title: 'Benchmarks FPS mobile & captures d’interface livrées',
        placeholderLabel: 'À COMPLÉTER : preuve réelle',
        hint: 'Emplacement réservé aux captures réelles d’écrans clients et relevés d’exécution navigateur.',
      },
      faq: {
        badge: 'DESIGN & ERGONOMIE',
        titlePart1: 'Questions sur le',
        titlePart2Neon: 'Design & Canvas 2D',
        items: [
          {
            question: 'Pourquoi évitez-vous WebGL / Three.js et les préchargeurs « 0 % » ?',
            answer:
              'Un préchargeur retarde la lecture du H1 et pénalise votre LCP Google. Le Canvas 2D natif offre une interaction fluide et instantanée sans bloquer le chargement.',
          },
          {
            question: 'Ce style graphique peut-il être adapté à un cabinet d’avocats ou un médecin ?',
            answer:
              'Oui : nous ajustons l’intensité visuelle et la sobriété selon votre secteur (médical, juridique, assurance, immobilier ou B2B) tout en gardant la même rapidité.',
          },
          {
            question: 'Les animations consomment-elles beaucoup de batterie sur smartphone ?',
            answer:
              'Non : chaque canvas se met automatiquement en veille dès qu’il sort de la zone visible de l’écran ou si l’utilisateur change d’onglet.',
          },
          {
            question: 'Puis-je voir un aperçu de ma future page d’accueil avant le développement ?',
            answer:
              'Oui : nous validons d’abord l’architecture et les maquettes lors du cadrage avant de finaliser votre site en 10 à 14 jours ouvrés (selon formule).',
          },
        ],
      },
    },

    'accessibilite-multilingue': {
      slug: 'accessibilite-multilingue',
      num: '05',
      icon: 'access',
      frPath: '/expertise/accessibilite-multilingue',
      seo: {
        title: 'SEO multilingue Casablanca et leads | AssurLeadCom',
        description:
          'Sites FR, AR RTL et EN avec hreflang exacts : création site internet Casablanca, portails assurance Maroc et génération de leads multilingues.',
        keywords:
          'SEO multilingue hreflang, création site internet Casablanca, assurance Maroc, génération de leads',
      },
      breadcrumbLabel: 'Accessibilité & Multilingue URL',
      heroBadge: 'EXPERTISE 05 · ACCESSIBILITÉ AA & MULTILINGUE NATIF',
      h1: 'Accessibilité AA &',
      h1Highlight: 'URLs Multilingues FR · العربية · EN',
      intro:
        'Au Maroc, vos clients recherchent en français, en arabe et parfois en anglais. Une simple traduction JavaScript sur la même URL reste invisible pour Google : AssurLeadCom génère de vraies pages statiques séparées avec RTL natif et balises hreflang exactes.',
      whatsappMsg:
        'Bonjour AssurLeadCom, je souhaite créer un site multilingue (français, arabe RTL, anglais) bien indexé sur Google (audit gratuit sous 48 h ouvrées).',
      mechanismSteps: [
        { label: 'URL / (FR)' },
        { label: 'URL /ar (RTL)' },
        { label: 'URL /en (EN)' },
        { label: 'hreflang Exact' },
        { label: 'Contraste AA', highlight: true },
      ],
      comparison: {
        badge: 'INTERNATIONALISATION & ACCÈS',
        titlePart1: 'Bascule JS Widget',
        titleVs: 'vs',
        titlePart2Neon: 'Architecture URL AssurLeadCom',
        subtitle:
          'Permettre à Google et à vos utilisateurs arabophones, francophones et anglophones de naviguer sans rupture.',
        colCriteria: 'Standard Technique',
        colStandard: 'Plugin de traduction dynamique',
        colAssurlead: 'Multilingue URL AssurLeadCom',
        rows: [
          {
            criteria: 'Indexation Google par langue',
            standard: 'Une seule URL indexée : les autres langues disparaissent de Google.',
            assurleadStrong: '3 URLs distinctes indexables',
            assurleadRest: ' reliées par fr-MA, ar-MA, en et x-default.',
          },
          {
            criteria: 'Sens de lecture Arabe (RTL)',
            standard: 'Texte arabe aligné à gauche avec icônes et tableaux inversés.',
            assurleadStrong: 'dir="rtl" et police Cairo dédiée',
            assurleadRest: ' avec miroir propre des grilles et flèches.',
          },
          {
            criteria: 'Canonical & Sitemap',
            standard: 'Balises canoniques ambiguës entre versions linguistiques.',
            assurleadStrong: 'Canonical stricte auto-référente',
            assurleadRest: ' sur chaque langue et sitemap xhtml:link complet.',
          },
          {
            criteria: 'Navigation clavier & lecteur',
            standard: 'Menus et accordéons cliquables uniquement à la souris.',
            assurleadStrong: 'Balises sémantiques & ARIA',
            assurleadRest: ' : navigation clavier et contrastes AA vérifiés.',
          },
        ],
      },
      deliverables: {
        badge: 'INCLUSION & PRÉCISION',
        titlePart1: '4 standards multilingues',
        titlePart2Neon: 'pour capter tout le marché marocain',
        subtitle:
          'Chaque version linguistique dispose de ses propres balises SEO, liens internes et boutons WhatsApp traduits.',
        cards: [
          {
            num: '01 / ROUTES DÉDIÉES',
            title: 'Chemins / , /ar/... et /en/...',
            body: 'Chaque page clé, ville, secteur et expertise possède sa propre route statique pré-rendue dans la langue demandée.',
            tag: 'Zéro bascule factice',
          },
          {
            num: '02 / ARABE RTL SOIGNÉ',
            title: 'Typographie Cairo & miroir visuel',
            body: 'Adaptation complète de l’alignement, des marges logiques, des tableaux comparatifs et du fil d’Ariane pour une lecture naturelle en arabe.',
            tag: 'RTL natif',
          },
          {
            num: '03 / HREFLANG & CANONICAL',
            title: 'Signalisation claire aux moteurs',
            body: 'Correspondance réciproque entre fr-MA, ar-MA, en et x-default dans le <head> et dans le fichier sitemap.xml.',
            tag: 'SEO international',
          },
          {
            num: '04 / LISIBILITÉ AA',
            title: 'Sémantique propre & contrastes forts',
            body: 'Titres hiérarchisés, attributs alt descriptifs, formulaires étiquetés et boutons accessibles au clavier.',
            tag: 'Confort utilisateur',
          },
        ],
      },
      proof: {
        title: 'Tests hreflang, RTL et accessibilité en production',
        placeholderLabel: 'À COMPLÉTER : preuve réelle',
        hint: 'Espace réservé aux rapports d’audit Search Console International Targeting et contrôles d’accessibilité clients.',
      },
      faq: {
        badge: 'MULTILINGUE & ACCESSIBILITÉ',
        titlePart1: 'Questions sur le',
        titlePart2Neon: 'Multilingue URL',
        items: [
          {
            question: 'Pourquoi déconseillez-vous un simple bouton JavaScript qui traduit la page en direct ?',
            answer:
              'Google indexe principalement le HTML initial d’une URL. Sans URL dédiée (/ar/... ou /en/...), vos contenus arabes ou anglais ne ressortent presque jamais dans les résultats de recherche.',
          },
          {
            question: 'Les messages WhatsApp changent-ils de langue selon la version visitée ?',
            answer:
              'Oui : un visiteur sur la version arabe envoie un message WhatsApp pré-rempli en arabe, tandis qu’un visiteur anglophone reçoit un texte adapté en anglais.',
          },
          {
            question: 'Dois-je obligatoirement lancer les trois langues dès le premier jour ?',
            answer:
              'Le français est configuré par défaut, avec l’arabe RTL (/ar) recommandé pour de nombreux secteurs au Maroc, et l’anglais (/en) en option selon votre clientèle.',
          },
          {
            question: 'Comment vérifiez-vous que les balises hreflang ne contiennent pas d’erreur ?',
            answer:
              'Un script automatique contrôle à chaque compilation que chaque page publiée déclare sa canonical exacte et ses liens alternatifs réciproques.',
          },
        ],
      },
    },

    'tracking-pilotage-continu': {
      slug: 'tracking-pilotage-continu',
      num: '06',
      icon: 'chart',
      frPath: '/expertise/tracking-pilotage-continu',
      seo: {
        title: 'Tracking GA4 et génération de leads | AssurLeadCom',
        description:
          'Suivi GA4 des clics WhatsApp et appels pour création site internet Casablanca, performance assurance Maroc et génération de leads mensuelle.',
        keywords:
          'tracking GA4, génération de leads, création site internet Casablanca, assurance Maroc, Loi 09-08',
      },
      breadcrumbLabel: 'Tracking & Pilotage Continu',
      heroBadge: 'EXPERTISE 06 · MESURE DES CONTACTS & SUIVI MENSUEL',
      h1: 'Tracking GA4 &',
      h1Highlight: 'Pilotage mensuel des demandes',
      intro:
        'Un beau graphique de visites ne paie pas les factures si vous ne savez pas combien de prospects ont réellement cliqué sur WhatsApp, appelé votre cabinet ou envoyé le formulaire. Nous mesurons les vrais signaux commerciaux dans le strict respect de la loi 09-08.',
      whatsappMsg:
        'Bonjour AssurLeadCom, je souhaite configurer un suivi fiable de mes clics WhatsApp, appels et formulaires (audit gratuit sous 48 h ouvrées).',
      mechanismSteps: [
        { label: 'Consentement 09-08' },
        { label: 'click_whatsapp' },
        { label: 'click_tel' },
        { label: 'submit_form' },
        { label: 'Bilan Mensuel', highlight: true },
      ],
      comparison: {
        badge: 'PILOTAGE PAR LES FAITS',
        titlePart1: 'Statistiques de Vanité',
        titleVs: 'vs',
        titlePart2Neon: 'Tracking AssurLeadCom',
        subtitle:
          'Mesurer les interactions commerciales réelles sans jamais inventer de chiffres ni imposer de traceurs sans accord.',
        colCriteria: 'Indicateur Suivi',
        colStandard: 'Compteur de visites brut',
        colAssurlead: 'Mesure AssurLeadCom',
        rows: [
          {
            criteria: 'Actions mesurées',
            standard: 'Nombre total de pages vues sans lien avec les devis reçus.',
            assurleadStrong: '3 événements clés',
            assurleadRest: ' : click_whatsapp, click_tel et submit_form par page.',
          },
          {
            criteria: 'Conformité cookies',
            standard: 'Scripts publicitaires déclenchés avant tout consentement visiteur.',
            assurleadStrong: 'Consentement préalable strict',
            assurleadRest: ' — bandeau cookies affiché uniquement si GA4 est actif.',
          },
          {
            criteria: 'Maintenance & Sécurité',
            standard: 'Site abandonné après livraison sans sauvegardes ni suivi.',
            assurleadStrong: 'Forfait transparent 100 à 200 DH/mois',
            assurleadRest: ' : hébergement, SSL/HTTPS et mises à jour.',
          },
          {
            criteria: 'Reporting mensuel',
            standard: 'Rapports PDF automatiques remplis de courbes incompréhensibles.',
            assurleadStrong: 'Objectif : première page locale, suivi mensuel',
            assurleadRest: ' concentré sur les pages qui génèrent vos contacts.',
          },
        ],
      },
      deliverables: {
        badge: 'INSTRUMENTATION SOBRE',
        titlePart1: '4 briques de mesure',
        titlePart2Neon: 'sans alourdir votre site',
        subtitle:
          'Savoir précisément quelles villes et quelles pages vous apportent des clients chaque mois.',
        cards: [
          {
            num: '01 / ÉVÉNEMENTS GA4',
            title: 'click_whatsapp, click_tel, submit_form',
            body: 'Chaque clic vers WhatsApp, chaque appel mobile et chaque soumission valide du formulaire déclenche un événement propre si VITE_GA4_ID est configuré.',
            tag: 'Mesure d’intention',
          },
          {
            num: '02 / LOI MAROCAINE 09-08',
            title: 'Consentement & protection des données',
            body: 'Aucun traceur analytique n’est injecté sans l’accord explicite de l’utilisateur, et les formulaires rappellent vos droits d’accès et d’opposition.',
            tag: 'Conformité Maroc',
          },
          {
            num: '03 / RETOUR TERRAIN',
            title: 'Optimisation continue des pages clés',
            body: 'Analyse mensuelle des pages les plus consultées et ajustement pragmatique des titres, FAQ et appels à l’action selon vos retours réels.',
            tag: 'Suivi mensuel',
          },
          {
            num: '04 / PROPRIÉTÉ TOTALE',
            title: 'Comptes Search Console & Analytics à votre nom',
            body: 'Vous conservez l’entière propriété de votre nom de domaine, de vos données analytiques et de votre fiche Google Business Profile.',
            tag: 'Indépendance client',
          },
        ],
      },
      proof: {
        title: 'Tableaux de suivi mensuels & conversions vérifiées',
        placeholderLabel: 'À COMPLÉTER : preuve réelle',
        hint: 'Bloc dédié aux relevés mensuels anonymisés ou autorisés par nos clients (clics WhatsApp, appels et requêtes locales).',
      },
      faq: {
        badge: 'SUIVI & PROPRIÉTÉ',
        titlePart1: 'Questions sur le',
        titlePart2Neon: 'Tracking & Pilotage',
        items: [
          {
            question: 'Le bandeau cookies est-il affiché si je n’active pas Google Analytics ?',
            answer:
              'Non : conformément à notre règle de sobriété, le bandeau de consentement ne s’affiche que lorsque des traceurs analytiques (VITE_GA4_ID) sont configurés.',
          },
          {
            question: 'Que couvre le forfait mensuel de 100 à 200 DH / mois ?',
            answer:
              'Il couvre l’hébergement sécurisé HTTPS, la surveillance technique, les sauvegardes et les ajustements courants de maintenance selon votre formule.',
          },
          {
            question: 'Suis-je propriétaire de mon compte Google Analytics et Search Console ?',
            answer:
              'Oui, à 100 %. Tous les outils de mesure sont rattachés à votre propre adresse professionnelle avec notre accès de gestion transparent.',
          },
          {
            question: 'Comment démarre l’accompagnement sur un site neuf ou existant ?',
            answer:
              'Tout commence par un audit gratuit sous 48 h ouvrées, suivi de la mise en place ou refonte complète livrée en 10 à 14 jours ouvrés (selon formule).',
          },
        ],
      },
    },
  },

  ar: {
    'core-web-vitals': {
      slug: 'core-web-vitals',
      num: '01',
      icon: 'bolt',
      frPath: '/expertise/core-web-vitals',
      seo: {
        title: 'سرعة المواقع Core Web Vitals بالمغرب | AssurLeadCom',
        description:
          'تحسين السرعة LCP < 2.5s لمشاريع تصميم مواقع الدار البيضاء ومواقع تأمين المغرب لضمان ترتيب أعلى في جوجل واستقطاب العملاء.',
        keywords:
          'Core Web Vitals المغرب, تصميم مواقع الدار البيضاء, تأمين المغرب, استقطاب العملاء',
      },
      breadcrumbLabel: 'الأداء ومعايير Core Web Vitals',
      heroBadge: 'التخصص 01 · سرعة التصفح والتوليد المسبق الثابت',
      h1: 'مواقع فائقة السرعة',
      h1Highlight: 'ومعايير Core Web Vitals في المغرب',
      intro:
        'على شبكة الهاتف الجوال في المغرب، كل ثانية تأخير تفقدك مكالمات ورسائل واتساب محتملة. تبرمج AssurLeadCom صفحاتك كتوليد مسبق HTML ثابت بأقل من 200 كيلوبايت جافاسكربت مبدئي لتظهر المحتوى فوراً.',
      whatsappMsg:
        'مرحباً AssurLeadCom، أرغب في تحسين سرعة موقعي على الهاتف ومعايير Core Web Vitals (تدقيق مجاني خلال 48 ساعة عمل).',
      mechanismSteps: [
        { label: 'HTML مولد مسبقاً' },
        { label: 'LCP < 2.5s' },
        { label: 'CLS < 0.1' },
        { label: 'INP < 200ms' },
        { label: 'JS < 200 KB', highlight: true },
      ],
      comparison: {
        badge: 'البنية التقنية',
        titlePart1: 'قالب ثقيل تقليدي',
        titleVs: 'مقابل',
        titlePart2Neon: 'توليد ثابت من AssurLeadCom',
        subtitle:
          'قارن الأداء الحقيقي على شبكة الهاتف الجوال في المغرب قبل اختيار البنية التقنية لموقعك.',
        colCriteria: 'المعيار التقني',
        colStandard: 'قالب مثقل بالإضافات',
        colAssurlead: 'بنية AssurLeadCom الثابتة',
        rows: [
          {
            criteria: 'العرض الأول في المتصفح',
            standard: 'يعتمد على استعلامات خادم بطيئة وعشرات الإضافات المتشابكة.',
            assurleadStrong: 'صفحة HTML كاملة عند البناء',
            assurleadRest: ': يظهر العنوان وأزرار التواصل منذ اللحظة الأولى.',
          },
          {
            criteria: 'حجم الجافاسكربت الأولي',
            standard: 'يتجاوز غالباً 500 كيلوبايت مما يبطئ الاستجابة عند اللمس.',
            assurleadStrong: 'ميزانية صارمة أقل من 200 KB',
            assurleadRest: ' مضغوطة للحفاظ على INP أقل من 200ms.',
          },
          {
            criteria: 'الخطوط الطباعية',
            standard: 'اتصالات خارجية متعددة تؤخر ظهور النصوص العربية والفرنسية.',
            assurleadStrong: 'خطوط مستضافة محلياً',
            assurleadRest: ' بخاصية font-display: swap دون اهتزاز.',
          },
          {
            criteria: 'الصور وثبات الشاشة',
            standard: 'صور بلا أبعاد ثابتة تسبب قفز العناصر أثناء التصفح.',
            assurleadStrong: 'أبعاد صريحة وتحميل كسول',
            assurleadRest: ' خارج الصورة الرئيسية لضمان CLS < 0.1.',
          },
        ],
      },
      deliverables: {
        badge: 'ما نقوم بتطويره',
        titlePart1: '4 ضمانات تقنية',
        titlePart2Neon: 'قابلة للقياس منذ الإطلاق',
        subtitle:
          'يتم فحص كل صفحة قبل النشر على الهاتف خلال مدة التسليم 10 إلى 14 يوم عمل (حسب الباقة).',
        cards: [
          {
            num: '01 / توليد HTML مسبق',
            title: 'بناء ثابت كامل للصفحات',
            body: 'يستقبل زوار الهاتف وعناكب جوجل وثيقة HTML جاهزة فوراً دون انتظار تنفيذ سكريبتات ثقيلة.',
            tag: 'أرشفة أسرع',
          },
          {
            num: '02 / خطوط مستضافة محلياً',
            title: 'أداء طباعي مستقر للعربية واللاتينية',
            body: 'تُحمل خطوط Cairo وInter من خادم الموقع مباشرة لتجنب أي تأخير خارجي.',
            tag: 'ثبات فوري',
          },
          {
            num: '03 / ضبط الصور',
            title: 'صيغ حديثة وأبعاد محددة مسبقاً',
            body: 'تحديد width وheight بدقة وضغط متوازن مع تأجيل تحميل الصور السفلية.',
            tag: 'CLS < 0.1',
          },
          {
            num: '04 / فحص تلقائي',
            title: 'مراقبة حجم الحزم عند كل بناء',
            body: 'اختبار آلي يؤكد بقاء حجم السكريبت المبدئي دون الحد الأقصى وسلامة وسوم السيو.',
            tag: 'LCP < 2.5s',
          },
        ],
      },
      proof: {
        title: 'تقارير السرعة وCore Web Vitals الفعلية',
        placeholderLabel: 'قيد الاستكمال : إثبات فعلي موثق',
        hint: 'مساحة مخصصة للقطات PageSpeed Insights وSearch Console لمواقع العملاء المنشورة بموافقة خطية.',
      },
      faq: {
        badge: 'أسئلة تقنية',
        titlePart1: 'الأداء ومعايير',
        titlePart2Neon: 'Core Web Vitals',
        items: [
          {
            question: 'لماذا تؤثر سرعة الموقع مباشرة في طلبات العملاء بالمغرب؟',
            answer:
              'أغلب عمليات البحث في الدار البيضاء والرباط ومراكش تتم عبر الهاتف الجوال. أي بطء في الفتح يدفع الزائر للعودة إلى نتائج جوجل واختيار منافس آخر.',
          },
          {
            question: 'ما الفرق بين موقع React عادي وبنيتكم المولدة مسبقاً؟',
            answer:
              'المواقع الأحادية التقليدية ترسل صفحة فارغة يبنيها الهاتف لاحقاً، بينما التوليد المسبق الثابت ينتج HTML كاملاً لكل رابط مسبقاً مع سلاسة التفاعل.',
          },
          {
            question: 'هل تؤدي صور نشاطي الحالية إلى إبطاء الموقع؟',
            answer:
              'خلال مرحلة التصميم (10 إلى 14 يوم عمل حسب الباقة)، نقوم بضغط الصور وتحديد أبعادها وتفعيل التحميل الذكي للصور الثانوية.',
          },
          {
            question: 'هل يمكنكم فحص سرعة موقعي الحالي قبل أي التزام؟',
            answer:
              'نعم، يقدم فريقنا تدقيقاً مجانياً خلال 48 ساعة عمل يوضح نقاط البطء الفعلية وخطة المعالجة دون التزام.',
          },
        ],
      },
    },

    'seo-local-google-maps': {
      slug: 'seo-local-google-maps',
      num: '02',
      icon: 'map',
      frPath: '/expertise/seo-local-google-maps',
      seo: {
        title: 'السيو المحلي وخرائط جوجل بالمغرب | AssurLeadCom',
        description:
          'ترميز Schema.org وخرائط جوجل لتقوية تصميم مواقع الدار البيضاء ومكاتب تأمين المغرب وتحقيق الصفحة الأولى واستقطاب العملاء.',
        keywords:
          'السيو المحلي المغرب, تصميم مواقع الدار البيضاء, تأمين المغرب, استقطاب العملاء',
      },
      breadcrumbLabel: 'السيو المحلي وخرائط جوجل',
      heroBadge: 'التخصص 02 · السيو المحلي وخرائط جوجل في المغرب',
      h1: 'السيو المحلي ومواءمة',
      h1Highlight: 'Google Business Profile بالمغرب',
      intro:
        'الظهور في عمليات البحث المحلية بصيغة «الخدمة + المدينة» يتطلب بنية روابط نظيفة وترميزاً دلالياً دقيقاً وتناغماً كاملاً مع بطاقة نشاطك على خرائط جوجل — الهدف: الصفحة الأولى محلياً مع متابعة شهرية، دون وعود وهمية.',
      whatsappMsg:
        'مرحباً AssurLeadCom، أرغب في تحسين ظهور شركتي في السيو المحلي وخرائط جوجل بالمغرب (تدقيق مجاني خلال 48 ساعة عمل).',
      mechanismSteps: [
        { label: 'روابط نظيفة' },
        { label: 'Schema.org JSON-LD' },
        { label: 'خرائط جوجل' },
        { label: 'ربط المدن' },
        { label: 'متابعة شهرية', highlight: true },
      ],
      comparison: {
        badge: 'الظهور المحلي',
        titlePart1: 'تحسين عشوائي',
        titleVs: 'مقابل',
        titlePart2Neon: 'هيكلة AssurLeadCom المحلية',
        subtitle:
          'بناء أسس تقنية ومحتوى متفرد بدلاً من حشو الكلمات المفتاحية أو ضمانات الترتيب الزائفة.',
        colCriteria: 'عنصر السيو',
        colStandard: 'موقع غير مهيأ محلياً',
        colAssurlead: 'منهجية AssurLeadCom المحلية',
        rows: [
          {
            criteria: 'تنسيق الروابط',
            standard: 'روابط تنتهي بـ .html أو صفحات يتيمة بدون ربط داخلي.',
            assurleadStrong: 'روابط نظيفة دون .html',
            assurleadRest: ' مع تحويلات 301 ووسم canonical مطابق تماماً.',
          },
          {
            criteria: 'البيانات المهيكلة',
            standard: 'غياب Schema.org أو تكرار بيانات ناقصة.',
            assurleadStrong: 'JSON-LD خاص بكل صفحة',
            assurleadRest: ' يشمل LocalBusiness وBreadcrumbList وFAQPage متطابقة.',
          },
          {
            criteria: 'صفحات المدن والقطاعات',
            standard: 'نسخ نفس النص مع تغيير اسم المدينة فقط.',
            assurleadStrong: 'محتوى فريد لكل مدينة',
            assurleadRest: ' مرتبط بالصفحة المحورية والأحياء المحلية الواقعية.',
          },
          {
            criteria: 'الالتزام المهني',
            standard: 'وعود تسويقية غير واقعية بضمان المرتبة الأولى.',
            assurleadStrong: 'التزام شفاف وواقعي',
            assurleadRest: ': الهدف الصفحة الأولى محلياً مع متابعة شهرية (4-8 أسابيع للبحث الدقيق).',
          },
        ],
      },
      deliverables: {
        badge: 'خطة التنفيذ التقني',
        titlePart1: '4 ركائز محلية',
        titlePart2Neon: 'مصممة لنتائج جوجل المغرب',
        subtitle:
          'تُسلم جميع عناصر البنية السيو جاهزة خلال 10 إلى 14 يوم عمل (حسب الباقة).',
        cards: [
          {
            num: '01 / تهيئة داخلية',
            title: 'عناوين فريدة ومسار تنقل واضح',
            body: 'عنوان H1 واحد في كل صفحة، وtitle ضمن 60 حرفاً، ووصف تعريفي فريد ومسار تنقل مرئي في جميع الصفحات الداخلية.',
            tag: 'بدون تكرار',
          },
          {
            num: '02 / SCHEMA.ORG',
            title: 'ترميز JSON-LD مطابق للمحتوى',
            body: 'تعريف دقيق لمنطقة الخدمة وساعات العمل والأسئلة الشائعة الظاهرة لمساعدة جوجل على فهم نشاطك المحلي.',
            tag: 'وضوح دلالي',
          },
          {
            num: '03 / خرائط جوجل',
            title: 'تناسق Google Business Profile',
            body: 'مواءمة التصنيفات والهاتف والعنوان والروابط مع الصفحات المتخصصة لكل خدمة ومدينة.',
            tag: 'طلبات قريبة',
          },
          {
            num: '04 / الفهرسة والربط',
            title: 'خريطة sitemap.xml وروابط داخلية',
            body: 'توليد آلي لملفات sitemap.xml وrobots.txt مع ربط داخلي مدروس يمنع وجود أي صفحة يتيمة.',
            tag: 'تغطية شاملة',
          },
        ],
      },
      proof: {
        title: 'بيانات Search Console وتطور الظهور المحلي',
        placeholderLabel: 'قيد الاستكمال : إثبات فعلي موثق',
        hint: 'مساحة مخصصة لمنحنيات الظهور المحلي والمكالمات الواردة من خرائط جوجل بموافقة العملاء.',
      },
      faq: {
        badge: 'أسئلة السيو المحلي',
        titlePart1: 'إجابات صريحة حول',
        titlePart2Neon: 'السيو في المغرب',
        items: [
          {
            question: 'متى تبدأ أولى المؤشرات المحلية في الظهور على جوجل؟',
            answer:
              'في الكلمات المفتاحية المحلية الدقيقة (الخدمة + الحي أو المدينة) تظهر المؤشرات غالباً خلال 4 إلى 8 أسابيع، بينما تتطلب الكلمات عالية التنافس بالدار البيضاء من 3 إلى 6 أشهر من العمل المنتظم.',
          },
          {
            question: 'لماذا لا تضمنون المرتبة الثالثة الأولى (Top 3) كتابياً؟',
            answer:
              'لأن ترتيب جوجل يخضع لخوارزمية مستقلة ولا يتحكم فيه أي طرف خارجي. التزامنا الحقيقي هو جودة البنية والربط والهدف: الصفحة الأولى محلياً مع متابعة شهرية.',
          },
          {
            question: 'كيف تتعاملون مع الروابط القديمة بصيغة .html في موقعي السابق؟',
            answer:
              'نطبق تحويلات 301 دائمة من كل رابط قديم إلى الرابط النظيف الجديد للحفاظ على الأرشفة ومنع أخطاء 404.',
          },
          {
            question: 'هل تدعمون مدناً مغربية متعددة مثل الرباط ومراكش وطنجة؟',
            answer:
              'نعم، بشرط أن تقدم كل صفحة مدينة محتوى تحريرياً فريداً يعكس خصوصيات العملاء المحليين في تلك المدينة.',
          },
        ],
      },
    },

    'tunnels-whatsapp-appels': {
      slug: 'tunnels-whatsapp-appels',
      num: '03',
      icon: 'whatsapp',
      frPath: '/expertise/tunnels-whatsapp-appels',
      seo: {
        title: 'استقطاب العملاء ومسارات واتساب بالمغرب | AssurLeadCom',
        description:
          'مسارات واتساب والاتصال المباشر ضمن تصميم مواقع الدار البيضاء ومشاريع تأمين المغرب لرفع معدل استقطاب العملاء الفعليين.',
        keywords:
          'استقطاب العملاء واتساب, تصميم مواقع الدار البيضاء, تأمين المغرب, القانون 09-08',
      },
      breadcrumbLabel: 'مسارات واتساب والمكالمات',
      heroBadge: 'التخصص 03 · التحويل عبر واتساب والهاتف والنماذج',
      h1: 'مسارات واتساب',
      h1Highlight: 'والمكالمات المباشرة بلا تعقيد',
      intro:
        'في السوق المغربي يفضل العميل الجاد إرسال رسالة واتساب واضحة أو الاتصال مباشرة بدلاً من ملء استمارات طويلة. نصمم كل صفحة لتوجيه الزائر إلى قناة التواصل المناسبة بنقرة واحدة.',
      whatsappMsg:
        'مرحباً AssurLeadCom، أرغب في تجهيز مسارات واتساب معبأة حسب الخدمة وأزرار اتصال مباشر لموقعي (تدقيق مجاني خلال 48 ساعة عمل).',
      mechanismSteps: [
        { label: 'زر حسب الخدمة' },
        { label: 'رسالة معبأة مسبقاً' },
        { label: 'اتصال مباشر tel:' },
        { label: 'نموذج مختصر' },
        { label: 'فرز الطلبات', highlight: true },
      ],
      comparison: {
        badge: 'مسار التحويل التجاري',
        titlePart1: 'نموذج تواصل تقليدي',
        titleVs: 'مقابل',
        titlePart2Neon: 'مسارات AssurLeadCom',
        subtitle:
          'إزالة العوائق أمام الزائر دون وضع أي نافذة دردشة وهمية تدّعي الرد الفوري في ثانية.',
        colCriteria: 'قناة التواصل',
        colStandard: 'صفحة اتصل بنا معزولة',
        colAssurlead: 'نظام التحويل AssurLeadCom',
        rows: [
          {
            criteria: 'رسائل واتساب',
            standard: 'رقم مكتوب كنص يصعب نسخه من شاشة الهاتف.',
            assurleadStrong: 'رسالة واتساب جاهزة لكل صفحة',
            assurleadRest: ' تحدد المدينة والخدمة المطلوبة تلقائياً.',
          },
          {
            criteria: 'المكالمات الهاتفية',
            standard: 'رقم مخفي في أسفل الموقع أو غير قابل للنقر.',
            assurleadStrong: 'أزرار اتصال tel: متاحة فوراً',
            assurleadRest: ' في الهيدر الجوال وبجانب كل باقة.',
          },
          {
            criteria: 'النموذج المكتوب',
            standard: 'حقول كثيرة مملة دون توضيح لحماية المعطيات.',
            assurleadStrong: '3 حقول أساسية وموافقة صريحة',
            assurleadRest: ' مطابقة لمقتضيات القانون المغربي 09-08.',
          },
          {
            criteria: 'الشفافية والمصداقية',
            standard: 'شارات وهمية مثل «متصل الآن · يرد في ثانية».',
            assurleadStrong: 'بدون تمثيل زائف',
            assurleadRest: ': التزام واضح بتدقيق مجاني خلال 48 ساعة عمل.',
          },
        ],
      },
      deliverables: {
        badge: 'مكونات التحويل',
        titlePart1: '4 آليات اتصال عملية',
        titlePart2Neon: 'تسهل العمل اليومي لفريقك',
        subtitle:
          'تنظيم نقاط الدخول بحيث تصل الطلبات واضحة ومؤهلة إلى بريدك أو هاتفك المهني.',
        cards: [
          {
            num: '01 / سياق الخدمة',
            title: 'رسالة واتساب مخصصة لكل صفحة',
            body: 'الزائر في صفحة التأمين أو العيادة الطبية يفتح واتساب برسالة مهيأة مسبقاً تشير إلى حاجته الدقيقة.',
            tag: 'تأهيل سريع',
          },
          {
            num: '02 / تجربة الهاتف',
            title: 'شريط أزرار عائم متزن',
            body: 'زر اتصال وزر واتساب واضحان على الجوال دون تغطية النصوص أو تشويش القراءة.',
            tag: 'سهولة اللمس',
          },
          {
            num: '03 / نموذج مختصر',
            title: 'الاسم، الهاتف، المدينة والموافقة',
            body: 'تحقق ذكي من المدخلات وحماية ضد الرسائل المزعجة مع مربع موافقة صريح قبل الإرسال.',
            tag: 'القانون 09-08',
          },
          {
            num: '04 / التوجيه',
            title: 'ربط ملائم لبنية شركتك',
            body: 'إمكانية توجيه المحادثات حسب الفرع أو التخصص لضمان عدم ضياع أي استفسار وارد.',
            tag: '10-14 يوم عمل',
          },
        ],
      },
      proof: {
        title: 'سجلات نقرات واتساب والمكالمات الحقيقية',
        placeholderLabel: 'قيد الاستكمال : إثبات فعلي موثق',
        hint: 'مساحة مخصصة لأرقام النقرات الفعلية على أزرار واتساب والهاتف بعد تفعيل القياس لدى العملاء.',
      },
      faq: {
        badge: 'أسئلة التحويل',
        titlePart1: 'استفسارات حول',
        titlePart2Neon: 'مسارات واتساب والاتصال',
        items: [
          {
            question: 'لماذا تتجنبون نوافذ الدردشة التلقائية «متصل الآن»؟',
            answer:
              'النوافذ التي تعد برد فوري في ثانية ثم تترك الزائر ينتظر تفقد الثقة فوراً. زر واتساب الحقيقي يبدأ محادثة فعلية وموثوقة مع فريقك.',
          },
          {
            question: 'هل تتغير رسالة واتساب حسب الصفحة التي يتصفحها العميل؟',
            answer:
              'نعم، كل صفحة مدينة أو قطاع أو باقة تولد رسالة معبأة تناسبها لمعرفة مصدر الطلب فور وصوله.',
          },
          {
            question: 'ماذا لو فضّل العميل عدم استخدام واتساب؟',
            answer:
              'يتوفر دائماً مساران بديلان في كل صفحة: زر الاتصال المباشر tel: ونموذج طلب مختصر يحترم القانون 09-08.',
          },
          {
            question: 'كم يستغرق تجهيز هذه المسارات مع الموقع؟',
            answer:
              'يتم تسليم المنظومة الكاملة خلال 10 إلى 14 يوم عمل (حسب الباقة)، انطلاقاً من تدقيق مجاني خلال 48 ساعة عمل.',
          },
        ],
      },
    },

    'design-conceptuel-canvas-2d': {
      slug: 'design-conceptuel-canvas-2d',
      num: '04',
      icon: 'canvas',
      frPath: '/expertise/design-conceptuel-canvas-2d',
      seo: {
        title: 'تصميم Canvas 2D ومواقع الدار البيضاء | AssurLeadCom',
        description:
          'زخارف زليج وهوية بصرية خفيفة تعزز تصميم مواقع الدار البيضاء ومنصات تأمين المغرب وتدعم استقطاب العملاء دون إبطاء الجوال.',
        keywords:
          'تصميم Canvas 2D المغرب, تصميم مواقع الدار البيضاء, تأمين المغرب, استقطاب العملاء',
      },
      breadcrumbLabel: 'التصميم المفاهيمي و Canvas 2D',
      heroBadge: 'التخصص 04 · الهوية البصرية وتقنية CANVAS 2D',
      h1: 'تصميم مفاهيمي',
      h1Highlight: 'بتقنية Canvas 2D الخفيفة على الجوال',
      intro:
        'يحتاج موقع شركتك أو مكتبك في المغرب إلى حضور بصري مميز من اللحظة الأولى دون إبطاء الهاتف. محرك Canvas 2D في AssurLeadCom يرسم كرات الأوبسيديان والزليج المغربي بسلاسة تامة دون مكتبات WebGL/Three.js أو شاشات تحميل «0 %».',
      whatsappMsg:
        'مرحباً AssurLeadCom، أرغب في تصميم عصري خفيف وسريع لموقعي دون إضافات ثقيلة (تدقيق مجاني خلال 48 ساعة عمل).',
      mechanismSteps: [
        { label: 'Canvas 2D خفيف' },
        { label: 'تخزين الرسوم' },
        { label: 'زليج وأوبسيديان' },
        { label: 'بدون شاشة انتظار' },
        { label: 'سلاسة الجوال', highlight: true },
      ],
      comparison: {
        badge: 'الجودة البصرية والأداء',
        titlePart1: 'مشاهد WebGL ثقيلة',
        titleVs: 'مقابل',
        titlePart2Neon: 'Canvas 2D من AssurLeadCom',
        subtitle:
          'الجمع بين الهوية البصرية القوية والحفاظ الصارم على معايير السرعة والاستقرار.',
        colCriteria: 'معيار التصميم',
        colStandard: 'Three.js / فيديو خلفية',
        colAssurlead: 'تقنية Canvas 2D الخفيفة',
        rows: [
          {
            criteria: 'الوزن البرمجي',
            standard: 'مكتبات ثلاثية الأبعاد ضخمة ترفع حجم الجافاسكربت بأكثر من 500 KB.',
            assurleadStrong: 'بضعة كيلوبايتات نقية',
            assurleadRest: ' دون أي اعتمادية خارجية ثقيلة.',
          },
          {
            criteria: 'العرض عند الفتح',
            standard: 'شاشة انتظار «0 % إلى 100 %» تحجب العنوان الرئيسي عن الزائر.',
            assurleadStrong: 'ظهور فوري للنص الرئيسي',
            assurleadRest: ' وأزرار الإجراء منذ اللحظة صفر.',
          },
          {
            criteria: 'استهلاك البطارية',
            standard: 'معالجة رسومية مستمرة حتى خارج نطاق الرؤية.',
            assurleadStrong: 'توقف تلقائي ذكي',
            assurleadRest: ' عند مغادرة القسم عبر IntersectionObserver.',
          },
          {
            criteria: 'راحة القراءة',
            standard: 'حركات إجبارية قد تزعج المستخدم أو تضعف تباين النص.',
            assurleadStrong: 'احترام prefers-reduced-motion',
            assurleadRest: ' مع تباين لوني مريح وفق معيار AA.',
          },
        ],
      },
      deliverables: {
        badge: 'الهندسة البصرية',
        titlePart1: '4 مبادئ تصميمية',
        titlePart2Neon: 'تخدم الوضوح والإقناع',
        subtitle:
          'جمالية بصرية ترفع ثقة الزائر وتبرز أزرار التواصل دون أن تطغى على رسالتك التجارية.',
        cards: [
          {
            num: '01 / هوية AssurLeadCom',
            title: 'خلفية داكنة #09090b ولمسة #00FF41',
            body: 'نظام لوني متوازن يبرز العناوين والأسعار ونقاط القوة بوضوح عالٍ دون تشتيت بصري.',
            tag: 'تباين واضح',
          },
          {
            num: '02 / رسم مسبق',
            title: 'ذاكرة مؤقتة عالية الدقة',
            body: 'توليد تفاصيل الكرات مرة واحدة على كانفاس خفي مما يجعل التموج والتفاعل سلسين حتى على الهواتف المتوسطة.',
            tag: 'أداء ثابت',
          },
          {
            num: '03 / طابع مغربي رقمي',
            title: 'زخارف الزليج التفاعلية',
            body: 'هندسة زليج مغربية خفيفة تستجيب لحركة المؤشر بلطف في أقسام العروض والأسئلة الشائعة.',
            tag: 'أصالة تقنية',
          },
          {
            num: '04 / أولوية المحتوى',
            title: 'بطاقات قراءة شبه معتمة',
            body: 'تأطير النصوص الرئيسية ببطاقات واضحة تضمن مقروئية عالية فوق الخلفيات المتحركة.',
            tag: 'وضوح الرسالة',
          },
        ],
      },
      proof: {
        title: 'قياسات سلاسة الواجهة وتطبيقات القطاعات',
        placeholderLabel: 'قيد الاستكمال : إثبات فعلي موثق',
        hint: 'مساحة مخصصة لعرض لقطات واجهات العملاء المنشورة ونتائج اختبارات السلاسة على الجوال.',
      },
      faq: {
        badge: 'التصميم وتجربة المستخدم',
        titlePart1: 'أسئلة حول',
        titlePart2Neon: 'التصميم وCanvas 2D',
        items: [
          {
            question: 'لماذا تستبعدون WebGL وThree.js وشاشات التحميل «0 %»؟',
            answer:
              'لأن شاشات الانتظار تؤخر قراءة العنوان الرئيسي وتضر بمؤشر LCP. بينما يوفر Canvas 2D مظهراً ديناميكياً متجاوباً دون التأثير على سرعة الإقلاع.',
          },
          {
            question: 'هل يناسب هذا النمط مكاتب المحاماة أو العيادات الطبية؟',
            answer:
              'بالتأكيد، نكيف حدة المؤثرات ورصانة الأسلوب لتتلاءم مع قطاع المحاماة والطب والتأمين والعقار مع الاحتفاظ بنفس السرعة.',
          },
          {
            question: 'هل تستهلك الرسوميات بطارية الهاتف أثناء التصفح؟',
            answer:
              'لا، يتوقف الرسم تلقائياً فور تمرير المستخدم بعيداً عن القسم أو تبديل التبويب.',
          },
          {
            question: 'هل نراجع المظهر العام قبل بدء التطوير النهائي؟',
            answer:
              'نعم، يتم الاتفاق على الهيكلة والتصور البصري منذ مرحلة التأطير ليتم التسليم خلال 10 إلى 14 يوم عمل (حسب الباقة).',
          },
        ],
      },
    },

    'accessibilite-multilingue': {
      slug: 'accessibilite-multilingue',
      num: '05',
      icon: 'access',
      frPath: '/expertise/accessibilite-multilingue',
      seo: {
        title: 'تعدد اللغات وسهولة الوصول AA | AssurLeadCom',
        description:
          'روابط مستقلة بالعربية RTL والفرنسية والإنجليزية مع وسوم hreflang لخدمة تصميم مواقع الدار البيضاء وتأمين المغرب واستقطاب العملاء.',
        keywords:
          'سيو متعدد اللغات المغرب, تصميم مواقع الدار البيضاء, تأمين المغرب, استقطاب العملاء',
      },
      breadcrumbLabel: 'سهولة الوصول وتعدد اللغات',
      heroBadge: 'التخصص 05 · معايير AA وتعدد اللغات بروابط مستقلة',
      h1: 'سهولة الوصول AA',
      h1Highlight: 'وتعدد اللغات FR · العربية · EN',
      intro:
        'يبحث العملاء في المغرب بالفرنسية والعربية وأحياناً بالإنجليزية. الترجمة الفورية بجافاسكربت على نفس الرابط لا يراها جوجل جيداً: لذلك ننشئ روابط مستقلة لكل لغة مع دعم RTL كامل ووسوم hreflang دقيقة.',
      whatsappMsg:
        'مرحباً AssurLeadCom، أرغب في موقع متعدد اللغات (العربية RTL والفرنسية والإنجليزية) مؤرشف بشكل صحيح على جوجل (تدقيق مجاني خلال 48 ساعة عمل).',
      mechanismSteps: [
        { label: 'الرابط / (FR)' },
        { label: 'الرابط /ar (RTL)' },
        { label: 'الرابط /en (EN)' },
        { label: 'hreflang متبادل' },
        { label: 'تباين AA', highlight: true },
      ],
      comparison: {
        badge: 'تعدد اللغات والوصول الشامل',
        titlePart1: 'إضافة ترجمة جافاسكربت',
        titleVs: 'مقابل',
        titlePart2Neon: 'روابط مستقلة من AssurLeadCom',
        subtitle:
          'تمكين محركات البحث وجميع زوار موقعك من تصفح المحتوى بلغتهم المفضلة دون أخطاء عرض.',
        colCriteria: 'المعيار التقني',
        colStandard: 'تبديل لغوي دون تغيير الرابط',
        colAssurlead: 'هندسة الروابط AssurLeadCom',
        rows: [
          {
            criteria: 'الأرشفة على جوجل',
            standard: 'رابط واحد فقط يُؤرشف وتضيع النسخة العربية أو الإنجليزية.',
            assurleadStrong: '3 روابط مستقلة لكل صفحة',
            assurleadRest: ' مربوطة بوسوم fr-MA وar-MA وen وx-default.',
          },
          {
            criteria: 'اتجاه اللغة العربية',
            standard: 'محاذاة معكوسة وأيقونات مقلوبة أثناء عرض النص العربي.',
            assurleadStrong: 'اتجاه RTL أصلي وخط Cairo',
            assurleadRest: ' مع عكس دقيق للجداول والأسهم ومسار التنقل.',
          },
          {
            criteria: 'وسوم Canonical وSitemap',
            standard: 'تضارب الروابط القانونية بين اللغات.',
            assurleadStrong: 'رابط canonical ذاتي دقيق',
            assurleadRest: ' لكل نسخة لغوية وخريطة موقع تدعم اللغات.',
          },
          {
            criteria: 'لوحة المفاتيح والقراءة',
            standard: 'قوائم لا تعمل إلا بالفأرة مع ضعف التباين اللوني.',
            assurleadStrong: 'وسوم دلالية وARIA كاملة',
            assurleadRest: ' لتجربة سلسة على مختلف الأجهزة.',
          },
        ],
      },
      deliverables: {
        badge: 'شمولية لغوية وتقنية',
        titlePart1: '4 ركائز متقنة',
        titlePart2Neon: 'للوصول إلى كل عملائك في المغرب',
        subtitle:
          'تستفيد كل نسخة لغوية من وسوم سيو الخاصة بها وروابطها الداخلية ورسائل واتساب المترجمة بعناية.',
        cards: [
          {
            num: '01 / مسارات مخصصة',
            title: 'روابط / و/ar/... و/en/...',
            body: 'كل صفحة رئيسية أو مدينة أو قطاع أو تخصص تمتلك نسختها الثابتة المولدة مسبقاً باللغة المختارة.',
            tag: 'فهرسة دقيقة',
          },
          {
            num: '02 / عربية RTL احترافية',
            title: 'خط Cairo وتكييف بصري كامل',
            body: 'ضبط الهوامش المنطقية واتجاه البطاقات والجداول ومسار التنقل لتبدو الواجهة طبيعية وأنيقة بالعربية.',
            tag: 'RTL متكامل',
          },
          {
            num: '03 / HREFLANG متبادل',
            title: 'إشارات واضحة لمحركات البحث',
            body: 'ربط متبادل دقيق بين fr-MA وar-MA وen وx-default داخل الترويسة وداخل ملف sitemap.xml.',
            tag: 'سيو متعدد اللغات',
          },
          {
            num: '04 / معيار التباين AA',
            title: 'هيكلة دلالية واضحة',
            body: 'تسمية صريحة لحقول النماذج ونصوص بديلة للصور وأزرار واضحة قابلة للتنقل بلوحة المفاتيح.',
            tag: 'سهولة الاستخدام',
          },
        ],
      },
      proof: {
        title: 'اختبارات الروابط متعددة اللغات وتوافق RTL',
        placeholderLabel: 'قيد الاستكمال : إثبات فعلي موثق',
        hint: 'مساحة مخصصة لتقارير الاستهداف الدولي في Search Console وفحوصات سهولة الوصول للمواقع المنشورة.',
      },
      faq: {
        badge: 'تعدد اللغات والوصول',
        titlePart1: 'أسئلة حول',
        titlePart2Neon: 'تعدد اللغات بالروابط',
        items: [
          {
            question: 'لماذا لا يكفي زر ترجمة بالجافاسكربت دون روابط مستقلة؟',
            answer:
              'لأن جوجل يفهرس المحتوى الأولي لكل رابط. دون مسار خاص مثل /ar/... لن تظهر صفحاتك العربية في نتائج البحث المحلية.',
          },
          {
            question: 'هل تتغير لغة رسالة واتساب تلقائياً عند تغيير لغة الموقع؟',
            answer:
              'نعم، الزائر الذي يتصفح النسخة العربية يرسل رسالة واتساب معبأة بالعربية، والنسخة الإنجليزية بالإنجليزية.',
          },
          {
            question: 'هل يلزم إطلاق اللغات الثلاث معاً منذ البداية؟',
            answer:
              'الفرنسية مفعلة افتراضياً مع العربية RTL (/ar) الموصى بها في المغرب، ويمكن إضافة الإنجليزية (/en) حسب طبيعة عملائك.',
          },
          {
            question: 'كيف تتأكدون من خلو وسوم hreflang من الأخطاء؟',
            answer:
              'يتحقق سكربت فحص آلي عند كل بناء من تطابق الـ canonical ووجود الروابط البديلة في كل صفحة.',
          },
        ],
      },
    },

    'tracking-pilotage-continu': {
      slug: 'tracking-pilotage-continu',
      num: '06',
      icon: 'chart',
      frPath: '/expertise/tracking-pilotage-continu',
      seo: {
        title: 'تتبع GA4 وقيادة استقطاب العملاء | AssurLeadCom',
        description:
          'قياس نقرات واتساب والمكالمات وفق القانون 09-08 لمشاريع تصميم مواقع الدار البيضاء وقطاع تأمين المغرب وتطوير استقطاب العملاء.',
        keywords:
          'تتبع GA4 المغرب, استقطاب العملاء, تصميم مواقع الدار البيضاء, تأمين المغرب',
      },
      breadcrumbLabel: 'التتبع والقيادة الشهرية',
      heroBadge: 'التخصص 06 · قياس التحويلات والمتابعة الشهرية',
      h1: 'تتبع GA4 والقيادة',
      h1Highlight: 'الشهرية لطلبات العملاء الفعلية',
      intro:
        'لا تكفي معرفة عدد الزيارات إن لم تعرف كم زائراً نقر فعلاً على واتساب أو اتصل بمكتبك أو أرسل نموذج العرض. نقيس التفاعلات التجارية الحقيقية باحترام تام لمقتضيات القانون المغربي 09-08.',
      whatsappMsg:
        'مرحباً AssurLeadCom، أرغب في تفعيل قياس موثوق لنقرات واتساب والمكالمات وطلبات العروض في موقعي (تدقيق مجاني خلال 48 ساعة عمل).',
      mechanismSteps: [
        { label: 'موافقة 09-08' },
        { label: 'click_whatsapp' },
        { label: 'click_tel' },
        { label: 'submit_form' },
        { label: 'تقرير شهري', highlight: true },
      ],
      comparison: {
        badge: 'القياس الميداني',
        titlePart1: 'إحصائيات سطحية',
        titleVs: 'مقابل',
        titlePart2Neon: 'قياس AssurLeadCom الشفاف',
        subtitle:
          'رصد الإشارات التجارية الحقيقية دون تضخيم للأرقام أو تتبع خفي دون موافقة الزائر.',
        colCriteria: 'عنصر القياس',
        colStandard: 'عداد زيارات عام',
        colAssurlead: 'نظام تتبع AssurLeadCom',
        rows: [
          {
            criteria: 'الأحداث المرصودة',
            standard: 'عدد مشاهدات الصفحة فقط دون ربط بالطلبات الفعلية.',
            assurleadStrong: '3 أحداث تجارية دقيقة',
            assurleadRest: ': click_whatsapp وclick_tel وsubmit_form لكل صفحة.',
          },
          {
            criteria: 'الالتزام القانوني',
            standard: 'تشغيل سكريبتات التتبع تلقائياً قبل موافقة المستخدم.',
            assurleadStrong: 'موافقة مسبقة صريحة',
            assurleadRest: ' — لا يظهر شريط الكوكيز إلا عند تفعيل GA4.',
          },
          {
            criteria: 'الصيانة والمواكبة',
            standard: 'إهمال الموقع تقنياً بعد التسليم الأولي.',
            assurleadStrong: 'اشتراك واضح 100 إلى 200 درهم/شهر',
            assurleadRest: ' يشمل الاستضافة وSSL/HTTPS والنسخ الاحتياطي.',
          },
          {
            criteria: 'التقرير الشهري',
            standard: 'جداول معقدة لا تشرح مصدر المكالمات والرسائل.',
            assurleadStrong: 'الهدف: الصفحة الأولى محلياً، متابعة شهرية',
            assurleadRest: ' مركزة على الصفحات المولدة للتواصل الفعلي.',
          },
        ],
      },
      deliverables: {
        badge: 'أدوات القياس',
        titlePart1: '4 ركائز تتبع واضحة',
        titlePart2Neon: 'دون إثقال الموقع',
        subtitle:
          'رؤية دقيقة للمدن والصفحات التي تحول الزوار إلى مكالمات وطلبات أسعار.',
        cards: [
          {
            num: '01 / أحداث GA4',
            title: 'click_whatsapp وclick_tel وsubmit_form',
            body: 'كل نقرة نحو واتساب أو اتصال هاتفي أو إرسال نموذج تُسجل بدقة بمجرد ضبط معرف VITE_GA4_ID.',
            tag: 'قياس النية',
          },
          {
            num: '02 / القانون 09-08',
            title: 'حماية المعطيات والموافقة الصريحة',
            body: 'عدم تفعيل ملفات التعريف التحليلية دون موافقة الزائر وتوضيح حقوق الاعتراض في سياسة الخصوصية.',
            tag: 'امتثال مغربي',
          },
          {
            num: '03 / تحسين مستمر',
            title: 'مراجعة شهرية للصفحات الأساسية',
            body: 'تحليل الصفحات الأكثر تفاعلاً وتطوير العناوين والأسئلة الشائعة وفق المعطيات الميدانية.',
            tag: 'متابعة شهرية',
          },
          {
            num: '04 / ملكية كاملة',
            title: 'حساباتك باسم شركتك بالكامل',
            body: 'تحتفظ بملكية اسم النطاق وGoogle Analytics وSearch Console وملف خرائط جوجل بنسبة 100 %.',
            tag: 'استقلالية العميل',
          },
        ],
      },
      proof: {
        title: 'تقارير الأداء الشهرية وسجلات التحويل الموثقة',
        placeholderLabel: 'قيد الاستكمال : إثبات فعلي موثق',
        hint: 'مساحة مخصصة لنماذج التقارير الشهرية الموثقة لنقرات واتساب والمكالمات بموافقة العملاء.',
      },
      faq: {
        badge: 'التتبع والملكية',
        titlePart1: 'أسئلة حول',
        titlePart2Neon: 'التتبع والقيادة الشهرية',
        items: [
          {
            question: 'هل يظهر شريط الكوكيز إذا لم أفعّل أداة Google Analytics؟',
            answer:
              'لا، يظهر شريط الموافقة فقط عندما تكون أدوات التحليل (VITE_GA4_ID) مفعلة فعلياً على الموقع.',
          },
          {
            question: 'ماذا يشمل الاشتراك الشهري من 100 إلى 200 درهم؟',
            answer:
              'يشمل الاستضافة الآمنة بشهادة SSL/HTTPS، المراقبة التقنية، النسخ الاحتياطي وتحديثات الصيانة الدورية حسب الباقة.',
          },
          {
            question: 'هل أمتلك حسابي في Google Analytics وSearch Console؟',
            answer:
              'نعم بالكامل، جميع الحسابات التقنية تُنشأ باسم شركتك مع صلاحية إدارة شفافة لفريقنا عند الطلب.',
          },
          {
            question: 'كيف يبدأ العمل على موقع جديد أو إعادة تأهيل موقع قائم؟',
            answer:
              'نبدأ بتدقيق مجاني خلال 48 ساعة عمل، ثم ننفذ البناء والربط خلال 10 إلى 14 يوم عمل (حسب الباقة).',
          },
        ],
      },
    },
  },

  en: {
    'core-web-vitals': {
      slug: 'core-web-vitals',
      num: '01',
      icon: 'bolt',
      frPath: '/expertise/core-web-vitals',
      seo: {
        title: 'Core Web Vitals Speed & Lead Flow | AssurLeadCom',
        description:
          'Sub-2.5s LCP performance engineered for website design Casablanca, insurance Morocco portals, mobile SEO, and instant lead generation.',
        keywords:
          'Core Web Vitals Morocco, website design Casablanca, insurance Morocco, lead generation',
      },
      breadcrumbLabel: 'Core Web Vitals & Speed',
      heroBadge: 'EXPERTISE 01 · CORE WEB VITALS & STATIC PRE-RENDERING',
      h1: 'High-Speed Web &',
      h1Highlight: 'Mobile Core Web Vitals in Morocco',
      intro:
        'On mobile data connections across Morocco, every second of loading delay costs phone calls and WhatsApp inquiries. AssurLeadCom pre-renders every route as static HTML with less than 200 KB of initial JavaScript so key content appears immediately.',
      whatsappMsg:
        'Hello AssurLeadCom, I would like to improve my website’s mobile speed and Core Web Vitals (free audit within 48 business hours).',
      mechanismSteps: [
        { label: 'Static HTML Build' },
        { label: 'LCP < 2.5s' },
        { label: 'CLS < 0.1' },
        { label: 'INP < 200ms' },
        { label: 'JS < 200 KB', highlight: true },
      ],
      comparison: {
        badge: 'TECHNICAL ARCHITECTURE',
        titlePart1: 'Bloated Page Builder',
        titleVs: 'vs',
        titlePart2Neon: 'AssurLeadCom Static Stack',
        subtitle:
          'Compare real-world mobile behavior in Morocco before committing to a website foundation.',
        colCriteria: 'Technical Metric',
        colStandard: 'Heavy Theme / Plugin Stack',
        colAssurlead: 'AssurLeadCom Static Foundation',
        rows: [
          {
            criteria: 'Initial browser paint',
            standard: 'Waits on server queries and dozens of blocking plugin scripts.',
            assurleadStrong: 'Complete HTML built upfront',
            assurleadRest: ': headline and contact buttons render right away.',
          },
          {
            criteria: 'Initial JavaScript budget',
            standard: 'Often exceeds 500 KB with heavy sliders and third-party widgets.',
            assurleadStrong: 'Strict < 200 KB gzipped budget',
            assurleadRest: ' keeping tap response INP < 200ms.',
          },
          {
            criteria: 'Web font loading',
            standard: 'External font requests delaying first readable text paint.',
            assurleadStrong: 'Self-hosted typography',
            assurleadRest: ' with font-display: swap and zero layout shift.',
          },
          {
            criteria: 'Images & Visual Stability',
            standard: 'Unsized photos shifting buttons while users try to tap.',
            assurleadStrong: 'Explicit dimensions & lazy loading',
            assurleadRest: ' below the fold to maintain CLS < 0.1.',
          },
        ],
      },
      deliverables: {
        badge: 'WHAT WE ENGINEER',
        titlePart1: '4 measurable speed',
        titlePart2Neon: 'guarantees at launch',
        subtitle:
          'Every site delivered in 10 to 14 business days (depending on plan) is verified on mobile prior to launch.',
        cards: [
          {
            num: '01 / STATIC PRE-RENDER',
            title: 'Full HTML generated at build time',
            body: 'Search crawlers and mobile browsers receive complete HTML content instantly without waiting for client-side hydration.',
            tag: 'Clean indexing',
          },
          {
            num: '02 / SELF-HOSTED FONTS',
            title: 'Local Inter & Cairo font delivery',
            body: 'All font weights are served directly from your domain with font-display: swap to avoid render-blocking external roundtrips.',
            tag: 'Zero text flash',
          },
          {
            num: '03 / IMAGE DISCIPLINE',
            title: 'Modern formats & fixed aspect ratios',
            body: 'Explicit width/height attributes and deferred offscreen loading keep mobile layout stability under CLS < 0.1.',
            tag: 'CLS < 0.1',
          },
          {
            num: '04 / BUILD VERIFICATION',
            title: 'Automated bundle size checks',
            body: 'Every build runs an automated audit checking initial JS payload, H1 structure, and metadata compliance.',
            tag: 'LCP < 2.5s',
          },
        ],
      },
      proof: {
        title: 'Live Lighthouse & Core Web Vitals Benchmarks',
        placeholderLabel: 'TO BE COMPLETED : verified proof',
        hint: 'Reserved for Google PageSpeed Insights and Search Console captures from published client sites with written consent.',
      },
      faq: {
        badge: 'TECHNICAL QUESTIONS',
        titlePart1: 'Speed &',
        titlePart2Neon: 'Core Web Vitals',
        items: [
          {
            question: 'Why do Core Web Vitals directly affect client inquiries in Morocco?',
            answer:
              'Most local searches in Casablanca, Rabat, or Marrakech happen on smartphones. A slow or jumpy page sends prospective clients back to Google results.',
          },
          {
            question: 'How does your pre-rendered stack differ from a standard React SPA?',
            answer:
              'A standard SPA ships an empty HTML shell assembled on the phone. Our static pre-rendering builds full HTML for every route upfront while preserving interactive fluidity.',
          },
          {
            question: 'Will my existing business photos slow down the new site?',
            answer:
              'During our 10 to 14 business days production workflow (depending on plan), we compress assets, declare dimensions, and lazy-load secondary images.',
          },
          {
            question: 'Can you audit my current site’s mobile speed before I commit?',
            answer:
              'Yes: our free audit within 48 business hours measures your current LCP, CLS, and blocking scripts with zero obligation.',
          },
        ],
      },
    },

    'seo-local-google-maps': {
      slug: 'seo-local-google-maps',
      num: '02',
      icon: 'map',
      frPath: '/expertise/seo-local-google-maps',
      seo: {
        title: 'Local SEO & Google Maps Morocco | AssurLeadCom',
        description:
          'Schema.org markup and Maps optimization supporting website design Casablanca, insurance Morocco brokers, and organic lead generation.',
        keywords:
          'local SEO Google Maps Morocco, website design Casablanca, insurance Morocco, lead generation',
      },
      breadcrumbLabel: 'Local SEO & Google Maps',
      heroBadge: 'EXPERTISE 02 · LOCAL SEO & GOOGLE BUSINESS PROFILE',
      h1: 'Local SEO &',
      h1Highlight: 'Google Business Profile in Morocco',
      intro:
        'Ranking for local “service + city” searches across Morocco requires clean semantic structure and strict consistency between your website and Google Maps — with goal: local first page with monthly tracking, never empty guarantees.',
      whatsappMsg:
        'Hello AssurLeadCom, I would like to strengthen my local Google SEO and Google Maps presence in Morocco (free audit within 48 business hours).',
      mechanismSteps: [
        { label: 'Extensionless URLs' },
        { label: 'Schema.org JSON-LD' },
        { label: 'Google Maps NAP' },
        { label: 'City Linking' },
        { label: 'Monthly Tracking', highlight: true },
      ],
      comparison: {
        badge: 'LOCAL SEARCH FOUNDATION',
        titlePart1: 'Generic SEO Setup',
        titleVs: 'vs',
        titlePart2Neon: 'AssurLeadCom Local Architecture',
        subtitle:
          'Sustainable technical foundations and unique local copy rather than keyword stuffing or unrealistic promises.',
        colCriteria: 'SEO Pillar',
        colStandard: 'Unstructured Brochure Site',
        colAssurlead: 'AssurLeadCom Local Architecture',
        rows: [
          {
            criteria: 'URL Formatting',
            standard: 'Legacy .html suffixes, duplicate paths, or orphan pages.',
            assurleadStrong: 'Clean extensionless URLs',
            assurleadRest: ' with 301 redirects and exact canonical tags.',
          },
          {
            criteria: 'Structured Data',
            standard: 'Missing Schema.org markup or mismatched FAQ fields.',
            assurleadStrong: 'Page-specific JSON-LD',
            assurleadRest: ': LocalBusiness, BreadcrumbList, and visible-matched FAQPage.',
          },
          {
            criteria: 'City & Sector Pages',
            standard: 'Same copy duplicated with only the city name swapped out.',
            assurleadStrong: '100% unique content per city',
            assurleadRest: ' tied to local business context and pillar linking.',
          },
          {
            criteria: 'Realistic Expectations',
            standard: 'Misleading claims guaranteeing fixed Top 3 positions.',
            assurleadStrong: 'Transparent commitment',
            assurleadRest: ': goal local first page with monthly tracking (4–8 wks on specific local terms).',
          },
        ],
      },
      deliverables: {
        badge: 'LOCAL SEO ROLLOUT',
        titlePart1: '4 local foundations',
        titlePart2Neon: 'built for Google Morocco',
        subtitle:
          'Every technical signal is cleanly configured within our 10 to 14 business days delivery window (depending on plan).',
        cards: [
          {
            num: '01 / CLEAN ON-PAGE',
            title: 'Unique metadata & visible breadcrumbs',
            body: 'One H1 per route, title <= 60 characters, meta description <= 155 characters, and visible breadcrumb navigation on every internal page.',
            tag: 'Zero duplicates',
          },
          {
            num: '02 / SCHEMA.ORG',
            title: 'Verified JSON-LD graph',
            body: 'Structured declaration of service area, hours, organization identity, and exact FAQ pairs visible on the page.',
            tag: 'Rich machine parsing',
          },
          {
            num: '03 / GOOGLE MAPS',
            title: 'Google Business Profile alignment',
            body: 'Matching categories, phone number, address, and direct links from Maps listings to dedicated service pages.',
            tag: 'Nearby intent',
          },
          {
            num: '04 / CRAWL & SITEMAP',
            title: 'XML sitemap & internal linking mesh',
            body: 'Automated sitemap.xml and robots.txt generation paired with internal linking ensuring zero orphan routes.',
            tag: 'Full indexability',
          },
        ],
      },
      proof: {
        title: 'Search Console & Local Maps Visibility Tracking',
        placeholderLabel: 'TO BE COMPLETED : verified proof',
        hint: 'Reserved for real Search Console local impression trends and Google Maps call logs published with client authorization.',
      },
      faq: {
        badge: 'LOCAL SEO TRANSPARENCY',
        titlePart1: 'Questions on',
        titlePart2Neon: 'Local SEO in Morocco',
        items: [
          {
            question: 'How long does local SEO take to show measurable signals?',
            answer:
              'On targeted local searches (“specialty + neighborhood/city”), early gains commonly appear within 4 to 8 weeks. Competitive Casablanca terms typically require 3 to 6 months of steady work.',
          },
          {
            question: 'Why don’t you guarantee a Top 3 ranking on Google?',
            answer:
              'Because Google’s ranking algorithm operates independently and cannot be bought. We commit to clean technical execution and ongoing optimization with goal: local first page with monthly tracking.',
          },
          {
            question: 'Do you preserve SEO history if our old site uses .html URLs?',
            answer:
              'Yes: we map 301 permanent redirects from every legacy .html path to its new clean URL so search equity carries forward cleanly.',
          },
          {
            question: 'Can you target multiple Moroccan cities like Rabat, Marrakech, or Tangier?',
            answer:
              'Yes — strictly where each city page provides distinct editorial content tailored to local clients rather than cloned templates.',
          },
        ],
      },
    },

    'tunnels-whatsapp-appels': {
      slug: 'tunnels-whatsapp-appels',
      num: '03',
      icon: 'whatsapp',
      frPath: '/expertise/tunnels-whatsapp-appels',
      seo: {
        title: 'WhatsApp & Call Lead Generation | AssurLeadCom',
        description:
          'Pre-filled WhatsApp routing and click-to-call built into website design Casablanca and insurance Morocco sites for measurable lead generation.',
        keywords:
          'lead generation WhatsApp Morocco, website design Casablanca, insurance Morocco',
      },
      breadcrumbLabel: 'WhatsApp & Call Flows',
      heroBadge: 'EXPERTISE 03 · WHATSAPP, CALLS & CONCISE LEAD FORMS',
      h1: 'WhatsApp &',
      h1Highlight: 'Direct Call Conversion Flows',
      intro:
        'Across Morocco, high-intent prospects prefer sending a contextual WhatsApp message or tapping to call rather than filling out a ten-field questionnaire. Every page guides visitors cleanly to their preferred contact channel in one tap.',
      whatsappMsg:
        'Hello AssurLeadCom, I would like to implement service-specific WhatsApp links and direct call flows on my website (free audit within 48 business hours).',
      mechanismSteps: [
        { label: 'Service Button' },
        { label: 'Pre-filled Message' },
        { label: 'Direct tel: Call' },
        { label: 'Short Intake Form' },
        { label: 'Clean Lead Routing', highlight: true },
      ],
      comparison: {
        badge: 'CONVERSION ARCHITECTURE',
        titlePart1: 'Passive Contact Page',
        titleVs: 'vs',
        titlePart2Neon: 'AssurLeadCom Conversion Flows',
        subtitle:
          'Remove friction for mobile buyers without ever deploying fake “online replies in 1s” chat widgets.',
        colCriteria: 'Touchpoint',
        colStandard: 'Buried Contact Form',
        colAssurlead: 'AssurLeadCom Routing',
        rows: [
          {
            criteria: 'WhatsApp links',
            standard: 'Plain phone number text that mobile users must copy manually.',
            assurleadStrong: 'Pre-filled WhatsApp message per page',
            assurleadRest: ' specifying city and requested service.',
          },
          {
            criteria: 'Phone calls',
            standard: 'Unclickable number tucked away in the site footer.',
            assurleadStrong: 'Direct tel: triggers upfront',
            assurleadRest: ' on mobile and alongside offer tiers.',
          },
          {
            criteria: 'Written inquiries',
            standard: 'Long questionnaires lacking clear personal data disclosures.',
            assurleadStrong: '3 core fields + explicit consent',
            assurleadRest: ' compliant with Moroccan Law 09-08.',
          },
          {
            criteria: 'Trust & Honesty',
            standard: 'Fake “online agent” avatars claiming instant replies.',
            assurleadStrong: 'Zero artificial widgets',
            assurleadRest: ': transparent free audit within 48 business hours.',
          },
        ],
      },
      deliverables: {
        badge: 'CONVERTING VISITORS',
        titlePart1: '4 practical contact mechanisms',
        titlePart2Neon: 'built for your team',
        subtitle:
          'Inbound leads arrive clear, contextual, and ready for your sales desk or reception.',
        cards: [
          {
            num: '01 / CONTEXT ROUTING',
            title: 'Service-aware WhatsApp pre-fill',
            body: 'A visitor on an Insurance or Medical page opens WhatsApp with a pre-filled note stating their exact request.',
            tag: 'Instant context',
          },
          {
            num: '02 / MOBILE THUMB ZONE',
            title: 'Clean floating call & chat bar',
            body: 'Persistent mobile access to phone dialing and WhatsApp without blocking editorial content or faking live chat.',
            tag: 'Zero clutter',
          },
          {
            num: '03 / SHORT FORM',
            title: 'Name, phone, city & explicit consent',
            body: 'Client-side validation, invisible honeypot spam filter, and explicit Law 09-08 consent prior to submission.',
            tag: 'Law 09-08 ready',
          },
          {
            num: '04 / TEAM ALIGNMENT',
            title: 'Structured handoff per department',
            body: 'Tailored routing options so inquiries reach the appropriate branch or specialist without bottlenecks.',
            tag: '10–14 business days',
          },
        ],
      },
      proof: {
        title: 'Verified Inbound WhatsApp & Phone Logs',
        placeholderLabel: 'TO BE COMPLETED : verified proof',
        hint: 'Reserved for verified WhatsApp tap and phone call event logs measured on client sites with written permission.',
      },
      faq: {
        badge: 'CONVERSION QUESTIONS',
        titlePart1: 'Questions on',
        titlePart2Neon: 'WhatsApp & Lead Capture',
        items: [
          {
            question: 'Why don’t you add a fake “Online now · replies in 1s” chat popup?',
            answer:
              'Simulated instant chat frustrates visitors when real staff cannot reply immediately. A clean WhatsApp button opens a real, authentic thread directly with your business.',
          },
          {
            question: 'Does the pre-filled WhatsApp message adapt to each page?',
            answer:
              'Yes: each city, pricing tier, or industry page pre-fills a tailored message so your team instantly sees which service sparked the inquiry.',
          },
          {
            question: 'What if a visitor prefers calling or writing instead of WhatsApp?',
            answer:
              'Every page keeps all three channels accessible: WhatsApp click-to-chat, direct tel: calling, and our short qualifying form.',
          },
          {
            question: 'How quickly can these lead flows go live?',
            answer:
              'Your complete site and conversion routing are delivered in 10 to 14 business days (depending on plan), starting with a free audit within 48 business hours.',
          },
        ],
      },
    },

    'design-conceptuel-canvas-2d': {
      slug: 'design-conceptuel-canvas-2d',
      num: '04',
      icon: 'canvas',
      frPath: '/expertise/design-conceptuel-canvas-2d',
      seo: {
        title: 'Conceptual 2D Canvas UI & Leads | AssurLeadCom',
        description:
          'Lightweight Zellige and 2D Canvas visuals tailored for website design Casablanca, insurance Morocco brands, and fast mobile lead generation.',
        keywords:
          '2D Canvas UI Morocco, website design Casablanca, insurance Morocco, lead generation',
      },
      breadcrumbLabel: 'Conceptual Design & 2D Canvas',
      heroBadge: 'EXPERTISE 04 · CONCEPTUAL UI & NATIVE 2D CANVAS',
      h1: 'Conceptual Design &',
      h1Highlight: 'Lightweight 2D Canvas Performance',
      intro:
        'A professional practice or B2B brand in Morocco needs instant visual authority without sacrificing mobile speed. Our native 2D Canvas engine renders dynamic obsidian spheres and Moroccan Zellige lattices smoothly at 60fps — free of WebGL bloat or “0%” preloaders.',
      whatsappMsg:
        'Hello AssurLeadCom, I would like a high-impact custom design without heavy WebGL scripts for my site (free audit within 48 business hours).',
      mechanismSteps: [
        { label: 'Native 2D Canvas' },
        { label: 'Offscreen Sprites' },
        { label: 'Zellige & Obsidian' },
        { label: 'Zero Preloader' },
        { label: '60 FPS Mobile', highlight: true },
      ],
      comparison: {
        badge: 'VISUAL CRAFT & WEIGHT',
        titlePart1: 'Heavy WebGL / 3D Scene',
        titleVs: 'vs',
        titlePart2Neon: 'AssurLeadCom 2D Canvas',
        subtitle:
          'Maintain distinctive visual craft while protecting mobile Core Web Vitals and battery life.',
        colCriteria: 'UI Engineering Metric',
        colStandard: 'Three.js / Autoplay Video',
        colAssurlead: 'AssurLeadCom 2D Canvas',
        rows: [
          {
            criteria: 'Script overhead',
            standard: 'Heavy 3D libraries adding 500 KB–1 MB+ to initial load.',
            assurleadStrong: 'A few kilobytes of native code',
            assurleadRest: ' with zero WebGL dependencies.',
          },
          {
            criteria: 'First impression speed',
            standard: 'Blocking “0% to 100%” loading screen hiding the H1.',
            assurleadStrong: 'Immediate H1 & CTA readability',
            assurleadRest: ' on first paint, no waiting curtain.',
          },
          {
            criteria: 'Mobile battery & GPU',
            standard: 'Continuous GPU shaders running even when scrolled past.',
            assurleadStrong: 'Automatic IntersectionObserver pause',
            assurleadRest: ' whenever a section leaves the viewport.',
          },
          {
            criteria: 'Motion accessibility',
            standard: 'Forced animations ignoring system motion preferences.',
            assurleadStrong: 'Strict prefers-reduced-motion support',
            assurleadRest: ' paired with WCAG AA text contrast.',
          },
        ],
      },
      deliverables: {
        badge: 'VISUAL ENGINEERING',
        titlePart1: '4 visual principles',
        titlePart2Neon: 'built for readability',
        subtitle:
          'Distinctive design elevates trust while keeping pricing, proofs, and contact actions crisp.',
        cards: [
          {
            num: '01 / BRAND SYSTEM',
            title: 'Obsidian #09090b & Emerald #00FF41',
            body: 'Focused dark palette with strong AA contrast highlighting headings, proof sections, and primary call-to-action buttons.',
            tag: 'Focused contrast',
          },
          {
            num: '02 / OFFSCREEN CACHING',
            title: 'Pre-rendered high-DPI sphere sprites',
            body: '3D-shaded obsidian highlights are cached once offscreen so interactive wave ripples glide smoothly on mid-range phones.',
            tag: 'Low CPU load',
          },
          {
            num: '03 / CULTURAL GEOMETRY',
            title: 'Interactive Moroccan Zellige lattice',
            body: 'Subtle geometric star matrices react to pointer movement behind key sections without distracting from copy.',
            tag: 'Moroccan identity',
          },
          {
            num: '04 / CONTENT FIRST',
            title: 'Structured dark-glass text cards',
            body: 'Headings and value propositions sit over dedicated backdrop cards guaranteeing crisp contrast on every screen size.',
            tag: 'Clear hierarchy',
          },
        ],
      },
      proof: {
        title: 'Mobile Frame-Rate & Visual Production Captures',
        placeholderLabel: 'TO BE COMPLETED : verified proof',
        hint: 'Reserved for live production screenshots and mobile frame-rate recordings authorized by clients.',
      },
      faq: {
        badge: 'UI & MOTION DESIGN',
        titlePart1: 'Questions on',
        titlePart2Neon: '2D Canvas & Design',
        items: [
          {
            question: 'Why do you avoid WebGL / Three.js and “0%” preloaders?',
            answer:
              'Preloaders delay H1 visibility and hurt Google LCP scores. Lightweight 2D Canvas delivers interactive depth instantly without blocking mobile load.',
          },
          {
            question: 'Can this visual direction fit conservative sectors like law firms or clinics?',
            answer:
              'Yes: we calibrate visual intensity and typography for medical, legal, insurance, real estate, or B2B firms while maintaining identical speed.',
          },
          {
            question: 'Do background animations drain smartphone battery?',
            answer:
              'No: every canvas automatically pauses rendering as soon as it scrolls out of view or when the browser tab is hidden.',
          },
          {
            question: 'Will we approve the layout before final production?',
            answer:
              'Yes: we validate layout structure during scoping ahead of final delivery in 10 to 14 business days (depending on plan).',
          },
        ],
      },
    },

    'accessibilite-multilingue': {
      slug: 'accessibilite-multilingue',
      num: '05',
      icon: 'access',
      frPath: '/expertise/accessibilite-multilingue',
      seo: {
        title: 'Multilingual SEO FR AR EN & WCAG AA | AssurLeadCom',
        description:
          'Dedicated FR, Arabic RTL, and EN hreflang routes powering website design Casablanca, insurance Morocco reach, and multilingual lead generation.',
        keywords:
          'multilingual SEO Morocco, website design Casablanca, insurance Morocco, lead generation',
      },
      breadcrumbLabel: 'Accessibility & Multilingual URLs',
      heroBadge: 'EXPERTISE 05 · WCAG AA ACCESSIBILITY & URL LOCALIZATION',
      h1: 'AA Accessibility &',
      h1Highlight: 'Multilingual URLs FR · العربية · EN',
      intro:
        'Clients across Morocco search in French, Arabic, and English. Client-side translation toggles on a single URL remain invisible to Google: AssurLeadCom builds separate pre-rendered URLs with native RTL support and strict hreflang alternates.',
      whatsappMsg:
        'Hello AssurLeadCom, I need a properly indexed multilingual website (French, Arabic RTL, English) with clean hreflang setup (free audit within 48 business hours).',
      mechanismSteps: [
        { label: '/ (French)' },
        { label: '/ar (Arabic RTL)' },
        { label: '/en (English)' },
        { label: 'Strict hreflang' },
        { label: 'AA Contrast', highlight: true },
      ],
      comparison: {
        badge: 'LOCALIZATION ARCHITECTURE',
        titlePart1: 'JS Translation Overlay',
        titleVs: 'vs',
        titlePart2Neon: 'AssurLeadCom URL Localization',
        subtitle:
          'Serve search engines and Arabic, French, and English readers natively with zero layout breakage.',
        colCriteria: 'Technical Standard',
        colStandard: 'Single-URL JS Toggle',
        colAssurlead: 'AssurLeadCom Dedicated URLs',
        rows: [
          {
            criteria: 'Google indexing per language',
            standard: 'Only the default language URL gets reliably indexed.',
            assurleadStrong: '3 distinct indexable URLs',
            assurleadRest: ' linked via fr-MA, ar-MA, en, and x-default.',
          },
          {
            criteria: 'Arabic RTL layout',
            standard: 'Left-aligned Arabic copy with reversed icons and broken tables.',
            assurleadStrong: 'Native dir="rtl" & Cairo font',
            assurleadRest: ' with mirrored grids, arrows, and breadcrumbs.',
          },
          {
            criteria: 'Canonical & Sitemap hygiene',
            standard: 'Conflicting canonical signals across translated views.',
            assurleadStrong: 'Exact self-referencing canonicals',
            assurleadRest: ' and full multilingual xhtml:link sitemaps.',
          },
          {
            criteria: 'Keyboard & Screen Readers',
            standard: 'Mouse-only menus with poor contrast ratios.',
            assurleadStrong: 'Semantic HTML & ARIA labels',
            assurleadRest: ' supporting full keyboard navigation and AA contrast.',
          },
        ],
      },
      deliverables: {
        badge: 'INCLUSIVE ENGINEERING',
        titlePart1: '4 localization standards',
        titlePart2Neon: 'to reach every Moroccan buyer',
        subtitle:
          'Each language version carries localized SEO metadata, internal linking, and native WhatsApp prompts.',
        cards: [
          {
            num: '01 / SEPARATE ROUTES',
            title: 'Dedicated / , /ar/..., and /en/... paths',
            body: 'Every core, city, sector, and expertise route has its own statically pre-rendered URL in the visitor’s selected language.',
            tag: 'Real SEO URLs',
          },
          {
            num: '02 / NATIVE ARABIC RTL',
            title: 'Cairo typography & RTL mirroring',
            body: 'Logical spacing, right-aligned tables, flipped directional arrows, and clean Arabic breadcrumbs ensure effortless RTL reading.',
            tag: 'True RTL UX',
          },
          {
            num: '03 / HREFLANG PRECISION',
            title: 'Reciprocal search engine signals',
            body: 'Strict pairing of fr-MA, ar-MA, en, and x-default across both HTML <head> metadata and sitemap.xml.',
            tag: 'International SEO',
          },
          {
            num: '04 / WCAG AA CLARITY',
            title: 'Accessible forms & high contrast',
            body: 'Descriptive image alt attributes, explicit form labels, focus states, and AA color contrast across dark surfaces.',
            tag: 'Universal access',
          },
        ],
      },
      proof: {
        title: 'Verified Hreflang, RTL & Accessibility Audits',
        placeholderLabel: 'TO BE COMPLETED : verified proof',
        hint: 'Reserved for Google Search Console international targeting checks and accessibility audit captures on live deployments.',
      },
      faq: {
        badge: 'MULTILINGUAL & ACCESSIBILITY',
        titlePart1: 'Questions on',
        titlePart2Neon: 'URL Localization',
        items: [
          {
            question: 'Why isn’t a simple JavaScript language switcher enough for SEO?',
            answer:
              'Search engines index the initial HTML at each URL. Without separate routes such as /ar/... and /en/..., translated content rarely ranks in local search results.',
          },
          {
            question: 'Do WhatsApp links adapt automatically to the visitor’s chosen language?',
            answer:
              'Yes: browsing the Arabic site opens a pre-filled Arabic WhatsApp prompt, while French and English routes send messages in their respective languages.',
          },
          {
            question: 'Do we have to launch all three languages on day one?',
            answer:
              'French is enabled by default, Arabic RTL (/ar) is strongly recommended for Moroccan markets, and English (/en) is optionally included based on your audience.',
          },
          {
            question: 'How do you prevent broken hreflang or canonical mismatches?',
            answer:
              'Our build verification script automatically inspects every generated HTML route for exact canonical and reciprocal hreflang compliance.',
          },
        ],
      },
    },

    'tracking-pilotage-continu': {
      slug: 'tracking-pilotage-continu',
      num: '06',
      icon: 'chart',
      frPath: '/expertise/tracking-pilotage-continu',
      seo: {
        title: 'GA4 Analytics & Lead Generation ROI | AssurLeadCom',
        description:
          'Law 09-08 compliant GA4 tracking of WhatsApp and call conversions for website design Casablanca, insurance Morocco, and lead generation.',
        keywords:
          'GA4 analytics Morocco, website design Casablanca, insurance Morocco, lead generation',
      },
      breadcrumbLabel: 'Tracking & Monthly Steering',
      heroBadge: 'EXPERTISE 06 · LEAD EVENT TRACKING & MONTHLY REPORTING',
      h1: 'GA4 Tracking &',
      h1Highlight: 'Monthly Performance Optimization',
      intro:
        'Raw visit counts mean little if you do not know how many prospects tapped WhatsApp, dialed your office, or submitted a quote form. We track genuine commercial actions strictly under Moroccan Law 09-08 consent.',
      whatsappMsg:
        'Hello AssurLeadCom, I would like transparent tracking of WhatsApp taps, phone calls, and quote forms on my website (free audit within 48 business hours).',
      mechanismSteps: [
        { label: 'Law 09-08 Consent' },
        { label: 'click_whatsapp' },
        { label: 'click_tel' },
        { label: 'submit_form' },
        { label: 'Monthly Review', highlight: true },
      ],
      comparison: {
        badge: 'EVIDENCE-BASED REPORTING',
        titlePart1: 'Vanity Hit Counters',
        titleVs: 'vs',
        titlePart2Neon: 'AssurLeadCom Lead Tracking',
        subtitle:
          'Measure real commercial engagement transparently without fabricated metrics or unconsented scripts.',
        colCriteria: 'Reporting Dimension',
        colStandard: 'Generic Traffic Counter',
        colAssurlead: 'AssurLeadCom Tracking',
        rows: [
          {
            criteria: 'Tracked events',
            standard: 'Raw pageviews disconnected from actual client inquiries.',
            assurleadStrong: '3 commercial events',
            assurleadRest: ': click_whatsapp, click_tel, and submit_form per route.',
          },
          {
            criteria: 'Cookie compliance',
            standard: 'Tracking scripts loaded before obtaining visitor consent.',
            assurleadStrong: 'Strict opt-in consent',
            assurleadRest: ' — cookie banner shown only when GA4 is configured.',
          },
          {
            criteria: 'Hosting & Maintenance',
            standard: 'Websites left unmaintained with expiring SSL or no backups.',
            assurleadStrong: 'Clear 100–200 MAD/month plan',
            assurleadRest: ' covering hosting, HTTPS security, and backups.',
          },
          {
            criteria: 'Monthly steering',
            standard: 'Automated PDF dumps filled with confusing vanity graphs.',
            assurleadStrong: 'Goal: local first page with monthly tracking',
            assurleadRest: ' focused on pages generating real leads.',
          },
        ],
      },
      deliverables: {
        badge: 'CLEAN INSTRUMENTATION',
        titlePart1: '4 tracking layers',
        titlePart2Neon: 'without slowing down your site',
        subtitle:
          'See clearly which cities and service pages drive calls and WhatsApp messages each month.',
        cards: [
          {
            num: '01 / GA4 EVENTS',
            title: 'click_whatsapp, click_tel, submit_form',
            body: 'Every WhatsApp tap, mobile phone tap, and valid form submission fires cleanly when VITE_GA4_ID is configured.',
            tag: 'Intent measurement',
          },
          {
            num: '02 / MOROCCAN LAW 09-08',
            title: 'Explicit consent & data rights',
            body: 'Analytics stays inactive until consent is granted, and forms outline user access and opposition rights cleanly.',
            tag: 'Full compliance',
          },
          {
            num: '03 / MONTHLY REVIEW',
            title: 'Ongoing optimization of core pages',
            body: 'Monthly review of top-performing local pages with practical refinements to headlines, FAQs, and conversion prompts.',
            tag: 'Monthly steering',
          },
          {
            num: '04 / FULL OWNERSHIP',
            title: '100% client-owned analytics accounts',
            body: 'You retain full ownership of your domain, Google Analytics, Search Console, and Google Business Profile.',
            tag: 'Client independence',
          },
        ],
      },
      proof: {
        title: 'Monthly Reporting & Verified Lead Event Logs',
        placeholderLabel: 'TO BE COMPLETED : verified proof',
        hint: 'Reserved for real monthly reporting excerpts and client-approved WhatsApp/call conversion logs.',
      },
      faq: {
        badge: 'TRACKING & OWNERSHIP',
        titlePart1: 'Questions on',
        titlePart2Neon: 'Tracking & Reporting',
        items: [
          {
            question: 'Does the cookie banner appear if we don’t enable Google Analytics?',
            answer:
              'No: to keep the interface clean, the cookie consent banner renders only when active analytics tracking (VITE_GA4_ID) is enabled.',
          },
          {
            question: 'What does the 100 to 200 MAD/month maintenance fee include?',
            answer:
              'It covers managed hosting, SSL/HTTPS encryption, automated backups, and routine technical maintenance.',
          },
          {
            question: 'Do we keep full ownership of Google Analytics and Search Console?',
            answer:
              'Yes, 100%. Every analytics property belongs to your business email with transparent agency management access.',
          },
          {
            question: 'How do we get started with tracking on a new or redesigned site?',
            answer:
              'We begin with a free audit within 48 business hours, then deliver the full site and tracking setup in 10 to 14 business days (depending on plan).',
          },
        ],
      },
    },
  },
};

export const EXPERTISE_SLUG_ORDER: ReadonlyArray<ExpertiseSlug> = [
  'core-web-vitals',
  'seo-local-google-maps',
  'tunnels-whatsapp-appels',
  'design-conceptuel-canvas-2d',
  'accessibilite-multilingue',
  'tracking-pilotage-continu',
];
