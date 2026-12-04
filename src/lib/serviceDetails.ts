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
  "strategie-digitale": {
    headline: "Un plan clair pour grandir",
    problems: [
      { title: "Vous publiez sans direction", text: "Aucun plan." },
      { title: "Vous ne savez pas ce qui marche", text: "Vous ne savez pas ce qui marche." },
      { title: "Une image floue", text: "Votre message n'est pas clair." },
      { title: "Des concurrents plus visibles", text: "Les concurrents passent devant." },
    ],
    included: [
      { title: "Audit de départ", text: "On regarde votre situation." },
      { title: "Positionnement", text: "Votre cible et votre message." },
      { title: "Plan d'action", text: "Quoi faire et quand." },
      { title: "Calendrier éditorial", text: "Quoi publier chaque semaine." },
      { title: "Indicateurs (KPIs)", text: "Les chiffres à suivre." },
      { title: "Points de suivi", text: "On ajuste ensemble." },
    ],
    tools: ["Google Analytics 4", "Search Console", "Meta Business Suite", "Google Trends", "Notion"],
    faq: [
      { q: "Combien de temps pour obtenir une stratégie ?", a: "1 à 2 semaines." },
      { q: "Je suis une petite entreprise, est-ce utile ?", a: "Oui, ça évite de gaspiller l'argent." },
      { q: "Est-ce que vous mettez la stratégie en œuvre ?", a: "Oui, ou on forme votre équipe." },
      { q: "Comment mesurez-vous les résultats ?", a: "Visites, messages, ventes." },
    ],
  },
  "reseaux-sociaux": {
    headline: "Plus de clients avec les réseaux",
    problems: [
      { title: "Des pages inactives", text: "Pages sans publications." },
      { title: "Beaucoup de vues, peu de ventes", text: "Des likes mais pas de ventes." },
      { title: "Publicité sans retour", text: "Pub sans résultats." },
      { title: "Visuels peu professionnels", text: "Visuels peu soignés." },
    ],
    included: [
      { title: "Gestion des pages", text: "On gère vos pages." },
      { title: "Création de contenus", text: "Visuels et vidéos courtes." },
      { title: "Publicité Meta Ads", text: "Pub Facebook et Instagram." },
      { title: "Google Ads", text: "Apparaître sur Google." },
      { title: "Réponses et modération", text: "On répond à vos clients." },
      { title: "Rapport mensuel", text: "Résultats chaque mois." },
    ],
    tools: ["Facebook", "Instagram", "TikTok", "LinkedIn", "WhatsApp Business", "Meta Ads", "Google Ads", "Canva"],
    faq: [
      { q: "Combien de publications par semaine ?", a: "3 à 7 par semaine." },
      { q: "Le budget publicitaire est-il inclus ?", a: "Non, la pub se paie à Meta ou Google." },
      { q: "Avec quel budget publicitaire commencer ?", a: "On commence petit et on augmente." },
      { q: "Qui crée les visuels ?", a: "Notre équipe, vous validez." },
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
  "branding-design": {
    headline: "Une image qu'on reconnaît",
    problems: [
      { title: "Un logo amateur", text: "Logo amateur." },
      { title: "Aucune cohérence", text: "Couleurs différentes partout." },
      { title: "On ne vous reconnaît pas", text: "On ne vous reconnaît pas." },
      { title: "Fichiers introuvables", text: "Fichiers perdus." },
    ],
    included: [
      { title: "Logo", text: "Plusieurs idées, un logo final." },
      { title: "Charte graphique", text: "Couleurs et polices." },
      { title: "Kit réseaux sociaux", text: "Photos et modèles." },
      { title: "Supports imprimés", text: "Cartes, flyers, affiches." },
      { title: "Présentations", text: "Présentations et devis." },
      { title: "Fichiers sources", text: "Tous les fichiers livrés." },
    ],
    tools: ["Photoshop", "Illustrator", "Figma", "Canva", "Adobe Express"],
    faq: [
      { q: "Combien de propositions de logo ?", a: "Plusieurs pistes et 2 corrections." },
      { q: "Les fichiers m'appartiennent-ils ?", a: "Oui, après paiement." },
      { q: "Pouvez-vous moderniser un logo existant ?", a: "Oui." },
      { q: "Quel délai ?", a: "1 à 3 semaines." },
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
