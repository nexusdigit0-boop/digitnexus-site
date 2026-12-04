/**
 * ============================================================================
 *  PROJETS DESIGN — chaque projet a sa page /projets/<slug>/ avec un carrousel
 * ============================================================================
 *  Ajouter un projet : copiez un bloc, changez slug, titre et visuels.
 *  Un visuel = { image: "/images/mes-photos/maquette.jpg", label: "Affiche" }
 *  Les visuels « palette », « carte » et « application » sont dessinés par le site.
 * ============================================================================
 */
export type Slide = { label: string } & ({ image: string } | { mockup: "palette" | "carte" | "application" | "sombre" });

export type DesignProject = {
  slug: string;
  title: string;
  tag: string;
  summary: string;
  cover: string;
  /** Trois repères courts : besoin, idée, résultat. */
  brief: { title: string; text: string }[];
  slides: Slide[];
};

export const designProjects: DesignProject[] = [
  {
    slug: "identite-digit-nexus",
    title: "Identité Digit Nexus",
    tag: "Logo & identité",
    summary: "Un logo, des couleurs et des supports qui parlent d'une seule voix.",
    cover: "/images/realisations/logo-rond.webp",
    brief: [
      { title: "Besoin", text: "Une marque reconnaissable." },
      { title: "Idée", text: "Deux flèches liées : la connexion." },
      { title: "Résultat", text: "Un système complet, clair et sombre." },
    ],
    slides: [
      { label: "Logo rond", image: "/images/realisations/logo-rond.webp" },
      { label: "Logo horizontal", image: "/images/realisations/logo-horizontal.webp" },
      { label: "Couleurs et police", mockup: "palette" },
      { label: "Carte de visite", mockup: "carte" },
      { label: "Version fond sombre", mockup: "sombre" },
      { label: "Icône d'application", mockup: "application" },
    ],
  },
  {
    slug: "communaute-digit-nexus",
    title: "Visuels de communauté",
    tag: "Réseaux sociaux",
    summary: "Une série de visuels pour animer la communauté chaque semaine.",
    cover: "/images/realisations/bon-debut-de-semaine.webp",
    brief: [
      { title: "Besoin", text: "Garder la communauté active." },
      { title: "Idée", text: "Des rendez-vous visuels réguliers." },
      { title: "Résultat", text: "Une série reconnaissable." },
    ],
    slides: [
      { label: "Bon début de semaine", image: "/images/realisations/bon-debut-de-semaine.webp" },
      { label: "Réunion communauté", image: "/images/realisations/reunion-communaute.webp" },
      { label: "Nouvelle semaine", image: "/images/realisations/nouvelle-semaine.webp" },
      { label: "Récap de la semaine", image: "/images/realisations/recap-semaine.webp" },
    ],
  },
  {
    slug: "affiches-publicitaires",
    title: "Affiches publicitaires",
    tag: "Flyers & publicités",
    summary: "Des affiches qui expliquent l'offre en un coup d'œil.",
    cover: "/images/realisations/faites-nous-confiance.webp",
    brief: [
      { title: "Besoin", text: "Présenter les services vite." },
      { title: "Idée", text: "Une image forte, peu de texte." },
      { title: "Résultat", text: "Trois supports prêts à publier." },
    ],
    slides: [
      { label: "Faites-nous confiance", image: "/images/realisations/faites-nous-confiance.webp" },
      { label: "Visible, attractif et rentable", image: "/images/realisations/visible-attractif-rentable.webp" },
      { label: "Nos services (story)", image: "/images/realisations/nos-services.webp" },
    ],
  },
];

export const getDesignProject = (slug: string) => designProjects.find((p) => p.slug === slug);
