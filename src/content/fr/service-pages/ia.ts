/**
 * LA PAGE « INTELLIGENCE ARTIFICIELLE & AUTOMATISATION » DE LA REFONTE V2
 * (18/12/2026, maquette v6.12b validée par Antonino). Dans l'ordre : le
 * héros ; quatre façons de mettre l'IA au travail (les offres) ; les cas
 * d'usage en onglets ; le contrôle humain (le réglage, puis le chemin
 * d'une tâche) ; un exemple, Nexus (bleu nuit) ; le démarrage d'un projet ;
 * ce qu'on ne fera pas (bleu nuit) ; la FAQ ; nos autres services ;
 * l'appel final. Le titre et le texte de la FAQ, la liste des autres
 * services sont communs (`services.ts`).
 * Dans les titres : `*mot*` en couleur, `\n` un retour à la ligne.
 * `icone` : le nom d'un pictogramme de `components/services/icones.tsx`.
 */
export const ia = {
  key: "ai",
  metaTitle: "Agents IA et automatisation à Bruxelles · Synode Agency",
  metaDescription:
    "Des agents IA branchés sur vos outils et vos documents, testés sur vos vrais dossiers. Vous décidez de ce qu’ils font seuls. Appel gratuit de 30 min.",

  /* LE HÉROS : la photo du service en fond. Le premier bouton est commun
     (`site.rendezVous`), le second descend jusqu'aux cas d'usage. */
  heros: {
    etiquette: "Agents IA et automatisation",
    titre: "L’IA au travail\nsur *vos vrais dossiers*.",
    texte:
      "Des agents IA branchés sur vos outils et vos documents. Ils préparent, trient et répondent, et c’est vous qui décidez de ce qu’ils peuvent faire seuls.",
    cas: "Voir des cas concrets",
    image: "/images/services/hero-ia-lumiere-ordinateur.webp",
    alt: "Une silhouette traversée par un voile de lumière bleue",
    focus: "70% 40%",
  },

  /* CE QU'ON MET EN PLACE : quatre offres. `forme` : « grande » (deux
     colonnes, titre plus grand), « large » (deux colonnes) ou « normale ». */
  offres: {
    etiquette: "Ce qu’on met en place",
    titre: "Quatre façons de *mettre l’IA au travail*.",
    texte: "On commence petit, sur une tâche précise, et on mesure le résultat avant d’aller plus loin.",
    pour: "Pour",
    items: [
      {
        icone: "etincelles",
        forme: "grande",
        titre: "Agents IA",
        texte:
          "Ils exécutent une tâche du début à la fin dans vos outils, et vous rendent la main quand une décision vous revient. Un agent IA peut aussi répondre aux questions de votre équipe à partir de vos propres informations.",
        pour: "les équipes débordées par des tâches répétitives ou des recherches",
      },
      {
        icone: "flux",
        forme: "normale",
        titre: "Automatisations intelligentes",
        texte: "Des enchaînements de tâches où l’IA prend les décisions simples et vous laisse les autres.",
        pour: "les entreprises et les indépendants",
      },
      {
        icone: "barres",
        forme: "normale",
        titre: "Analyses et rapports",
        texte: "L’IA rassemble vos chiffres et rédige les synthèses que vous préparez encore à la main.",
        pour: "les dirigeants et les responsables",
      },
      {
        icone: "formation",
        forme: "large",
        titre: "Formation de vos équipes",
        texte: "Apprendre à utiliser l’IA au quotidien, sur vos propres cas, en gardant vos données sous contrôle.",
        pour: "toutes les équipes qui veulent s’y mettre",
      },
    ],
  },

  /* LES CAS D'USAGE : un onglet par cas, le premier ouvert. */
  cas: {
    id: "cas",
    etiquette: "Cas d’usage",
    titre: "Pas des gadgets\u00a0: *des tâches qui comptent*.",
    texte: "Des agents qui travaillent dans vos outils. Choisissez un cas pour voir ce qu’il implique.",
    libelle: "Cas d’usage",
    savoir: "Ce qui demande un vrai savoir-faire",
    exemple: "Par exemple",
    items: [
      {
        onglet: "Devis à partir de demandes incomplètes",
        description:
          "Les demandes arrivent par e-mail ou par formulaire, avec un plan, des photos ou trois lignes de texte. L’agent les lit, retrouve le client dans votre CRM, applique votre grille de prix et vos marges, et prépare un devis détaillé. S’il manque une information, il prépare la question à poser au client.",
        savoir:
          "Relier l’agent à vos prix, vos stocks et vos anciens devis, lui apprendre vos règles de calcul, puis tester ses devis sur vos vrais dossiers avant de lui faire confiance.",
        exemple: "Un devis complet prêt à relire, au lieu d’une demi-journée de calcul.",
      },
      {
        onglet: "Service client relié à vos outils",
        description:
          "Où en est ma commande\u00a0? Quand passe le technicien\u00a0? Pourquoi ce montant sur ma facture\u00a0? L’agent répond en français, néerlandais ou anglais à partir des vraies données de vos outils, vérifie l’identité du client avant de parler de son dossier et transmet les cas délicats à la bonne personne, avec un résumé.",
        savoir:
          "Une réponse fausse devant un client coûte cher. Il faut limiter ce que l’agent a le droit de dire, mesurer la qualité de ses réponses et corriger son comportement dans le temps.",
        exemple:
          "Les questions répétitives traitées à toute heure, dans les limites que vous fixez\u00a0; votre équipe garde les échanges qui comptent.",
      },
      {
        onglet: "Un agent IA sur votre documentation",
        description:
          "Procédures, contrats, fiches techniques, échanges passés\u00a0: des milliers de documents répartis dans plusieurs outils. L’agent y répond en citant ses sources, se met à jour quand un document change et dit clairement quand il ne sait pas.",
        savoir:
          "Chacun ne doit voir que ce qu’il a le droit de voir\u00a0: un collaborateur RH, un commercial et un sous-traitant n’ont pas les mêmes accès. C’est ce qui sépare un prototype d’un outil qu’on peut déployer.",
        exemple: "Une réponse sourcée en quelques secondes, sans fuite d’information entre services.",
      },
      {
        onglet: "Factures et documents entrants",
        description:
          "Factures fournisseurs, bons de commande, contrats, formulaires scannés\u00a0: l’agent lit chaque document, extrait les informations, les compare à la commande et à la livraison, puis les enregistre dans votre comptabilité, dans les limites que vous fixez.",
        savoir:
          "Formats différents, scans de mauvaise qualité, doublons, montants qui ne correspondent pas\u00a0: l’agent doit repérer les anomalies et mettre de côté les cas douteux pour une vérification humaine.",
        exemple: "Plus de ressaisie, et les écarts signalés avant le paiement.",
      },
    ],
  },

  /* LE CONTRÔLE HUMAIN : trois niveaux (`depart` : celui choisi au
     départ, compté à partir de 0), puis le chemin d'une tâche. L'étape
     `vous` est en bleu. */
  controle: {
    etiquette: "Contrôle humain",
    titre: "C’est vous qui fixez *la règle*.",
    texte: "Pour chaque tâche, vous choisissez jusqu’où l’IA peut aller. Vous pouvez changer ce réglage à tout moment.",
    libelle: "Jusqu’où l’IA peut aller",
    depart: 1,
    niveaux: [
      {
        titre: "Vous validez tout",
        texte: "L’IA prépare, vous relisez et validez chaque action avant qu’elle parte. Idéal pour commencer.",
      },
      {
        titre: "Seulement le sensible",
        texte:
          "L’IA agit seule sur les tâches simples. Tout ce qui touche à un client, un montant ou une donnée sensible attend votre accord.",
      },
      {
        titre: "L’IA gère",
        texte: "L’IA agit seule sur les tâches maîtrisées. Chaque action est enregistrée et peut être revue à tout moment.",
      },
    ],
    chemin: {
      titre: "Le chemin d’une tâche confiée à *un agent IA*.",
      etapes: [
        { titre: "Une demande arrive", texte: "Un e-mail, un formulaire, un document ou une alerte dans vos outils.", vous: false },
        { titre: "L’agent lit", texte: "Il cherche dans vos informations et applique vos règles.", vous: false },
        { titre: "Il prépare", texte: "La réponse, le document ou l’action, prêts à partir.", vous: false },
        {
          titre: "Vous décidez",
          texte: "Au niveau choisi plus haut\u00a0: tout valider, seulement le sensible, ou laisser l’agent gérer dans les limites que vous fixez.",
          vous: true,
        },
        { titre: "L’action part", texte: "Elle est enregistrée et peut être revue à tout moment.", vous: false },
      ],
      phrase: "L’agent prépare. Vous choisissez *ce qu’il peut faire seul*.",
    },
  },

  /* UN EXEMPLE : Nexus, notre outil interne. */
  exemple: {
    titre: "L’IA analyse, *une personne valide*.",
    categorie: "Notre outil interne · Prospection B2B",
    nom: "Nexus, notre prospection *propulsée par l’IA*.",
    texte:
      "L’IA repère et qualifie les entreprises, puis prépare un premier message. La décision de contacter une entreprise et chaque envoi restent validés par une personne.",
    points: ["Veille et qualification par l’IA", "Premier message préparé, relu avant envoi", "En production chez Synode"],
    etude: "Voir l’étude de cas",
    coory: "L’assistant IA de Coory",
    image: { src: "/images/realisations/apercu-nexus.png", largeur: 1736, hauteur: 980, alt: "Nexus sur ordinateur et téléphone" },
  },

  /* COMMENT DÉMARRE UN PROJET IA : cinq étapes, puis une phrase. */
  demarrage: {
    titre: "Comment démarre *un projet IA*.",
    texte: "On commence petit, sur un cas précis, et on mesure le résultat avant d’aller plus loin.",
    etapes: [
      {
        titre: "Cadrage",
        texte: "On analyse vos processus et vos données pour repérer les tâches où l’IA apportera vraiment quelque chose.",
        etiquette: "Gratuit",
      },
      {
        titre: "Devis signé",
        texte:
          "Le prix du projet et celui de la maintenance, avec les frais d’usage de l’IA chiffrés à part. Rien ne démarre avant votre signature.",
        etiquette: null,
      },
      {
        titre: "Prototype",
        texte: "Un premier agent sur un cas précis, pour mesurer sa fiabilité avant d’aller plus loin.",
        etiquette: null,
      },
      {
        titre: "Intégration",
        texte: "On le connecte à vos outils, avec les accès, les règles de validation et les alertes.",
        etiquette: null,
      },
      { titre: "Suivi", texte: "On mesure la qualité des résultats dans le temps et on améliore l’agent.", etiquette: null },
    ],
    note: "Vos données sont dispersées dans des fichiers, des e-mails et plusieurs outils\u00a0? C’est souvent la vraie première étape, et on s’en occupe aussi.",
  },

  /* CE QU'ON NE FERA PAS. */
  refus: {
    titre: "Ce qu’on *ne fera pas*.",
    texte: "C’est aussi pour ça que chaque projet commence par un cadrage écrit.",
    items: [
      "Brancher une IA sur toutes vos données sans limiter ses accès.",
      "Vous promettre qu’elle ne se trompe jamais.",
      "Ajouter de l’IA là où une simple règle suffit.",
    ],
  },

  faq: [
    {
      q: "Faut-il des données parfaitement rangées pour commencer\u00a0?",
      a: "Non. Le cadrage montre ce qui est utilisable tel quel et ce qu’il faut d’abord organiser. Souvent, c’est par là qu’on commence.",
    },
    {
      q: "Nos données servent-elles à entraîner l’IA\u00a0?",
      a: "Non. On utilise des offres professionnelles dont les conditions excluent l’entraînement sur vos données, et on vous le confirme par écrit dans le cadrage.",
    },
    {
      q: "Quels modèles d’IA utilisez-vous\u00a0?",
      a: "On choisit le modèle selon la tâche, la langue et vos contraintes de confidentialité, et on peut en changer si un meilleur apparaît.",
    },
    {
      q: "Combien coûte l’IA au quotidien\u00a0?",
      a: "Les frais d’usage de l’IA sont séparés du développement dans le devis. Le devis donne une estimation de ce que coûte chaque mois de fonctionnement.",
    },
  ],

  appelFinal: {
    titre: "Que voulez-vous *automatiser*\u00a0?",
    texte:
      "Des devis, des relances, des réponses, des documents à trier\u00a0: décrivez la tâche en une phrase, on vous dit en 30\u00a0minutes si l’IA peut vraiment aider.",
  },
} as const;
