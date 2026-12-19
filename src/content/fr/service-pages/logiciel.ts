/**
 * LA PAGE « DÉVELOPPEMENT LOGICIEL » DE LA REFONTE V2 (18/12/2026,
 * maquette v6.12b validée par Antonino). Dans l'ordre : le héros ; sept
 * façons de travailler mieux (les offres) ; un exemple en service, Coory
 * (bleu nuit) ; le sur mesure seulement s'il le faut ; ce qui est compris
 * (bleu nuit) ; le déroulement d'un projet ; la FAQ ; nos autres services ;
 * l'appel final. Le titre et le texte de la FAQ, la liste des autres
 * services sont communs (`services.ts`).
 * Dans les titres : `*mot*` en couleur, `\n` un retour à la ligne.
 * `icone` : le nom d'un pictogramme de `components/services/icones.tsx`.
 */
export const logiciel = {
  key: "software",
  metaTitle: "Développement de logiciels à Bruxelles · Synode Agency",
  metaDescription:
    "Outil interne, portail client ou plateforme SaaS : Synode développe le logiciel que vous imaginez, solide, sécurisé et fait pour durer. Appel gratuit de 30 min.",

  /* LE HÉROS : la photo du service en fond. Le premier bouton est commun
     (`site.rendezVous`), le second descend jusqu'à l'exemple. */
  heros: {
    etiquette: "Développement logiciel",
    titre: "Des logiciels pensés\npour *ceux qui les utilisent*.",
    texte:
      "Pour votre équipe, vos clients ou tout un marché\u00a0: outil interne, portail ou plateforme SaaS, on développe le logiciel que vous imaginez, solide, sécurisé et fait pour durer.",
    exemple: "Voir un exemple",
    image: "/images/services/hero-logiciel-blocs-ordinateur.webp",
    alt: "Des mains assemblent des blocs de béton, dans la pénombre bleue",
    focus: "70% 55%",
  },

  /* CE QU'ON CONSTRUIT : sept offres. `forme` : « grande » (deux colonnes,
     titre plus grand) ou « normale ». La dernière, la reprise d'un
     logiciel, a son bouton. */
  offres: {
    etiquette: "Ce qu’on construit",
    titre: "Sept façons de *travailler mieux*.",
    texte:
      "Du premier MVP à la plateforme vendue sur abonnement, chaque logiciel est construit autour de votre façon de travailler.",
    pour: "Pour",
    items: [
      {
        icone: "fenetre",
        forme: "grande",
        titre: "Applications web métier",
        texte:
          "Le logiciel qui remplace vos fichiers Excel, vos e-mails et vos outils bricolés, construit autour de votre façon de travailler.",
        pour: "les entreprises et les indépendants",
      },
      {
        icone: "couches",
        forme: "normale",
        titre: "Plateformes SaaS",
        texte:
          "Un logiciel que vous vendez sur abonnement à vos propres clients\u00a0: comptes, paiements, espaces séparés par client et administration.",
        pour: "les porteurs de projet et les entreprises qui lancent un produit",
      },
      {
        icone: "grille",
        forme: "normale",
        titre: "Outils internes et back-office",
        texte:
          "Planning, interventions, stocks, devis, facturation\u00a0: un seul outil pour votre équipe, avec les bons accès pour chacun.",
        pour: "les équipes de quelques personnes à plusieurs centaines",
      },
      {
        icone: "portail",
        forme: "normale",
        titre: "Portails clients",
        texte: "Un espace en ligne où vos clients suivent leurs dossiers, déposent leurs documents et retrouvent leurs factures.",
        pour: "les entreprises de services et les indépendants",
      },
      {
        icone: "ecran",
        forme: "normale",
        titre: "Logiciels de bureau",
        texte:
          "Un logiciel installé sur les ordinateurs de votre équipe, qui fonctionne même sans connexion et se relie à vos autres outils.",
        pour: "les entreprises qui travaillent sur ordinateur au quotidien",
      },
      {
        icone: "drapeau",
        forme: "normale",
        titre: "MVP",
        texte: "Une première version solide de votre idée, testée par de vrais utilisateurs et pensée pour grandir ensuite.",
        pour: "les porteurs de projet et les startups",
      },
    ],
    reprise: {
      icone: "reprise",
      titre: "Reprise d’un logiciel existant",
      texte:
        "Votre outil a été développé par quelqu’un qui n’est plus là\u00a0: on le reprend, on le stabilise et on le fait évoluer, sans tout recommencer.",
      bouton: "En parler",
    },
  },

  /* UN EXEMPLE EN SERVICE : Coory, sur bleu nuit, avec un lien vers son
     étude de cas et un vers celle de Nexus. `id` : l'ancre du bouton du
     héros. */
  exemple: {
    id: "exemple",
    titre: "Un logiciel en service, *utilisé chaque jour*.",
    categorie: "GLB Coaching · Plateforme coach",
    nom: "Coory, tout le métier de coach *dans un seul outil*.",
    texte:
      "La plateforme que nous développons pour GLB Coaching\u00a0: sportifs, programmes, agenda et paiements au même endroit, avec un assistant IA dont le coach valide chaque action.",
    points: ["Espace coach sur ordinateur et téléphone", "Programmes exportés en PDF", "En bêta, utilisé chaque jour par le coach"],
    etude: "Voir l’étude de cas",
    nexus: "Nexus, notre outil interne",
    image: { src: "/images/realisations/apercu-coory.png", largeur: 1708, hauteur: 1110, alt: "Coory sur ordinateur et téléphone", fond: "#eef2f8" },
  },

  /* LE SUR MESURE, SEULEMENT S'IL LE FAUT : notre conseil selon le
     besoin. */
  conseil: {
    titre: "Le sur mesure, *seulement s’il le faut*.",
    texte:
      "Un logiciel sur mesure est un investissement. Selon votre besoin, un outil du marché ou une intégration suffit parfois. On vous le dit dès le premier appel.",
    items: [
      { besoin: "Facturation, agenda, e-mailing", reponse: "Un outil du marché" },
      { besoin: "Des outils qui ne se parlent pas", reponse: "Une intégration" },
      { besoin: "Une méthode de travail qui vous est propre", reponse: "Un logiciel sur mesure" },
      { besoin: "Un produit à vendre sur abonnement", reponse: "Une plateforme SaaS" },
    ],
  },

  /* CE QUI EST COMPRIS DANS CHAQUE LOGICIEL, sur bleu nuit, puis la
     propriété du code. */
  compris: {
    titre: "Ce qui est compris *dans chaque logiciel*.",
    items: [
      {
        icone: "cle",
        titre: "Des accès adaptés à chacun",
        texte:
          "Un employé, un responsable et un client ne voient pas les mêmes informations. Vous décidez qui peut consulter, modifier ou supprimer quoi.",
      },
      { icone: "base", titre: "Des sauvegardes automatiques", texte: "Vos données sont copiées chaque jour. En cas de problème, elles peuvent être restaurées." },
      {
        icone: "historique",
        titre: "Un historique des modifications",
        texte: "Vous savez qui a changé quoi, et quand. Une erreur se retrouve et se corrige facilement.",
      },
      { icone: "cadenas", titre: "Une connexion sécurisée", texte: "Mots de passe protégés, double authentification si besoin et échanges chiffrés." },
      { icone: "bouclier", titre: "Des tests avant chaque mise à jour", texte: "On vérifie qu’une nouvelle version ne casse pas ce qui fonctionnait déjà." },
      { icone: "code", titre: "Un code clair et documenté", texte: "Un autre développeur peut reprendre votre logiciel sans tout réapprendre." },
    ],
    propriete:
      "Une fois le projet payé, le code vous *appartient*. Si un jour vous changez de prestataire, vous repartez avec tout\u00a0: le code, les données et la documentation.",
  },

  /* COMMENT SE DÉROULE UN PROJET LOGICIEL : six étapes numérotées ; le
     cadrage porte l'étiquette « Gratuit » (règle du 07/12/2026). */
  deroule: {
    titre: "Comment se déroule *un projet logiciel*.",
    texte: "Vous savez à chaque moment où en est votre logiciel, et rien n’est développé sans votre accord.",
    etapes: [
      {
        titre: "Cadrage",
        texte:
          "Gratuit\u00a0: on comprend votre activité et on écrit ce que le logiciel doit faire, le délai et le prix, calcul à l’appui.",
        etiquette: "Gratuit",
      },
      {
        titre: "Devis signé",
        texte: "Le prix du projet et celui de la maintenance. Rien ne démarre avant votre signature.",
        etiquette: null,
      },
      { titre: "Maquettes", texte: "Vous voyez les écrans avant le développement et vous les validez avec votre équipe.", etiquette: null },
      {
        titre: "Développement",
        texte: "On avance par étapes et vous testez chaque partie au fur et à mesure, sur vos vrais cas.",
        etiquette: null,
      },
      {
        titre: "Mise en ligne",
        texte: "On installe le logiciel, on importe vos données et on forme les personnes qui vont l’utiliser.",
        etiquette: null,
      },
      { titre: "Évolutions", texte: "Maintenance et mises à jour par abonnement, nouvelles fonctionnalités sur devis.", etiquette: null },
    ],
  },

  faq: [
    {
      q: "Le code nous appartient-il\u00a0?",
      a: "Oui, une fois le projet payé. Le code, les données et la documentation vous appartiennent. Vous pouvez changer de prestataire sans repartir de zéro.",
    },
    {
      q: "Combien coûte un logiciel sur mesure\u00a0?",
      a: "Cela dépend du périmètre. Le cadrage écrit, gratuit, détaille ce qu’on construit, le délai et le prix, calcul à l’appui. Le devis signé fixe ensuite le prix, avant le moindre développement.",
    },
    {
      q: "Peut-on commencer petit\u00a0?",
      a: "Oui. On peut démarrer par une première version limitée à l’essentiel, puis ajouter des fonctionnalités une fois l’outil adopté.",
    },
    {
      q: "Pouvez-vous reprendre un logiciel développé par quelqu’un d’autre\u00a0?",
      a: "Oui. On analyse d’abord le code existant et on vous dit honnêtement s’il vaut mieux le faire évoluer ou repartir sur de bonnes bases.",
    },
    {
      q: "Existe-t-il des aides pour financer un logiciel\u00a0?",
      a: "Selon votre région et votre projet, des aides publiques à la digitalisation peuvent couvrir une partie du coût. On vous indique lesquelles vérifier pendant le cadrage.",
    },
    {
      q: "Que se passe-t-il après la livraison\u00a0?",
      a: "La maintenance et les mises à jour de sécurité passent par un abonnement mensuel, chiffré dès le devis. Chaque nouvelle fonctionnalité fait l’objet d’un nouveau devis.",
    },
  ],

  appelFinal: {
    titre: "Quel logiciel aimeriez-vous *construire*\u00a0?",
    texte:
      "Un outil pour votre équipe, un portail pour vos clients ou une plateforme à vendre\u00a0: décrivez-le en une phrase, on vous dit en 30\u00a0minutes par où commencer.",
  },
} as const;
