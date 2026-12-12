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

/* ===================== Anglais ===================== */
type Lang = "fr" | "en";

const projectsEn: Record<string, { title: string; tag: string; summary: string; brief: [string, string][]; story?: string[]; slides: string[] }> = {
  "mboa-cafe": {
    title: "Mboa Café",
    tag: "Branding · Coffee",
    summary: "A local coffee with an image that makes you want to sit down.",
    brief: [["Need", "Stand out on the shelf and on social media."], ["Idea", "A coffee bean rising like the sun."], ["Result", "Logo, colours, packet, poster and social post."]],
    story: [
      "“Mboa” means “our home” in Douala. We started from there: a coffee you recognise the way you recognise home.",
      "The brown recalls roasting, the orange a morning beginning. On the packet, the arch-shaped label stands out from afar, even on a crowded shelf.",
    ],
    slides: ["Logo", "Colours and fonts", "Poster", "Packet", "Social post"],
  },
  "nene-karite": {
    title: "Néné Karité",
    tag: "Branding · Beauty",
    summary: "A shea butter presented with the gentleness it deserves.",
    brief: [["Need", "Inspire trust at first glance."], ["Idea", "A golden drop and a leaf: the substance and nature."], ["Result", "Logo, colours, jar, poster and story."]],
    story: [
      "Many families have known shea for ever. The brand does not try to overdo it: it shows the skin, the texture and the light.",
      "Warm tones, a calm typeface, a plain jar with a golden lid. Every item stays readable on a small phone screen.",
    ],
    slides: ["Logo", "Colours and fonts", "Poster", "Jar", "Story"],
  },
  "identite-digit-nexus": {
    title: "Digit Nexus identity",
    tag: "Logo & identity",
    summary: "A logo, colours and materials that speak with one voice.",
    brief: [["Need", "A recognisable brand."], ["Idea", "Two linked arrows: connection."], ["Result", "A complete system, light and dark."]],
    slides: ["Round logo", "Horizontal logo", "Colours and font", "Business card", "Dark background version", "App icon"],
  },
  "communaute-digit-nexus": {
    title: "Community visuals",
    tag: "Social media",
    summary: "A series of visuals to energise the community every week.",
    brief: [["Need", "Keep the community active."], ["Idea", "Regular visual rendezvous."], ["Result", "A recognisable series."]],
    slides: ["Good start to the week", "Community meeting", "New week", "Weekly recap"],
  },
  "affiches-publicitaires": {
    title: "Advertising posters",
    tag: "Flyers & adverts",
    summary: "Posters that explain the offer at a glance.",
    brief: [["Need", "Present the services quickly."], ["Idea", "A strong image, little text."], ["Result", "Three materials ready to publish."]],
    slides: ["Trust us", "Visible, attractive and profitable", "Our services (story)"],
  },
};

/** Projet design dans la langue demandée (les adresses et les images ne changent pas). */
export function localizeDesignProject(p: DesignProject, lang: Lang): DesignProject {
  const e = projectsEn[p.slug];
  if (lang === "fr" || !e) return p;
  return {
    ...p,
    title: e.title,
    tag: e.tag,
    summary: e.summary,
    brief: e.brief.map(([title, text]) => ({ title, text })),
    story: e.story ?? p.story,
    slides: p.slides.map((s, i) => ({ ...s, label: e.slides[i] ?? s.label })),
  };
}
