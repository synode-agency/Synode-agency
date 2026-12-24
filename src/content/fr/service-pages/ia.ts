/**
 * LA PAGE « INTELLIGENCE ARTIFICIELLE & AUTOMATISATION ». Dans l'ordre : le
 * héros, quatre solutions avec leur mini-écran, deux exemples, des cas concrets à choisir,
 * le contrôle (jusqu'où l'IA peut aller), le démarrage, nos limites, l'appel
 * final et les questions.
 */
export const ia = {
  metaTitle: "Agents IA et automatisation à Bruxelles · Synode Agency",
  metaDescription: "Des agents IA branchés sur vos outils et vos documents, testés sur vos vrais dossiers. Vous décidez de ce qu’ils font seuls. Appel gratuit de 30 min.",

  heros: {
    titre: "Agents IA et automatisation : l’IA au travail sur *vos vrais dossiers.*",
    texte: "Des agents IA branchés sur vos outils et vos documents. Ils préparent, trient et répondent, et c’est vous qui décidez de ce qu’ils peuvent faire seuls.",
  },

  /* QUATRE SOLUTIONS. `ecran` : les mots de leur mini-écran. */
  solutions: {
    nom: "Ce qu’on met en place",
    titre: "On met en place des agents IA, des automatisations, des analyses et _des rapports_.",
    agents: {
      titre: "Agents IA",
      texte:
        "Ils exécutent une tâche du début à la fin dans vos outils, et vous rendent la main quand une décision vous revient. Un agent IA peut aussi travailler en interne\u00a0: il répond aux questions de votre équipe à partir de vos propres\u00a0informations.",
      pour: "Pour les équipes débordées par des tâches répétitives ou des recherches",
      ecran: { titre: "Devis à valider", demande: "Demande d’un client", etat: "préparé par l’agent", modifier: "Modifier", valider: "Valider" },
    },
    automatisations: {
      titre: "Automatisations intelligentes",
      texte: "Des enchaînements de tâches où l’IA prend les décisions simples et vous laisse les autres.",
      pour: "Pour les entreprises et les indépendants",
      ecran: { titre: "Demande reçue", simple: { nom: "Cas simple", etat: "traité" }, delicat: { nom: "Cas délicat", etat: "pour vous" } },
    },
    rapports: {
      titre: "Analyses et rapports",
      texte: "L’IA rassemble vos chiffres et rédige les synthèses que vous préparez encore à la main.",
      pour: "Pour les dirigeants et les responsables",
      ecran: { titre: "Synthèse", nom: "Rédigée par l’IA", etat: "à relire" },
    },
    formation: {
      titre: "Formation de vos équipes",
      texte: "Apprendre à utiliser l’IA au quotidien, sur vos propres cas, en gardant vos données sous contrôle.",
      pour: "Pour toutes les équipes qui veulent s’y mettre",
      ecran: { question: "Comment résumer ce dossier\u00a0?", reponse: "On le fait ensemble, sur votre cas." },
    },
  },

  /* DEUX EXEMPLES, les textes de la page IA du site précédent. */
  exemples: {
    nexus: { etiquette: "Notre outil interne · Prospection B2B", texte: "L’IA repère et qualifie les entreprises, puis prépare un premier message. Chaque envoi est validé par une personne." },
    coory: { etiquette: "Plateforme · Espace coach", texte: "L’assistant IA prépare séances, programmes et tâches à partir d’une simple demande, et le coach valide." },
  },

  cas: {
    nom: "Des cas concrets",
    titre: "Des agents IA qui préparent vos devis, répondent à vos clients, connaissent vos documents et *traitent vos factures*.",
    texte:
      "Pas des gadgets\u00a0: des agents qui travaillent dans vos outils, sur des tâches qui comptent pour votre activité. Cliquez sur un cas pour voir ce qu’il implique.",
    choisir: "Choisir un cas",
    savoir: "Ce qui demande un vrai savoir-faire",
    exemple: "Par exemple",
    liste: [
      {
        titre: "Devis à partir de demandes\u00a0incomplètes",
        texte:
          "Les demandes arrivent par e-mail ou par formulaire, avec un plan, des photos ou trois lignes de texte. L’agent les lit, retrouve le client dans votre CRM, applique votre grille de prix et vos marges, et prépare un devis détaillé. S’il manque une information, il prépare la question à poser au client.",
        savoir:
          "Relier l’agent à vos prix, vos stocks et vos anciens devis, lui apprendre vos règles de calcul, puis tester ses devis sur vos vrais dossiers avant de lui faire confiance.",
        exemple: "Un devis complet prêt à relire, au lieu d’une demi-journée de calcul.",
      },
      {
        titre: "Service client relié à vos systèmes",
        texte:
          "Où en est ma commande\u00a0? Quand passe le technicien\u00a0? Pourquoi ce montant sur ma facture\u00a0? L’agent répond en français, néerlandais ou anglais à partir des vraies données de vos outils, vérifie l’identité du client avant de parler de son dossier et transmet les cas délicats à la bonne personne, avec un résumé.",
        savoir:
          "Une réponse fausse devant un client coûte cher. Il faut limiter ce que l’agent a le droit de dire, mesurer la qualité de ses réponses et corriger son comportement dans le temps.",
        exemple: "Les questions répétitives traitées à toute heure, dans les limites que vous fixez\u00a0; votre équipe garde les échanges qui comptent.",
      },
      {
        titre: "Un agent IA sur toute votre documentation",
        texte:
          "Procédures, contrats, fiches techniques, échanges passés\u00a0: des milliers de documents répartis dans plusieurs outils. L’agent y répond en citant ses sources, se met à jour quand un document change et dit clairement quand il ne sait pas.",
        savoir:
          "Chacun ne doit voir que ce qu’il a le droit de voir\u00a0: un collaborateur RH, un commercial et un sous-traitant n’ont pas les mêmes accès. C’est ce qui sépare un prototype d’un outil qu’on peut déployer.",
        exemple: "Une réponse sourcée en quelques secondes, sans fuite d’information entre services.",
      },
      {
        titre: "Factures et documents entrants",
        texte:
          "Factures fournisseurs, bons de commande, contrats, formulaires scannés\u00a0: l’agent lit chaque document, extrait les informations, les compare à la commande et à la livraison, puis les enregistre dans votre comptabilité, dans les limites que vous fixez.",
        savoir:
          "Formats différents, scans de mauvaise qualité, doublons, montants qui ne correspondent pas\u00a0: l’agent doit repérer les anomalies et mettre de côté les cas douteux pour une vérification humaine.",
        exemple: "Plus de ressaisie, et les écarts signalés avant le paiement.",
      },
    ],
  },

  controle: {
    nom: "Le contrôle",
    titre: "C’est *vous* qui fixez la règle.",
    texte: "Pour chaque tâche, vous choisissez jusqu’où l’IA peut aller. Vous pouvez changer ce réglage à tout moment.",
    autonomie: "Autonomie de l’IA",
    niveaux: [
      { titre: "Vous validez tout", texte: "L’IA prépare, vous relisez et validez chaque action avant qu’elle parte. Idéal pour commencer." },
      { titre: "Seulement le sensible", texte: "L’IA agit seule sur les tâches simples. Tout ce qui touche à un client, un montant ou une donnée sensible attend votre accord." },
      { titre: "L’IA gère", texte: "L’IA agit seule sur les tâches maîtrisées. Chaque action est enregistrée et peut être revue à tout moment." },
    ],
  },

  demarrage: {
    nom: "Le démarrage",
    titre: "Comment démarre un _projet IA_.",
    texte: "On commence petit, sur un cas précis, et on mesure le résultat avant d’aller plus loin.",
    etapes: [
      { titre: "Cadrage", texte: "Gratuit\u00a0: on analyse vos processus et vos données pour repérer les tâches où l’IA apportera vraiment quelque chose." },
      { titre: "Prototype", texte: "Un premier agent sur un cas précis, pour mesurer sa fiabilité avant d’aller plus loin." },
      { titre: "Intégration", texte: "On le connecte à vos outils, avec les accès, les règles de validation et les alertes." },
      { titre: "Suivi", texte: "On mesure la qualité des résultats dans le temps et on améliore l’agent." },
    ],
    suite: "Vos données sont dispersées dans des fichiers, des e-mails et plusieurs outils\u00a0? C’est souvent la vraie première étape, et on s’en occupe aussi.",
  },

  limites: {
    nom: "Nos limites",
    titre: "Ce qu’on ne fera *pas*.",
    texte: "C’est aussi pour ça que chaque projet commence par un cadrage écrit.",
    points: [
      "Brancher une IA sur toutes vos données sans limiter ses accès.",
      "Vous promettre qu’elle ne se trompe jamais.",
      "Ajouter de l’IA là où une simple règle suffit.",
    ],
  },

  appel: {
    titre: "Que voulez-vous *automatiser*\u00a0?",
    texte: "Des devis, des relances, des réponses, des documents à trier\u00a0: décrivez la tâche en une phrase, on vous dit en 30 minutes si l’IA peut vraiment aider.",
  },

  questions: [
    {
      question: "Faut-il des données parfaitement rangées pour commencer\u00a0?",
      reponse: "Non. Le cadrage montre ce qui est utilisable tel quel et ce qu’il faut d’abord organiser. Souvent, c’est par là qu’on commence.",
    },
    {
      question: "Nos données servent-elles à entraîner l’IA\u00a0?",
      reponse:
        "Non. On utilise des offres professionnelles dont les conditions excluent l’entraînement sur vos données, et on vous le confirme par écrit dans le cadrage.",
    },
    {
      question: "Quels modèles d’IA utilisez-vous\u00a0?",
      reponse: "On choisit le modèle selon la tâche, la langue et vos contraintes de confidentialité, et on peut en changer si un meilleur apparaît.",
    },
    {
      question: "Combien coûte l’IA au quotidien\u00a0?",
      reponse: "Les frais d’usage de l’IA sont séparés du développement dans le devis. Le devis donne une estimation de ce que coûte chaque mois de fonctionnement.",
    },
  ],
} as const;
