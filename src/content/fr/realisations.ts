/**
 * LES RÉALISATIONS : la page `/realisations`, puis les deux études de cas,
 * Nexus et Coory. Même forme pour les deux études, à part les mots de leurs
 * mini-écrans (`ecran`).
 */
export const pageRealisations = {
  meta: {
    title: "Réalisations · Logiciels, IA et sites web · Synode Agency",
    description:
      "Logiciels, intelligence artificielle et sites web : Nexus, Coory et les sites que Synode a conçus pour ses clients, à Bruxelles.",
  },

  heros: {
    titre: "Des outils qui servent, construits pour *un vrai usage.*",
    texte: "Logiciels, intelligence artificielle et sites web\u00a0: voici ce que nous avons conçu pour nos clients, à commencer par nous-mêmes.",
  },

  projets: {
    nom: "Nos projets",
    note: "Nexus et Coory",
    fait: "Ce qu’on a fait\u00a0:",
    statut: "Statut\u00a0:",
    nexus: {
      image: "Nexus sur ordinateur et téléphone",
      etiquette: "Notre outil interne · Prospection B2B",
      accroche: "Notre prospection, propulsée par l’IA.",
      texte:
        "Notre propre logiciel de prospection. Il repère les entreprises qui correspondent à nos solutions, rassemble les informations utiles, les classe par pertinence et prépare un premier message. Chaque envoi est relu et validé par une personne.",
      fait: "logiciel sur mesure, agent IA, intégration de sources publiques",
      statut: "en production chez Synode",
      note: "Nexus est l’outil que nous utilisons pour notre propre prospection\u00a0: il n’est pas à vendre. Les écrans montrent des données d’exemple.",
    },
    coory: {
      image: "Coory sur ordinateur et téléphone",
      etiquette: "Plateforme · Espace coach",
      accroche: "Tout le métier de coach, dans un seul outil.",
      texte:
        "Une idée de GLB Coaching, un coach sportif bruxellois, que nous développons pour lui. Coory réunit ses sportifs, ses programmes, son agenda et ses paiements, avec un assistant IA pour l’aider au quotidien. L’espace coach est en bêta\u00a0: il l’utilise chaque jour et ses retours guident la suite. À terme, GLB Coaching veut proposer Coory à d’autres coachs, à l’international et sur les stores.",
      fait: "espace coach sur ordinateur et téléphone, assistant IA",
      statut: "espace coach en bêta, en cours de développement",
      note: "",
    },
  },

  sites: {
    nom: "Sites clients",
    note: "Quatre sites en ligne",
    titre: "Des sites pour des associations, des commerces, des communautés et *des entreprises*.",
    filtrer: "Filtrer les sites",
    filtres: { tous: "Tous", association: "Association", communaute: "Communauté", commerce: "Commerce", entreprise: "Entreprise" },
    liste: {
      "batisseurs-espoir": {
        categorie: "ASBL · Site associatif",
        texte:
          "Une ASBL qui agit depuis 2008 aux côtés des personnes vulnérables, en Belgique et au Togo. Le site présente ses actions et ses événements, et facilite les dons.",
        fait: "site web en quatre langues, pages projets et événements, parcours de don",
      },
      behybrid: {
        categorie: "Communauté · Site de club",
        texte: "Un run club bruxellois qui réunit des coureurs de tous niveaux chaque semaine. Un site à l’énergie du club, avec le calendrier des sorties.",
        fait: "identité web, site du club, calendrier des événements, newsletter",
      },
      baert: {
        categorie: "Commerce · Site métier",
        texte:
          "Un antiquaire spécialisé dans l’estimation et l’achat d’antiquités en Belgique. Le site met en avant ses expertises et permet de demander une estimation en ligne.",
        fait: "site bilingue FR/NL, demande d’estimation en ligne, contenus pour Google",
      },
      "group-cleaning": {
        categorie: "Entreprise · Site de services",
        texte: "Une entreprise de nettoyage professionnel. Chaque service a sa page et son formulaire de devis détaillé\u00a0: surface, fréquence et délai.",
        fait: "tout le site, du design au développement, textes compris\u00a0: pages de services, formulaires de devis, site multilingue",
      },
    },
  },

  phrase:
    "Derrière chaque projet, il y a une équipe qui *travaille autrement* aujourd’hui. On ne livre pas un fichier pour disparaître\u00a0: on installe, on explique et _on reste là_ quand l’outil doit évoluer.",

  appel: {
    titre: "Et si votre projet était *le prochain*\u00a0?",
    texte: "Un logiciel, un site, une application, un agent IA ou des outils à relier\u00a0: décrivez votre projet en une phrase, on en parle pendant 30 minutes.",
  },
} as const;

