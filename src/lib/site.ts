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
  { label: "Dropshipping", href: "/dropshipping/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
] as const;
