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
  /** Texte de présentation affiché sous le carrousel (un élément = un paragraphe). */
  story?: string[];
  /** `true` = marque imaginée pour montrer notre travail (ce n'est pas un client). */
  concept?: boolean;
  slides: Slide[];
};

const img = (name: string) => `/images/realisations/${name}.webp`;

export const designProjects: DesignProject[] = [
  {
    slug: "mboa-cafe",
    title: "Mboa Café",
    tag: "Image de marque · Café",
    summary: "Un café d'ici, avec une image qui donne envie de s'asseoir.",
    cover: img("mboa-4-paquet"),
    concept: true,
    brief: [
      { title: "Besoin", text: "Se distinguer au rayon et sur les réseaux." },
      { title: "Idée", text: "Un grain de café qui se lève comme le soleil." },
      { title: "Résultat", text: "Logo, couleurs, paquet, affiche et publication." },
    ],
    story: [
      "« Mboa » veut dire « chez nous » en douala. Nous sommes partis de là : un café qu'on reconnaît comme on reconnaît la maison.",
      "Le brun rappelle la torréfaction, l'orange le matin qui commence. Sur le paquet, l'étiquette en forme d'arche se repère de loin, même sur une étagère chargée.",
    ],
    slides: [
      { label: "Logo", image: img("mboa-1-logo") },
      { label: "Couleurs et polices", image: img("mboa-2-identite") },
      { label: "Affiche", image: img("mboa-3-affiche") },
      { label: "Paquet", image: img("mboa-4-paquet") },
      { label: "Publication", image: img("mboa-5-reseaux") },
    ],
  },
  {
    slug: "nene-karite",
    title: "Néné Karité",
    tag: "Image de marque · Beauté",
    summary: "Un beurre de karité présenté avec la douceur qu'il mérite.",
    cover: img("karite-3-affiche"),
    concept: true,
    brief: [
      { title: "Besoin", text: "Inspirer confiance dès le premier regard." },
      { title: "Idée", text: "Une goutte d'or et une feuille : la matière et la nature." },
      { title: "Résultat", text: "Logo, couleurs, pot, affiche et story." },
    ],
    story: [
      "Le karité, beaucoup de familles le connaissent depuis toujours. La marque ne cherche pas à en faire trop : elle montre la peau, la matière et la lumière.",
      "Des tons chauds, une écriture calme, un pot sobre à couvercle doré. Chaque support reste lisible sur un petit écran de téléphone.",
    ],
    slides: [
      { label: "Logo", image: img("karite-1-logo") },
      { label: "Couleurs et polices", image: img("karite-2-identite") },
      { label: "Affiche", image: img("karite-3-affiche") },
      { label: "Pot", image: img("karite-4-pot") },
      { label: "Story", image: img("karite-5-story") },
    ],
  },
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
