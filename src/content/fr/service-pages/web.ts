/**
 * LA PAGE « SITES WEB & APPLICATIONS MOBILES ». Dans l'ordre : le héros, six
 * formats dans une fenêtre de navigateur, quatre sites en exemple, une
 * grande phrase, ce que ça change, la refonte, la méthode, l'appel final et
 * les questions.
 */
export const web = {
  key: "web",
  metaTitle: "Création de sites web et d’applications mobiles · Synode Agency",
  metaDescription: "Création de sites web et d’applications iPhone et Android à Bruxelles\u00a0: soignés, rapides et reliés à vos outils. Appel gratuit de 30 min.",

  heros: {
    titre: "Sites web et applications mobiles *à votre image.*",
    texte: "Des sites et des applications iPhone et Android soignés, pensés pour vos clients et construits pour durer.",
  },

  /* SIX FORMATS. `ecran` : les mots de leur mini-écran. */
  formats: {
    nom: "Ce qu’on crée",
    note: "Six formats",
    titre: "On crée des sites vitrines, des espaces clients, des applications mobiles et des *sites de réservation*.",
    adresse: "Votre projet",
    vitrine: {
      titre: "Sites vitrines",
      texte: "Ce que vous faites, expliqué clairement, avec une prise de contact simple.",
      pour: "Pour les indépendants et les entreprises de services",
      ecran: { contact: "Nous contacter" },
    },
    boutique: {
      titre: "Boutiques en ligne",
      texte: "Vos produits en ligne, avec le paiement, les stocks et les livraisons.",
      pour: "Pour les commerces et les marques qui vendent en ligne",
      ecran: { panier: "Panier" },
    },
    reservation: {
      titre: "Réservation et paiement en ligne",
      texte: "Rendez-vous, réservations ou ventes, sans échange d’e-mails.",
      pour: "Pour les commerces, cabinets et prestataires",
      ecran: { creneau: "Votre créneau", payer: "Payer" },
    },
    espace: {
      titre: "Espaces clients",
      texte: "Documents, commandes et suivi, accessibles par chaque client.",
      pour: "Pour les entreprises qui suivent leurs clients dans la durée",
      ecran: { titre: "Mon espace", commande: { nom: "Commande", etat: "suivie" }, documents: { nom: "Documents", etat: "disponibles" } },
    },
    clients: {
      titre: "Applications pour vos clients",
      texte: "Commandes, réservations, fidélité, suivi\u00a0: votre service dans leur poche.",
      pour: "Pour les marques et les services utilisés souvent",
      ecran: { titre: "Bonjour", fidelite: "Fidélité", commander: "Commander" },
    },
    equipes: {
      titre: "Applications pour vos équipes",
      texte: "Interventions, photos, signatures et rapports sur le terrain, même sans connexion.",
      pour: "Pour les équipes qui travaillent hors du bureau",
      ecran: { titre: "Intervention", signee: "signée" },
    },
    inclus: {
      debut: "Toujours inclus\u00a0:",
      suite:
        "le français et l’anglais, vitesse de chargement, accessibilité, RGPD, statistiques de visite, et pour les applications iPhone et Android, la publication sur les stores.",
    },
  },

  exemples: "Bâtisseurs d’Espoir, BEHYBRID Run Club, Baert Antiquités et Group Cleaning & Services\u00a0: une association, une communauté, un commerce et une entreprise.",

  phrase:
    "Un site ou une application, c’est souvent la première chose que vos clients voient de vous. On les conçoit pour qu’on les comprenne *en quelques secondes*, qu’on les utilise sans effort et qu’ils travaillent pour vous, _jour et nuit_.",

  effets: {
    nom: "Ce que ça change",
    note: "Quatre effets concrets",
    titre: "Ce que ça change pour vos clients, pour votre équipe et pour *votre image*.",
    demandes: { titre: "Plus de demandes.", texte: "Un parcours clair, des formulaires courts et une réponse rapide\u00a0: vos visiteurs passent plus facilement à l’action." },
    administratif: { titre: "Moins d’administratif.", texte: "Réservations, paiements et documents se gèrent en ligne au lieu d’arriver par téléphone et par e-mail." },
    informations: { titre: "Des informations au bon endroit.", texte: "Chaque demande, commande ou inscription arrive directement dans vos outils, sans ressaisie." },
    image: { titre: "Une image à la hauteur.", texte: "Un site ou une app soignés inspirent confiance avant même le premier échange." },
  },

  refonte: {
    nom: "Refonte",
    note: "Sans perdre l’existant",
    titre: "Votre site ou votre app *ne vous ressemble plus*\u00a0?",
    texte: "On les reconstruit sans perdre ce qui fonctionne\u00a0: vos anciennes adresses sont redirigées, vos utilisateurs retrouvent leurs comptes.",
    garde: { titre: "Ce qu’on garde", points: ["Vos contenus qui fonctionnent", "Vos anciennes adresses", "Les comptes de vos utilisateurs"] },
    change: { titre: "Ce qu’on change", points: ["Le design", "La vitesse", "Le parcours de vos visiteurs", "Les liens avec vos outils"] },
  },

  methode: {
    nom: "La méthode",
    note: "5 étapes",
    titre: "De l’idée à la _mise en ligne_.",
    texte: "Vous validez chaque étape avant de passer à la suivante.",
    etapes: [
      { titre: "Cadrage", texte: "Gratuit\u00a0: vos objectifs, vos utilisateurs, les pages ou les écrans, le délai et le prix, par écrit." },
      { titre: "Maquettes", texte: "Vous voyez chaque écran avant le développement et vous le validez." },
      { titre: "Développement", texte: "Le site ou l’application prend forme, et vous le testez au fur et à mesure." },
      { titre: "Lancement", texte: "Mise en ligne du site ou publication sur les stores, redirections et prise en main." },
      { titre: "Suivi", texte: "Mises à jour par abonnement de maintenance\u00a0; chaque nouvelle page ou fonctionnalité fait l’objet d’un devis." },
    ],
  },

  appel: {
    titre: "Quel site ou quelle app voulez-vous *lancer*\u00a0?",
    texte: "Un nouveau site, une refonte ou une application\u00a0: décrivez votre projet en une phrase, on vous dit en 30 minutes comment on s’y prendrait.",
  },

  questions: [
    {
      question: "Combien de temps faut-il pour un site ou une application\u00a0?",
      reponse: "Cela dépend du nombre de pages ou d’écrans, des fonctionnalités et des contenus disponibles. Le calendrier est fixé par écrit avant le démarrage.",
    },
    { question: "Faut-il deux applications pour iPhone et Android\u00a0?", reponse: "Non. On développe une seule base pour les deux, ce qui réduit le coût et facilite les mises à jour." },
    {
      question: "Combien coûte la publication sur les stores\u00a0?",
      reponse:
        "Apple demande un abonnement annuel d’environ 100 € et Google un paiement unique d’environ 25 €. Le compte est à votre nom, et on s’occupe de la publication.",
    },
    {
      question: "Mon site sera-t-il visible sur Google dès sa mise en ligne\u00a0?",
      reponse: "Il est construit pour être bien référencé, mais la visibilité se construit dans le temps, avec des contenus utiles et régulièrement mis à jour.",
    },
    {
      question: "Qui s’occupe de l’hébergement et des mises à jour\u00a0?",
      reponse:
        "Les mises à jour passent par un abonnement mensuel de maintenance, chiffré dès le devis. L’hébergement est un abonnement à part\u00a0: on le gère pour vous, ou on travaille avec votre hébergeur actuel.",
    },
  ],
} as const;
