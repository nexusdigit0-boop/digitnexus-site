/**
 * ============================================================================
 *  VOS RÉALISATIONS — page /realisations/
 * ============================================================================
 *  Pour AJOUTER un travail : copiez un bloc { ... } dans la liste `projects`
 *  et choisissez sa `section` :
 *     "developpement" | "design" | "campagnes" | "videos" | "ia"
 *
 *  • Une image (flyer, affiche, capture de campagne) :
 *      image: "/images/mes-photos/mon-flyer.jpg",
 *  • Une vidéo que vous avez dans le dossier public/videos/ (MP4, idéalement < 30 Mo) :
 *      video: "/videos/ma-video.mp4",
 *      image: "/images/mes-photos/apercu.jpg",     ← image d'aperçu (facultatif)
 *  • Une vidéo YouTube (recommandé pour les grosses vidéos) : l'identifiant
 *      qui suit « v= » dans l'adresse :
 *      youtube: "dQw4w9WgXcQ",
 *  • Une campagne : précisez la plateforme, ex. platform: "Facebook / Meta Ads"
 *
 *  Publiez uniquement VOS travaux, et ceux de vos clients avec leur accord.
 * ============================================================================
 */

export type SectionId = "developpement" | "design" | "reseaux" | "campagnes" | "videos" | "ia";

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
    intro: "Identité visuelle, flyers, affiches publicitaires et supports de communication. Cliquez sur un visuel pour l'agrandir.",
  },
  {
    id: "reseaux",
    title: "Réseaux sociaux",
    icon: "chart",
    short: "Comptes gérés et croissance.",
    intro: "Les comptes que nous faisons grandir, mois après mois.",
  },
  {
    id: "campagnes",
    title: "Campagnes",
    icon: "megaphone",
    short: "Réseaux sociaux, Facebook et Meta Business.",
    intro: "Les campagnes que nous menons sur les réseaux sociaux : animation de communauté, Facebook et Meta Business.",
    note: "D'autres campagnes (Facebook Ads, Instagram, Meta Business Suite) seront publiées ici, avec l'accord des clients concernés.",
  },
  {
    id: "videos",
    title: "Vidéos",
    icon: "play",
    short: "Nos vidéos, dont celles créées avec l'IA.",
    intro: "Vidéos promotionnelles, formats courts et créations réalisées avec l'intelligence artificielle.",
    empty: "Nos vidéos arrivent très bientôt. Revenez vite, ou écrivez-nous pour en voir en avant-première.",
  },
  {
    id: "ia",
    title: "Développement IA",
    icon: "spark",
    short: "Comment nous construisons avec l'IA.",
    intro: "L'intelligence artificielle accélère notre travail ; l'humain garde la direction, le contrôle et la qualité.",
  },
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
  {
    title: "Identité visuelle Digit Nexus",
    section: "design",
    category: "Identité visuelle",
    description: "Logo, déclinaisons, palette turquoise et bleu nuit, typographie et règles d'usage.",
    image: "/images/realisations/logo-rond.webp",
  },
  {
    title: "Affiche « Visible, attractif et rentable »",
    section: "design",
    category: "Affiche publicitaire",
    description: "Visuel de positionnement présentant l'accompagnement digital des projets.",
    image: "/images/realisations/visible-attractif-rentable.webp",
  },
  {
    title: "Flyer « Faites-nous confiance »",
    section: "design",
    category: "Flyer",
    description: "Présentation des domaines d'expertise avec QR code de contact.",
    image: "/images/realisations/faites-nous-confiance.webp",
  },
  {
    title: "Story « Nos services »",
    section: "design",
    category: "Story",
    description: "Format vertical présentant les six piliers de l'offre.",
    image: "/images/realisations/nos-services.webp",
  },
  {
    title: "Mascotte et visuels d'équipe",
    section: "design",
    category: "Illustration",
    description: "Visuel « Bon début de semaine » mettant en scène l'équipe et la mascotte.",
    image: "/images/realisations/bon-debut-de-semaine.webp",
  },

  // ---------------------------------------------------------------- CAMPAGNES
  {
    title: "Annonce « Réunion communauté »",
    section: "campagnes",
    category: "Communauté",
    platform: "Réseaux sociaux",
    description: "Invitation aux réunions en ligne de la communauté Digit Nexus.",
    image: "/images/realisations/reunion-communaute.webp",
  },
  {
    title: "Série « Nouvelle semaine »",
    section: "campagnes",
    category: "Engagement",
    platform: "Réseaux sociaux",
    description: "Publication hebdomadaire d'engagement : business, réseaux sociaux, IA, contenu et opportunités.",
    image: "/images/realisations/nouvelle-semaine.webp",
  },
  {
    title: "Série « Récap de la semaine »",
    section: "campagnes",
    category: "Engagement",
    platform: "Réseaux sociaux",
    description: "Bilan de fin de semaine et invitation aux nouveaux membres à se présenter.",
    image: "/images/realisations/recap-semaine.webp",
  },

  // ------------------------------------------------------------------- VIDÉOS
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
