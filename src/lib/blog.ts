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

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (d: string) =>
  new Date(d + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
