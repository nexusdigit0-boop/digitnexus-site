import { designProjects } from "./designProjects";

/**
 * ============================================================================
 *  VOS RÉALISATIONS — page /realisations/
 * ============================================================================
 *  Pour AJOUTER un travail : copiez un bloc { ... } dans la liste `projects`
 *  et choisissez sa `section` :
 *     "developpement" | "design" | "videos" | "ia"
 *
 *  • Une image (flyer, affiche, capture de campagne) :
 *      image: "/images/mes-photos/mon-flyer.jpg",
 *  • Une vidéo que vous avez dans le dossier public/videos/ (MP4, idéalement < 30 Mo) :
 *      video: "/videos/ma-video.mp4",
 *      image: "/images/mes-photos/apercu.jpg",     ← image d'aperçu (facultatif)
 *  • Une vidéo YouTube (recommandé pour les grosses vidéos) : l'identifiant
 *      qui suit « v= » dans l'adresse :
 *      youtube: "dQw4w9WgXcQ",
 *
 *  Publiez uniquement VOS travaux, et ceux de vos clients avec leur accord.
 * ============================================================================
 */

export type SectionId = "developpement" | "design" | "reseaux" | "videos" | "ia";

export type Project = {
  title: string;
  section: SectionId;
  /** Petite étiquette sur la carte (ex. « Flyer », « Identité visuelle »). */
  category: string;
  description: string;
  image?: string;
  video?: string;
  youtube?: string;
  platform?: string;
  /** Lien « Voir » (site en ligne, publication…). */
  link?: string;
  status?: string;
};

export const sections: {
  id: SectionId;
  title: string;
  icon: "code" | "pen" | "chart" | "megaphone" | "play" | "spark";
  short: string;
  intro: string;
  /** Message affiché tant que la section ne contient aucun travail. */
  empty?: string;
  /** Message affiché sous les travaux. */
  note?: string;
}[] = [
  {
    id: "developpement",
    title: "Développement",
    icon: "code",
    short: "Sites web, plateforme et applications.",
    intro: "Les produits numériques que nous concevons et développons, en ligne ou en cours de construction.",
  },
  {
    id: "design",
    title: "Design",
    icon: "pen",
    short: "Logos, flyers, affiches et publicités.",
    intro: "Ouvrez un projet, parcourez les modèles et dites « J'aime ».",
  },
  {
    id: "reseaux",
    title: "Réseaux sociaux",
    icon: "chart",
    short: "Comptes gérés et croissance.",
    intro: "Des pages que nous créons et animons. Entrez et regardez par vous-même.",
  },
  {
    id: "videos",
    title: "Vidéos",
    icon: "play",
    short: "Nos vidéos, dont celles créées avec l'IA.",
    intro: "Vidéos promotionnelles, formats courts et créations réalisées avec l'intelligence artificielle.",
  },
  {
    id: "ia",
    title: "Développement IA",
    icon: "spark",
    short: "Comment nous construisons avec l'IA.",
    intro: "L'intelligence artificielle accélère notre travail ; l'humain garde la direction, le contrôle et la qualité.",
  },
];

/** Ce que nous pouvons filmer et monter (illustrations, section « Vidéos »). */
export const videoKinds = [
  { title: "Vidéos courtes", text: "Pour TikTok, Reels et statuts WhatsApp.", image: "offre-reels" },
  { title: "Publicité filmée", text: "Présenter un produit ou un lieu.", image: "offre-lancer-chaine" },
  { title: "Montage avec l'IA", text: "Textes, sous-titres et effets.", image: "offre-video-ia" },
  { title: "Chaîne et émissions", text: "Interviews et conseils réguliers.", image: "offre-chaine" },
];

/** Étapes affichées dans la section « Développement IA ». */
export const aiSteps = [
  { title: "Comprendre le besoin", text: "Objectifs, utilisateurs, budget : nous rédigeons un cahier des charges clair avant toute ligne de code." },
  { title: "Concevoir et maquetter", text: "Écrans, parcours et identité visuelle, explorés plus vite grâce aux outils d'IA puis validés avec vous." },
  { title: "Développer avec l'IA", text: "Les assistants IA aident à écrire et documenter le code ; nos ingénieurs décident de l'architecture et relisent." },
  { title: "Tester et sécuriser", text: "Vérification sur ordinateur et mobile, performances, sécurité et corrections avant la mise en ligne." },
  { title: "Mettre en ligne et suivre", text: "Déploiement, mesure d'audience et de vitesse, puis améliorations continues." },
];

export const projects: Project[] = [
  // ------------------------------------------------------------ DÉVELOPPEMENT
  {
    title: "Plateforme DigitNexus",
    section: "developpement",
    category: "Plateforme",
    description:
      "Formation en ligne, boutique et dropshipping réunis : 17 écrans maquettés, base de données conçue, développement à venir.",
    status: "En développement",
  },
  {
    title: "Site web Digit Nexus",
    section: "developpement",
    category: "Site web",
    description: "Le site que vous consultez : rapide, adapté au mobile, thème clair et sombre, référencement et mesure d'audience.",
    status: "En ligne",
    link: "/",
  },

  // ------------------------------------------------------------------- DESIGN
  // Les projets design (avec carrousel) se gèrent dans src/lib/designProjects.ts
  ...designProjects.map((p) => ({
    title: p.title,
    section: "design" as const,
    category: p.tag,
    description: p.summary,
    image: p.cover,
    link: `/projets/${p.slug}/`,
  })),

  // ------------------------------------------------------------------- VIDÉOS
  {
    title: "Présentation de nos services",
    section: "videos",
    category: "Montage",
    description: "Notre montage animé qui résume en 20 secondes tout ce que nous faisons.",
    video: "/videos/accueil-digitnexus-2.mp4",
    image: "/images/realisations/video-presentation.webp",
  },
  // Exemple à copier (retirez les // ) :
  // {
  //   title: "Notre vidéo de présentation",
  //   section: "videos",
  //   category: "Vidéo IA",
  //   description: "Présentation de Digit Nexus.",
  //   video: "/videos/presentation.mp4",
  // },
];

export const sectionTitle = (id: SectionId) => sections.find((s) => s.id === id)!.title;
