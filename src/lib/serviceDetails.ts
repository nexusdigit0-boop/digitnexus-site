/**
 * Contenu détaillé des pages services : problèmes résolus, ce qui est inclus, FAQ.
 * La clé = le slug du service (voir services.ts).
 */
export type ServiceDetail = {
  headline: string;
  problems: { title: string; text: string }[];
  included: { title: string; text: string }[];
  tools: string[];
  faq: { q: string; a: string }[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "visibilite-360": {
    headline: "Soyez vu. Soyez reconnu. Vendez.",
    problems: [
      { title: "Personne ne me connaît", text: "" },
      { title: "Des likes mais pas de ventes", text: "" },
      { title: "Ma publicité ne rapporte rien", text: "" },
      { title: "Mon image n'est pas professionnelle", text: "" },
    ],
    included: [],
    tools: ["Facebook", "Instagram", "TikTok", "WhatsApp Business", "Meta Ads", "Google Ads", "Canva", "Photoshop"],
    faq: [
      { q: "Je peux prendre une seule partie ?", a: "Oui : stratégie, réseaux ou design, au choix." },
      { q: "La publicité est-elle incluse ?", a: "Non, elle se paie à Meta ou Google." },
      { q: "Combien de publications par semaine ?", a: "3 à 7, selon la formule." },
      { q: "Les fichiers du logo sont à moi ?", a: "Oui, après paiement." },
    ],
  },
  "sites-web": {
    headline: "Un site qui amène des clients",
    problems: [
      { title: "Site lent ou dépassé", text: "Site lent." },
      { title: "Aucun contact via le site", text: "Aucun message reçu." },
      { title: "Difficile à modifier", text: "Difficile à modifier." },
      { title: "Inquiétudes de sécurité", text: "Peur du piratage." },
    ],
    included: [
      { title: "Design sur mesure", text: "Design à votre image." },
      { title: "Performance", text: "Rapide même en 3G." },
      { title: "Bases du référencement", text: "Visible sur Google." },
      { title: "Prise de contact", text: "WhatsApp et formulaires." },
      { title: "Paiement en ligne", text: "Mobile Money et cartes." },
      { title: "Hébergement et maintenance", text: "Hébergement et sécurité." },
    ],
    tools: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Vercel", "Cloudflare"],
    faq: [
      { q: "Combien de temps pour créer un site ?", a: "2 à 8 semaines." },
      { q: "Pourrai-je modifier mon site ?", a: "Oui, on vous forme." },
      { q: "Vous occupez-vous du nom de domaine et de l'hébergement ?", a: "Oui, on gère tout." },
      { q: "Le référencement est-il inclus ?", a: "Les bases sont incluses." },
    ],
  },
  monetisation: {
    headline: "Gagnez avec votre audience",
    problems: [
      { title: "Une audience qui ne rapporte rien", text: "Abonnés mais pas d'argent." },
      { title: "Pas d'offre claire", text: "Pas d'offre à vendre." },
      { title: "Ventes au hasard", text: "Ventes rares." },
      { title: "Dépendance aux plateformes", text: "Dépendance à un seul réseau." },
    ],
    included: [
      { title: "Audit de vos comptes", text: "On analyse vos comptes." },
      { title: "Création d'offre", text: "On crée votre offre." },
      { title: "Tunnel de vente", text: "Page de vente et paiement." },
      { title: "Affiliation", text: "Commissions sur recommandations." },
      { title: "Partenariats de marques", text: "Travailler avec des marques." },
      { title: "Suivi des ventes", text: "On suit les ventes." },
    ],
    tools: ["Instagram", "TikTok", "YouTube", "WhatsApp Business", "Mobile Money", "Landing pages"],
    faq: [
      { q: "Faut-il beaucoup d'abonnés pour monétiser ?", a: "Non, une audience active suffit." },
      { q: "Quels produits peut-on vendre ?", a: "Formations, coaching, produits." },
      { q: "Comment mes clients paient-ils ?", a: "Mobile Money ou carte." },
      { q: "Les résultats sont-ils garantis ?", a: "Aucun chiffre n'est garanti." },
    ],
  },
  "formations-coaching": {
    headline: "Apprenez, puis gagnez",
    problems: [
      { title: "Trop de théorie", text: "Trop de théorie." },
      { title: "Dépendre d'un prestataire", text: "Dépendre d'un prestataire." },
      { title: "Une équipe pas à jour", text: "Équipe pas à jour." },
      { title: "Peur de se lancer", text: "Peur de commencer." },
    ],
    included: [
      { title: "Marketing digital", text: "Réseaux et publicité." },
      { title: "Création de contenu", text: "Photos et vidéos." },
      { title: "E-commerce", text: "Boutique et dropshipping." },
      { title: "Outils d'IA", text: "Utiliser l'IA." },
      { title: "Coaching individuel", text: "Suivi personnel." },
      { title: "Formation d'équipes", text: "Pour vos équipes." },
    ],
    tools: ["Canva", "CapCut", "Meta Business Suite", "ChatGPT / Claude", "Google Workspace"],
    faq: [
      { q: "Les formations sont-elles en ligne ou en présentiel ?", a: "Les deux." },
      { q: "Faut-il un niveau particulier ?", a: "Non, on s'adapte." },
      { q: "Reçoit-on une attestation ?", a: "Oui, une attestation." },
      { q: "Proposez-vous des formations pour les entreprises ?", a: "Oui." },
    ],
  },
  "accompagnement-business": {
    headline: "De l'idée au lancement",
    problems: [
      { title: "Une idée, mais pas de plan", text: "Pas de plan." },
      { title: "Isolement", text: "Pas de réseau." },
      { title: "Projets qui s'enlisent", text: "Projet bloqué." },
      { title: "Lancement raté", text: "Lancement sans bruit." },
    ],
    included: [
      { title: "Structuration du projet", text: "Votre offre et votre cible." },
      { title: "Suivi de projet", text: "Un planning suivi." },
      { title: "Mise en relation", text: "Les bons contacts." },
      { title: "Communauté", text: "Réunions et entraide." },
      { title: "Plan de lancement", text: "Réussir la sortie." },
      { title: "Suivi des résultats", text: "On corrige après." },
    ],
    tools: ["WhatsApp", "Google Meet", "Notion", "Trello", "Google Workspace"],
    faq: [
      { q: "À quel stade puis-je être accompagné ?", a: "À tout moment." },
      { q: "Comment fonctionne la mise en relation ?", a: "On vous présente des contacts." },
      { q: "Combien de temps dure l'accompagnement ?", a: "De quelques séances à plusieurs mois." },
      { q: "Comment rejoindre la communauté ?", a: "Écrivez-nous sur WhatsApp." },
    ],
  },
};