export const nexus = {
  key: "nexus",
  nom: "Nexus",
  meta: {
    title: "Nexus, logiciel de prospection commerciale avec IA · Synode Agency",
    description:
      "Nexus, le logiciel de prospection de Synode : veille des entreprises, qualification par l’IA et premier message préparé, chaque envoi validé par une personne.",
  },

  heros: {
    titre: "Notre prospection commerciale, *propulsée par l’IA.*",
    texte:
      "Nexus est le logiciel que nous utilisons chaque jour pour trouver de nouveaux clients. Il fait le travail de veille et de qualification, et prépare un premier contact pertinent.",
    image: "Nexus sur ordinateur et téléphone",
  },

  contexte: {
    nom: "Le contexte",
    note: "En bref",
    texte:
      "Une équipe commerciale passe des heures à chercher des entreprises, à comprendre leur activité et à décider qui contacter. Nous avons construit Nexus pour faire ce travail de veille et de qualification _à notre place_, et pour préparer un premier contact adapté à chaque\u00a0entreprise.",
    bref: "En bref",
    lignes: [
      { nom: "Usage", valeur: "Prospection B2B de Synode" },
      { nom: "Zone", valeur: "Bruxelles et Belgique" },
      { nom: "Sources", valeur: "Informations professionnelles publiques" },
      { nom: "IA", valeur: "Analyse et préparation, envoi validé par une personne" },
    ],
  },

  construit: {
    nom: "Ce qu’on a construit",
    note: "Nexus",
    titre: "Ce qu’on a *construit*.",
    veille: {
      titre: "Veille des entreprises",
      texte: "Repérer les entreprises dont l’activité correspond à nos solutions, à partir de sources professionnelles publiques.",
      ecran: { entreprise: { nom: "Entreprise", etat: "repérée" }, source: { nom: "Source", etat: "publique" }, activite: { nom: "Activité", etat: "correspond" } },
    },
    qualification: {
      titre: "Qualification par l’IA",
      texte: "Rassembler les informations utiles, comprendre l’activité de chaque entreprise et lui attribuer un score de pertinence.",
      ecran: { titre: "Score de pertinence", activite: { nom: "Activité", etat: "comprise" }, informations: { nom: "Informations", etat: "réunies" } },
    },
    contact: {
      titre: "Préparation du premier contact",
      texte: "Un message personnalisé préparé pour chaque entreprise qualifiée, prêt à être relu.",
      ecran: { message: { nom: "Premier message", etat: "à relire" }, modifier: "Modifier", valider: "Valider" },
    },
    suivi: {
      titre: "Suivi de la prospection",
      texte: "Une vue d’ensemble du parcours, de la découverte au premier contact, avec les appels et les relances.",
      ecran: { reperee: "Repérée", qualifiee: "Qualifiée", contact: "Contact" },
    },
  },

  /* LES ÉCRANS : une grande capture, deux de téléphone, puis deux côte à
     côte. `image` : ce que montre la capture. */
  ecrans: {
    nom: "Les écrans",
    note: "Données d’exemple",
    grand: { image: "Discovery", titre: "Discovery.", texte: "Les recherches se lancent à la main ou selon un planning, et la file de traitement se suit en direct." },
    telephone: {
      etiquette: "Sur téléphone",
      titre: "Le même outil, partout.",
      texte: "La prospection se pilote aussi depuis un téléphone\u00a0: les leads, leur statut et tout le menu restent à portée de main.",
      captures: [
        { image: "Leads sur téléphone", titre: "Leads.", texte: "Chaque entreprise avec son score et son statut." },
        { image: "Menu sur téléphone", titre: "Menu.", texte: "Toutes les étapes, de la découverte aux erreurs." },
      ],
    },
    deux: [
      { image: "Leads", titre: "Leads.", texte: "Les entreprises trouvées, leur contact, leur score de pertinence et leur statut, dans un seul tableau." },
      { image: "Appels", titre: "Appels.", texte: "Les meilleurs leads d’abord, et un clic enregistre le résultat de l’appel." },
    ],
  },

  demo: {
    nom: "La démo",
    note: "Un aperçu en démo",
    titre: "Un outil que nous gardons *pour nous*.",
    texte:
      "Nexus est notre propre logiciel de prospection\u00a0: nous l’utilisons pour notre activité et il n’est pas à vendre. La démo le présente avec des données d’exemple, et aucune action n’y est réellement envoyée. Une solution similaire peut en revanche être conçue sur mesure pour votre équipe\u00a0commerciale.",
    bouton: "Ouvrir la démo ↗",
  },

  ia: {
    nom: "L’IA",
    note: "Toujours validée",
    titre: "L’IA analyse, *une personne valide*.",
    texte:
      "L’IA analyse et synthétise les informations publiques recueillies sur chaque entreprise. Elle aide à comprendre son activité, à repérer des besoins possibles et à préparer le premier message.",
    citation: "La décision de contacter une entreprise et chaque envoi restent toujours validés par une personne.",
  },

  objectifs: {
    nom: "Les objectifs",
    note: "Avant mesure",
    titre: "Ce que nous cherchons à _obtenir_.",
    texte: "Ce sont des objectifs, pas des résultats mesurés\u00a0: rien ne sera publié avant d’avoir été mesuré en conditions réelles.",
    points: [
      "Réduire le temps passé à préparer une prise de contact.",
      "Identifier plus vite les entreprises et les contacts pertinents.",
      "Éviter de contacter des entreprises pour qui notre travail n’a pas de sens.",
    ],
  },

  appel: {
    titre: "Un outil de prospection pour *votre équipe*\u00a0?",
    texte: "Vos critères, vos sources, votre CRM\u00a0: décrivez votre façon de prospecter en une phrase, on vous dit en 30 minutes ce qu’un outil sur mesure pourrait faire.",
  },

  autre: { key: "coory", etiquette: "Projet suivant", nom: "Coory →" },
} as const;

