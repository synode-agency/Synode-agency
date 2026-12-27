/**
 * LA PAGE SERVICES. Dans l'ordre : le héros et ses quatre liens, notre
 * approche, les quatre services en dossiers, ce qui est inclus dans chaque
 * projet, le chiffrage, les témoignages, l'appel final et les questions.
 *
 * Règles de fond : pas de prix publiés ; le premier appel et le cadrage
 * sont gratuits ; la maintenance est annoncée à part et comprend
 * l'hébergement ; les abonnements des autres fournisseurs (IA) s'ajoutent.
 */
export const services = {
  metaTitle: "Services · Logiciels, IA, intégrations, sites web · Synode Agency",
  metaDescription: "Logiciels sur mesure, IA et automatisation, intégrations, sites web et applications mobiles : quatre services, des indépendants aux grandes entreprises.",

  heros: {
    titre: "Quatre services pour *faire avancer* votre activité.",
    texte:
      "Pour les entreprises comme pour les indépendants\u00a0: on construit ce qui manque, on relie ce qui existe et on ajoute de l’IA quand elle apporte vraiment quelque chose.",
  },

  approche: {
    nom: "Notre approche",
    titre: "Entreprise ou indépendant, chacun a ses outils, ses données et _ses règles_.",
    texte:
      "On ne vend pas de solution toute faite\u00a0: on développe des logiciels sur mesure, on connecte ce qui existe déjà et on ajoute de l’intelligence artificielle seulement quand elle apporte quelque chose.",
  },

  liste: {
    nom: "Nos services",
    titre: "Quatre services pour développer, automatiser, connecter et *se lancer*.",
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
        "Performance, accessibilité,\u00a0RGPD",
      ],
    },
  },

  /* `detail` : l'explication qui couvre la carte au survol ou au toucher ;
     `voir` : le nom de son bouton, pour les lecteurs d'écran. */
  inclus: {
    nom: "Inclus",
    titre: "Inclus dans _chaque projet_.",
    texte: "Logiciel, IA, intégration, site ou application\u00a0: on ne s’arrête pas à la livraison. Vous repartez avec un projet en service, compris et documenté.",
    voir: "Voir l’explication",
    installation: {
      titre: "Installation",
      texte: "Site mis en ligne, application publiée, logiciel ou agent IA mis en service, avec vos données.",
      detail:
        "On s’occupe de la mise en place\u00a0: hébergement et nom de domaine, publication sur l’App Store et Google Play, mise en service sur vos serveurs ou dans le cloud. L’hébergement est compris dans la maintenance, les autres abonnements sont annoncés dans le devis.",
    },
    formation: {
      titre: "Formation",
      texte: "Selon le projet, votre équipe apprend à s’en servir\u00a0: application, logiciel ou agent IA.",
      detail:
        "On montre à votre équipe comment s’en servir au quotidien\u00a0: modifier les contenus du site, utiliser l’application, le logiciel ou l’agent IA. Sur vos propres cas, pour que chacun soit autonome.",
    },
    documentation: {
      titre: "Documentation",
      texte: "Un guide clair de ce qui a été livré\u00a0: accès, réglages, procédures.",
      detail:
        "Vous recevez un guide clair\u00a0: accès, réglages, procédures et, pour une intégration, ce qui circule entre vos outils. Votre équipe, ou un autre prestataire, peut tout reprendre.",
    },
    accompagnement: {
      titre: "Accompagnement",
      texte: "Après le lancement, on reste disponibles pendant la prise en main prévue au devis.",
      detail: "Après le lancement, on répond à vos questions, on corrige ce qui doit l’être et on ajuste les réglages, pendant toute la prise en main prévue au devis.",
    },
    suite:
      "Après la livraison, la maintenance (hébergement, mises à jour de sécurité, corrections, suivi) passe par un abonnement mensuel, chiffré dès le devis. Les services des autres fournisseurs, comme l’IA, sont des abonnements à part, et chaque nouvelle fonctionnalité fait l’objet d’un nouveau\u00a0devis.",
  },

  chiffrage: {
    nom: "Le chiffrage",
    titre: "Comment nous chiffrons votre projet, chaque étape, *sans surprise*.",
    etapes: [
      { titre: "Un premier appel gratuit.", texte: "30 minutes pour comprendre votre activité et ce que vous aimeriez améliorer." },
      { titre: "Un cadrage écrit.", texte: "Gratuit lui aussi\u00a0: ce qu’on vous propose, comment, pourquoi, et le prix calculé en détail." },
      { titre: "Un devis détaillé.", texte: "Le prix du projet et celui de sa maintenance, hébergement compris. Les abonnements des autres fournisseurs sont annoncés à part, dès le départ." },
    ],
  },

  appel: {
    titre: "Par quel service *commencer*\u00a0?",
    texte:
      "Un logiciel, de l’IA, des outils à relier, un site ou une application\u00a0: décrivez votre projet en une phrase, on vous aide à choisir pendant un appel de 30 minutes.",
  },

  questions: [
    {
      question: "Combien de temps dure un projet\u00a0?",
      reponse:
        "La durée dépend du périmètre, du nombre d’outils à relier, de la disponibilité des données et des tests nécessaires. Le calendrier est fixé par écrit avant le démarrage.",
    },
    {
      question: "Qui paie les frais d’IA et d’hébergement\u00a0?",
      reponse:
        "L’hébergement est compris dans votre abonnement de maintenance. Les frais d’IA sont un abonnement à part, au mois ou à l’année selon le fournisseur, annoncé dans le devis. On le gère pour vous, ou vous souscrivez directement auprès du fournisseur.",
    },
    {
      question: "Que deviennent nos données\u00a0?",
      reponse:
        "Chaque outil n’accède qu’aux données nécessaires, chaque action est enregistrée, et vous choisissez quelles actions demandent votre accord. Vos données restent les vôtres, hébergées en Europe quand c’est requis.",
    },
    {
      question: "Et si l’IA se trompe\u00a0?",
      reponse:
        "Vous choisissez le niveau de contrôle\u00a0: valider chaque action, seulement les actions sensibles, ou laisser l’IA gérer dans les limites que vous fixez.",
    },
    { question: "La solution peut-elle évoluer\u00a0?", reponse: "Oui. Chaque nouvelle fonctionnalité fait l’objet d’un nouveau devis, validé par écrit avant d’être développée." },
  ],
} as const;
