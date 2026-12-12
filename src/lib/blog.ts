/**
 * ARTICLES DU BLOG
 * Pour ajouter un article : copiez un bloc { ... } ci-dessous, changez le slug
 * (l'adresse : /blog/<slug>/), le titre, la date et le contenu.
 * Ajoutez sa photo dans src/lib/images.ts (section blog), avec le même slug.
 *
 * Contenu : une liste de sections { titre, paragraphes[] , liste? }.
 */
export type Post = {
  slug: string;
  title: string;
  /** Titre court pour Google (facultatif). */
  seoTitle?: string;
  excerpt: string;
  category: string;
  date: string; // AAAA-MM-JJ
  readingMinutes: number;
  sections: { title: string; paragraphs: string[]; list?: string[] }[];
  faq?: { q: string; a: string }[];
};

export const posts: Post[] = [
  {
    slug: "prix-site-web-cameroun",
    seoTitle: "Prix d'un site web au Cameroun",
    title: "Combien coûte un site web au Cameroun ? Ce qui fait le prix",
    excerpt: "Vitrine, boutique ou application : les éléments qui font monter ou baisser un devis, et les frais à prévoir ensuite.",
    category: "Sites web",
    date: "2026-12-05",
    readingMinutes: 3,
    sections: [
      {
        title: "Le type de site",
        paragraphs: ["Un site vitrine présente votre activité. Une boutique en ligne gère un catalogue, un panier et un paiement. Une application web gère des comptes et des données. Chaque niveau demande plus de travail."],
      },
      {
        title: "Ce qui change le devis",
        paragraphs: ["À périmètre égal, comparez les offres sur ces points :"],
        list: ["Le nombre de pages et de langues", "Le paiement Mobile Money ou carte", "La rédaction des textes et les photos", "Un design sur mesure ou un modèle", "La formation pour modifier le site"],
      },
      {
        title: "Les frais qui reviennent",
        paragraphs: ["Après la mise en ligne, prévoyez le nom de domaine chaque année, l'hébergement, l'entretien et la commission du prestataire de paiement sur les ventes."],
      },
      {
        title: "Comparer deux devis",
        paragraphs: ["Demandez ce qui est inclus, qui possède le domaine et le code, le délai, le nombre de retouches et le coût total sur un an."],
      },
    ],
    faq: [
      { q: "Peut-on payer en plusieurs fois ?", a: "Chez Digit Nexus : 40 % au début, 60 % à la livraison." },
      { q: "Le devis est-il payant ?", a: "Non, il est gratuit." },
    ],
  },
  {
    slug: "vendre-sur-whatsapp-cameroun",
    seoTitle: "Vendre sur WhatsApp au Cameroun",
    title: "Vendre sur WhatsApp au Cameroun : de la discussion au paiement Mobile Money",
    excerpt: "Catalogue, réponses rapides, preuve et paiement : une méthode simple pour vendre sur WhatsApp Business.",
    category: "Vente en ligne",
    date: "2026-12-05",
    readingMinutes: 3,
    sections: [
      {
        title: "Passer à WhatsApp Business",
        paragraphs: ["La version Business est gratuite et ajoute une fiche d'entreprise, un catalogue, des réponses rapides et des étiquettes pour suivre les clients."],
      },
      {
        title: "Préparer le catalogue",
        paragraphs: ["Chaque produit a une photo nette, un prix, une description courte et les conditions de livraison."],
      },
      {
        title: "Conclure et encaisser",
        paragraphs: ["Récapitulez la commande par écrit, puis indiquez le moyen de paiement. Vérifiez la réception sur votre compte Mobile Money avant d'expédier : une capture d'écran ne suffit pas."],
      },
      {
        title: "Relancer sans déranger",
        paragraphs: ["Utilisez les statuts pour vos nouveautés et n'écrivez qu'aux personnes qui l'ont accepté."],
      },
    ],
    faq: [
      { q: "Faut-il un site pour vendre ?", a: "Pas pour commencer. Un site devient utile pour être trouvé sur Google et présenter un grand catalogue." },
    ],
  },
  {
    slug: "formation-marketing-digital-cameroun",
    seoTitle: "Choisir une formation en marketing digital",
    title: "Formation en marketing digital au Cameroun : comment bien choisir",
    excerpt: "Les questions à poser avant de payer : programme, pratique, formateur, suivi et attestation.",
    category: "Formations",
    date: "2026-12-05",
    readingMinutes: 3,
    sections: [
      {
        title: "Partir de votre objectif",
        paragraphs: ["Gérer votre propre page, trouver un emploi ou servir des clients : le programme n'est pas le même."],
      },
      {
        title: "Les questions à poser",
        paragraphs: ["Avant de payer, demandez :"],
        list: ["La part de pratique sur de vrais comptes", "Le nombre d'heures et d'inscrits par session", "Le suivi après la formation", "Ce que vous saurez faire à la fin"],
      },
      {
        title: "Se méfier des promesses",
        paragraphs: ["Aucune formation ne garantit un revenu. Préférez celle qui vous fait produire des travaux à montrer."],
      },
    ],
    faq: [
      { q: "Quels sont les tarifs chez Digit Nexus ?", a: "De 15 000 à 25 000 FCFA par module, 75 000 FCFA pour le pack de 40 heures." },
    ],
  },
  {
    slug: "site-web-entreprise-cameroun",
    seoTitle: "Pourquoi un site web pour votre entreprise",
    title: "Pourquoi votre entreprise a besoin d'un vrai site web (et pas seulement d'une page Facebook)",
    excerpt:
      "Les réseaux sociaux sont indispensables, mais ils ne vous appartiennent pas. Voici ce qu'un site web professionnel apporte en plus, et comment bien le lancer.",
    category: "Sites web",
    date: "2026-12-01",
    readingMinutes: 5,
    sections: [
      {
        title: "Les réseaux sociaux ne vous appartiennent pas",
        paragraphs: [
          "Une page Facebook ou un compte Instagram, c'est un excellent point de contact. Mais les règles changent sans prévenir : portée des publications en baisse, compte suspendu, algorithme modifié. Votre visibilité dépend alors d'une entreprise sur laquelle vous n'avez aucun contrôle.",
          "Un site web, lui, est à votre nom. Votre domaine, votre contenu, vos contacts : vous restez maître de votre présence en ligne.",
        ],
      },
      {
        title: "Être trouvé sur Google au bon moment",
        paragraphs: [
          "Quand un client cherche « traiteur à Douala » ou « agence de communication à Yaoundé », il tape sa recherche sur Google. Sans site web bien construit, vous n'apparaissez simplement pas dans ces résultats.",
          "Un site optimisé pour le référencement (SEO) travaille pour vous jour et nuit : il répond aux recherches de clients qui ont déjà un besoin.",
        ],
      },
      {
        title: "Inspirer confiance avant même le premier appel",
        paragraphs: [
          "Avant d'acheter, la plupart des clients vérifient qui vous êtes. Un site clair, rapide et professionnel rassure : vos services, vos réalisations, vos coordonnées et vos conditions sont au même endroit.",
        ],
        list: [
          "Une page par service, avec ce qui est inclus",
          "Vos réalisations et, avec leur accord, vos clients",
          "Un bouton WhatsApp et un formulaire de contact visibles",
          "Vos coordonnées et votre zone d'intervention",
        ],
      },
      {
        title: "Vendre et encaisser en ligne",
        paragraphs: [
          "Avec une boutique en ligne et un paiement par Mobile Money ou par carte, vos clients peuvent commander à toute heure. Même sans boutique, une page de capture bien conçue transforme vos visiteurs en contacts à rappeler.",
        ],
      },
      {
        title: "Comment bien lancer son site",
        paragraphs: ["Quelques règles simples font la différence entre un site qui dort et un site qui rapporte :"],
        list: [
          "Un nom de domaine à votre nom (.com ou .cm)",
          "Un site rapide, pensé d'abord pour le téléphone",
          "Des textes clairs qui parlent des problèmes de vos clients",
          "Une déclaration dans Google Search Console et une fiche Google Business Profile",
          "Des mises à jour régulières (réalisations, articles, offres)",
        ],
      },
    ],
    faq: [
      { q: "Combien coûte un site web ?", a: "Le prix dépend du nombre de pages et des fonctionnalités (boutique, paiement, espace client). Demandez un devis gratuit pour un chiffrage précis." },
      { q: "Faut-il un site si j'ai déjà une page Facebook ?", a: "Oui : les deux se complètent. Les réseaux attirent l'attention, le site rassure, convertit et vous fait apparaître sur Google." },
    ],
  },
  {
    slug: "reseaux-sociaux-clients",
    seoTitle: "Transformer ses abonnés en clients",
    title: "Réseaux sociaux : 6 habitudes pour transformer vos abonnés en clients",
    excerpt:
      "Publier tous les jours ne suffit pas. Voici les habitudes qui font passer une page de « jolie » à « rentable ».",
    category: "Réseaux sociaux",
    date: "2026-12-01",
    readingMinutes: 4,
    sections: [
      {
        title: "1. Savoir à qui vous parlez",
        paragraphs: [
          "Une publication qui s'adresse à tout le monde ne touche personne. Définissez votre client idéal : son âge, sa ville, ses problèmes, ce qui le décide à acheter. Chaque contenu doit lui parler directement.",
        ],
      },
      {
        title: "2. Montrer plutôt que dire",
        paragraphs: [
          "Avant / après, coulisses, démonstrations, témoignages : les contenus concrets inspirent plus confiance que les slogans. Une courte vidéo tournée au téléphone vaut souvent mieux qu'une affiche parfaite.",
        ],
      },
      {
        title: "3. Donner une action claire",
        paragraphs: [
          "Chaque publication doit dire quoi faire ensuite : « Écrivez-nous sur WhatsApp », « Réservez votre place », « Découvrez l'offre ». Sans appel à l'action, l'intérêt retombe.",
        ],
      },
      {
        title: "4. Répondre vite",
        paragraphs: [
          "Un message sans réponse pendant deux jours, c'est souvent une vente perdue. Organisez-vous pour répondre rapidement, avec des réponses rapides préparées sur WhatsApp Business.",
        ],
      },
      {
        title: "5. Être régulier plutôt que parfait",
        paragraphs: [
          "Mieux vaut trois publications de qualité chaque semaine, tenues dans la durée, que dix publications un mois puis plus rien. Un calendrier éditorial simple aide énormément.",
        ],
      },
      {
        title: "6. Mesurer et ajuster",
        paragraphs: ["Regardez chaque mois ce qui fonctionne vraiment :"],
        list: [
          "Quelles publications génèrent des messages ?",
          "Quel format (vidéo, carrousel, photo) touche le plus de monde ?",
          "Combien coûte un prospect quand vous faites de la publicité ?",
        ],
      },
    ],
    faq: [
      { q: "Combien de fois faut-il publier ?", a: "Trois publications de qualité par semaine sont un bon départ pour la plupart des entreprises, plus des stories régulières." },
      { q: "Faut-il faire de la publicité ?", a: "Ce n'est pas obligatoire, mais une publicité bien ciblée accélère fortement les résultats, même avec un petit budget." },
    ],
  },
];


