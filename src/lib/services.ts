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
  /** Sous-parties d'un grand service. */
  poles?: { id: string; title: string; short: string; points: string[] }[];
  seoTitle: string;
  seoDescription: string;
};

/**
 * Les services de Digit Nexus. Chaque entrée génère automatiquement
 * une page /services/<slug>/ optimisée pour Google.
 */
export const services: Service[] = [
  {
    slug: "visibilite-360",
    number: "01",
    title: "Visibilité 360°",
    icon: "megaphone",
    short: "Stratégie, réseaux sociaux, publicité et design : soyez vu et vendez.",
    intro: "Une seule équipe pour votre plan, vos réseaux, vos publicités et votre image.",
    points: ["Stratégie digitale", "Réseaux sociaux et publicité", "Branding et design"],
    deliverables: ["Un plan clair", "Des publications et publicités", "Votre logo et vos visuels"],
    forWho: "Entreprises, commerçants, créateurs et porteurs de projets.",
    poles: [
      {
        id: "strategie",
        title: "Stratégie digitale",
        short: "Un plan clair pour trouver des clients.",
        points: ["Étude de votre marché", "Cible et message", "Calendrier de publications", "Suivi des résultats"],
      },
      {
        id: "reseaux",
        title: "Réseaux sociaux & publicité",
        short: "On publie, on fait la pub, vous recevez les clients.",
        points: ["Gestion de vos pages", "Visuels et vidéos courtes", "Publicité Facebook, Instagram, Google", "Réponses aux messages"],
      },
      {
        id: "design",
        title: "Branding & design",
        short: "Une image que vos clients reconnaissent.",
        points: ["Logo", "Couleurs et polices", "Flyers et affiches", "Cartes et présentations"],
      },
    ],
    seoTitle: "Visibilité 360° : stratégie digitale, réseaux sociaux, publicité et design au Cameroun",
    seoDescription:
      "Stratégie digitale, gestion des réseaux sociaux, publicité Facebook, Instagram et Google, logo et design : Digit Nexus vous rend visible au Cameroun.",
  },
  {
    slug: "sites-web",
    number: "02",
    title: "Sites web & e-commerce",
    icon: "code",
    short: "Site, boutique en ligne, paiement Mobile Money.",
    intro: "Un site rapide qui rassure et vend, visible sur Google.",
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
    slug: "monetisation",
    number: "03",
    title: "Business & monétisation",
    icon: "chart",
    short: "Gagner de l'argent avec votre audience.",
    intro: "On transforme vos abonnés en acheteurs.",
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
    number: "04",
    title: "Formations & coaching",
    icon: "cap",
    short: "Apprendre les métiers du digital.",
    intro: "Formations pratiques : réseaux, pub, e-commerce et IA.",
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
    number: "05",
    title: "Accompagnement & networking",
    icon: "rocket",
    short: "De l'idée au lancement.",
    intro: "On vous guide et on vous connecte aux bonnes personnes.",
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
