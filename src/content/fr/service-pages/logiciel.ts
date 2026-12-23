/**
 * LA PAGE « DÉVELOPPEMENT LOGICIEL ». Dans l'ordre : le héros, sept types de
 * logiciels avec leur mini-écran, deux exemples, notre conseil (le sur
 * mesure seulement s'il le faut), ce qui est compris, le déroulement,
 * l'appel final et les questions.
 */
export const logiciel = {
  key: "software",
  metaTitle: "Développement de logiciels à Bruxelles · Synode Agency",
  metaDescription:
    "Outil interne, portail client ou plateforme SaaS : Synode développe le logiciel que vous imaginez, solide, sécurisé et fait pour durer. Appel gratuit de 30 min.",

  heros: {
    titre: "Des logiciels pensés pour *ceux qui les utilisent.*",
    texte:
      "Pour votre équipe, vos clients ou tout un marché\u00a0: outil interne, portail ou plateforme SaaS, on développe le logiciel que vous imaginez, solide, sécurisé et fait pour durer.",
  },

  /* SEPT TYPES DE LOGICIELS. `ecran` : les mots de leur mini-écran. */
  offres: {
    nom: "Ce qu’on construit",
    note: "Sept types de logiciels",
    titre: "_On construit_ des plateformes SaaS, des outils internes, des portails clients et des MVP.",
    saas: {
      titre: "Plateformes SaaS",
      texte: "Un logiciel que vous vendez sur abonnement à vos propres clients\u00a0: comptes, paiements, espaces séparés par client et administration.",
      pour: "Pour les porteurs de projet et les entreprises qui lancent un produit",
      ecran: {
        menu: ["Clients", "Abonnements", "Paiements", "Administration"],
        titre: "Vos clients",
        lignes: [
          { nom: "Client A", etat: "abonné" },
          { nom: "Client B", etat: "abonné" },
          { nom: "Client C", etat: "à l’essai" },
        ],
      },
    },
    metier: {
      titre: "Applications web métier",
      texte: "Le logiciel qui remplace vos fichiers Excel, vos e-mails et vos outils bricolés, construit autour de votre façon de travailler.",
      pour: "Pour les entreprises et les indépendants",
      ecran: {
        remplaces: [
          { nom: "Fichiers Excel", etat: "remplacés" },
          { nom: "E-mails", etat: "remplacés" },
        ],
        application: { nom: "Votre application", etat: "en service" },
      },
    },
    bureau: {
      titre: "Logiciels de bureau",
      texte: "Un logiciel installé sur les ordinateurs de votre équipe, qui fonctionne même sans connexion et se relie à vos autres outils.",
      pour: "Pour les entreprises qui travaillent sur ordinateur au quotidien",
      ecran: {
        connexion: { nom: "Connexion internet", etat: "coupée" },
        logiciel: { nom: "Votre logiciel", etat: "fonctionne" },
      },
    },
    interne: {
      titre: "Outils internes et back-office",
      texte: "Planning, interventions, stocks, devis, facturation\u00a0: un seul outil pour votre équipe, avec les bons accès pour chacun.",
      pour: "Pour les équipes de quelques personnes à plusieurs centaines",
      ecran: { outils: ["Planning", "Stocks", "Devis", "Facturation"], acces: "Accès\u00a0: responsable" },
    },
    portail: {
      titre: "Portails clients",
      texte: "Un espace en ligne où vos clients suivent leurs dossiers, déposent leurs documents et retrouvent leurs factures.",
      pour: "Pour les entreprises de services et les indépendants",
      ecran: {
        titre: "Espace client",
        lignes: [
          { nom: "Votre dossier", etat: "en cours" },
          { nom: "Vos documents", etat: "déposés" },
          { nom: "Vos factures", etat: "à télécharger" },
        ],
      },
    },
    mvp: {
      titre: "MVP",
      texte: "Une première version solide de votre idée, testée par de vrais utilisateurs et pensée pour grandir ensuite.",
      pour: "Pour les porteurs de projet et les startups",
      ecran: { idee: "Idée", version: "Version 1", suite: "Suite" },
    },
    reprise: {
      titre: "Reprise d’un logiciel existant",
      texte: "Votre outil a été développé par quelqu’un qui n’est plus là\u00a0: on le reprend, on le stabilise et on le fait évoluer.",
      pour: "Pour ceux qui ne veulent pas tout recommencer",
      ecran: [
        { quoi: "Le code existant", action: "On reprend" },
        { quoi: "Les bugs", action: "On stabilise" },
        { quoi: "La suite", action: "On fait évoluer" },
      ],
    },
  },

  exemples: {
    coory: { etiquette: "Plateforme · Espace coach", texte: "La plateforme que nous développons pour GLB Coaching\u00a0: sportifs, programmes, agenda et paiements, au même endroit." },
    nexus: { etiquette: "Notre outil interne · Prospection B2B", texte: "Notre propre logiciel de prospection, construit autour de notre façon de travailler, de la recherche d’entreprises au premier contact." },
  },

  conseil: {
    nom: "Notre conseil",
    note: "Selon votre besoin",
    texte:
      "Un logiciel sur mesure est un investissement. Pour la facturation, l’agenda ou l’e-mailing, un outil du marché fait souvent l’affaire. Si vos outils ne se parlent pas, une intégration suffit parfois. Le sur mesure se justifie quand votre méthode de travail vous est propre, et une plateforme SaaS quand vous voulez vendre votre logiciel à d’autres.",
    promesse: "On vous le dit dès le premier appel.",
    besoins: [
      { besoin: "Facturation, agenda, e-mailing", reponse: "→ Un outil du marché" },
      { besoin: "Des outils qui ne se parlent pas", reponse: "→ Une intégration" },
      { besoin: "Une méthode de travail qui vous est propre", reponse: "→ Un logiciel sur mesure" },
      { besoin: "Un produit à vendre sur abonnement", reponse: "→ Une plateforme SaaS" },
    ],
  },

  compris: {
    nom: "Compris",
    note: "Dans chaque logiciel",
    titre: "Ce qui est compris dans *chaque logiciel*.",
    cartes: [
      {
        titre: "Des accès adaptés à chaque personne",
        texte: "Un employé, un responsable et un client ne voient pas les mêmes informations. Vous décidez qui peut consulter, modifier ou supprimer quoi.",
      },
      { titre: "Des sauvegardes automatiques", texte: "Vos données sont copiées chaque jour. En cas de problème, elles peuvent être restaurées." },
      { titre: "Un historique des modifications", texte: "Vous savez qui a changé quoi, et quand. Une erreur se retrouve et se corrige facilement." },
      { titre: "Une connexion sécurisée", texte: "Mots de passe protégés, double authentification si besoin et échanges chiffrés." },
      { titre: "Des tests avant chaque mise à jour", texte: "On vérifie qu’une nouvelle version ne casse pas ce qui fonctionnait déjà." },
      { titre: "Un code clair et documenté", texte: "Un autre développeur peut reprendre votre logiciel sans tout réapprendre." },
    ],
    suite:
      "Une fois le projet payé, le code vous appartient. Si un jour vous changez de prestataire, vous repartez avec tout\u00a0: le code, les données et la documentation.",
  },

  deroulement: {
    nom: "Le déroulement",
    note: "5 étapes",
    titre: "Comment se déroule un _projet logiciel_.",
    texte: "Vous savez à chaque moment où en est votre logiciel,\net rien n’est développé sans votre accord.",
    etapes: [
      { titre: "Cadrage", texte: "Gratuit\u00a0: on comprend votre activité et on écrit ce que le logiciel doit faire, le délai et le prix, calcul à l’appui." },
      { titre: "Maquettes", texte: "Vous voyez les écrans avant le développement et vous les validez avec votre équipe." },
      { titre: "Développement", texte: "On avance par étapes et vous testez chaque partie au fur et à mesure, sur vos vrais cas." },
      { titre: "Mise en ligne", texte: "On installe le logiciel, on importe vos données et on forme les personnes qui vont l’utiliser." },
      { titre: "Évolutions", texte: "Le logiciel grandit avec vous\u00a0: maintenance et mises à jour par abonnement, nouvelles fonctionnalités sur devis." },
    ],
  },

  appel: {
    titre: "Quel logiciel aimeriez-vous *construire*\u00a0?",
    texte: "Un outil pour votre équipe, un portail pour vos clients ou une plateforme à vendre\u00a0: décrivez-le en une phrase, on vous dit en 30 minutes par où commencer.",
  },

  questions: [
    {
      question: "Le code nous appartient-il\u00a0?",
      reponse:
        "Oui, une fois le projet payé. Le code, les données et la documentation vous appartiennent. Vous pouvez changer de prestataire sans repartir de zéro.",
    },
    {
      question: "Combien coûte un logiciel sur mesure\u00a0?",
      reponse:
        "Cela dépend du périmètre. Le cadrage écrit, gratuit, détaille ce qu’on construit, le délai et le prix, calcul à l’appui. Le devis signé fixe ensuite le prix, avant le moindre développement.",
    },
    { question: "Peut-on commencer petit\u00a0?", reponse: "Oui. On peut démarrer par une première version limitée à l’essentiel, puis ajouter des fonctionnalités une fois l’outil adopté." },
    {
      question: "Pouvez-vous reprendre un logiciel développé par quelqu’un d’autre\u00a0?",
      reponse: "Oui. On analyse d’abord le code existant et on vous dit honnêtement s’il vaut mieux le faire évoluer ou repartir sur de bonnes bases.",
    },
    {
      question: "Existe-t-il des aides pour financer un logiciel\u00a0?",
      reponse:
        "Selon votre région et votre projet, des aides publiques à la digitalisation peuvent couvrir une partie du coût. On vous indique lesquelles vérifier pendant le cadrage.",
    },
    {
      question: "Que se passe-t-il après la livraison\u00a0?",
      reponse:
        "La maintenance et les mises à jour de sécurité passent par un abonnement mensuel, chiffré dès le devis. Chaque nouvelle fonctionnalité fait l’objet d’un nouveau devis.",
    },
  ],
} as const;
