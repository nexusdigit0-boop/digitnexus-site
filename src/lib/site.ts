import type { Lang } from "./i18n";

/**
 * Informations centrales de Digit Nexus.
 * Modifier ici = modifié sur tout le site (header, footer, SEO, contact…).
 */
export const site = {
  name: "Digit Nexus",
  legalName: "Digit Nexus",
  tagline: "Entrepreneuriat digital | Connection",
  /**
   * ADRESSE OFFICIELLE DU SITE (utilisée par Google : canonical, sitemap, partages).
   * ATTENTION : digitnexus.com appartient à quelqu'un d'autre. Tant que vous n'avez pas
   * acheté VOTRE domaine, on utilise l'adresse Vercel. Le jour où vous avez le domaine :
   * dans Vercel → Settings → Environment Variables, ajoutez
   *   NEXT_PUBLIC_SITE_URL = https://votre-domaine.com
   * puis redéployez (ou changez la valeur ci-dessous).
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://digitnexus-site.vercel.app").replace(/\/$/, ""),
  description:
    "Digit Nexus est une agence digitale et une entreprise du numérique au Cameroun : création de sites web, stratégie digitale, réseaux sociaux, publicité en ligne, branding, formations et accompagnement d'entrepreneurs en Afrique.",
  /** Autres noms sous lesquels on peut vous chercher (aide Google et les IA à vous reconnaître). */
  alternateNames: ["DigitNexus", "Digit Nexus Cameroun", "Digit Nexus agence digitale"],
  /** Domaines d'expertise déclarés aux moteurs de recherche et aux IA. */
  knowsAbout: [
    "Marketing digital", "Stratégie digitale", "Création de sites web", "Développement web", "E-commerce",
    "Référencement naturel (SEO)", "Gestion des réseaux sociaux", "Community management", "Publicité Facebook et Instagram",
    "Google Ads", "Branding", "Identité visuelle", "Création de logo", "Transformation digitale", "Intelligence artificielle",
    "Formation en marketing digital", "Monétisation de contenu", "Entrepreneuriat", "Mobile Money",
  ],
  /** Villes et zones servies (SEO local). */
  areaServed: ["Cameroun", "Douala", "Yaoundé", "Afrique centrale", "Afrique francophone"],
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

/**
 * CHIFFRES CLÉS (bandeau sous le haut de page).
 * Mettez uniquement des chiffres VRAIS. Exemples à ajouter quand vous les avez :
 *   { value: 2026, suffix: "", label: "Année de création" },
 *   { value: 30, suffix: "+", label: "Clients accompagnés" },
 */
export const stats = [
  { value: 5, suffix: "", label: "Grands services" },
  { value: 4, suffix: "", label: "Étapes de méthode claires" },
  { value: 100, suffix: "%", label: "Solutions sur mesure" },
  { value: 1, suffix: "", label: "Interlocuteur pour tout votre digital" },
];

/**
 * LOGOS CLIENTS (« Ils nous font confiance »). La section s'affiche dès qu'il y a un logo.
 * Mettez le logo dans public/images/mes-photos/ puis ajoutez :
 *   { name: "Nom du client", logo: "/images/mes-photos/logo-client.png" },
 * (uniquement avec l'accord du client)
 */
export const clients: { name: string; logo: string }[] = [];

export const mission = {
  mission: "Aider les entrepreneurs africains à gagner avec le numérique.",
  vision: "Être leur partenaire digital numéro 1.",
};

export const techStack: { name: string; category: string }[] = [
  { name: "Next.js", category: "Web" },
  { name: "React", category: "Web" },
  { name: "TypeScript", category: "Web" },
  { name: "HTML / CSS", category: "Web" },
  { name: "Node.js", category: "Backend" },
  { name: "NestJS", category: "Backend" },
  { name: "API REST", category: "Backend" },
  { name: "PostgreSQL", category: "Données" },
  { name: "Cloudinary", category: "Données" },
  { name: "Vercel", category: "Hébergement" },
  { name: "Cloudflare", category: "Hébergement" },
  { name: "GitHub", category: "Hébergement" },
  { name: "Meta Ads", category: "Marketing" },
  { name: "Google Ads", category: "Marketing" },
  { name: "Google Analytics 4", category: "Marketing" },
  { name: "Search Console", category: "Marketing" },
  { name: "Photoshop", category: "Design" },
  { name: "Figma", category: "Design" },
  { name: "Canva", category: "Design" },
  { name: "Mobile Money", category: "Paiement" },
  { name: "Cartes bancaires", category: "Paiement" },
  { name: "IA générative", category: "IA" },
  { name: "Automatisations", category: "IA" },
];

export const homeFaq = [
  { q: "Où êtes-vous ?", a: "Au Cameroun. On travaille aussi à distance partout en Afrique." },
  { q: "C'est combien ?", a: "Ça dépend du projet. Le devis est gratuit." },
  { q: "Comment payer ?", a: "40 % au début, 60 % à la livraison." },
  { q: "Le site sera à moi ?", a: "Oui, après paiement complet." },
  { q: "Vous commencez quand ?", a: "En quelques jours après validation du devis." },
];

/**
 * COMMUNAUTÉ DIGIT NEXUS — collez ici le lien d'invitation de votre communauté
 * (lien de Communauté WhatsApp, groupe WhatsApp, chaîne WhatsApp, Telegram, Facebook…).
 * Exemple : url: "https://chat.whatsapp.com/XXXXXXXXXXXX",
 * Tant que `url` est vide, le bouton ouvre une conversation WhatsApp « je veux rejoindre la communauté ».
 */
export const community = {
  url: "",
  title: "Rejoignez la communauté Digit Nexus",
  text: "Réunions, conseils et opportunités chaque semaine.",
  button: "Rejoindre la communauté",
};

export const communityLink = () =>
  community.url || whatsappLink("Bonjour Digit Nexus, je souhaite rejoindre votre communauté d'entrepreneurs.");

export const whatsappLink = (message = "Bonjour Digit Nexus, je souhaite discuter d'un projet.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const nav = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos/" },
  { label: "Services", href: "/services/" },
  { label: "Réalisations", href: "/realisations/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
] as const;

/* ===================== Versions bilingues (FR / EN) ===================== */

export const navLabels: Record<string, { fr: string; en: string }> = {
  "/": { fr: "Accueil", en: "Home" },
  "/a-propos/": { fr: "À propos", en: "About" },
  "/services/": { fr: "Services", en: "Services" },
  "/realisations/": { fr: "Réalisations", en: "Our work" },
  "/dropshipping/": { fr: "Dropshipping", en: "Dropshipping" },
  "/blog/": { fr: "Blog", en: "Blog" },
  "/contact/": { fr: "Contact", en: "Contact" },
};

export const navFor = (lang: Lang) => nav.map((n) => ({ href: n.href, label: navLabels[n.href][lang] }));

export const siteText = {
  description: {
    fr: site.description,
    en: "Digit Nexus is a digital agency in Cameroon: website creation, digital strategy, social media, online advertising, branding, training and support for entrepreneurs in Africa.",
  },
  hero: {
    fr: "Digit Nexus, agence digitale au Cameroun : création de sites web, réseaux sociaux, publicité en ligne, logo et formation. Devis gratuit.",
    en: "Digit Nexus, digital agency in Cameroon: website creation, social media, online advertising, logo design and training. Free quote.",
  },
  areaServed: {
    fr: site.areaServed,
    en: ["Cameroon", "Douala", "Yaoundé", "Central Africa", "French-speaking Africa"],
  },
  country: { fr: "Cameroun", en: "Cameroon" },
};

export const statsFor = (lang: Lang) => {
  const labels = {
    fr: ["Grands services", "Étapes de méthode claires", "Solutions sur mesure", "Interlocuteur pour tout votre digital"],
    en: ["Core services", "Clear steps in our method", "Tailor-made solutions", "One contact for all your digital needs"],
  }[lang];
  return stats.map((s, i) => ({ ...s, label: labels[i] }));
};

export const missionFor = (lang: Lang) =>
  lang === "en"
    ? { mission: "Help African entrepreneurs win with digital.", vision: "Be their number 1 digital partner." }
    : mission;

const techCategories: Record<string, string> = {
  Données: "Data",
  Hébergement: "Hosting",
  Paiement: "Payment",
  IA: "AI",
};
export const techStackFor = (lang: Lang) =>
  techStack.map((t) => ({
    name:
      lang === "en"
        ? ({ "Cartes bancaires": "Bank cards", "IA générative": "Generative AI", Automatisations: "Automation" } as Record<string, string>)[t.name] ?? t.name
        : t.name,
    category: lang === "en" ? techCategories[t.category] ?? t.category : t.category,
  }));

export const homeFaqFor = (lang: Lang) =>
  lang === "en"
    ? [
        { q: "Where are you based?", a: "In Cameroon. We also work remotely anywhere in Africa." },
        { q: "How much does it cost?", a: "It depends on the project. The quote is free." },
        { q: "How do I pay?", a: "40% at the start, 60% on delivery." },
        { q: "Will the website be mine?", a: "Yes, once you have paid in full." },
        { q: "When can you start?", a: "Within a few days of the quote being approved." },
      ]
    : homeFaq;

export const communityFor = (lang: Lang) =>
  lang === "en"
    ? { ...community, title: "Join the Digit Nexus community", text: "Meetings, advice and opportunities every week.", button: "Join the community" }
    : community;

export const communityLinkFor = (lang: Lang) =>
  community.url ||
  whatsappLink(
    lang === "en"
      ? "Hello Digit Nexus, I would like to join your community of entrepreneurs."
      : "Bonjour Digit Nexus, je souhaite rejoindre votre communauté d'entrepreneurs.",
  );

export const whatsappLinkFor = (lang: Lang, message?: string) =>
  whatsappLink(message ?? (lang === "en" ? "Hello Digit Nexus, I would like to discuss a project." : undefined));
