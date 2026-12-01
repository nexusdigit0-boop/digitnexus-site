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

export const images = {
  // ---------------------------------------------------------------- ACCUEIL
  /** Photo de FOND de tout le haut de la page d'accueil (derrière le titre). Idéalement une photo large et plutôt sombre. */
  accueilFond: {
    src: "/images/photos/ville-nuit.webp",
    alt: "Ville africaine moderne illuminée la nuit",
    credit: unsplash("eeijZpKf2Kg"),
  },
  /** Photo encadrée à droite du titre, sur la page d'accueil. */
  accueilHero: {
    src: "/images/photos/entrepreneure-laptop.webp",
    alt: "Entrepreneure souriante travaillant sur son ordinateur portable dans un bureau lumineux",
    credit: unsplash("eZ8g_7Sh0J0"),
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
  /** En-tête de la page « Agence digitale au Cameroun ». */
  agenceHero: {
    src: "/images/photos/douala-rue.webp",
    alt: "Rue commerçante animée de Douala, au Cameroun",
    credit: unsplash("lFQa4NIEisI"),
  },

  // -------------------------------------------- UNE PHOTO PAR SERVICE
  // (la clé doit être exactement le « slug » du service dans services.ts)
  services: {
    "strategie-digitale": {
      src: "/images/photos/reunion-strategie.webp",
      alt: "Équipe qui construit une stratégie digitale en réunion",
      credit: unsplash("UcZcsHSp8o4"),
    },
    "reseaux-sociaux": {
      src: "/images/photos/reseaux-sociaux.webp",
      alt: "Jeune femme africaine qui consulte les réseaux sociaux sur son smartphone",
      credit: unsplash("aCAxMbGlr2A"),
    },
    "sites-web": {
      src: "/images/photos/developpeur-code.webp",
      alt: "Développeur africain qui code un site web",
      credit: unsplash("kQIdjLbCghA"),
    },
    "branding-design": {
      src: "/images/photos/creatrice-kente.webp",
      alt: "Créatrice africaine en tenue kente, symbole d'une identité visuelle forte",
      credit: unsplash("po1_Qo5IiDE"),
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
