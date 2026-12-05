/**
 * Contenu propre à chaque page service : titre, rôle du service, exemples de besoins, questions.
 * La mise en page de chaque service se trouve dans src/components/ServiceBlocks.tsx.
 * La clé = le slug du service (voir services.ts).
 */
export type ServiceDetail = {
  headline: string;
  /** À quoi sert ce service, en une phrase. */
  purpose: string;
  /** Exemples proposés dans le formulaire du bas de page. */
  ideas: string[];
  formTitle: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  /** Services qui complètent celui-ci, avec la raison. */
  next: { slug: string; why: string }[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "visibilite-360": {
    headline: "Soyez vu. Soyez reconnu. Vendez.",
    purpose: "Faire connaître votre activité aux bonnes personnes, puis les amener à vous écrire.",
    ideas: ["Personne ne me connaît", "Des likes mais pas de ventes", "Ma publicité ne rapporte rien"],
    formTitle: "Qu'est-ce qui bloque votre visibilité ?",
    faqTitle: "Avant de choisir une formule",
    faq: [
      { q: "Combien coûte un community manager au Cameroun ?", a: "Cela dépend du nombre de pages et de publications. Nous chiffrons gratuitement ; le budget publicitaire se paie à part, à Meta ou Google." },
      { q: "Je peux prendre une seule partie ?", a: "Oui : stratégie, réseaux ou design, au choix." },
      { q: "Combien de publications par semaine ?", a: "De 3 à 7, selon la formule." },
      { q: "Les fichiers du logo sont à moi ?", a: "Oui, après paiement." },
    ],
    next: [
      { slug: "sites-web", why: "pour envoyer vos visiteurs vers une page qui vend" },
      { slug: "formations-coaching", why: "pour gérer vos pages vous-même ensuite" },
    ],
  },
  "sites-web": {
    headline: "Un site qui amène des clients",
    purpose: "Vous donner une adresse à vous, trouvable sur Google, ouverte jour et nuit.",
    ideas: ["Je n'ai pas encore de site", "Mon site est lent ou dépassé", "Je veux encaisser en ligne"],
    formTitle: "Quel site vous faut-il ?",
    faqTitle: "Avant de commander",
    faq: [
      { q: "Combien coûte un site web au Cameroun ?", a: "Le prix dépend du type de site, du nombre de pages et du paiement en ligne. Le devis est gratuit et détaillé." },
      { q: "Pourrai-je modifier mon site ?", a: "Oui, nous vous montrons comment." },
      { q: "Qui s'occupe du nom de domaine ?", a: "Nous le réservons à votre nom et le configurons." },
      { q: "Serai-je premier sur Google ?", a: "Personne ne peut le promettre. Nous posons de bonnes bases, le contenu fait le reste." },
    ],
    next: [
      { slug: "visibilite-360", why: "pour attirer du monde sur le site" },
      { slug: "monetisation", why: "pour bâtir une offre qui se vend en ligne" },
    ],
  },
  monetisation: {
    headline: "Gagnez avec votre audience",
    purpose: "Transformer l'attention que vous recevez en argent reçu sur votre compte.",
    ideas: ["J'ai des abonnés mais pas de revenus", "Je ne sais pas quoi vendre", "Mes ventes sont irrégulières"],
    formTitle: "Où en sont vos revenus ?",
    faqTitle: "Vos doutes sur l'argent",
    faq: [
      { q: "Comment gagner de l'argent avec TikTok au Cameroun ?", a: "En vendant votre propre offre, un service ou des produits en affiliation, payés par Mobile Money, plutôt qu'en comptant sur la publicité de la plateforme." },
      { q: "Faut-il beaucoup d'abonnés ?", a: "Non. Un petit public qui vous fait confiance achète plus qu'une foule distraite." },
      { q: "Les résultats sont-ils garantis ?", a: "Non, et méfiez-vous de ceux qui les garantissent." },
      { q: "Qui encaisse l'argent ?", a: "Vous, directement sur vos comptes." },
    ],
    next: [
      { slug: "sites-web", why: "pour la page de vente et le paiement" },
      { slug: "visibilite-360", why: "pour élargir votre public" },
    ],
  },
  "formations-coaching": {
    headline: "Apprenez, puis gagnez",
    purpose: "Vous rendre capable de faire vous-même, ou de le vendre à d'autres.",
    ideas: ["Je débute complètement", "Je veux former mon équipe", "Je veux en faire mon métier"],
    formTitle: "Que voulez-vous savoir faire ?",
    faqTitle: "Avant de vous inscrire",
    faq: [
      { q: "Quel est le prix d'une formation en marketing digital ?", a: "Nos modules vont de 15 000 à 25 000 FCFA ; le pack complet de 40 heures est à 75 000 FCFA." },
      { q: "En ligne ou en salle ?", a: "Les deux sont possibles." },
      { q: "Quel niveau faut-il ?", a: "Aucun : on part du vôtre." },
      { q: "Reçoit-on une attestation ?", a: "Oui, à la fin de la formation." },
    ],
    next: [
      { slug: "monetisation", why: "pour vendre ce que vous savez faire" },
      { slug: "accompagnement-business", why: "pour transformer la compétence en activité" },
    ],
  },
  "accompagnement-business": {
    headline: "De l'idée au lancement",
    purpose: "Éviter de perdre du temps et de l'argent entre l'idée et les premiers clients.",
    ideas: ["J'ai une idée sans plan", "Mon projet est bloqué", "Je cherche des partenaires"],
    formTitle: "Racontez-nous votre projet",
    faqTitle: "Avant de commencer",
    faq: [
      { q: "Comment lancer un business en ligne au Cameroun ?", a: "Choisir un problème précis, un client visé et un prix, tester avec quelques personnes, puis lancer. Nous vous suivons à chaque étape." },
      { q: "À quel stade venir ?", a: "À tout moment, même avec une simple idée." },
      { q: "Combien de temps ça dure ?", a: "De quelques séances à plusieurs mois." },
      { q: "Trouvez-vous des financements ?", a: "Nous préparons votre dossier. Nous ne promettons aucun financement." },
    ],
    next: [
      { slug: "visibilite-360", why: "pour réussir la sortie de votre offre" },
      { slug: "formations-coaching", why: "pour acquérir ce qui vous manque" },
    ],
  },
};
