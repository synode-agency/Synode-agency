/**
 * L'ACCUEIL. Dans l'ordre : le héros et les logos des clients, notre méthode
 * en trois photos, les quatre services, deux réalisations, les étapes, les
 * témoignages, l'appel final et les questions.
 *
 * Le nom, la précision et les points de chaque service viennent de
 * `common.ts` et de `services.ts` ; les réalisations, de `cases/` ; les
 * témoignages, de `pieces.ts`.
 */
export const home = {
  metaTitle: "Synode Agency · Agence de développement logiciel & IA à Bruxelles",
  metaDescription: "Logiciels sur mesure, agents IA, intégrations et sites web à Bruxelles, des indépendants aux grandes entreprises. Appel gratuit de 30\u00a0min.",

  /* LE HÉROS. Le titre de la page (`h1`) est la petite ligne du haut, qui dit
     le métier et la ville ; la grande phrase est un slogan. */
  heros: {
    titre: "Agence de développement logiciel & IA · Bruxelles",
    slogan: "L’IA qui travaille *pour votre entreprise.*",
    texte:
      "Synode, agence de développement logiciel & IA à Bruxelles, conçoit et développe des logiciels, des sites web et des applications mobiles. Nous intégrons l’intelligence artificielle, connectons vos systèmes et automatisons vos processus pour accompagner la croissance de votre\u00a0entreprise.",
    rendezVous: "Prendre rendez-vous",
    realisations: "Voir les réalisations",
  },

  methode: {
    nom: "Notre méthode",
    note: "Bruxelles",
    titre: "Chaque entreprise a ses ambitions, ses besoins et _sa manière_ de fonctionner.",
    texte:
      "Du développement de *logiciels* sur mesure à la création de sites web et d’applications mobiles, nous concevons des outils adaptés à votre activité, intégrons l’*intelligence artificielle* et connectons vos systèmes pour simplifier vos processus et accompagner votre\u00a0croissance.",
    /* Ce qu'on voit sur les trois photos. */
    photos: {
      tableau: "Les deux fondateurs devant un tableau blanc",
      bureau: "Antonino et Killian, les deux fondateurs, au travail devant leurs écrans",
      debout: "L’un des fondateurs explique un schéma affiché à l’écran",
    },
  },

  /* LES SERVICES. Dans le titre, le dernier mot s'efface et se réécrit :
     `mots`, avec la largeur de chacun en `em` ; `titre` est la phrase que
     lisent les lecteurs d'écran. */
  services: {
    nom: "Nos services",
    note: "Quatre métiers",
    titre: "Conçus pour les TPE, les PME, les entreprises et les indépendants.",
    debut: "Conçus pour les",
    mots: [
      { texte: "entreprises.", largeur: 3.876 },
      { texte: "indépendants.", largeur: 4.952 },
      { texte: "TPE.", largeur: 1.523 },
      { texte: "PME.", largeur: 1.719 },
    ],
    texte:
      "En solo ou à cinquante, vous avez votre métier. Nous en avons quatre\u00a0: développer le logiciel qui vous manque, laisser à l’IA ce qui se répète, relier vos outils entre eux et créer votre site ou votre application mobile.",
    decouvrir: "Découvrir",
    tous: "Voir tous nos services →",
  },

  realisations: {
    nom: "Réalisations",
    titre: "Ce que nous avons développé, connecté, intégré et *automatisé*.",
  },

  etapes: {
    nom: "Les étapes",
    note: "Pas à pas",
    titre: "Construisons la suite, _ensemble_, pour votre entreprise et pas à pas.",
    appel: { titre: "Un appel de 30 min.", texte: "Vous nous présentez votre activité et ce que vous aimeriez améliorer." },
    cadrage: { titre: "Un cadrage écrit.", texte: "Gratuit\u00a0: ce qu’on vous propose, comment, pourquoi, et le prix calculé en détail." },
    livraison: { titre: "Livraison et suivi.", texte: "On installe, on forme votre équipe si besoin, puis la maintenance continue par abonnement." },
  },

  appel: {
    titre: "Qu’aimeriez-vous *construire*\u00a0?",
    texte: "Un logiciel, un site, une application, un agent IA ou des outils enfin reliés\u00a0: décrivez votre projet en une phrase, on en parle pendant 30 minutes.",
  },

  questions: [
    { question: "Faut-il changer nos logiciels\u00a0?", reponse: "Non. On part de vos outils actuels et on les connecte. On ne remplace que ce qui bloque vraiment." },
    {
      question: "Combien ça coûte\u00a0?",
      reponse:
        "Le premier appel et le cadrage sont gratuits. Le cadrage vous dit ce qu’on propose, comment, pourquoi et pour quel prix, avec le détail du calcul. Le devis fixe ensuite le prix du projet et celui de sa maintenance, par abonnement. Les abonnements des fournisseurs (hébergement, IA) sont annoncés à part, et chaque nouvelle fonctionnalité fait l’objet d’un nouveau devis.",
    },
    {
      question: "Combien de temps faut-il\u00a0?",
      reponse:
        "La durée dépend du périmètre, du nombre d’outils à relier, de la disponibilité des données et des tests nécessaires. Le calendrier est fixé par écrit avant le démarrage.",
    },
    { question: "Proposez-vous des solutions sans IA\u00a0?", reponse: "Oui. On ajoute de l’IA uniquement quand elle apporte quelque chose." },
  ],
} as const;
