/**
 * LA PAGE « INTÉGRATION & SYSTÈMES CONNECTÉS ». Dans l'ordre : le héros,
 * cinq familles d'outils reliées à un même nœud, une grande phrase, Peppol,
 * trois exemples de flux, les outils qu'on peut relier, la démarche, l'appel
 * final et les questions.
 */
export const integration = {
  key: "connect",
  metaTitle: "Intégration de logiciels, API et Peppol à Bruxelles · Synode Agency",
  metaDescription: "Synode relie HubSpot, Teamleader, Odoo, Exact, Yuki ou Shopify pour qu’une information saisie une fois soit juste partout, et votre facturation à Peppol.",

  heros: {
    titre: "Intégration de logiciels : des outils qui *se parlent enfin.*",
    texte: "CRM, comptabilité, boutique, agenda\u00a0: on relie vos logiciels pour qu’une information saisie une fois soit juste partout, sans ressaisie ni export.",
  },

  /* CE QU'ON RELIE : quatre familles d'outils reliées telles quelles, et
     ceux qui n'ont pas de connexion prévue, pour lesquels on fait un pont. */
  outils: {
    nom: "Ce qu’on relie",
    note: "Cinq familles d’outils",
    titre: "On relie votre CRM, votre comptabilité, votre boutique en ligne et _votre agenda_.",
    exemple: "Par exemple",
    relie: "relié",
    pont: "pont",
    familles: [
      {
        titre: "CRM et ventes",
        texte: "Les contacts, les demandes et les opportunités arrivent seuls dans votre CRM, sans copier-coller.",
        noms: ["HubSpot", "Pipedrive", "Teamleader"],
      },
      {
        titre: "Facturation et comptabilité",
        texte: "Devis, factures et paiements synchronisés avec votre comptabilité, sans double encodage.",
        noms: ["Odoo", "Exact Online", "Yuki"],
      },
      {
        titre: "Boutique et paiements",
        texte: "Commandes, stocks et paiements à jour partout, du site jusqu’à la facture.",
        noms: ["Shopify", "WooCommerce", "Stripe", "Mollie"],
      },
      {
        titre: "Agenda, e-mail et documents",
        texte: "Rendez-vous, e-mails et fichiers rangés au bon endroit et partagés avec les bonnes personnes.",
        noms: ["Google Workspace", "Microsoft 365"],
      },
    ],
    sansConnexion: {
      titre: "Logiciels sans connexion prévue",
      texte: "Quand un outil n’offre pas de connexion standard, on construit le pont qui manque.",
      noms: ["Un logiciel métier", "Une base de données interne"],
    },
    noeud: "Une information saisie une fois, juste partout",
  },

  phrase:
    "Chaque entreprise travaille avec plusieurs logiciels\u00a0: un CRM, une comptabilité, une boutique, un agenda, parfois un outil métier. Notre rôle est de les faire travailler ensemble, pour que l’information *circule seule*, au bon endroit et au bon moment, et que vos outils forment _un seul système_ au lieu de garder chacun une partie de vos données.",

  peppol: {
    nom: "Peppol",
    note: "Depuis le 1er janvier 2026",
    obligatoire: "Obligatoire en Belgique depuis le 1er janvier 2026",
    titre: "Facturation électronique *Peppol*.",
    texte:
      "Entre entreprises belges, une facture PDF ne suffit plus\u00a0: elle doit être envoyée et reçue en format structuré via le réseau Peppol. On relie votre facturation et votre comptabilité à Peppol, sans changer votre façon de travailler.",
    sousTitre: "Ce qu’on met en place",
    points: [
      "L’envoi et la réception de vos factures via Peppol, depuis vos outils actuels",
      "La synchronisation automatique avec votre comptabilité",
      "Le contrôle des factures reçues avant paiement",
      "Des bases prêtes pour l’e-\u2060reporting prévu en 2028",
    ],
  },

  flux: {
    nom: "Des flux solides",
    note: "Trois exemples",
    titre: "Des flux qui *tiennent dans le temps*.",
    texte: "Relier deux outils prend une heure. Faire en sorte que ça fonctionne encore dans un an, avec des erreurs gérées et des doublons évités, c’est notre travail.",
    exemples: [
      {
        titre: "Une demande qui circule seule",
        etapes: ["Formulaire du site", "Fiche dans le CRM", "Attribuée à la bonne personne", "Réponse suivie"],
        texte: "Plus aucune demande oubliée dans une boîte mail\u00a0: chacune est enregistrée, attribuée et suivie jusqu’à la réponse.",
      },
      {
        titre: "Un nouveau client accueilli sans oubli",
        etapes: ["Contrat signé", "Dossier créé", "Documents demandés", "Équipe prévenue"],
        texte: "Chaque nouveau client suit le même parcours, quelle que soit la personne qui s’en occupe.",
      },
      {
        titre: "Des factures relancées au bon moment",
        etapes: ["Facture émise", "Relance avec lien de paiement", "Alerte si un appel est nécessaire"],
        texte: "Les relances partent seules, et votre équipe n’intervient que quand c’est vraiment nécessaire.",
      },
    ],
  },

  noms: {
    nom: "Vos outils",
    note: "Et bien d’autres",
    titre: "Des outils que nous pouvons *relier*.",
    liste: [
      "HubSpot",
      "Pipedrive",
      "Teamleader",
      "Odoo",
      "Exact Online",
      "Yuki",
      "Stripe",
      "Mollie",
      "Shopify",
      "WooCommerce",
      "Google Workspace",
      "Microsoft 365",
      "Outlook",
      "Gmail",
      "Notion",
      "Airtable",
      "Slack",
      "Calendly",
      "Excel",
      "Votre site web",
    ],
  },

  demarche: {
    nom: "La démarche",
    note: "4 étapes",
    titre: "Comment se déroule _une intégration_.",
    texte: "Avant de connecter quoi que ce soit, on comprend ce qui circule chez vous, et pourquoi.",
    etapes: [
      { titre: "Cadrage", texte: "Gratuit\u00a0: on liste vos logiciels, ce que chacun contient et ce que votre équipe recopie à la main." },
      { titre: "Plan des flux", texte: "Pour chaque donnée, on définit l’outil de référence et le chemin qu’elle doit suivre." },
      { titre: "Connexion et tests", texte: "On relie vos outils et on teste chaque flux sur vos vraies données, y compris les cas qui posent problème." },
      { titre: "Mise en service", texte: "Les flux sont activés un par un, puis suivis dans la durée." },
    ],
  },

  appel: {
    titre: "Quels outils voulez-vous *relier*\u00a0?",
    texte: "Listez vos logiciels et ce que vous recopiez aujourd’hui\u00a0: on vous dit en 30 minutes ce qui peut circuler tout seul.",
  },

  questions: [
    {
      question: "Notre logiciel de facturation est-il prêt pour Peppol\u00a0?",
      reponse: "Pas toujours. On vérifie ce que votre outil permet, et on le relie à Peppol ou on vous conseille la solution la plus simple.",
    },
    {
      question: "Notre activité est-elle interrompue pendant la mise en place\u00a0?",
      reponse: "Non. Chaque flux est testé à part, puis activé quand il est prêt. Votre équipe continue de travailler comme d’habitude.",
    },
    { question: "Combien de temps prend une intégration\u00a0?", reponse: "Cela dépend du nombre d’outils et de la qualité des données. Le calendrier est fixé par écrit à la fin du cadrage." },
    {
      question: "Qui s’occupe des connexions dans la durée\u00a0?",
      reponse: "Les éditeurs font évoluer leurs outils. Un abonnement de maintenance, chiffré dès le devis, garde vos connexions à jour.",
    },
  ],
} as const;
