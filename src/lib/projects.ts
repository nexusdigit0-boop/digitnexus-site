export type Project = {
  title: string;
  category: "Branding" | "Réseaux sociaux" | "Web" | "Plateforme";
  description: string;
  image?: string;
  status?: string;
};

/**
 * Réalisations affichées sur le site.
 * Ajoutez vos nouveaux projets clients ici (avec leur accord).
 */
export const projects: Project[] = [
  {
    title: "Plateforme DigitNexus",
    category: "Plateforme",
    description:
      "Plateforme réunissant formation en ligne, boutique et dropshipping pour apprendre, vendre et entreprendre.",
    status: "En développement",
  },
  {
    title: "Identité visuelle Digit Nexus",
    category: "Branding",
    description: "Logo, déclinaisons, palette turquoise et bleu nuit, typographie et règles d'usage.",
    image: "/images/realisations/logo-rond.webp",
  },
  {
    title: "Campagne « Visible, attractif et rentable »",
    category: "Réseaux sociaux",
    description: "Visuel de positionnement présentant l'accompagnement digital des projets.",
    image: "/images/realisations/visible-attractif-rentable.webp",
  },
  {
    title: "Campagne « Faites-nous confiance »",
    category: "Réseaux sociaux",
    description: "Affiche de présentation des domaines d'expertise avec QR code de contact.",
    image: "/images/realisations/faites-nous-confiance.webp",
  },
  {
    title: "Carrousel « Nos services »",
    category: "Réseaux sociaux",
    description: "Format story présentant les six piliers de l'offre.",
    image: "/images/realisations/nos-services.webp",
  },
  {
    title: "Animation de communauté",
    category: "Réseaux sociaux",
    description: "Série hebdomadaire : début de semaine, réunions et récapitulatifs pour la communauté.",
    image: "/images/realisations/reunion-communaute.webp",
  },
  {
    title: "Série « Nouvelle semaine »",
    category: "Réseaux sociaux",
    description: "Publications d'engagement : business, réseaux sociaux, IA, contenu et opportunités.",
    image: "/images/realisations/nouvelle-semaine.webp",
  },
  {
    title: "Mascotte et visuels d'équipe",
    category: "Branding",
    description: "Visuel « Bon début de semaine » mettant en scène l'équipe et la mascotte.",
    image: "/images/realisations/bon-debut-de-semaine.webp",
  },
];
