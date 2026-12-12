/**
 * ============================================================================
 *  TOUTES LES IMAGES DU SITE — C'EST ICI QUE VOUS LES CHANGEZ
 * ============================================================================
 *
 *  Pour remplacer une image par la vôtre :
 *
 *   1. Copiez votre photo dans le dossier :   public/images/mes-photos/
 *      (format .jpg, .png ou .webp — idéalement 1600 px de large, moins de 400 Ko)
 *
 *   2. Ci-dessous, trouvez l'emplacement voulu et changez la ligne `src` :
 *         src: "/images/mes-photos/nom-de-votre-photo.jpg",
 *      (on écrit le chemin SANS le mot "public")
 *
 *   3. Changez aussi `alt` : une phrase qui décrit la photo.
 *      C'est lu par Google et par les personnes malvoyantes.
 *
 *   4. Mettez `credit: null` si c'est votre propre photo.
 *
 *   5. Enregistrez, puis : git add . → git commit → git push
 *      Vercel met le site à jour automatiquement en 1 minute.
 *
 *  Les photos actuelles viennent d'Unsplash (licence gratuite, usage commercial
 *  autorisé) : https://unsplash.com/fr/licence
 * ============================================================================
 */

export type SiteImage = {
  src: string;
  alt: string;
  /** Lien vers la photo d'origine (crédit affiché dans les mentions légales). `null` = votre propre photo. */
  credit: string | null;
};

const unsplash = (id: string) => `https://unsplash.com/photos/${id}`;

/**
 * VIDÉO DE FOND DE L'ACCUEIL (fichier dans public/videos/). MP4 1280 × 720, sans son, moins de 3 Mo.
 * `src: ""` = pas de vidéo (la photo `accueilFond` reste affichée).
 * La vidéo actuelle est un montage des images du site (crédits dans les mentions légales).
 * `chapters` : le texte affiché pendant chaque scène, avec son heure de début en secondes.
 */
export const heroVideo = {
  src: "/videos/accueil-digitnexus-2.mp4",
  /** Version légère (640 × 360) pour les téléphones. */
  mobileSrc: "/videos/accueil-digitnexus-2-mobile.mp4",
  chapters: [
    { at: 0, title: "Stratégie digitale", text: "Un plan avant de dépenser" },
    { at: 2.4, title: "Réseaux sociaux & publicité", text: "Soyez vu par les bonnes personnes" },
    { at: 5.0, title: "Logo & design", text: "Une marque qu'on reconnaît" },
    { at: 7.6, title: "Sites web & boutiques", text: "Votre adresse en ligne" },
    { at: 10.2, title: "Vente & Mobile Money", text: "Encaissez où sont vos clients" },
    { at: 12.8, title: "Formations", text: "Apprenez à le faire vous-même" },
    { at: 15.4, title: "Accompagnement", text: "De l'idée au lancement" },
    { at: 18.0, title: "Digit Nexus", text: "Une seule équipe pour tout cela" },
  ],
};

