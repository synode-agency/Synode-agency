/**
 * LES PAGES RÉALISATIONS EN FRANÇAIS : la page `/realisations` (refonte
 * V2, 18/12/2026, maquette v6.12b) puis les deux études de cas (fiche
 * « Pages Réalisations, Coory et Nexus » d'Antonino, 28/11/2026). Un
 * passage entre astérisques est en couleur ; `\n`, un retour à la ligne.
 */
const N = " ";

export const pageRealisations = {
  meta: {
    title: "Réalisations · Logiciels, IA et sites web · Synode Agency",
    description:
      "Logiciels, intelligence artificielle et sites web : Nexus, Coory et les sites que Synode a conçus pour ses clients, à Bruxelles.",
  },
  heros: {
    etiquette: "Réalisations",
    titre: "Des outils qui servent,\nconstruits pour *un vrai usage*.",
    texte: `Logiciels, intelligence artificielle et sites web${N}: voici ce que nous avons conçu pour nos clients, à commencer par nous-mêmes.`,
    logos: "Ils nous font confiance",
  },
  projets: {
    titre: "Nos projets, *par catégorie*.",
    texte: `Chaque projet indique ce que nous avons fait${N}: logiciel, IA, intégration ou site web.`,
    fait: `Ce qu’on a fait${N}:`,
    statut: `Statut${N}:`,
  },
  /* Les deux logiciels : une grande carte chacun, l'aperçu à gauche
     (sur le fond de sa couleur), le texte à droite. */
  logiciels: {
    titre: "Logiciels",
    texte: "Logiciel sur mesure, agents IA, intégration",
    items: [
      {
        slug: "nexus",
        nom: "Nexus",
        categorie: "Notre outil interne · Prospection B2B",
        titre: "Nexus, notre prospection *propulsée par l’IA*.",
        texte:
          "Notre propre logiciel de prospection. Il repère les entreprises qui correspondent à nos solutions, rassemble les informations utiles, les classe par pertinence et prépare un premier message. Chaque envoi est relu et validé par une personne.",
        tags: ["Logiciel sur mesure", "Agent IA", "Intégration"],
        fait: "logiciel sur mesure, agent IA, intégration de sources publiques",
        statut: "en production chez Synode",
        note: `Nexus est l’outil que nous utilisons pour notre propre prospection${N}: il n’est pas à vendre. Les écrans montrent des données d’exemple.`,
        lien: "Voir l’étude de cas Nexus",
        fond: "#0f1a30",
        image: { src: "/images/realisations/apercu-nexus.png", largeur: 1736, hauteur: 980, alt: "Nexus sur ordinateur et téléphone" },
      },
      {
        slug: "coory",
        nom: "Coory",
        categorie: "GLB Coaching · Plateforme coach",
        titre: "Coory, tout le métier de coach *dans un seul outil*.",
        texte: `Une idée de GLB Coaching, un coach sportif bruxellois, que nous développons pour lui. Coory réunit ses sportifs, ses programmes, son agenda et ses paiements, avec un assistant IA pour l’aider au quotidien. L’espace coach est en bêta${N}: il l’utilise chaque jour et ses retours guident la suite.`,
        tags: ["Plateforme SaaS", "Assistant IA", "Ordinateur et téléphone"],
        fait: "espace coach sur ordinateur et téléphone, assistant IA",
        statut: "espace coach en bêta, en cours de développement",
        note: "",
        lien: "Voir l’étude de cas Coory",
        fond: "#eef2f8",
        image: { src: "/images/realisations/apercu-coory.png", largeur: 1708, hauteur: 1110, alt: "Coory sur ordinateur et téléphone" },
      },
    ],
  },
  /* Les sites des clients : deux cartes par ligne, la capture en haut. */
  sites: {
    titre: "Sites web",
    texte: "Design, développement et mise en ligne",
    tag: "Site web",
    ouvrir: "Ouvrir le site",
    nouvelOnglet: "(nouvel onglet)",
    items: [
      {
        nom: "Group Cleaning & Services",
        categorie: "Entreprise · Site de services",
        texte: `Une entreprise de nettoyage professionnel. Chaque service a sa page et son formulaire de devis détaillé${N}: surface, fréquence et délai.`,
        fait: `tout le site, du design au développement, textes compris${N}: pages de services, formulaires de devis, site multilingue`,
        url: "https://www.groupservices.be/fr/",
        image: { src: "/images/realisations/groupservices.png", largeur: 1425, hauteur: 891, alt: "Site de Group Cleaning & Services" },
      },
      {
        nom: "BEHYBRID Run Club",
        categorie: "Communauté · Site de club",
        texte: "Un run club bruxellois qui réunit des coureurs de tous niveaux chaque semaine. Un site à l’énergie du club, avec le calendrier des sorties.",
        fait: "identité web, site du club, calendrier des événements, newsletter",
        url: "https://www.behybridrunclub.com/",
        image: { src: "/images/realisations/behybridrunclub.png", largeur: 1425, hauteur: 891, alt: "Site de BEHYBRID Run Club" },
      },
      {
        nom: "Baert Antiquités",
        categorie: "Commerce · Site métier",
        texte:
          "Un antiquaire spécialisé dans l’estimation et l’achat d’antiquités en Belgique. Le site met en avant ses expertises et permet de demander une estimation en ligne.",
        fait: "site bilingue FR/NL, demande d’estimation en ligne, contenus pour Google",
        url: "https://www.baert-antiquites.be/",
        image: { src: "/images/realisations/baert.png", largeur: 1425, hauteur: 891, alt: "Site de Baert Antiquités" },
      },
      {
        nom: "Bâtisseurs d’Espoir",
        categorie: "ASBL · Site associatif",
        /* Sa légende, retirée à l'audit du 15/12/2026, remise le 20/12/2026
           à la demande d'Antonino. */
        texte:
          "Une ASBL qui agit depuis 2008 aux côtés des personnes vulnérables, en Belgique et au Togo. Le site présente ses actions et ses événements, et facilite les dons.",
        fait: "site web en quatre langues, pages projets et événements, parcours de don",
        url: "https://batisseursdespoir.be/",
        image: { src: "/images/realisations/batisseursdespoir.png", largeur: 1425, hauteur: 891, alt: "Site de Bâtisseurs d’Espoir" },
      },
    ],
  },
  declaration: `Derrière chaque projet, il y a une *équipe* qui travaille autrement aujourd’hui. On ne livre pas un fichier pour disparaître${N}: on *installe*, on *explique* et on reste là quand l’outil doit évoluer.`,
  appelFinal: {
    titre: `Et si votre projet était *le prochain*${N}?`,
    texte: `Un logiciel, un site, une application, un agent IA ou des outils à relier${N}: décrivez votre projet en une phrase, on en parle pendant 30${N}minutes.`,
  },
} as const;

