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

/** Version anglaise : mêmes clés (slug), mêmes liens « next ». */
const serviceDetailsEn: Record<string, ServiceDetail> = {
  "visibilite-360": {
    headline: "Be seen. Be recognised. Sell.",
    purpose: "Make your business known to the right people, then get them to write to you.",
    ideas: ["Nobody knows me", "Likes but no sales", "My ads bring nothing"],
    formTitle: "What is holding back your visibility?",
    faqTitle: "Before choosing a package",
    faq: [
      { q: "How much does a community manager cost in Cameroon?", a: "It depends on the number of pages and posts. We quote for free; the ad budget is paid separately, to Meta or Google." },
      { q: "Can I take just one part?", a: "Yes: strategy, social media or design, your choice." },
      { q: "How many posts per week?", a: "From 3 to 7, depending on the package." },
      { q: "Do I own the logo files?", a: "Yes, once you have paid." },
    ],
    next: [
      { slug: "sites-web", why: "to send your visitors to a page that sells" },
      { slug: "formations-coaching", why: "to run your pages yourself afterwards" },
    ],
  },
  "sites-web": {
    headline: "A website that brings customers",
    purpose: "Give you an address of your own, findable on Google, open day and night.",
    ideas: ["I don't have a website yet", "My site is slow or outdated", "I want to get paid online"],
    formTitle: "What website do you need?",
    faqTitle: "Before you order",
    faq: [
      { q: "How much does a website cost in Cameroon?", a: "The price depends on the type of site, the number of pages and online payment. The quote is free and detailed." },
      { q: "Will I be able to edit my site?", a: "Yes, we show you how." },
      { q: "Who takes care of the domain name?", a: "We register it in your name and set it up." },
      { q: "Will I be first on Google?", a: "Nobody can promise that. We lay good foundations, the content does the rest." },
    ],
    next: [
      { slug: "visibilite-360", why: "to attract people to the site" },
      { slug: "monetisation", why: "to build an offer that sells online" },
    ],
  },
  monetisation: {
    headline: "Earn from your audience",
    purpose: "Turn the attention you receive into money received in your account.",
    ideas: ["I have followers but no income", "I don't know what to sell", "My sales are irregular"],
    formTitle: "Where do your earnings stand?",
    faqTitle: "Your doubts about money",
    faq: [
      { q: "How do you make money with TikTok in Cameroon?", a: "By selling your own offer, a service or affiliate products, paid by Mobile Money, rather than counting on the platform's advertising." },
      { q: "Do I need lots of followers?", a: "No. A small audience that trusts you buys more than a distracted crowd." },
      { q: "Are the results guaranteed?", a: "No, and be wary of anyone who guarantees them." },
      { q: "Who collects the money?", a: "You, directly into your accounts." },
    ],
    next: [
      { slug: "sites-web", why: "for the sales page and payment" },
      { slug: "visibilite-360", why: "to widen your audience" },
    ],
  },
  "formations-coaching": {
    headline: "Learn, then earn",
    purpose: "Make you able to do it yourself, or to sell it to others.",
    ideas: ["I'm a complete beginner", "I want to train my team", "I want to make it my career"],
    formTitle: "What do you want to be able to do?",
    faqTitle: "Before you enrol",
    faq: [
      { q: "What is the price of a digital marketing course?", a: "Our modules range from 15,000 to 25,000 FCFA; the full 40-hour pack is 75,000 FCFA." },
      { q: "Online or in a classroom?", a: "Both are possible." },
      { q: "What level do I need?", a: "None: we start from yours." },
      { q: "Do we get a certificate?", a: "Yes, at the end of the training." },
    ],
    next: [
      { slug: "monetisation", why: "to sell what you know how to do" },
      { slug: "accompagnement-business", why: "to turn the skill into a business" },
    ],
  },
  "accompagnement-business": {
    headline: "From idea to launch",
    purpose: "Avoid losing time and money between the idea and the first customers.",
    ideas: ["I have an idea but no plan", "My project is stuck", "I'm looking for partners"],
    formTitle: "Tell us about your project",
    faqTitle: "Before we begin",
    faq: [
      { q: "How do you launch an online business in Cameroon?", a: "Choose a precise problem, a target customer and a price, test with a few people, then launch. We follow you at every step." },
      { q: "At what stage should I come?", a: "At any time, even with just an idea." },
      { q: "How long does it last?", a: "From a few sessions to several months." },
      { q: "Do you find funding?", a: "We prepare your file. We do not promise any funding." },
    ],
    next: [
      { slug: "visibilite-360", why: "to make your offer's launch a success" },
      { slug: "formations-coaching", why: "to gain what you are missing" },
    ],
  },
};

export const getServiceDetail = (slug: string, lang: "fr" | "en" = "fr"): ServiceDetail =>
  (lang === "en" ? serviceDetailsEn : serviceDetails)[slug];
