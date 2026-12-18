/**
 * L'ACCUEIL DE LA REFONTE V2 (16/12/2026, maquette v6.12b validée par
 * Antonino, « Accueil C ») : le héros et sa vitrine, les logos des
 * clients, notre approche, les quatre services, deux réalisations, la
 * méthode en cinq étapes, les témoignages et l'appel final.
 *
 * Dans les titres et les textes : `*mot*` est un mot en couleur
 * (Instrument Serif italique bleu) ; après `\n`, la suite du titre passe à
 * la ligne, en gris (la « seconde voix » de la maquette).
 */
export const home = {
  /* Titre et description pour Google (brief, section 10, avec les
     décisions du 24/11/2026 : « agence de développement logiciel & IA »,
     et pour toutes les tailles d'entreprise). */
  metaTitle: "Synode Agency · Agence de développement logiciel & IA à Bruxelles",
  metaDescription: "Logiciels sur mesure, agents IA, intégrations et sites web à Bruxelles, des indépendants aux grandes entreprises. Appel gratuit de 30 min.",

  /* LE HÉROS : le surtitre est le H1 (audit SEO du 04/12/2026 : il dit le
     métier et la ville) ; le titre en dessous est le slogan. Deux boutons :
     « Prendre rendez-vous » (`site.rendezVous`) et les réalisations. */
  heros: {
    surtitre: "Agence de développement logiciel & IA à Bruxelles",
    titre: "On construit votre *écosystème* numérique.\nConnecté, automatisé, *intelligent*.",
    texte:
      "Logiciels sur mesure, agents IA, intégrations, sites web et applications mobiles\u00a0: on conçoit vos outils et on les relie entre eux, des indépendants aux grandes entreprises.",
    realisations: "Voir les réalisations",
    note: "Appel de 30\u00a0min et cadrage écrit gratuits, sans engagement.",
    /* LA VITRINE : cinq fenêtres de nos projets sur un plateau incliné.
       Nexus et Coory changent d'écran tout seuls (onglets, cliquables) ;
       les trois sites défilent dans leur fenêtre. `label` : le nom de
       l'onglet ou de la fenêtre pour les lecteurs d'écran. */
    vitrine: {
      legende: "Écrans de nos projets\u00a0: changez d’écran ou faites défiler les sites. Nexus montre des données d’exemple.",
      applications: [
        {
          nom: "Nexus",
          ecrans: [
            {
              onglet: "Leads",
              label: "Nexus, écran des leads",
              image: { src: "/images/realisations/nexus-desk-leads.png", largeur: 2000, hauteur: 1036 },
              alt: "Nexus, le tableau des entreprises repérées et qualifiées",
            },
            {
              onglet: "Appels",
              label: "Nexus, écran des appels",
              image: { src: "/images/realisations/nexus-desk-appels.png", largeur: 2000, hauteur: 1031 },
              alt: "Nexus, la liste des appels à passer",
            },
          ],
        },
        {
          nom: "Coory",
          ecrans: [
            {
              onglet: "Tableau de bord",
              label: "Coory, tableau de bord",
              image: { src: "/images/realisations/coory-dashboard.png", largeur: 2000, hauteur: 1038 },
              alt: "Coory, le tableau de bord du coach",
            },
            {
              onglet: "Programme",
              label: "Coory, programme",
              image: { src: "/images/realisations/coory-programme.png", largeur: 2000, hauteur: 1039 },
              alt: "Coory, un programme d’entraînement",
            },
            {
              onglet: "Assistant IA",
              label: "Coory, assistant IA",
              image: { src: "/images/realisations/coory-assistant.png", largeur: 2000, hauteur: 1038 },
              alt: "Coory, l’assistant IA du coach",
            },
          ],
        },
      ],
      sites: [
        {
          domaine: "groupservices.be",
          label: "Le site de Group Cleaning & Services, à faire défiler",
          image: { src: "/images/realisations/groupservices-page.webp", largeur: 760, hauteur: 3296 },
          alt: "La page d’accueil du site de Group Cleaning & Services, en entier",
        },
        {
          domaine: "behybridrunclub.com",
          label: "Le site de BEHYBRID Run Club, à faire défiler",
          image: { src: "/images/realisations/behybridrunclub-page.webp", largeur: 760, hauteur: 2644 },
          alt: "La page d’accueil du site de BEHYBRID Run Club, en entier",
        },
        {
          domaine: "batisseursdespoir.be",
          label: "Le site de Bâtisseurs d’Espoir, à faire défiler",
          image: { src: "/images/realisations/batisseursdespoir-page.webp", largeur: 760, hauteur: 2177 },
          alt: "La page d’accueil du site de Bâtisseurs d’Espoir, en entier",
        },
      ],
    },
  },

  /* LA PREUVE, au bas du héros : le bandeau défilant des logos des clients
     (24/11/2026 ; la ligne « Basés à Bruxelles… » a été retirée ; dans la
     V2, sous « Ils nous font confiance », aux 5/6 de `display`). Rien n'est inventé : un
     logo n'apparaît que s'il est dans cette liste, avec l'accord du client.
     [À COMPLÉTER] note Google ou Sortlist, citation d'un client. */
  proof: {
    logosLabel: "Ils nous font confiance",
    /* Les logos en silhouettes blanches sur fond transparent
       (`public/clients/`), affichés en gris foncé sur le bandeau blanc.
       `display` est la hauteur affichée, réglée à l'œil pour que tous
       aient le même poids visuel. */
    logos: [
      { src: "/clients/behybrid.png", alt: "BEHYBRID", width: 900, height: 90, display: 16 },
      { src: "/clients/betapro.png", alt: "BetaPro, construction et rénovation", width: 198, height: 160, display: 48 },
      { src: "/clients/baert.png", alt: "Baert", width: 434, height: 88, display: 24 },
      { src: "/clients/picarle.png", alt: "Picarle Rénovation", width: 155, height: 160, display: 48 },
      { src: "/clients/group-cleaning.png", alt: "Group Cleaning & Services", width: 133, height: 160, display: 48 },
      { src: "/clients/glb-coaching.png", alt: "GLB Coaching", width: 437, height: 160, display: 32 },
      { src: "/clients/batisseurs-espoir.png", alt: "Bâtisseurs d’Espoir ASBL", width: 460, height: 160, display: 36 },
      { src: "/clients/meta-unic.png", alt: "Meta Unic Steel Works", width: 511, height: 395, display: 44 },
    ] as readonly { src: string; alt: string; width: number; height: number; display: number }[],
    rating: "",
    quote: { text: "", author: "" },
  },

  /* NOTRE APPROCHE (piste 1 de la maquette, choisie par Antonino) : la
     phrase en titre, centrée, le texte d'Antonino du 25/11/2026 dessous
     (« logiciels » et « intelligence artificielle » en couleur), puis les
     trois photos de l'équipe. Avec leur description depuis le 04/12/2026
     (audit SEO) : ce qu'on y voit, sans dire qui est qui. */
  approche: {
    titre: "Chaque entreprise a ses *ambitions*,\nses besoins et sa manière de fonctionner.",
    texte:
      "Du développement de *logiciels* sur mesure à la création de sites web et d’applications mobiles, nous concevons des outils adaptés à votre activité, intégrons l’*intelligence artificielle* et connectons vos systèmes pour simplifier vos processus et accompagner votre croissance.",
    photos: [
      { src: "/images/approche-equipe-bureau.jpg", largeur: 1600, hauteur: 809, alt: "Antonino et Killian, les deux fondateurs de Synode, au travail côte à côte devant leurs écrans" },
      { src: "/images/approche-equipe-debout.jpg", largeur: 796, hauteur: 672, alt: "L’un des fondateurs de Synode explique à l’autre un schéma affiché à l’écran" },
      { src: "/images/approche-tableau-blanc.jpg", largeur: 798, hauteur: 608, alt: "Les deux fondateurs de Synode devant un tableau blanc où est dessinée l’architecture d’un projet" },
    ],
  },

  /* LES QUATRE SERVICES, en tuiles photo : la ligne courte, le titre, la
     phrase ; au survol, trois livrables se déplient (sur téléphone, ils
     restent visibles). `key` mène à la page du service ; `focus` : le
     point de la photo (celle du héros de la page du service) gardé au
     cadrage. */
  services: {
    etiquette: "Nos services",
    titre: "Quatre expertises,\nune seule équipe pour *tout relier*.",
    texte: "On construit ce qui manque, on relie ce qui existe et on ajoute de l’IA quand elle apporte vraiment quelque chose.",
    decouvrir: "Découvrir ce service",
    items: [
      {
        key: "software",
        ligne: "Logiciels de bureau, web et SaaS",
        titre: "Développement logiciel",
        texte: "Le logiciel que vous imaginez, pour votre équipe, vos clients ou tout un marché\u00a0: solide, sécurisé et prêt à évoluer.",
        livrables: ["Applications web métier et plateformes SaaS", "Outils internes et portails clients", "MVP pour tester une idée"],
        image: "/images/services/hero-logiciel-blocs-ordinateur.webp",
        alt: "Des mains assemblent des blocs de béton, dans la pénombre bleue",
        focus: "62% 50%",
      },
      {
        key: "ai",
        ligne: "Agents IA et automatisations",
        titre: "IA & automatisation",
        texte: "L’IA au travail sur vos vrais dossiers\u00a0: relances, devis, tri des demandes, avec une validation humaine au niveau que vous choisissez.",
        livrables: ["Agents IA dans vos outils", "Automatisations intelligentes", "Analyses, rapports et formation"],
        image: "/images/services/hero-ia-lumiere-ordinateur.webp",
        alt: "Une silhouette traversée par un voile de lumière bleue",
        focus: "70% 40%",
      },
      {
        key: "connect",
        ligne: "CRM, comptabilité, facturation, API",
        titre: "Intégration & systèmes connectés",
        texte: "Des outils qui se parlent enfin\u00a0: une information saisie une fois, juste partout, sans ressaisie ni export.",
        livrables: ["CRM, ventes et comptabilité", "Facturation électronique Peppol", "Boutique en ligne et paiements"],
        image: "/images/services/hero-integration-fibres-ordinateur.webp",
        alt: "Des tubes de verre qui se croisent et se rejoignent, sur fond bleu nuit",
        focus: "72% 50%",
      },
      {
        key: "web",
        ligne: "Sites, iPhone et Android",
        titre: "Sites web & applications mobiles",
        texte: "Des sites et des applications soignés, rapides et reliés à vos outils, pensés pour vos clients et construits pour durer.",
        livrables: ["Sites vitrines et boutiques en ligne", "Réservation et espaces clients", "Applications iPhone et Android"],
        image: "/images/services/hero-web-vitre-ordinateur.webp",
        alt: "Un doigt effleure une vitre éclairée de bleu",
        focus: "70% 50%",
      },
    ] as const,
  },

  /* DEUX RÉALISATIONS, en cartes (les études de cas), puis les sites
     faits pour les clients, en une ligne. `slug` : l'étude de cas, sous la
     page Réalisations. `ajuste` : l'aperçu tient entier dans la carte, sur
     le fond `fond`. */
  realisations: {
    etiquette: "Réalisations",
    titre: "Ce que nous avons *construit*.\nDéveloppé, intégré, mis en ligne.",
    cas: [
      {
        slug: "nexus",
        categorie: "Notre outil interne · Prospection B2B",
        titre: "Nexus, notre prospection *propulsée par l’IA*.",
        texte: "Il repère les entreprises qui correspondent à nos solutions, les classe par pertinence et prépare un premier message. Chaque envoi est relu par une personne.",
        tags: ["Logiciel sur mesure", "Agent IA", "Intégration"],
        image: { src: "/images/realisations/apercu-nexus.png", largeur: 1736, hauteur: 980 },
        alt: "Nexus sur ordinateur et téléphone",
        fond: "#0f1a30",
        ajuste: true,
      },
      {
        slug: "coory",
        categorie: "GLB Coaching · Plateforme coach",
        titre: "Coory, tout le métier de coach *dans un seul outil*.",
        texte: "Sportifs, programmes, agenda et paiements réunis, avec un assistant IA validé par le coach. L’espace coach est en bêta, utilisé chaque jour.",
        tags: ["Plateforme SaaS", "Assistant IA", "Ordinateur et téléphone"],
        image: { src: "/images/realisations/apercu-coory.png", largeur: 1708, hauteur: 1110 },
        alt: "Coory sur ordinateur et téléphone",
        fond: "#eef2f8",
        ajuste: false,
      },
    ],
    lien: "Voir l’étude de cas",
    aussi: "Et aussi des sites web pour Group Cleaning & Services, BEHYBRID, Baert Antiquités et Bâtisseurs d’Espoir.",
    toutes: "Voir toutes les réalisations",
  },

  /* NOTRE MÉTHODE : les cinq étapes, du premier appel au suivi. Chacune a
     sa garantie, en bleu, en bas. Le cadrage est GRATUIT et le devis donne
     le prix du projet et celui de la maintenance (règles du 07/12/2026). */
  methode: {
    etiquette: "Notre méthode",
    titre: "Du premier appel *au suivi*.\nRien ne démarre sans votre accord écrit.",
    etapes: [
      { titre: "Appel découverte", texte: "30 minutes en visio pour comprendre votre activité et votre besoin.", garantie: "Gratuit et sans engagement." },
      { titre: "Cadrage écrit", texte: "Ce qu’on propose, comment, pourquoi, le délai et le prix, calcul à l’appui.", garantie: "Gratuit. Tout est écrit avant de commencer." },
      { titre: "Devis signé", texte: "Le prix du projet et celui de la maintenance.", garantie: "Rien ne démarre avant votre signature." },
      { titre: "Conception et développement", texte: "Vous validez les maquettes, puis vous testez au fur et à mesure.", garantie: "Une fois le projet payé, le code vous appartient." },
      { titre: "Mise en ligne et suivi", texte: "Installation, formation, documentation, puis maintenance par abonnement.", garantie: "On reste là après la mise en ligne." },
    ],
    equipe: "Vous parlez directement aux deux fondateurs, du premier appel au suivi.",
    equipeLien: "Découvrir l’équipe",
  },

  /* LES TÉMOIGNAGES (25/11/2026, maquette « T1 · Une grande citation »
     choisie par Antonino), sous « Notre méthode » : une grande citation à
     la fois, qui glisse de droite à gauche après 3,5 s d'arrêt, comme un
     slider (26/11/2026). Le logo de l'entreprise est à côté du nom : celui
     du bandeau des logos (`public/clients/`) ; `hauteur` est sa hauteur
     affichée, réglée à l'œil pour que les quatre aient le même poids.
     ⚠ CHAQUE TEXTE TIENT SUR 4 LIGNES (demande d'Antonino du 26/11/2026) :
     un nouveau texte doit avoir à peu près la longueur des autres (140 à
     155 signes), puis se vérifier à l'écran.
     LES TROIS TEXTES SONT VALIDÉS PAR LES CLIENTS (29/11/2026, Antonino :
     ils les ont relus et acceptent qu'ils soient publiés, avec leur nom,
     leur fonction, leur entreprise et leur logo) : `valide` à `true`.
     Un avis dont `valide` est `false` ne s'affiche qu'en local
     (`npm run dev`), jamais en ligne : on ne publie pas un avis sans
     l'accord du client. Pour un nouvel avis : son vrai texte et l'accord
     écrit du client, puis `valide` à `true`.
     `cle` : le passage en Castoro italique bleu, à la place du guillemet
     (choix « B » d'Antonino sur maquettes, le 26/11/2026) ; il doit figurer
     tel quel dans le texte. */
  temoignages: {
    /* La V2 : trois cartes côte à côte, sous l'étiquette et le titre. Le
       titre, les flèches, les passages `cle` et les hauteurs `hauteur` ne
       servent plus qu'à l'ancien slider des pages pas encore refaites. */
    etiquette: "Témoignages",
    titre: "Ce qu’en disent *nos clients*.",
    title: "Ce qu’en disent nos clients",
    /* En Castoro italique bleu, comme les mots en couleur des autres titres. */
    accent: "clients",
    precedent: "Témoignage précédent",
    suivant: "Témoignage suivant",
    items: [
      {
        texte:
          "Synode a pris le temps de comprendre notre métier avant de proposer quoi que ce soit. Nos devis et nos chantiers sont enfin suivis au même endroit.",
        cle: "au même endroit",
        nom: "Salvatore B.",
        poste: "Entrepreneur",
        entreprise: "BetaPro",
        logo: { src: "/clients/betapro.png", width: 198, height: 160, hauteur: 36 },
        valide: true,
      },
      {
        texte:
          "Du site à la newsletter, tout est pensé pour nos membres. Synode a compris l’esprit du club et l’a traduit en outils simples, qu’on utilise chaque semaine.",
        cle: "l’esprit du club",
        nom: "Clara C.",
        poste: "Manager",
        entreprise: "BEHYBRID",
        logo: { src: "/clients/behybrid.png", width: 900, height: 90, hauteur: 13 },
        valide: true,
      },
      {
        texte:
          "Pour une ASBL comme la nôtre, chaque heure compte. Synode a créé notre site en quatre langues, simple à faire vivre, sans jamais nous compliquer la vie.",
        cle: "chaque heure compte",
        nom: "Paolo L.",
        poste: "Fondateur",
        entreprise: "Bâtisseurs d’Espoir",
        logo: { src: "/clients/batisseurs-espoir.png", width: 460, height: 160, hauteur: 28 },
        valide: true,
      },
    ] as readonly {
      texte: string;
      cle: string;
      nom: string;
      poste: string;
      entreprise: string;
      logo: { src: string; width: number; height: number; hauteur: number };
      valide: boolean;
    }[],
  },

  /* L'APPEL FINAL DE LA V2 : le titre et le texte ; les boutons et la
     note sont communs (`site.rendezVous`, `site.ecrire`, `site.appelNote`). */
  appelFinal: {
    titre: "Qu’aimeriez-vous *construire*\u00a0?",
    texte: "Décrivez votre projet en une phrase\u00a0: on en parle pendant 30\u00a0minutes, directement avec les deux fondateurs.",
  },

  /* L'ANCIEN APPEL FINAL, base de celui des pages pas encore refaites.
     L'APPEL FINAL DE L'ACCUEIL (26/11/2026, maquette « 4A » choisie par
     Antonino) : une question ouverte à tous les métiers de Synode, et un champ
     où des exemples s'écrivent tout seuls. La phrase du visiteur suit sa
     réservation jusqu'à Cal.com (`@/lib/projet`). Exemples courts (34 signes
     au plus) : ils doivent tenir en entier dans le champ sur téléphone. */
  appel: {
    titreAvant: "Qu’aimeriez-vous",
    accent: "construire",
    titreApres: "\u00a0?",
    texte:
      "Un logiciel, un site, une application, un agent IA ou des outils enfin reliés\u00a0: décrivez votre projet en une phrase, on en parle pendant 30\u00a0minutes.",
    label: "Votre projet en une phrase",
    attente: "Décrivez votre projet en une phrase",
    exemples: [
      "Un logiciel pour gérer nos devis",
      "Un site qui nous amène des clients",
      "Une application pour nos membres",
      "Un agent IA qui répond aux clients",
      "Relier notre CRM et nos factures",
      "Automatiser nos relances",
    ],
  },

  /* (La FAQ part sur la page Contact avec sa refonte, tranche 6.) */
  faq: {
    title: "Questions fréquentes",
    /* En Castoro italique bleu (26/11/2026, demande d'Antonino). */
    accent: "fréquentes",
    /* Sous la FAQ, devant le bouton unique du site en lien discret. */
    more: "Une autre question ?",
    /* Une question sans réponse ne s'affiche pas. */
    items: [
      {
        q: "Faut-il changer nos logiciels ?",
        a: "Non. On part de vos outils actuels et on les connecte. On ne remplace que ce qui bloque vraiment.",
      },
      {
        q: "Combien ça coûte ?",
        a: "Le premier appel et le cadrage sont gratuits. Le cadrage vous dit ce qu’on propose, comment, pourquoi et pour quel prix, avec le détail du calcul. Le devis fixe ensuite le prix du projet et celui de sa maintenance, par abonnement. Les abonnements des fournisseurs (hébergement, IA) sont annoncés à part, et chaque nouvelle fonctionnalité fait l’objet d’un nouveau devis.",
      },
      {
        /* La réponse du site actuel, sans délai inventé. [À COMPLÉTER] une
           fourchette réaliste, par exemple « 2 à 6 semaines pour un premier
           projet », quand Synode en aura une. */
        q: "Combien de temps faut-il ?",
        a: "La durée dépend du périmètre, du nombre d’outils à relier, de la disponibilité des données et des tests nécessaires. Le calendrier est fixé par écrit avant le démarrage.",
      },
      {
        q: "Proposez-vous des solutions sans IA ?",
        a: "Oui. On ajoute de l’IA uniquement quand elle apporte quelque chose.",
      },
    ],
  },
} as const;
