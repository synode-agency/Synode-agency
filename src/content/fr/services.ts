import { ROUTES } from "@/lib/routes";

/**
 * LA PAGE SERVICES DE LA REFONTE V2 (18/12/2026, maquette v6.12b validée
 * par Antonino, « Services C »). Dans l'ordre : le héros bleu nuit ; ce
 * qu'on nous demande souvent et notre approche ; les quatre services, photo
 * et texte en alternance ; inclus dans chaque projet ; comment nous
 * chiffrons (bleu nuit) ; la FAQ ; l'appel final.
 * La tarification et la sécurité ne sont écrites qu'ici sur tout le site
 * (règle 5 du brief) ; la sécurité est dans la FAQ (« Que deviennent nos
 * données ? »). Pas de prix publiés (décision D1 du 23/11/2026).
 * Dans les titres : `*mot*` en couleur, `\n` un retour à la ligne, `~` le
 * début de la partie grise (voir `riche`).
 */
export const services = {
  metaTitle: "Services · Logiciels, IA, intégrations, sites web · Synode Agency",
  metaDescription:
    "Logiciels sur mesure, IA et automatisation, intégrations, sites web et applications mobiles : quatre services, des indépendants aux grandes entreprises.",

  /* LE HÉROS. « Quatre services » plutôt que « Quatre façons » pour le
     référencement (27/11/2026, demande d'Antonino). Le premier bouton est
     commun (`site.rendezVous`). */
  heros: {
    etiquette: "Nos services",
    titre: "Quatre services pour faire *avancer* votre activité.",
    texte:
      "Pour les entreprises comme pour les indépendants\u00a0: on construit ce qui manque, on relie ce qui existe et on ajoute de l’IA quand elle apporte vraiment quelque chose.",
    realisations: "Voir les réalisations",
  },

  /* NOTRE APPROCHE, centrée, juste sous le héros. */
  approche: {
    titre: "Entreprise ou indépendant, ~chacun a\nses outils, ses données et *ses règles*.",
    texte:
      "On ne vend pas de solution toute faite\u00a0: on développe des logiciels sur mesure, on connecte ce qui existe déjà et on ajoute de l’intelligence artificielle seulement quand elle apporte quelque chose.",
  },

  /* LES QUATRE SERVICES, photo et texte en alternance. `key` : l'ancre
     (`serviceAnchor`) et la page du service ; `nom` : le nom sur la photo ;
     `titre` : le titre du bloc ; `ideal` : la suite de « Idéal si » ;
     `exemple` : le lien vers une réalisation, s'il y en a une ; `focus` :
     le point de la photo gardé au cadrage.
     ⚠ Le logiciel n'est pas seulement « métier » (demande d'Antonino) :
     logiciel de bureau, application web, outil interne, portail, SaaS
     ouvert à tout un marché. L'IA parle d'abord d'AUTOMATISATION, en mots
     simples (« agents IA » partout, choix d'Antonino du 07/12/2026). Et
     rien de ce qu'on ne garantit pas (pas de « bien référencé » : le
     référencement est un travail à part). `texte` sert aussi au menu
     « Services » de la barre (`common.ts`). */
  idealSi: "Idéal si",
  decouvrir: "Découvrir ce service",
  items: [
    {
      key: "software",
      nom: "Développement logiciel",
      titre: "Des logiciels pensés pour *ceux qui les utilisent*.",
      texte:
        "Pour votre équipe, vos clients ou tout un marché\u00a0: logiciel de bureau, application web ou plateforme SaaS, on développe le logiciel que vous imaginez, solide et sécurisé.",
      livrables: [
        "Logiciels de bureau, applications web, plateformes SaaS",
        "Outils internes, portails clients, MVP",
        "Comptes, droits par rôle, sauvegardes, historique",
      ],
      ideal: "vous gérez votre activité dans des tableurs, ou avec un outil qui ne suit plus.",
      exemple: { label: "Exemple\u00a0: Coory", route: `${ROUTES.work}/coory` },
      image: "/images/services/hero-logiciel-blocs-ordinateur.webp",
      alt: "Des mains assemblent des blocs de béton, dans la pénombre bleue",
      focus: "86% 50%",
    },
    {
      key: "ai",
      nom: "IA & automatisation",
      titre: "L’IA au travail sur *vos vrais dossiers*.",
      texte:
        "On automatise les tâches répétitives et on met l’IA au travail sur vos outils et vos documents\u00a0: du temps gagné, avec un contrôle humain au niveau que vous choisissez.",
      livrables: [
        "Tâches répétitives automatisées\u00a0: relances, devis, saisies",
        "Agents IA qui trient, rédigent, répondent et agissent dans vos outils",
        "Accès limités, validation humaine, tests sur vos cas réels",
      ],
      ideal: "votre équipe passe des heures sur des tâches répétitives ou des recherches.",
      exemple: { label: "Exemple\u00a0: Nexus", route: `${ROUTES.work}/nexus` },
      image: "/images/services/hero-ia-lumiere-ordinateur.webp",
      alt: "Une silhouette traversée par un voile de lumière bleue",
      focus: "78% 40%",
    },
    {
      key: "connect",
      nom: "Intégration &\nsystèmes connectés",
      titre: "Des outils qui *se parlent enfin*.",
      texte:
        "CRM, comptabilité, boutique, agenda\u00a0: on relie vos outils pour que vos données soient justes partout, sans ressaisie. Et votre facturation passe à Peppol.",
      livrables: [
        "Connexions API, CRM, ERP, facturation",
        "Doublons et erreurs gérés, alerte si un flux bloque",
        "Chaque flux documenté",
      ],
      ideal: "vous ressaisissez les mêmes informations d’un outil à l’autre.",
      exemple: null,
      image: "/images/services/hero-integration-fibres-ordinateur.webp",
      alt: "Des tubes de verre qui se croisent et se rejoignent, sur fond bleu nuit",
      focus: "82% 50%",
    },
    {
      key: "web",
      nom: "Sites web &\napplications mobiles",
      titre: "Une présence en ligne *à votre image*.",
      texte: "Des sites et des applications iPhone et Android rapides, soignés et reliés à vos outils.",
      livrables: [
        "Sites vitrines, boutiques en ligne, réservation et paiement en ligne",
        "Espaces clients et espace d’administration",
        "Applications iPhone et Android, publiées sur les stores",
        "Performance, accessibilité, RGPD",
      ],
      ideal: "votre site ne reflète plus votre activité, ou vous n’en avez pas encore.",
      exemple: { label: "Nos sites clients", route: ROUTES.work },
      image: "/images/services/hero-web-vitre-ordinateur.webp",
      alt: "Un doigt effleure une vitre éclairée de bleu",
      focus: "80% 55%",
    },
  ] as const,

  /* INCLUS DANS CHAQUE PROJET : valable pour LES QUATRE SERVICES, site web
     compris (27/11/2026, demande d'Antonino). Quatre cartes, puis la
     phrase sur l'abonnement. */
  inclus: {
    etiquette: "Inclus",
    titre: "Inclus dans *chaque projet*.",
    texte: "On ne s’arrête pas à la livraison\u00a0: vous repartez avec un projet en service, compris et documenté.",
    items: [
      {
        titre: "Installation",
        texte: "Site mis en ligne, application publiée, logiciel ou agent IA mis en service, avec vos données.",
        image: "/images/services/inclus-installation.webp",
        alt: "Des tubes de verre reliés par une pièce de métal",
      },
      {
        titre: "Formation",
        texte: "Votre équipe apprend à s’en servir, sur vos propres cas, pour que chacun soit autonome.",
        image: "/images/services/inclus-formation.webp",
        alt: "Une main touche une suite de panneaux de verre",
      },
      {
        titre: "Documentation",
        texte: "Un guide clair de ce qui a été livré\u00a0: accès, réglages, procédures.",
        image: "/images/services/inclus-documentation.webp",
        alt: "Des lames de métal parcourues d’un fil de lumière",
      },
      {
        titre: "Accompagnement",
        texte: "Après le lancement, on reste disponibles pendant la prise en main prévue au devis.",
        image: "/images/services/inclus-accompagnement.webp",
        alt: "Deux mains entourent un ruban de lumière",
      },
    ],
    abonnement:
      "Ensuite, la maintenance (mises à jour de sécurité, corrections, suivi) passe par un *abonnement mensuel*, chiffré dès le devis. Les services des fournisseurs (hébergement, IA) sont des abonnements à part, et chaque nouvelle fonctionnalité fait l’objet d’un nouveau devis.",
  },

  /* COMMENT NOUS CHIFFRONS VOTRE PROJET, en trois étapes. Le cadrage est
     GRATUIT (règle du 07/12/2026) ; le devis donne le prix du projet et
     celui de la maintenance, les fournisseurs à part. */
  tarifs: {
    etiquette: "Tarifs",
    titre: "Comment nous chiffrons *votre projet*.",
    texte: "Pas de prix au hasard\u00a0: chaque projet est chiffré sur mesure, par écrit, avant de commencer.",
    etapes: [
      {
        titre: "Un premier appel *gratuit*.",
        texte: "30\u00a0minutes pour comprendre votre activité et ce que vous aimeriez améliorer.",
      },
      {
        titre: "Un cadrage *écrit*.",
        texte: "Gratuit lui aussi\u00a0: ce qu’on vous propose, comment, pourquoi, et le prix calculé en détail.",
      },
      {
        titre: "Un devis *signé*.",
        texte:
          "Le prix du projet et celui de sa maintenance. Les abonnements des fournisseurs sont annoncés à part. Rien ne démarre avant votre signature.",
      },
    ],
  },

  faq: {
    titre: "Questions *fréquentes*.",
    texte: "Une autre question\u00a0? Posez-la pendant l’appel, ou écrivez-nous.",
    ecrire: "Nous écrire",
    items: [
      {
        q: "Combien de temps dure un projet\u00a0?",
        /* Sans délai inventé. [À COMPLÉTER] une fourchette réaliste quand
           Synode en aura une. */
        a: "La durée dépend du périmètre, du nombre d’outils à relier, de la disponibilité des données et des tests nécessaires. Le calendrier est fixé par écrit avant le démarrage.",
      },
      {
        q: "Qui paie les frais d’IA et d’hébergement\u00a0?",
        a: "Vous. Ce sont des abonnements à part, au mois ou à l’année selon le fournisseur, annoncés dans le devis. On les gère pour vous, ou vous souscrivez directement auprès des fournisseurs.",
      },
      {
        q: "Que deviennent nos données\u00a0?",
        a: "Chaque outil n’accède qu’aux données nécessaires, chaque action est enregistrée, et vous choisissez quelles actions demandent votre accord. Vos données restent les vôtres, hébergées en Europe quand c’est requis.",
      },
      {
        q: "Et si l’IA se trompe\u00a0?",
        a: "Vous choisissez le niveau de contrôle\u00a0: valider chaque action, seulement les actions sensibles, ou laisser l’IA gérer dans les limites que vous fixez.",
      },
      {
        q: "La solution peut-elle évoluer\u00a0?",
        a: "Oui. Chaque nouvelle fonctionnalité fait l’objet d’un nouveau devis, validé par écrit avant d’être développée.",
      },
    ],
  },

  /* « NOS AUTRES SERVICES », en bas de chaque page de service : les trois
     autres, leur nom et une ligne. */
  autres: {
    titre: "Nos autres *services*.",
    items: [
      { key: "software", nom: "Développement logiciel", ligne: "Logiciels de bureau, web et SaaS" },
      { key: "ai", nom: "IA & automatisation", ligne: "Agents IA, automatisations" },
      { key: "connect", nom: "Intégration & systèmes connectés", ligne: "CRM, comptabilité, facturation, API" },
      { key: "web", nom: "Sites web & applications mobiles", ligne: "Sites, iPhone et Android" },
    ],
  },

  /* L'APPEL FINAL : la question et la phrase propres à cette page ; les
     boutons et la note sont communs (`AppelFinal`). */
  appelFinal: {
    titre: "Par quel service *commencer*\u00a0?",
    texte:
      "Un logiciel, de l’IA, des outils à relier, un site ou une application\u00a0: décrivez votre projet en une phrase, on vous aide à choisir pendant un appel de 30\u00a0minutes.",
  },

  /* LES QUATRE SERVICES : le titre et le texte de leur dossier, et leurs
     points, qui se dévoilent aussi au survol des cartes de l'accueil. Leur
     nom et leur précision sont dans `common.ts`. */
  fiches: {
    software: {
      titre: "Des logiciels pensés pour ceux qui les utilisent.",
      texte:
        "Pour votre équipe, vos clients ou tout un marché\u00a0: logiciel de bureau, application web ou plateforme SaaS, on développe le logiciel que vous imaginez, solide et sécurisé.",
      points: [
        "Logiciels de bureau, applications web, plateformes SaaS",
        "Outils internes, portails clients, MVP",
        "Comptes, droits par rôle, sauvegardes, historique",
      ],
    },
    ai: {
      titre: "L’IA au travail sur vos vrais dossiers.",
      texte:
        "On automatise les tâches répétitives et on met l’IA au travail sur vos outils et vos documents\u00a0: du temps gagné, avec un contrôle humain au niveau que vous choisissez.",
      points: [
        "Tâches répétitives automatisées\u00a0: relances, devis, saisies",
        "Agents IA qui trient, rédigent, répondent et agissent dans vos outils",
        "Accès limités, validation humaine au niveau que vous choisissez, tests sur vos cas réels",
      ],
    },
    connect: {
      titre: "Des outils qui se parlent enfin.",
      texte: "CRM, comptabilité, boutique, agenda\u00a0: on relie vos outils pour que vos données soient justes partout, sans ressaisie.",
      points: ["Connexions API, CRM, ERP, facturation", "Doublons et erreurs gérés, alerte si un flux bloque", "Chaque flux documenté"],
    },
    web: {
      titre: "Une présence en ligne à votre image.",
      texte: "Des sites et des applications iPhone et Android rapides, soignés et reliés à vos outils.",
      points: [
        "Sites vitrines, boutiques en ligne, réservation et paiement en ligne",
        "Espaces clients et espace d’administration",
        "Applications iPhone et Android, publiées sur les stores",
        "Performance, accessibilité, RGPD",
      ],
    },
  },
} as const;
