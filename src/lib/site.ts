/**
 * Informations centrales de Digit Nexus.
 * Modifier ici = modifié sur tout le site (header, footer, SEO, contact…).
 */
export const site = {
  name: "Digit Nexus",
  legalName: "Digit Nexus",
  tagline: "Entrepreneuriat digital | Connection",
  // TODO : remplacer par le domaine définitif une fois acheté / confirmé.
  url: "https://digitnexus.com",
  description:
    "Digit Nexus est une agence digitale au Cameroun : stratégie digitale, gestion des réseaux sociaux, création de sites web, branding, formations et accompagnement business pour entreprises, créateurs et entrepreneurs.",
  email: "nexusdigit0@gmail.com",
  phoneDisplay: "+237 6 54 29 48 97",
  phone: "+237654294897",
  whatsapp: "237654294897",
  country: "Cameroun",
  countryCode: "CM",
  // TODO : renseigner les horaires réels (laisser vide = non affiché).
  hours: "",
  // TODO : ville / adresse (utile pour Google Business Profile et le SEO local).
  city: "",
  // Ajoutez les liens réels de vos pages ici (laisser vide = non affiché).
  socials: {
    facebook: "",
    instagram: "",
    tiktok: "",
    linkedin: "",
    youtube: "",
  },
} as const;

export const whatsappLink = (message = "Bonjour Digit Nexus, je souhaite discuter d'un projet.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const nav = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos/" },
  { label: "Services", href: "/services/" },
  { label: "Réalisations", href: "/realisations/" },
  { label: "Contact", href: "/contact/" },
] as const;