export const images = {
  // ---------------------------------------------------------------- DÉVELOPPEMENT IA
  /** Une image par étape, dans l'ordre (page Réalisations → Développement IA). */
  etapesIa: [
    { src: "/images/photos/ia-1.webp", alt: "Petit robot humanoïde qui regarde vers l'objectif", credit: unsplash("2EJCSULRwC8") },
    { src: "/images/photos/ia-2.webp", alt: "Mains tenant une tablette qui affiche l'intelligence artificielle", credit: unsplash("Gy1p3CkNLms") },
    { src: "/images/photos/ia-3.webp", alt: "Main de robot et main humaine autour des lettres AI", credit: unsplash("FHgWFzDDAOs") },
    { src: "/images/photos/ia-4.webp", alt: "Tête dessinée en circuits électroniques", credit: unsplash("WhAQMsdRKMI") },
    { src: "/images/photos/ia-5.webp", alt: "Robot humanoïde vu de profil", credit: unsplash("CjWsslYVnPI") },
  ],

  // ---------------------------------------------------------------- MARQUES CONCEPT
  /** Photos utilisées dans les maquettes des marques concept (page Réalisations → Design). */
  maquettes: [
    { src: "/images/realisations/mboa-3-affiche.webp", alt: "Maquette Mboa Café : affiche", credit: unsplash("lsmu0rUhUOk") },
    { src: "/images/realisations/mboa-4-paquet.webp", alt: "Maquette Mboa Café : paquet", credit: unsplash("Y6O6PHJRQms") },
    { src: "/images/realisations/mboa-5-reseaux.webp", alt: "Maquette Mboa Café : publication", credit: unsplash("KXA12rXhQE8") },
    { src: "/images/realisations/karite-3-affiche.webp", alt: "Maquette Néné Karité : affiche", credit: unsplash("QS9ZX5UnS14") },
    { src: "/images/realisations/karite-5-story.webp", alt: "Maquette Néné Karité : story", credit: unsplash("O3D_mUpZzcM") },
  ],

  // ---------------------------------------------------------------- ACCUEIL
  /** Photo de FOND de tout le haut de la page d'accueil (derrière le titre). Idéalement une photo large et plutôt sombre. */
  accueilFond: {
    src: "/images/photos/ville-nuit.webp",
    alt: "Ville africaine moderne illuminée la nuit",
    credit: unsplash("eeijZpKf2Kg"),
  },
  /** Photo de la section « Qui sommes-nous ». */
  accueilApropos: {
    src: "/images/photos/equipe-afrique.webp",
    alt: "Équipe de jeunes professionnels africains réunis et souriants",
    credit: unsplash("SXqdHPpmWzQ"),
  },
  /** Fond de la section « Plateforme DigitNexus ». */
  accueilPlateforme: {
    src: "/images/photos/etudiants-plein-air.webp",
    alt: "Étudiants africains travaillant ensemble sur leurs ordinateurs en plein air",
    credit: unsplash("vWqBjWbc_H4"),
  },
  /** Fond du bandeau « Passons à l'action ». */
  bandeauAction: {
    src: "/images/photos/douala-ville.webp",
    alt: "Vue sur une rue animée de Douala, au Cameroun",
    credit: unsplash("bZnciM7XIYw"),
  },

  // -------------------------------------------------------------- À PROPOS
  aproposHero: {
    src: "/images/photos/equipe-afrique.webp",
    alt: "Équipe de jeunes professionnels africains",
    credit: unsplash("SXqdHPpmWzQ"),
  },
  aproposMission: {
    src: "/images/photos/reunion-strategie.webp",
    alt: "Réunion de travail autour d'une table avec ordinateurs portables",
    credit: unsplash("UcZcsHSp8o4"),
  },
  aproposVision: {
    src: "/images/photos/douala-rue.webp",
    alt: "Rue commerçante de Douala",
    credit: unsplash("lFQa4NIEisI"),
  },

  // ------------------------------------------ PHOTOS DE FOND DES EN-TÊTES DE PAGES
  /** En-tête de la page Réalisations. */
  realisationsHero: {
    src: "/images/photos/creatrice-kente.webp",
    alt: "Créatrice africaine en tenue kente, symbole de créativité",
    credit: unsplash("po1_Qo5IiDE"),
  },
  /** En-tête de la page Blog. */
  blogHero: {
    src: "/images/photos/femme-ordinateur.webp",
    alt: "Entrepreneure africaine qui lit et travaille sur son ordinateur",
    credit: unsplash("D8Xxi_I77w4"),
  },

  // ------------------------------------------ OFFRES (réseaux sociaux et formations)
  // La clé = le titre exact de l'offre dans src/lib/social.ts
  offres: {
    "Chatbot WhatsApp": { src: "/images/photos/reseaux-sociaux.webp", alt: "Jeune femme souriante qui échange sur son téléphone", credit: unsplash("aCAxMbGlr2A") },
    "Système de vente WhatsApp": { src: "/images/photos/offre-vente-whatsapp.webp", alt: "Commerçante qui sert un client dans sa boutique", credit: unsplash("g0-VSbPrOnc") },
    "Vendre sur WhatsApp Business": { src: "/images/photos/offre-formation-whatsapp.webp", alt: "Commerçante souriante dans sa boutique de vêtements", credit: unsplash("UZCqtOcY8b4") },
    "Publicité Facebook": { src: "/images/photos/offre-pub-facebook.webp", alt: "Entrepreneur qui prépare une publicité sur son ordinateur", credit: unsplash("e8etaVo85AY") },
    "Page professionnelle": { src: "/images/photos/offre-page-pro.webp", alt: "Entrepreneur souriant devant son ordinateur portable", credit: unsplash("AN-KeZQcGTE") },
    "Meta Business Suite": { src: "/images/photos/offre-meta-business.webp", alt: "Jeune homme qui travaille sur son ordinateur", credit: unsplash("DSj40n6beGk") },
    "Visuels et Reels": { src: "/images/photos/smartphone-contenu.webp", alt: "Créatrice qui consulte ses contenus sur son téléphone", credit: unsplash("PF6JfGfmqOI") },
    "Gestion de compte": { src: "/images/photos/offre-gestion-compte.webp", alt: "Jeune femme élégante en plein air", credit: unsplash("YTJPRLahCgw") },
    "Gagner des abonnés": { src: "/images/photos/offre-abonnes.webp", alt: "Jeune femme qui prend une photo avec son téléphone dans un parc", credit: unsplash("LnuzzFNMR3Y") },
    "Vidéos avec l'IA": { src: "/images/photos/offre-video-ia.webp", alt: "Logiciel de montage vidéo sur un grand écran", credit: unsplash("l82NzBSYbj0") },
    "Créer des vidéos au téléphone": { src: "/images/photos/offre-reels.webp", alt: "Créatrice souriante qui se filme avec son téléphone", credit: unsplash("hia6L60e0VA") },
    "Chaîne et miniatures": { src: "/images/photos/offre-chaine.webp", alt: "Créateur dans son studio d'enregistrement", credit: unsplash("6WFmJVDuHTI") },
    "Lancer sa chaîne": { src: "/images/photos/offre-lancer-chaine.webp", alt: "Vidéaste qui règle sa caméra", credit: unsplash("FZWSCL1blqc") },
    "Profil professionnel": { src: "/images/photos/offre-linkedin-profil.webp", alt: "Professionnel souriant en veste bleue", credit: unsplash("4r3-MYMDPqA") },
    "Trouver des contrats": { src: "/images/photos/offre-contrats.webp", alt: "Deux professionnels en discussion d'affaires", credit: unsplash("U7zb_4mTVPQ") },
    "Pack Marketing digital complet": { src: "/images/photos/etudiants-plein-air.webp", alt: "Jeunes en formation sur leurs ordinateurs", credit: unsplash("vWqBjWbc_H4") },
  } as Record<string, SiteImage>,

  // ------------------------------------------ LES 3 PARTIES DE « VISIBILITÉ 360° »
  poles: {
    strategie: { src: "/images/photos/reunion-strategie.webp", alt: "Équipe qui construit une stratégie en réunion", credit: unsplash("UcZcsHSp8o4") },
    reseaux: { src: "/images/photos/offre-reels.webp", alt: "Créatrice souriante qui se filme avec son téléphone", credit: unsplash("hia6L60e0VA") },
    design: { src: "/images/photos/creatrice-kente.webp", alt: "Créatrice africaine en tenue kente", credit: unsplash("po1_Qo5IiDE") },
  } as Record<string, SiteImage>,

  // -------------------------------------------- UNE PHOTO PAR SERVICE
  // (la clé doit être exactement le « slug » du service dans services.ts)
  services: {
    "visibilite-360": {
      src: "/images/photos/reseaux-sociaux.webp",
      alt: "Jeune femme africaine souriante qui consulte les réseaux sociaux sur son smartphone",
      credit: unsplash("aCAxMbGlr2A"),
    },
    "sites-web": {
      src: "/images/photos/developpeur-code.webp",
      alt: "Développeur africain qui code un site web",
      credit: unsplash("kQIdjLbCghA"),
    },
    monetisation: {
      src: "/images/photos/smartphone-contenu.webp",
      alt: "Créatrice de contenu qui gère son audience sur smartphone",
      credit: unsplash("PF6JfGfmqOI"),
    },
    "formations-coaching": {
      src: "/images/photos/etudiants-plein-air.webp",
      alt: "Jeunes africains en formation sur ordinateur",
      credit: unsplash("vWqBjWbc_H4"),
    },
    "accompagnement-business": {
      src: "/images/photos/echange-mentorat.webp",
      alt: "Deux entrepreneures africaines en séance d'accompagnement",
      credit: unsplash("pMxig9KfxsM"),
    },
  } as Record<string, SiteImage>,

  // -------------------------------------------------------- SECTEURS (accueil)
  secteurs: {
    commerce: {
      src: "/images/photos/marche-commerce.webp",
      alt: "Commerçante sur un marché africain",
      credit: unsplash("ME416b6sp2I"),
    },
    pme: {
      src: "/images/photos/femme-ordinateur.webp",
      alt: "Cheffe d'entreprise africaine devant son ordinateur",
      credit: unsplash("D8Xxi_I77w4"),
    },
    startups: {
      src: "/images/photos/jeune-entrepreneur.webp",
      alt: "Jeune entrepreneur africain qui lance son projet sur ordinateur",
      credit: unsplash("4hnbH0pdeJo"),
    },
    createurs: {
      src: "/images/photos/reseaux-sociaux.webp",
      alt: "Créatrice de contenu africaine avec son smartphone",
      credit: unsplash("aCAxMbGlr2A"),
    },
    ecoles: {
      src: "/images/photos/etudiant-ordinateur.webp",
      alt: "Étudiant africain qui suit une formation en ligne",
      credit: unsplash("KUzlAah2dog"),
    },
    porteurs: {
      src: "/images/photos/douala-rue.webp",
      alt: "Rue animée de Douala, terrain des porteurs de projets",
      credit: unsplash("lFQa4NIEisI"),
    },
  } as Record<string, SiteImage>,

  // ------------------------------------------------------------------ BLOG
  blog: {
    "prix-site-web-cameroun": {
      src: "/images/photos/offre-page-pro.webp",
      alt: "Entrepreneur qui consulte son site sur une tablette",
      credit: unsplash("AN-KeZQcGTE"),
    },
    "vendre-sur-whatsapp-cameroun": {
      src: "/images/photos/offre-vente-whatsapp.webp",
      alt: "Commerçante dans sa boutique",
      credit: unsplash("g0-VSbPrOnc"),
    },
    "formation-marketing-digital-cameroun": {
      src: "/images/photos/etudiants-plein-air.webp",
      alt: "Étudiants avec leurs ordinateurs",
      credit: unsplash("vWqBjWbc_H4"),
    },
    "site-web-entreprise-cameroun": {
      src: "/images/photos/developpeur-code.webp",
      alt: "Développeur qui conçoit un site web professionnel",
      credit: unsplash("kQIdjLbCghA"),
    },
    "reseaux-sociaux-clients": {
      src: "/images/photos/reseaux-sociaux.webp",
      alt: "Entrepreneure qui publie sur les réseaux sociaux",
      credit: unsplash("aCAxMbGlr2A"),
    },
  } as Record<string, SiteImage>,
};

