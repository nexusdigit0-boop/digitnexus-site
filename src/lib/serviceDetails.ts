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
    headline: "Une feuille de route claire pour une croissance mesurable",
    problems: [
      { title: "Vous publiez sans direction", text: "Des actions au coup par coup, sans objectif ni cohérence entre vos canaux." },
      { title: "Vous ne savez pas ce qui marche", text: "Aucun indicateur suivi : impossible de savoir où investir votre budget." },
      { title: "Une image floue", text: "Votre message change selon les supports et vos clients ne retiennent pas votre offre." },
      { title: "Des concurrents plus visibles", text: "Ils apparaissent avant vous sur Google et les réseaux, même avec une offre moins bonne." },
    ],
    included: [
      { title: "Audit de départ", text: "Analyse de votre présence actuelle, de votre marché et de vos concurrents." },
      { title: "Positionnement", text: "Votre cible, votre promesse et votre message, formulés simplement." },
      { title: "Plan d'action", text: "Les canaux prioritaires, le budget et les étapes sur 3 à 6 mois." },
      { title: "Calendrier éditorial", text: "Quoi publier, où et quand, pour rester régulier sans s'épuiser." },
      { title: "Indicateurs (KPIs)", text: "Les chiffres à suivre chaque mois et un tableau de bord simple." },
      { title: "Points de suivi", text: "Des rendez-vous réguliers pour ajuster selon les résultats." },
    ],
    tools: ["Google Analytics 4", "Search Console", "Meta Business Suite", "Google Trends", "Notion"],
    faq: [
      { q: "Combien de temps pour obtenir une stratégie ?", a: "En général 1 à 2 semaines après l'entretien de départ, selon la taille de votre activité." },
      { q: "Je suis une petite entreprise, est-ce utile ?", a: "Oui, c'est même là que c'est le plus utile : une bonne stratégie évite de gaspiller un petit budget." },
      { q: "Est-ce que vous mettez la stratégie en œuvre ?", a: "Oui, nous pouvons la réaliser pour vous (réseaux, publicité, site) ou former votre équipe à le faire." },
      { q: "Comment mesurez-vous les résultats ?", a: "Avec des indicateurs définis ensemble au départ : visites, prospects, ventes, coût par client, etc." },
    ],
  },
  "reseaux-sociaux": {
    headline: "Des réseaux sociaux qui attirent des clients, pas seulement des likes",
    problems: [
      { title: "Des pages inactives", text: "Pas le temps de publier régulièrement, votre audience vous oublie." },
      { title: "Beaucoup de vues, peu de ventes", text: "Les publications plaisent mais ne transforment pas en messages ni en commandes." },
      { title: "Publicité sans retour", text: "Vous « boostez » des publications sans ciblage ni suivi des résultats." },
      { title: "Visuels peu professionnels", text: "Des contenus qui ne reflètent pas la qualité de votre travail." },
    ],
    included: [
      { title: "Gestion des pages", text: "Facebook, Instagram, TikTok et LinkedIn animés avec une ligne éditoriale claire." },
      { title: "Création de contenus", text: "Visuels, carrousels, vidéos courtes et textes adaptés à chaque réseau." },
      { title: "Publicité Meta Ads", text: "Campagnes ciblées par ville, âge et intérêts pour générer des prospects." },
      { title: "Google Ads", text: "Apparaître en premier quand vos clients recherchent vos services." },
      { title: "Réponses et modération", text: "Gestion des messages et commentaires pour ne perdre aucun prospect." },
      { title: "Rapport mensuel", text: "Portée, engagement, prospects et coût : vous savez ce que rapporte chaque franc." },
    ],
    tools: ["Facebook", "Instagram", "TikTok", "LinkedIn", "WhatsApp Business", "Meta Ads", "Google Ads", "Canva"],
    faq: [
      { q: "Combien de publications par semaine ?", a: "Selon la formule, de 3 à 7 publications par semaine, plus les stories." },
      { q: "Le budget publicitaire est-il inclus ?", a: "Non. Le budget publicitaire est payé directement par vous à Meta ou Google ; nous facturons la gestion." },
      { q: "Avec quel budget publicitaire commencer ?", a: "On peut commencer petit et augmenter quand les résultats sont là. Nous vous conseillons un montant selon votre objectif." },
      { q: "Qui crée les visuels ?", a: "Notre équipe crée les visuels et vidéos ; vous validez avant publication." },
    ],
  },
  "sites-web": {
    headline: "Des sites web qui inspirent confiance et rapportent des clients",
    problems: [
      { title: "Site lent ou dépassé", text: "Vos visiteurs repartent avant même que la page ne s'affiche." },
      { title: "Aucun contact via le site", text: "Le site existe, mais ne génère ni appel, ni message, ni commande." },
      { title: "Difficile à modifier", text: "Il faut un développeur pour changer un simple texte ou une photo." },
      { title: "Inquiétudes de sécurité", text: "Piratage, pannes, nom de domaine perdu : personne ne s'en occupe." },
    ],
    included: [
      { title: "Design sur mesure", text: "Une maquette à votre image, validée avant tout développement." },
      { title: "Performance", text: "Des pages qui s'affichent vite, même sur mobile et en 3G." },
      { title: "Bases du référencement", text: "Structure, balises, plan du site et données pour Google dès le départ." },
      { title: "Prise de contact", text: "Boutons WhatsApp, formulaires et appels en un clic." },
      { title: "Paiement en ligne", text: "Mobile Money et cartes bancaires pour les boutiques." },
      { title: "Hébergement et maintenance", text: "Mise en ligne, HTTPS, sauvegardes et mises à jour." },
    ],
    tools: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Vercel", "Cloudflare"],
    faq: [
      { q: "Combien de temps pour créer un site ?", a: "Environ 2 à 4 semaines pour un site vitrine, 4 à 8 semaines pour une boutique, selon le contenu fourni." },
      { q: "Pourrai-je modifier mon site ?", a: "Oui. Nous vous formons à la prise en main et pouvons ajouter un espace d'administration si besoin." },
      { q: "Vous occupez-vous du nom de domaine et de l'hébergement ?", a: "Oui, nous pouvons tout gérer : achat du domaine, hébergement, HTTPS et e-mails professionnels." },
      { q: "Le référencement est-il inclus ?", a: "Les bases du référencement sont incluses dans chaque site. Le travail continu (articles, liens) est une prestation à part." },
    ],
  },
  "branding-design": {
    headline: "Une identité visuelle qui vous rend reconnaissable au premier regard",
    problems: [
      { title: "Un logo amateur", text: "Il ne reflète pas votre sérieux et passe mal sur les supports." },
      { title: "Aucune cohérence", text: "Chaque visuel a ses propres couleurs et polices." },
      { title: "On ne vous reconnaît pas", text: "Vos clients confondent votre marque avec celle des concurrents." },
      { title: "Fichiers introuvables", text: "Pas de logo en bonne qualité pour l'imprimeur ou le site." },
    ],
    included: [
      { title: "Logo", text: "Plusieurs pistes, puis un logo final décliné (couleur, noir, blanc, icône)." },
      { title: "Charte graphique", text: "Couleurs, typographies et règles d'utilisation dans un document simple." },
      { title: "Kit réseaux sociaux", text: "Photos de profil, bannières et modèles de publications." },
      { title: "Supports imprimés", text: "Cartes de visite, flyers, affiches et kakémonos." },
      { title: "Présentations", text: "Modèles de présentation et de devis à vos couleurs." },
      { title: "Fichiers sources", text: "Tous les fichiers livrés en haute qualité, prêts à l'emploi." },
    ],
    tools: ["Photoshop", "Illustrator", "Figma", "Canva", "Adobe Express"],
    faq: [
      { q: "Combien de propositions de logo ?", a: "Nous présentons plusieurs pistes, puis deux phases de corrections sur la piste choisie." },
      { q: "Les fichiers m'appartiennent-ils ?", a: "Oui, une fois le projet payé, tous les fichiers et droits d'utilisation vous reviennent." },
      { q: "Pouvez-vous moderniser un logo existant ?", a: "Oui, nous pouvons faire évoluer votre logo actuel sans perdre ce qui vous rend reconnaissable." },
      { q: "Quel délai ?", a: "En général 1 à 3 semaines selon l'ampleur du projet." },
    ],
  },
  monetisation: {
    headline: "Transformez votre audience en revenus réguliers",
    problems: [
      { title: "Une audience qui ne rapporte rien", text: "Des milliers d'abonnés, mais aucun revenu stable." },
      { title: "Pas d'offre claire", text: "Vous ne savez pas quoi vendre ni à quel prix." },
      { title: "Ventes au hasard", text: "Les ventes arrivent par moments, sans système derrière." },
      { title: "Dépendance aux plateformes", text: "Tout repose sur un seul réseau social qui peut changer ses règles." },
    ],
    included: [
      { title: "Audit de vos comptes", text: "Instagram, TikTok, Facebook, YouTube : forces, audience et opportunités de gains." },
      { title: "Création d'offre", text: "Produit digital, formation, abonnement ou service : l'offre adaptée à votre audience." },
      { title: "Tunnel de vente", text: "Page de vente, paiement et livraison automatique du produit." },
      { title: "Affiliation", text: "Gagner des commissions en recommandant des produits pertinents." },
      { title: "Partenariats de marques", text: "Kit média et démarche pour collaborer avec des marques." },
      { title: "Suivi des ventes", text: "Mesure des résultats et améliorations continues." },
    ],
    tools: ["Instagram", "TikTok", "YouTube", "WhatsApp Business", "Mobile Money", "Landing pages"],
    faq: [
      { q: "Faut-il beaucoup d'abonnés pour monétiser ?", a: "Non. Une petite audience engagée peut rapporter plus qu'une grande audience passive." },
      { q: "Quels produits peut-on vendre ?", a: "Formations, guides, coaching, abonnements, produits physiques ou services, selon votre thématique." },
      { q: "Comment mes clients paient-ils ?", a: "Par Mobile Money (Orange Money, MTN MoMo) ou par carte, selon la solution mise en place." },
      { q: "Les résultats sont-ils garantis ?", a: "Aucune agence honnête ne peut garantir un chiffre : nous nous engageons sur les moyens et le suivi." },
    ],
  },
  "formations-coaching": {
    headline: "Des compétences digitales concrètes, utilisables dès le lendemain",
    problems: [
      { title: "Trop de théorie", text: "Des formations qui ne montrent pas comment faire concrètement." },
      { title: "Dépendre d'un prestataire", text: "Vous voulez gérer vous-même vos réseaux ou votre boutique." },
      { title: "Une équipe pas à jour", text: "Les outils changent vite, vos équipes n'ont pas le temps de suivre." },
      { title: "Peur de se lancer", text: "Vous ne savez pas par où commencer pour vendre en ligne." },
    ],
    included: [
      { title: "Marketing digital", text: "Réseaux sociaux, publicité et stratégie de contenu." },
      { title: "Création de contenu", text: "Photos, vidéos courtes et textes qui donnent envie." },
      { title: "E-commerce", text: "Ouvrir et faire tourner une boutique en ligne, dropshipping compris." },
      { title: "Outils d'IA", text: "Utiliser l'intelligence artificielle pour gagner du temps au quotidien." },
      { title: "Coaching individuel", text: "Un accompagnement personnalisé sur votre propre projet." },
      { title: "Formation d'équipes", text: "Sessions sur mesure pour vos collaborateurs, en présentiel ou en ligne." },
    ],
    tools: ["Canva", "CapCut", "Meta Business Suite", "ChatGPT / Claude", "Google Workspace"],
    faq: [
      { q: "Les formations sont-elles en ligne ou en présentiel ?", a: "Les deux sont possibles. La plateforme DigitNexus proposera bientôt des formations en ligne avec certificat." },
      { q: "Faut-il un niveau particulier ?", a: "Non, nous adaptons le programme à votre niveau, du débutant au confirmé." },
      { q: "Reçoit-on une attestation ?", a: "Oui, une attestation de formation est remise à la fin du parcours." },
      { q: "Proposez-vous des formations pour les entreprises ?", a: "Oui, nous construisons des programmes sur mesure pour vos équipes." },
    ],
  },
  "accompagnement-business": {
    headline: "De l'idée au lancement, vous n'avancez plus seul",
    problems: [
      { title: "Une idée, mais pas de plan", text: "Vous ne savez pas quelles étapes suivre ni dans quel ordre." },
      { title: "Isolement", text: "Pas de réseau pour trouver partenaires, clients ou fournisseurs." },
      { title: "Projets qui s'enlisent", text: "Les tâches s'accumulent et rien n'avance vraiment." },
      { title: "Lancement raté", text: "Le produit sort, mais personne n'en entend parler." },
    ],
    included: [
      { title: "Structuration du projet", text: "Offre, cible, modèle économique et priorités, clarifiés ensemble." },
      { title: "Suivi de projet", text: "Un planning, des points d'étape et des tâches suivies." },
      { title: "Mise en relation", text: "Accès à notre réseau de partenaires, prestataires et entrepreneurs." },
      { title: "Communauté", text: "Réunions, échanges et entraide au sein de la communauté Digit Nexus." },
      { title: "Plan de lancement", text: "Communication, visuels et campagnes pour réussir la sortie." },
      { title: "Suivi des résultats", text: "Analyse des premiers chiffres et ajustements." },
    ],
    tools: ["WhatsApp", "Google Meet", "Notion", "Trello", "Google Workspace"],
    faq: [
      { q: "À quel stade puis-je être accompagné ?", a: "À tout moment : idée, création, lancement ou développement d'une activité existante." },
      { q: "Comment fonctionne la mise en relation ?", a: "Selon votre besoin, nous vous présentons des contacts de notre réseau, dans un cadre de confiance." },
      { q: "Combien de temps dure l'accompagnement ?", a: "Il est adapté à votre projet : de quelques séances à un suivi sur plusieurs mois." },
      { q: "Comment rejoindre la communauté ?", a: "Contactez-nous sur WhatsApp : nous vous ajoutons aux prochaines réunions communautaires." },
    ],
  },
};