/* LES DEUX ÉTUDES DE CAS (refonte V2, maquette v6.12b) : le même gabarit,
   deux contenus. Les textes sont ceux de la fiche d'Antonino. */
export const nexus = {
  slug: "nexus",
  nom: "Nexus",
  meta: {
    title: "Nexus, logiciel de prospection commerciale avec IA · Synode Agency",
    description:
      "Nexus, le logiciel de prospection de Synode : veille des entreprises, qualification par l’IA et premier message préparé, chaque envoi validé par une personne.",
  },
  heros: {
    etiquette: "Étude de cas",
    titre: "Notre prospection commerciale,\n*propulsée par l’IA*.",
    texte:
      "Nexus est le logiciel que nous utilisons chaque jour pour trouver de nouveaux clients. Il fait le travail de veille et de qualification, et prépare un premier contact pertinent.",
    illustration: "Démonstration animée de Nexus sur ordinateur et téléphone",
  },
  contexte: {
    etiquette: "Le contexte",
    texte:
      "Une équipe commerciale passe des heures à chercher des entreprises, à comprendre leur activité et à décider qui contacter. Nous avons construit Nexus pour faire ce travail de *veille* et de *qualification* à notre place, et pour préparer un *premier contact* adapté à chaque entreprise.",
  },
  enBref: {
    etiquette: "En bref",
    lignes: [
      { libelle: "Usage", valeur: "Prospection B2B de Synode" },
      { libelle: "Zone", valeur: "Bruxelles et Belgique" },
      { libelle: "Sources", valeur: "Informations professionnelles publiques" },
      { libelle: "Intelligence artificielle", valeur: "Analyse et préparation, envoi validé par une personne" },
    ],
  },
  construit: {
    titre: "Ce qu’on a *construit*.",
    items: [
      {
        titre: "Veille des entreprises",
        texte: "Repérer les entreprises dont l’activité correspond à nos solutions, à partir de sources professionnelles publiques.",
      },
      {
        titre: "Qualification par l’IA",
        texte: "Rassembler les informations utiles, comprendre l’activité de chaque entreprise et lui attribuer un score de pertinence.",
      },
      {
        titre: "Préparation du premier contact",
        texte: "Un message personnalisé préparé pour chaque entreprise qualifiée, prêt à être relu.",
      },
      {
        titre: "Suivi de la prospection",
        texte: "Une vue d’ensemble du parcours, de la découverte au premier contact, avec les appels et les relances.",
      },
    ],
  },
  /* Les écrans : une grande capture, puis deux côte à côte (la seconde
     plus bas). */
  ecrans: [
    {
      image: { src: "/images/realisations/nexus-desk-discovery.png", largeur: 2000, hauteur: 1032, alt: "Écran Discovery de Nexus" },
      titre: "Discovery.",
      texte: "Les recherches se lancent à la main ou selon un planning, et la file de traitement se suit en direct.",
    },
    {
      image: { src: "/images/realisations/nexus-desk-leads.png", largeur: 2000, hauteur: 1036, alt: "Liste des leads dans Nexus" },
      titre: "Leads.",
      texte: "Les entreprises trouvées, leur contact, leur score de pertinence et leur statut, dans un seul tableau.",
    },
    {
      image: { src: "/images/realisations/nexus-desk-appels.png", largeur: 2000, hauteur: 1031, alt: "Écran Appels de Nexus" },
      titre: "Appels.",
      texte: "Les meilleurs leads d’abord, et un clic enregistre le résultat de l’appel.",
    },
  ],
  telephone: {
    etiquette: "Sur téléphone",
    titre: "Le même outil, *partout*.",
    texte: `La prospection se pilote aussi depuis un téléphone${N}: les leads, leur statut et tout le menu restent à portée de main.`,
    items: [
      {
        image: { src: "/images/realisations/nexus-phone-leads.png", largeur: 1260, hauteur: 2512, alt: "Leads de Nexus sur téléphone" },
        titre: "Leads.",
        texte: "Chaque entreprise avec son score et son statut.",
      },
      {
        image: { src: "/images/realisations/nexus-phone-menu.png", largeur: 1260, hauteur: 2512, alt: "Menu de Nexus sur téléphone" },
        titre: "Menu.",
        texte: "Toutes les étapes, de la découverte aux erreurs.",
      },
    ],
  },
  /* La démo : son adresse, ou `coory` (celle des variables Netlify,
     `COORY_DEMO`, avec ses identifiants). */
  demo: {
    etiquette: "Un aperçu en démo",
    titre: "Un outil que nous *gardons pour nous*.",
    texte: `Nexus est notre propre logiciel de prospection${N}: nous l’utilisons pour notre activité et il n’est pas à vendre. La démo le présente avec des données d’exemple, et aucune action n’y est réellement envoyée. Une solution similaire peut en revanche être conçue sur mesure pour votre équipe commerciale.`,
    bouton: "Ouvrir la démo",
    nouvelOnglet: "(nouvel onglet)",
    lien: "https://demo.nexus.synode-agency.tech/",
    adresse: `Adresse${N}:`,
    motDePasse: `Mot de passe${N}:`,
  },
  ia: {
    titre: "L’IA analyse,\n*une personne valide*.",
    texte:
      "L’IA analyse et synthétise les informations publiques recueillies sur chaque entreprise. Elle aide à comprendre son activité, à repérer des besoins possibles et à préparer le premier message.",
    citation: "La décision de contacter une entreprise et chaque envoi restent toujours validés par une personne.",
  },
  objectifs: {
    titre: "Ce que nous *cherchons à obtenir*.",
    items: [
      "Réduire le temps passé à préparer une prise de contact.",
      "Identifier plus vite les entreprises et les contacts pertinents.",
      "Éviter de contacter des entreprises pour qui notre travail n’a pas de sens.",
    ],
    note: `Ce sont des objectifs, pas des résultats mesurés${N}: rien ne sera publié avant d’avoir été mesuré en conditions réelles.`,
  },
  /* L'autre étude de cas, en bas de page (son aperçu vient de la page
     Réalisations). */
  suivant: {
    etiquette: "Projet suivant",
    slug: "coory",
    nom: "Coory",
    phrase: "Tout le métier de coach, *dans un seul outil*.",
    lien: "Voir l’étude de cas Coory",
  },
  appelFinal: {
    titre: `Un outil de prospection pour *votre équipe*${N}?`,
    texte: `Vos critères, vos sources, votre CRM${N}: décrivez votre façon de prospecter en une phrase, on vous dit en 30${N}minutes ce qu’un outil sur mesure pourrait faire.`,
  },
} as const;

