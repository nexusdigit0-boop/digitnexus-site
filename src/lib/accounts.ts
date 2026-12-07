import type { NetworkId } from "./social";

/**
 * ============================================================================
 *  COMPTES ACCOMPAGNÉS — chaque compte a sa page /comptes/<slug>/
 * ============================================================================
 *  Pour remplir la page d'un compte (avec l'accord de son propriétaire) :
 *   1. Déposez les fichiers dans public/images/comptes/<slug>/
 *   2. Ajoutez les lignes voulues dans le compte, par exemple :
 *
 *      captures: [{ label: "Affiche de rentrée", image: "/images/comptes/man-shop/affiche.jpg" }],
 *      videos:   [{ title: "Nouvelle collection", src: "/images/comptes/man-shop/video.mp4" }],
 *                 ou { title: "Présentation", youtube: "identifiant" }
 *      news:     [{ date: "2026-12-10", text: "Ouverture de la boutique." }],
 *      downloads:[{ label: "Catalogue (PDF)", file: "/images/comptes/man-shop/catalogue.pdf" }],
 *      history:  [{ month: "2026-12", followers: 120 }, { month: "2027-01", followers: 180 }],
 *
 *  Une rubrique vide ne s'affiche pas. N'ajoutez que des informations réelles.
 * ============================================================================
 */
export type Account = {
  slug: string;
  name: string;
  network: NetworkId;
  logo?: string;
  /** Courte description affichée sous le nom. */
  about: string;
  /** Photo de couverture de la page. */
  cover?: string;
  /** Catégorie et texte d'introduction, tels que la page les présente. */
  category?: string;
  intro?: string;
  /** Ce que propose l'entreprise. */
  services: string[];
  place?: string;
  url?: string;
  history: { month: string; followers: number }[];
  /** `thumb` : version légère affichée dans la grille (facultative). */
  captures?: { label: string; image: string; thumb?: string }[];
  videos?: { title: string; src?: string; youtube?: string; poster?: string }[];
  news?: { date: string; text: string }[];
  downloads?: { label: string; file: string }[];
};

export const accounts: Account[] = [
  {
    slug: "agence-transit",
    category: "Agence de voyage",
    intro: "Une agence de voyage : études, visite et travail. Nous exerçons dans les pays Schengen.",
    name: "Agence transit",
    network: "facebook",
    logo: "/images/mes-photos/logo-bourse-avenir.webp",
    about: "BourseAvenir : voyages, études et travail à l'étranger.",
    services: [
      "Études et travail en Allemagne",
      "Cours de langue A1 à C2 : 80 000 FCFA par niveau",
      "TCF et TEF Canada : 40 000 FCFA",
      "En présentiel et en ligne, 2 mois par niveau",
      "Procédures de visa et dossiers",
      "Voyages d'études et de visite",
    ],
    place: "Bonabéri, Douala",
    url: "https://www.facebook.com/share/1Ld5XwJ5yp/",
    captures: [
      { label: "Étudier et travailler en Allemagne", image: "/images/comptes/agence-transit/affiche-etudes-allemagne.webp", thumb: "/images/comptes/agence-transit/affiche-etudes-allemagne-mini.webp" },
      { label: "Les services BLG-Engineering", image: "/images/comptes/agence-transit/affiche-blg-services.webp", thumb: "/images/comptes/agence-transit/affiche-blg-services-mini.webp" },
    ],
    history: [],
  },
  {
    slug: "immigration-marketers",
    category: "Agence de voyages",
    intro: "Votre voyage est notre préoccupation.",
    name: "Immigration marketers",
    network: "facebook",
    logo: "/images/mes-photos/logo-immigration-marketers.webp",
    about: "Agence de voyages : « Votre voyage est notre préoccupation ».",
    services: [
      "Études et travail en Allemagne",
      "Cours de langue A1 à C2, en présentiel et en ligne",
      "Supports offerts et préparation aux examens",
      "Procédures de visa et préparation des dossiers",
      "Stage professionnel et permis de travail",
    ],
    url: "https://www.facebook.com/share/1FdAgCDBGo/",
    captures: [
      { label: "Programme de formation pour l'Allemagne", image: "/images/comptes/immigration-marketers/affiche-programme-formation.webp", thumb: "/images/comptes/immigration-marketers/affiche-programme-formation-mini.webp" },
    ],
    history: [],
  },
  {
    slug: "cotritech-le-mbenguiste",
    category: "Agence de voyages · Hôtel · Vente de billets",
    intro: "Votre école de langues, formations professionnelles, procédures visas pour l'Allemagne et vente de billets d'avion.",
    name: "Cotritech Le Mbenguiste",
    network: "facebook",
    logo: "/images/mes-photos/logo-digyra.webp",
    about: "École de langues, formations, visas pour l'Allemagne et billets d'avion.",
    services: [
      "École de langues",
      "Formations professionnelles",
      "Procédures de visa pour l'Allemagne",
      "Vente de billets d'avion",
      "Représentations à Douala et Yaoundé",
      "Représentations à Dakar et en Allemagne",
    ],
    place: "Douala et Yaoundé",
    url: "https://www.facebook.com/profile.php?id=61580255896352",
    captures: [
      { label: "Le Mbenguiste Institut : nos représentations", image: "/images/comptes/cotritech-le-mbenguiste/affiche-institut.webp", thumb: "/images/comptes/cotritech-le-mbenguiste/affiche-institut-mini.webp" },
    ],
    history: [],
  },
  {
    slug: "man-shop",
    category: "Dépôt-vente",
    intro: "Kaidox, votre réseau de services multiples et une offre vestimentaire masculine moderne en préparation. Confiance, proximité et résultats.",
    cover: "/images/comptes/man-shop/couverture.webp",
    name: "MAN SHOP",
    network: "facebook",
    logo: "/images/mes-photos/logo-man-shop.webp",
    about: "Kaidox : services multiples et mode masculine, en préparation.",
    services: ["Mode masculine (en préparation)", "Services multiples Kaidox", "Shilajit Resin, pot de 30 g"],
    url: "https://www.facebook.com/profile.php?id=61579009156997",
    captures: [
      { label: "Shilajit Resin, 30 g", image: "/images/comptes/man-shop/shilajit-resin.webp", thumb: "/images/comptes/man-shop/shilajit-resin-mini.webp" },
    ],
    history: [],
  },
  {
    slug: "woman-shop",
    category: "Vêtements (marque) · Prêt-à-porter et accessoires",
    cover: "/images/comptes/woman-shop/couverture.webp",
    name: "Woman Shop",
    network: "facebook",
    logo: "/images/mes-photos/logo-woman-shop.webp",
    about: "Kaidox : prêt-à-porter et accessoires pour femmes.",
    services: ["Prêt-à-porter féminin", "Accessoires"],
    url: "https://www.facebook.com/share/1H5y6ubzeN/",
    history: [],
  },
];

export const getAccount = (slug: string) => accounts.find((a) => a.slug === slug);

/** Identifiant des J'aime et commentaires d'un compte. */
export const accountKey = (a: Account) => `compte-${a.slug}`;

export const monthLabel = (m: string) =>
  new Date(m + "-15T12:00:00").toLocaleDateString("fr-FR", { month: "short", year: "numeric" });