export const coory = {
  key: "coory",
  nom: "Coory",
  meta: {
    title: "Coory, plateforme de coaching sportif avec IA · Synode Agency",
    description:
      "Coory, l’espace coach de GLB Coaching développé par Synode : sportifs, programmes, agenda et paiements réunis, avec un assistant IA dont le coach valide chaque action.",
  },

  heros: {
    titre: "Tout le métier de coach, *dans un seul outil.*",
    texte:
      "Une idée de GLB Coaching, coach sportif à Bruxelles, que nous développons pour lui. L’espace coach réunit ses sportifs, ses programmes, son agenda et ses paiements, avec un assistant IA pour l’aider au quotidien. Il est aujourd’hui en\u00a0bêta.",
    image: "Coory sur ordinateur et téléphone",
  },

  contexte: {
    nom: "Le contexte",
    note: "En bref",
    texte:
      "Le coach préparait ses programmes dans des tableurs, recopiait à la main les exercices, les allures et les charges, puis exportait chaque programme en PDF. Ses séances, ses sportifs et ses paiements vivaient dans des outils séparés. GLB Coaching a imaginé Coory pour rassembler tout ce travail dans _une seule application_, avec l’IA pour lui faire gagner du temps.",
    bref: "En bref",
    lignes: [
      { nom: "Porteur du projet", valeur: "GLB Coaching, Bruxelles" },
      { nom: "Statut", valeur: "Espace coach en bêta" },
      { nom: "Disciplines", valeur: "Musculation, running, Hyrox, hybride" },
      { nom: "Utilisé sur", valeur: "Ordinateur et téléphone" },
      { nom: "IA", valeur: "Assistant dont le coach valide chaque action" },
    ],
  },

  construit: {
    nom: "Ce qu’on a construit",
    note: "Coory",
    titre: "Ce qu’on a *construit*.",
    fiches: {
      titre: "Fiches des sportifs",
      texte: "Objectifs, disponibilités, repères d’allure et de charge, historique\u00a0: tout ce qu’il faut savoir sur chaque sportif.",
      ecran: { titre: "Fiche du sportif", objectifs: { nom: "Objectifs", etat: "fixés" }, disponibilites: { nom: "Disponibilités", etat: "notées" }, historique: { nom: "Historique", etat: "complet" } },
    },
    programmes: {
      titre: "Programmes d’entraînement",
      texte: "Musculation, running, Hyrox ou hybride, construits à partir de modèles et remis au sportif en PDF.",
      ecran: { titre: "Programme, 12 semaines", phases: ["Base", "Développement", "Affûtage"] },
    },
    agenda: {
      titre: "Agenda du coach",
      texte: "Séances individuelles, séances de groupe et rendez-vous, plusieurs par jour si besoin.",
      ecran: { jours: ["Lun", "Mar", "Mer", "Jeu", "Ven"] },
    },
    paiements: {
      titre: "Paiements et comptabilité",
      texte: "Paiements reçus, sommes à encaisser, dépenses et tâches du quotidien, suivis au même endroit.",
      ecran: { titre: "Ce mois-ci", recus: { nom: "Paiements reçus", etat: "suivis" }, attendus: { nom: "À encaisser", etat: "en attente" }, depenses: { nom: "Dépenses", etat: "notées" } },
    },
  },

  ecrans: {
    nom: "Les écrans",
    note: "Ordinateur et téléphone",
    grand: { image: "Tableau de bord", titre: "Tableau de bord.", texte: "La prochaine séance, les tâches, les paiements de la semaine et les séances à venir, en un coup d’œil." },
    telephone: {
      etiquette: "Sur téléphone",
      titre: "La même application, dans la poche.",
      texte: "Entre deux séances, le coach consulte sa semaine et ses comptes sans ouvrir l’ordinateur.",
      captures: [
        { image: "Agenda sur téléphone", titre: "Agenda.", texte: "La semaine, séance par séance." },
        { image: "Comptabilité sur téléphone", titre: "Comptabilité.", texte: "Gagné, dépensé et résultat du mois." },
      ],
    },
    deux: [
      { image: "Programmes", titre: "Programmes.", texte: "Un programme de 12 semaines organisé en phases, construit séance par séance et exporté en PDF." },
      { image: "Assistant IA", titre: "Assistant IA.", texte: "«\u00a0Je propose, tu décides\u00a0»\u00a0: l’assistant prépare séances, programmes et tâches, le coach valide." },
    ],
  },

  /* L'adresse et les identifiants de la démo viennent des variables
     d'environnement (`COORY_DEMO`), jamais d'ici. */
  demo: {
    nom: "La démo",
    note: "Démo en ligne",
    titre: "Essayez Coory *vous-même*.",
    texte: "Un compte de démonstration partagé, avec l’assistant IA inclus. N’y mettez aucune donnée réelle\u00a0: tout est remis à zéro chaque nuit.",
    adresse: "Adresse\u00a0:",
    motDePasse: "Mot de passe\u00a0:",
    bouton: "Ouvrir la démo ↗",
  },

  ia: {
    nom: "L’IA",
    note: "Toujours validée",
    titre: "Une IA qui propose, *le coach décide*.",
    texte:
      "L’assistant aide le coach dans ses tâches courantes\u00a0: ajouter une séance à l’agenda, créer une tâche, retrouver une information ou préparer un brouillon de programme à partir d’une simple demande.",
    citation: "Chaque action préparée par l’assistant est relue et validée par le coach avant d’être enregistrée.",
  },

  objectifs: {
    nom: "Les objectifs",
    note: "Avant mesure",
    titre: "Ce que Coory change _pour le coach_.",
    texte:
      "Coory est une grosse application, encore en développement. GLB Coaching utilise la bêta chaque jour et ses retours guident la suite. Les résultats chiffrés seront publiés une fois mesurés.",
    points: [
      "Moins de temps passé à recopier des programmes et à exporter des PDF.",
      "Toute l’activité au même endroit\u00a0: sportifs, séances, paiements.",
      "À terme, une application que GLB Coaching pourra proposer à d’autres coachs, à l’international et sur les stores.",
    ],
  },

  appel: {
    titre: "Une plateforme similaire pour *votre activité*\u00a0?",
    texte:
      "Une salle de sport, un club ou une structure de coaching qui veut centraliser son activité\u00a0: décrivez votre besoin en une phrase, on en parle pendant 30 minutes.",
  },

  autre: { key: "nexus", etiquette: "Projet précédent", nom: "Nexus →" },
} as const;

export const etudes = [nexus, coory] as const;
