/**
 * ============================================================================
 *  VOS RÉSEAUX ET VOS OFFRES (page « Réseaux sociaux & publicité »)
 * ============================================================================
 *  PRIX : écrivez ce que vous voulez dans `price` :
 *      price: "Gratuit"      price: "5 000 FCFA"      price: ""  (→ « Tarif sur demande »)
 *  DURÉE (facultatif) : duration: "10 h"
 *  LIEN DE VOTRE PAGE : dans src/lib/site.ts → socials (facebook, instagram…).
 *  Ajouter une offre : copiez une ligne { ... } dans la liste du réseau.
 * ============================================================================
 */
export type NetworkId = "whatsapp" | "facebook" | "instagram" | "tiktok" | "youtube" | "linkedin";

export type Offer = {
  title: string;
  text: string;
  kind: "formation" | "creation";
  duration?: string;
  price: string;
};

export const networks: { id: NetworkId; name: string; color: string; promise: string; offers: Offer[] }[] = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    color: "#25d366",
    promise: "Vendre et répondre sur WhatsApp",
    offers: [
      { kind: "creation", title: "Chatbot WhatsApp", text: "Répond à vos clients 24h/24.", price: "" },
      { kind: "creation", title: "Système de vente WhatsApp", text: "Catalogue, commandes, relances.", price: "" },
      { kind: "formation", title: "Vendre sur WhatsApp Business", text: "Statuts, catalogue, clients.", duration: "6 h", price: "15 000 FCFA" },
    ],
  },
  {
    id: "facebook",
    name: "Facebook",
    color: "#0866ff",
    promise: "Trouver des clients avec Facebook",
    offers: [
      { kind: "creation", title: "Publicité Facebook", text: "Ciblage par ville et centres d'intérêt.", price: "" },
      { kind: "creation", title: "Page professionnelle", text: "Création, visuels et réglages.", price: "" },
      { kind: "formation", title: "Meta Business Suite", text: "Publier, booster, analyser.", duration: "10 h", price: "25 000 FCFA" },
    ],
  },
  {
    id: "instagram",
    name: "Instagram",
    color: "#e4405f",
    promise: "Une image qui fait vendre",
    offers: [
      { kind: "creation", title: "Visuels et Reels", text: "Prêts à publier.", price: "" },
      { kind: "creation", title: "Gestion de compte", text: "On publie et on répond pour vous.", price: "" },
      { kind: "formation", title: "Gagner des abonnés", text: "Contenu, hashtags, régularité.", duration: "8 h", price: "20 000 FCFA" },
    ],
  },
  {
    id: "tiktok",
    name: "TikTok",
    color: "#000000",
    promise: "Faire le buzz avec des vidéos courtes",
    offers: [
      { kind: "creation", title: "Vidéos avec l'IA", text: "Vidéos courtes qui accrochent.", price: "" },
      { kind: "formation", title: "Créer des vidéos au téléphone", text: "Filmer, monter, publier.", duration: "10 h", price: "25 000 FCFA" },
    ],
  },
  {
    id: "youtube",
    name: "YouTube",
    color: "#ff0000",
    promise: "Montrer votre savoir-faire",
    offers: [
      { kind: "creation", title: "Chaîne et miniatures", text: "Habillage complet.", price: "" },
      { kind: "formation", title: "Lancer sa chaîne", text: "Sujets, tournage, publication.", duration: "8 h", price: "20 000 FCFA" },
    ],
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    color: "#0a66c2",
    promise: "Des contacts professionnels",
    offers: [
      { kind: "creation", title: "Profil professionnel", text: "Profil et page entreprise.", price: "" },
      { kind: "formation", title: "Trouver des contrats", text: "Réseauter et prospecter.", duration: "6 h", price: "15 000 FCFA" },
    ],
  },
];

/** Parcours complet, affiché sur la page « Formations & coaching ». */
export const fullCourse: Offer = {
  kind: "formation",
  title: "Pack Marketing digital complet",
  text: "Réseaux, publicité, vente en ligne et IA.",
  duration: "1 mois · 40 h",
  price: "75 000 FCFA",
};

export const priceLabel = (price: string) => price || "Tarif sur demande";