export const coory = {
  slug: "coory",
  nom: "Coory",
  meta: {
    title: "Coory, plateforme de coaching sportif avec IA · Synode Agency",
    description:
      "Coory, l’espace coach de GLB Coaching développé par Synode : sportifs, programmes, agenda et paiements réunis, avec un assistant IA dont le coach valide chaque action.",
  },
  heros: {
    etiquette: "Étude de cas",
    titre: `Tout le métier de coach,\n*dans un seul${N}outil*.`,
    texte:
      "Une idée de GLB Coaching, coach sportif à Bruxelles, que nous développons pour lui. L’espace coach réunit ses sportifs, ses programmes, son agenda et ses paiements, avec un assistant IA pour l’aider au quotidien. Il est aujourd’hui en bêta.",
    illustration: "Démonstration animée de Coory sur ordinateur et téléphone",
  },
  contexte: {
    etiquette: "Le contexte",
    texte:
      "Le coach préparait ses programmes dans des *tableurs*, recopiait à la main les exercices, les allures et les charges, puis exportait chaque programme en PDF. Ses séances, ses sportifs et ses paiements vivaient dans des outils séparés. GLB Coaching a imaginé Coory pour rassembler tout ce travail dans *une seule application*, avec l’IA pour lui faire gagner du temps.",
  },
  enBref: {
    etiquette: "En bref",
    lignes: [
      { libelle: "Porteur du projet", valeur: "GLB Coaching, Bruxelles" },
      { libelle: "Statut", valeur: "Espace coach en bêta" },
      { libelle: "Disciplines", valeur: "Musculation, running, Hyrox, hybride" },
      { libelle: "Utilisé sur", valeur: "Ordinateur et téléphone" },
      { libelle: "Intelligence artificielle", valeur: "Assistant dont le coach valide chaque action" },
    ],
  },
  construit: {
    titre: "Ce qu’on a *construit*.",
    items: [
      {
        titre: "Fiches des sportifs",
        texte: `Objectifs, disponibilités, repères d’allure et de charge, historique${N}: tout ce qu’il faut savoir sur chaque sportif.`,
      },
      {
        titre: "Programmes d’entraînement",
        texte: "Musculation, running, Hyrox ou hybride, construits à partir de modèles et remis au sportif en PDF.",
      },
      {
        titre: "Agenda du coach",
        texte: "Séances individuelles, séances de groupe et rendez-vous, plusieurs par jour si besoin.",
      },
      {
        titre: "Paiements et comptabilité",
        texte: "Paiements reçus, sommes à encaisser, dépenses et tâches du quotidien, suivis au même endroit.",
      },
    ],
  },
  ecrans: [
    {
      image: { src: "/images/realisations/coory-dashboard.png", largeur: 2560, hauteur: 1328, alt: "Tableau de bord de Coory" },
      titre: "Tableau de bord.",
      texte: "La prochaine séance, les tâches, les paiements de la semaine et les séances à venir, en un coup d’œil.",
    },
    {
      image: { src: "/images/realisations/coory-programme.png", largeur: 2560, hauteur: 1328, alt: "Programme d’entraînement dans Coory" },
      titre: "Programmes.",
      texte: "Un programme de 12 semaines organisé en phases, construit séance par séance et exporté en PDF.",
    },
    {
      image: { src: "/images/realisations/coory-assistant.png", largeur: 2560, hauteur: 1328, alt: "Assistant IA de Coory" },
      titre: "Assistant IA.",
      texte: `«${N}Je propose, tu décides${N}»${N}: l’assistant prépare séances, programmes et tâches, le coach valide.`,
    },
  ],
  telephone: {
    etiquette: "Sur téléphone",
    titre: "La même application, *dans la poche*.",
    texte: "Entre deux séances, le coach consulte sa semaine et ses comptes sans ouvrir l’ordinateur.",
    items: [
      {
        image: { src: "/images/realisations/coory-phone-agenda.png", largeur: 1260, hauteur: 2512, alt: "Agenda de Coory sur téléphone" },
        titre: "Agenda.",
        texte: "La semaine, séance par séance.",
      },
      {
        image: { src: "/images/realisations/coory-phone-compta.png", largeur: 1260, hauteur: 2512, alt: "Comptabilité de Coory sur téléphone" },
        titre: "Comptabilité.",
        texte: "Gagné, dépensé et résultat du mois.",
      },
    ],
  },
  demo: {
    etiquette: "Démo en ligne",
    titre: "Essayez Coory *vous-même*.",
    texte: `Un compte de démonstration partagé, avec l’assistant IA inclus. N’y mettez aucune donnée réelle${N}: tout est remis à zéro chaque nuit.`,
    bouton: "Ouvrir la démo",
    nouvelOnglet: "(nouvel onglet)",
    lien: "coory",
    adresse: `Adresse${N}:`,
    motDePasse: `Mot de passe${N}:`,
  },
  ia: {
    titre: "Une IA qui propose,\n*le coach décide*.",
    texte: `L’assistant aide le coach dans ses tâches courantes${N}: ajouter une séance à l’agenda, créer une tâche, retrouver une information ou préparer un brouillon de programme à partir d’une simple demande.`,
    citation: "Chaque action préparée par l’assistant est relue et validée par le coach avant d’être enregistrée.",
  },
  objectifs: {
    titre: "Ce que Coory *change pour le coach*.",
    items: [
      "Moins de temps passé à recopier des programmes et à exporter des PDF.",
      `Toute l’activité au même endroit${N}: sportifs, séances, paiements.`,
      "À terme, une application que GLB Coaching pourra proposer à d’autres coachs, à l’international et sur les stores.",
    ],
    note: "Coory est une grosse application, encore en développement. GLB Coaching utilise la bêta chaque jour et ses retours guident la suite. Les résultats chiffrés seront publiés une fois mesurés.",
  },
  suivant: {
    etiquette: "Projet précédent",
    slug: "nexus",
    nom: "Nexus",
    phrase: "Notre prospection, *propulsée par l’IA*.",
    lien: "Voir l’étude de cas Nexus",
  },
  appelFinal: {
    titre: `Une plateforme similaire pour *votre activité*${N}?`,
    texte: `Une salle de sport, un club ou une structure de coaching qui veut centraliser son activité${N}: décrivez votre besoin en une phrase, on en parle pendant 30${N}minutes.`,
  },
} as const;

export const etudes = [nexus, coory] as const;