export const formatDate = (d: string, lang: "fr" | "en" = "fr") =>
  new Date(d + "T12:00:00").toLocaleDateString(lang === "en" ? "en-GB" : "fr-FR", { day: "numeric", month: "long", year: "numeric" });

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

type PostText = Pick<Post, "title" | "seoTitle" | "excerpt" | "category" | "sections" | "faq">;

/** Version anglaise des articles : même adresse (slug), textes traduits. */
const postsEn: Record<string, PostText> = {
  "prix-site-web-cameroun": {
    seoTitle: "How much a website costs in Cameroon",
    title: "How much does a website cost in Cameroon? What drives the price",
    excerpt: "Showcase site, shop or application: what pushes a quote up or down, and the costs to plan for afterwards.",
    category: "Websites",
    sections: [
      {
        title: "The type of website",
        paragraphs: ["A showcase site presents your business. An online shop manages a catalogue, a basket and a payment. A web application manages accounts and data. Each level takes more work."],
      },
      {
        title: "What changes the quote",
        paragraphs: ["For the same scope, compare offers on these points:"],
        list: ["The number of pages and languages", "Mobile Money or card payment", "Writing the texts and taking the photos", "A custom design or a template", "Training to edit the site yourself"],
      },
      {
        title: "The costs that come back",
        paragraphs: ["After launch, plan for the domain name every year, hosting, upkeep and the payment provider's commission on sales."],
      },
      {
        title: "Comparing two quotes",
        paragraphs: ["Ask what is included, who owns the domain and the code, the delivery time, the number of revisions and the total cost over one year."],
      },
    ],
    faq: [
      { q: "Can I pay in instalments?", a: "At Digit Nexus: 40% at the start, 60% on delivery." },
      { q: "Is the quote paid?", a: "No, it is free." },
    ],
  },
  "vendre-sur-whatsapp-cameroun": {
    seoTitle: "Selling on WhatsApp in Cameroon",
    title: "Selling on WhatsApp in Cameroon: from chat to Mobile Money payment",
    excerpt: "Catalogue, quick replies, proof and payment: a simple method to sell on WhatsApp Business.",
    category: "Online selling",
    sections: [
      {
        title: "Switch to WhatsApp Business",
        paragraphs: ["The Business version is free and adds a business profile, a catalogue, quick replies and labels to follow your customers."],
      },
      {
        title: "Prepare the catalogue",
        paragraphs: ["Each product has a sharp photo, a price, a short description and the delivery conditions."],
      },
      {
        title: "Close the sale and get paid",
        paragraphs: ["Summarise the order in writing, then give the payment method. Check that the money has arrived in your Mobile Money account before shipping: a screenshot is not enough."],
      },
      {
        title: "Follow up without being a nuisance",
        paragraphs: ["Use statuses for your new arrivals and only write to people who agreed to it."],
      },
    ],
    faq: [
      { q: "Do I need a website to sell?", a: "Not to start. A website becomes useful to be found on Google and to present a large catalogue." },
    ],
  },
  "formation-marketing-digital-cameroun": {
    seoTitle: "Choosing a digital marketing course",
    title: "Digital marketing training in Cameroon: how to choose well",
    excerpt: "The questions to ask before paying: programme, practice, trainer, follow-up and certificate.",
    category: "Training",
    sections: [
      {
        title: "Start from your goal",
        paragraphs: ["Running your own page, finding a job or serving clients: the programme is not the same."],
      },
      {
        title: "The questions to ask",
        paragraphs: ["Before paying, ask about:"],
        list: ["The share of practice on real accounts", "The number of hours and of learners per session", "Follow-up after the training", "What you will be able to do at the end"],
      },
      {
        title: "Beware of promises",
        paragraphs: ["No training guarantees an income. Prefer the one that makes you produce work you can show."],
      },
    ],
    faq: [
      { q: "What are Digit Nexus's prices?", a: "From 15,000 to 25,000 FCFA per module, and 75,000 FCFA for the 40-hour pack." },
    ],
  },
  "site-web-entreprise-cameroun": {
    seoTitle: "Why your business needs a website",
    title: "Why your business needs a real website (and not just a Facebook page)",
    excerpt:
      "Social media is essential, but you do not own it. Here is what a professional website adds, and how to launch it well.",
    category: "Websites",
    sections: [
      {
        title: "You do not own social media",
        paragraphs: [
          "A Facebook page or an Instagram account is an excellent point of contact. But the rules change without warning: lower reach, suspended accounts, modified algorithms. Your visibility then depends on a company you have no control over.",
          "A website is in your name. Your domain, your content, your contacts: you stay in charge of your online presence.",
        ],
      },
      {
        title: "Be found on Google at the right moment",
        paragraphs: [
          "When a customer looks for \"caterer in Douala\" or \"communication agency in Yaoundé\", they type it into Google. Without a well-built website, you simply do not appear in those results.",
          "A site optimised for search (SEO) works for you day and night: it answers the searches of customers who already have a need.",
        ],
      },
      {
        title: "Build trust before the first call",
        paragraphs: [
          "Before buying, most customers check who you are. A clear, fast, professional site reassures: your services, your work, your contact details and your terms are in one place.",
        ],
        list: [
          "One page per service, with what is included",
          "Your work and, with their permission, your clients",
          "A visible WhatsApp button and contact form",
          "Your contact details and the area you serve",
        ],
      },
      {
        title: "Sell and get paid online",
        paragraphs: [
          "With an online shop and payment by Mobile Money or card, your customers can order at any hour. Even without a shop, a well-designed capture page turns visitors into contacts to call back.",
        ],
      },
      {
        title: "How to launch your site well",
        paragraphs: ["A few simple rules make the difference between a site that sleeps and a site that earns:"],
        list: [
          "A domain name in your name (.com or .cm)",
          "A fast site, designed for the phone first",
          "Clear texts that speak about your customers' problems",
          "A listing in Google Search Console and a Google Business Profile",
          "Regular updates (projects, articles, offers)",
        ],
      },
    ],
    faq: [
      { q: "How much does a website cost?", a: "The price depends on the number of pages and the features (shop, payment, customer area). Ask for a free quote for an exact figure." },
      { q: "Do I need a site if I already have a Facebook page?", a: "Yes: the two complement each other. Social media attracts attention, the site reassures, converts and gets you on Google." },
    ],
  },
  "reseaux-sociaux-clients": {
    seoTitle: "Turning followers into customers",
    title: "Social media: 6 habits to turn your followers into customers",
    excerpt:
      "Posting every day is not enough. Here are the habits that take a page from \"pretty\" to \"profitable\".",
    category: "Social media",
    sections: [
      {
        title: "1. Know who you are talking to",
        paragraphs: [
          "A post aimed at everyone reaches no one. Define your ideal customer: their age, their city, their problems, what makes them buy. Every piece of content should speak to them directly.",
        ],
      },
      {
        title: "2. Show rather than tell",
        paragraphs: [
          "Before / after, behind the scenes, demonstrations, testimonials: concrete content inspires more trust than slogans. A short video shot on a phone is often worth more than a perfect poster.",
        ],
      },
      {
        title: "3. Give a clear action",
        paragraphs: [
          "Every post should say what to do next: \"Write to us on WhatsApp\", \"Book your place\", \"Discover the offer\". Without a call to action, interest fades.",
        ],
      },
      {
        title: "4. Reply fast",
        paragraphs: [
          "A message left unanswered for two days is often a lost sale. Organise yourself to reply quickly, with quick replies prepared in WhatsApp Business.",
        ],
      },
      {
        title: "5. Be regular rather than perfect",
        paragraphs: [
          "Three quality posts a week, kept up over time, beat ten posts in one month and then nothing. A simple editorial calendar helps enormously.",
        ],
      },
      {
        title: "6. Measure and adjust",
        paragraphs: ["Each month, look at what really works:"],
        list: [
          "Which posts generate messages?",
          "Which format (video, carousel, photo) reaches the most people?",
          "How much does a lead cost when you run ads?",
        ],
      },
    ],
    faq: [
      { q: "How often should I post?", a: "Three quality posts a week are a good start for most businesses, plus regular stories." },
      { q: "Do I need to run ads?", a: "It is not compulsory, but a well-targeted ad speeds up results a lot, even with a small budget." },
    ],
  },
};

/** Les articles dans la langue demandée. */
export function getPosts(lang: "fr" | "en"): Post[] {
  if (lang === "fr") return posts;
  return posts.map((p) => ({ ...p, ...postsEn[p.slug] }));
}

export const getPost = (slug: string, lang: "fr" | "en" = "fr") => getPosts(lang).find((p) => p.slug === slug);
