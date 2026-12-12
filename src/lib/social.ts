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
    color: "#1877f2",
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
    color: "#111827",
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



/* ===================== Anglais ===================== */
type Lang = "fr" | "en";

/** Texte anglais d'une offre, trouvé grâce à son titre français (qui sert aussi de clé pour les images). */
const offersEn: Record<string, { title: string; text: string; duration?: string }> = {
  "Chatbot WhatsApp": { title: "WhatsApp chatbot", text: "Answers your customers 24/7." },
  "Système de vente WhatsApp": { title: "WhatsApp sales system", text: "Catalogue, orders, follow-ups." },
  "Vendre sur WhatsApp Business": { title: "Selling on WhatsApp Business", text: "Statuses, catalogue, customers.", duration: "6 h" },
  "Publicité Facebook": { title: "Facebook advertising", text: "Targeting by city and interests." },
  "Page professionnelle": { title: "Professional page", text: "Creation, visuals and settings." },
  "Meta Business Suite": { title: "Meta Business Suite", text: "Post, boost, analyse.", duration: "10 h" },
  "Visuels et Reels": { title: "Visuals and Reels", text: "Ready to publish." },
  "Gestion de compte": { title: "Account management", text: "We post and reply for you." },
  "Gagner des abonnés": { title: "Gaining followers", text: "Content, hashtags, consistency.", duration: "8 h" },
  "Vidéos avec l'IA": { title: "Videos with AI", text: "Short videos that hook viewers." },
  "Créer des vidéos au téléphone": { title: "Creating videos on your phone", text: "Film, edit, publish.", duration: "10 h" },
  "Chaîne et miniatures": { title: "Channel and thumbnails", text: "Complete branding." },
  "Lancer sa chaîne": { title: "Launching your channel", text: "Topics, filming, publishing.", duration: "8 h" },
  "Profil professionnel": { title: "Professional profile", text: "Profile and company page." },
  "Trouver des contrats": { title: "Finding contracts", text: "Network and prospect.", duration: "6 h" },
  "Pack Marketing digital complet": { title: "Complete digital marketing pack", text: "Social media, advertising, online selling and AI.", duration: "1 month · 40 h" },
};

const promisesEn: Record<NetworkId, string> = {
  whatsapp: "Sell and reply on WhatsApp",
  facebook: "Find customers with Facebook",
  instagram: "An image that sells",
  tiktok: "Go viral with short videos",
  youtube: "Show off your expertise",
  linkedin: "Professional contacts",
};

/** Titre, texte et durée d'une offre dans la langue demandée. */
export const offerText = (o: Offer, lang: Lang) => (lang === "en" ? { ...{ title: o.title, text: o.text, duration: o.duration }, ...offersEn[o.title] } : { title: o.title, text: o.text, duration: o.duration });

export const promiseText = (n: { id: NetworkId; promise: string }, lang: Lang) => (lang === "en" ? promisesEn[n.id] : n.promise);

/** « 15 000 FCFA » → « 15,000 FCFA » en anglais. */
export const formatPrice = (price: string, lang: Lang) => (lang === "en" ? price.replace(/(\d)\s(?=\d{3})/g, "$1,") : price);

export const priceLabel = (price: string, lang: Lang = "fr") =>
  price ? formatPrice(price, lang) : lang === "en" ? "Price on request" : "Tarif sur demande";
