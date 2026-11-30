import type { IconName } from "@/components/Icon";

export type Service = {
  slug: string;
  number: string;
  title: string;
  icon: IconName;
  short: string;
  intro: string;
  points: string[];
  deliverables: string[];
  forWho: string;
  seoTitle: string;
  seoDescription: string;
};

/**
 * Les services de Digit Nexus. Chaque entrée génère automatiquement
 * une page /services/<slug>/ optimisée pour Google.
 */
export const services: Service[] = [
  {
    slug: "strategie-digitale",
    number: "01",
    title: "Stratégie digitale",
    icon: "compass",
    short: "Un plan sur mesure pour faire avancer votre business en ligne.",
    intro:
      "Avant d'agir, il faut une direction claire. Nous analysons votre marché, votre cible et vos concurrents pour construire une feuille de route digitale réaliste, chiffrée et mesurable.",
    points: [
      "Plan de communication global",
      "Identité et positionnement de marque",
      "Calendrier éditorial",
      "Inbound marketing",
      "Analyse de données et KPIs",
      "Ajustements stratégiques continus",
    ],
    deliverables: [
      "Audit de votre présence actuelle",
      "Document de stratégie et objectifs chiffrés",
      "Calendrier de contenus sur 1 à 3 mois",
      "Tableau de suivi des indicateurs",
    ],
    forWho: "PME, start-ups, commerces et entrepreneurs qui veulent une présence en ligne qui rapporte.",
    seoTitle: "Stratégie digitale au Cameroun",
    seoDescription:
      "Plan de communication, positionnement de marque, inbound marketing et suivi des KPIs : Digit Nexus construit votre stratégie digitale sur mesure au Cameroun.",
  },
  {
    slug: "reseaux-sociaux",
    number: "02",
    title: "Réseaux sociaux & publicité",
    icon: "megaphone",
    short: "Gestion, création de contenu, campagnes Meta & Google Ads.",
    intro:
      "Nous gérons vos pages Facebook, Instagram, TikTok et LinkedIn, créons du contenu qui engage et lançons des campagnes publicitaires ciblées pour trouver de nouveaux clients.",
    points: [
      "Community management",
      "Création de contenus (visuels, vidéos courtes)",
      "Publicité Meta Ads (Facebook, Instagram)",
      "Google Ads",
      "Génération de prospects",
      "Rapports de performance mensuels",
    ],
    deliverables: [
      "Ligne éditoriale et charte de publication",
      "Publications planifiées chaque semaine",
      "Campagnes publicitaires configurées et suivies",
      "Rapport mensuel : portée, engagement, prospects",
    ],
    forWho: "Marques, commerces, créateurs de contenu et entreprises qui veulent plus de visibilité et de ventes.",
    seoTitle: "Gestion des réseaux sociaux et publicité Meta / Google au Cameroun",
    seoDescription:
      "Community management, création de contenus, campagnes Facebook, Instagram, TikTok et Google Ads : Digit Nexus booste votre visibilité et vos ventes.",
  },
  {
    slug: "sites-web",
    number: "03",
    title: "Sites web & e-commerce",
    icon: "code",
    short: "Sites vitrines, boutiques en ligne et landing pages rapides et sécurisés.",
    intro:
      "Un site web professionnel rassure vos clients et vend pour vous 24h/24. Nous concevons des sites modernes, rapides, bien référencés sur Google et faciles à faire évoluer.",
    points: [
      "Sites vitrines",
      "Boutiques e-commerce",
      "Landing pages (pages de capture)",
      "Intégration Mobile Money et cartes",
      "Référencement naturel (SEO)",
      "Maintenance, hébergement et sécurité",
    ],
    deliverables: [
      "Maquettes validées avant développement",
      "Site responsive (mobile, tablette, ordinateur)",
      "Mise en ligne avec nom de domaine et HTTPS",
      "Formation à la prise en main",
    ],
    forWho: "Entreprises, professions libérales, écoles, commerces et porteurs de projets.",
    seoTitle: "Création de site web et e-commerce au Cameroun",
    seoDescription:
      "Sites vitrines, boutiques en ligne, landing pages, paiement Mobile Money, SEO et maintenance : Digit Nexus crée des sites rapides et sécurisés.",
  },
  {
    slug: "branding-design",
    number: "04",
    title: "Branding & design",
    icon: "pen",
    short: "Logo, identité visuelle et visuels qui marquent les esprits.",
    intro:
      "Votre image est la première chose que vos clients voient. Nous créons une identité visuelle cohérente et mémorable, déclinée sur tous vos supports.",
    points: [
      "Création de logo",
      "Charte graphique",
      "Visuels pour réseaux sociaux",
      "Affiches et flyers",
      "Supports de présentation",
      "Design d'interfaces (UI/UX)",
    ],
    deliverables: [
      "Logo en plusieurs déclinaisons",
      "Palette de couleurs et typographies",
      "Kit de visuels prêts à publier",
      "Fichiers sources",
    ],
    forWho: "Nouvelles entreprises, marques en refonte, créateurs et événements.",
    seoTitle: "Création de logo, identité visuelle et design graphique",
    seoDescription:
      "Logo, charte graphique, visuels réseaux sociaux, affiches et UI/UX : Digit Nexus donne à votre marque une image professionnelle et cohérente.",
  },
  {
    slug: "monetisation",
    number: "05",
    title: "Business & monétisation",
    icon: "chart",
    short: "Transformez votre audience en véritable source de revenus.",
    intro:
      "Vous avez une audience mais elle ne vous rapporte pas assez ? Nous analysons vos comptes et mettons en place les bons leviers pour générer des revenus réguliers.",
    points: [
      "Audit de profils (Instagram, TikTok, Facebook, YouTube)",
      "Tunnels de vente",
      "Produits digitaux et abonnements",
      "Affiliation",
      "Partenariats de marques",
      "Optimisation du retour sur investissement",
    ],
    deliverables: [
      "Rapport d'audit et opportunités de gains",
      "Offre et tunnel de vente mis en place",
      "Suivi des ventes et ajustements",
    ],
    forWho: "Créateurs de contenu, influenceurs, formateurs, coachs et marques.",
    seoTitle: "Monétisation de comptes et tunnels de vente",
    seoDescription:
      "Audit de comptes, tunnels de vente, produits digitaux, affiliation et partenariats : Digit Nexus transforme votre audience en revenus.",
  },
  {
    slug: "formations-coaching",
    number: "06",
    title: "Formations & coaching",
    icon: "cap",
    short: "Les compétences digitales qui rapportent vraiment.",
    intro:
      "Nous formons entrepreneurs, étudiants et équipes aux compétences digitales concrètes : réseaux sociaux, publicité, création de contenu, e-commerce et outils d'intelligence artificielle.",
    points: [
      "Marketing digital",
      "Création de contenu",
      "Publicité en ligne",
      "E-commerce et dropshipping",
      "Outils d'IA pour entreprendre",
      "Coaching individuel",
    ],
    deliverables: [
      "Programme adapté à votre niveau",
      "Sessions pratiques",
      "Supports de formation",
      "Suivi après la formation",
    ],
    forWho: "Étudiants, entrepreneurs, équipes commerciales et marketing.",
    seoTitle: "Formations en marketing digital et entrepreneuriat",
    seoDescription:
      "Formations pratiques en marketing digital, contenu, publicité, e-commerce et IA, plus coaching individuel avec Digit Nexus.",
  },
  {
    slug: "accompagnement-business",
    number: "07",
    title: "Accompagnement & networking",
    icon: "rocket",
    short: "De l'idée au lancement, on avance avec vous et on vous connecte.",
    intro:
      "Nous accompagnons les porteurs de projets à chaque étape — de l'idée au lancement — et nous vous mettons en relation avec les bonnes personnes et les vraies opportunités.",
    points: [
      "Structuration de projet",
      "Suivi et gestion de projets",
      "Mise en relation d'affaires",
      "Communauté d'entrepreneurs",
      "Lancement de produits et services",
      "Suivi des premiers résultats",
    ],
    deliverables: [
      "Feuille de route du projet",
      "Points d'étape réguliers",
      "Accès à la communauté Digit Nexus",
    ],
    forWho: "Porteurs de projets, jeunes entreprises et entrepreneurs en lancement.",
    seoTitle: "Accompagnement de projets et networking entrepreneurial",
    seoDescription:
      "Structuration, suivi de projet, mise en relation et communauté d'entrepreneurs : Digit Nexus vous accompagne de l'idée au lancement.",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
