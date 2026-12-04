import type { NetworkId } from "./social";

/**
 * ============================================================================
 *  COMPTES GÉRÉS ET LEUR CROISSANCE (page Réalisations → Réseaux sociaux)
 * ============================================================================
 *  Ajoutez UNIQUEMENT des chiffres réels, avec l'accord du propriétaire du compte.
 *  Exemple à copier dans la liste `accounts` :
 *
 *  {
 *    name: "Nom du compte",
 *    network: "tiktok",              // whatsapp | facebook | instagram | tiktok | youtube | linkedin
 *    logo: "/images/mes-photos/logo-compte.png",
 *    url: "https://www.tiktok.com/@moncompte",
 *    history: [
 *      { month: "2025-01", followers: 120 },
 *      { month: "2025-03", followers: 480 },
 *      { month: "2026-03", followers: 5200 },
 *    ],
 *    captures: [                     // captures d'écran des abonnés (preuve)
 *      { label: "Janvier 2025", image: "/images/mes-photos/jan-2025.jpg" },
 *    ],
 *  },
 * ============================================================================
 */
export type Account = {
  name: string;
  network: NetworkId;
  logo?: string;
  /** Courte description affichée sous le nom. */
  about?: string;
  url?: string;
  history: { month: string; followers: number }[];
  captures?: { label: string; image: string }[];
};

export const accounts: Account[] = [
  {
    name: "Agence transit",
    network: "facebook",
    about: "Agence de voyage · Bonabéri, Douala",
    url: "https://www.facebook.com/share/1Ld5XwJ5yp/",
    history: [], // ajoutez ici les relevés d'abonnés : { month: "2026-12", followers: 0 }
  },
];

export const monthLabel = (m: string) =>
  new Date(m + "-15T12:00:00").toLocaleDateString("fr-FR", { month: "short", year: "numeric" });