/** Liste de toutes les images avec crédit (utilisée par les mentions légales). */
export function allCredits(): SiteImage[] {
  const list: SiteImage[] = [];
  const walk = (v: unknown) => {
    if (v && typeof v === "object") {
      if ("src" in v && "credit" in v) list.push(v as SiteImage);
      else Object.values(v).forEach(walk);
    }
  };
  walk(images);
  const seen = new Set<string>();
  return list.filter((i) => i.credit && !seen.has(i.src) && seen.add(i.src));
}

/** Texte alternatif d'une image dans la langue demandée (traductions : src/lib/imagesEn.ts). */
import { altEn } from "./imagesEn";
import type { Lang } from "./i18n";
export const imgAlt = (img: { src: string; alt: string }, lang: Lang) => (lang === "en" ? altEn[img.alt] ?? img.alt : img.alt);

/** Textes de la vidéo d'accueil en anglais (même ordre que `heroVideo.chapters`). */
const chaptersEn = [
  ["Digital strategy", "A plan before you spend"],
  ["Social media & advertising", "Be seen by the right people"],
  ["Logo & design", "A brand people recognise"],
  ["Websites & shops", "Your address online"],
  ["Sales & Mobile Money", "Get paid where your customers are"],
  ["Training", "Learn to do it yourself"],
  ["Support", "From idea to launch"],
  ["Digit Nexus", "One team for all of this"],
];
export const heroVideoFor = (lang: Lang) =>
  lang === "en" ? { ...heroVideo, chapters: heroVideo.chapters.map((c, i) => ({ ...c, title: chaptersEn[i][0], text: chaptersEn[i][1] })) } : heroVideo;
