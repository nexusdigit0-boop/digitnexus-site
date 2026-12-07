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
  /** Ce que propose l'entreprise. */
  services: string[];
  place?: string;
  url?: string;
  history: { month: string; followers: number }[];
  captures?: { label: string; image: string }[];
  videos?: { title: string; src?: string; youtube?: string; poster?: string }[];
  news?: { date: string; text: string }[];
  downloads?: { label: string; file: string }[];
};

export const accounts: Account[] = [
  {
    slug: "agence-transit",
    name: "Agence transit",
    network: "facebook",
    logo: "/images/mes-photos/logo-bourse-avenir.webp",
    about: "BourseAvenir : voyages, études et travail à l'étranger.",
    services: ["Voyages d'études", "Séjours de visite", "Travail à l'étranger", "Pays de l'espace Schengen"],
    place: "Bonabéri, Douala",
    url: "https://www.facebook.com/share/1Ld5XwJ5yp/",
    history: [],
  },
  {
    slug: "immigration-marketers",
    name: "Immigration marketers",
    network: "facebook",
    logo: "/images/mes-photos/logo-immigration-marketers.webp",
    about: "Agence de voyages : « Votre voyage est notre préoccupation ».",
    services: ["Agence de voyages", "Accompagnement du voyageur"],
    url: "https://www.facebook.com/share/1FdAgCDBGo/",
    history: [],
  },
  {
    slug: "cotritech-le-mbenguiste",
    name: "Cotritech Le Mbenguiste",
    network: "facebook",
    logo: "/images/mes-photos/logo-digyra.webp",
    about: "École de langues, formations, visas pour l'Allemagne et billets d'avion.",
    services: ["École de langues", "Formations professionnelles", "Procédures de visa pour l'Allemagne", "Vente de billets d'avion"],
    place: "Douala",
    url: "https://www.facebook.com/profile.php?id=61580255896352",
    history: [],
  },
  {
    slug: "man-shop",
    name: "MAN SHOP",
    network: "facebook",
    logo: "/images/mes-photos/logo-man-shop.webp",
    about: "Kaidox : services multiples et mode masculine, en préparation.",
    services: ["Mode masculine (en préparation)", "Services multiples Kaidox"],
    url: "https://www.facebook.com/profile.php?id=61579009156997",
    history: [],
  },
  {
    slug: "woman-shop",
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
