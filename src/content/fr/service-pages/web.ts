/**
 * LA PAGE « SITES WEB & APPLICATIONS MOBILES » DE LA REFONTE V2
 * (18/12/2026, maquette v6.12b validée par Antonino). Dans l'ordre : le
 * héros ; ce qu'on crée (six offres et ce qui est toujours inclus) ; nos
 * sites clients ; la phrase de la première impression (bleu nuit) ; ce
 * que ça change ; la refonte (bleu nuit) ; le déroulé ; la FAQ ; nos
 * autres services ; l'appel final. Le titre et le texte de la FAQ, la
 * liste des autres services sont communs (`services.ts`).
 * Dans les titres : `*mot*` en couleur, `\n` un retour à la ligne.
 * `icone` : le nom d'un pictogramme de `components/services/icones.tsx`.
 */
export const web = {
  key: "web",
  metaTitle: "Création de sites web et d’applications mobiles · Synode Agency",
  metaDescription:
    "Création de sites web et d’applications iPhone et Android à Bruxelles\u00a0: soignés, rapides et reliés à vos outils. Appel gratuit de 30 min.",

  /* LE HÉROS : la photo du service en fond. Le premier bouton est commun
     (`site.rendezVous`), le second descend jusqu'aux sites clients. */
  heros: {
    etiquette: "Sites web & applications mobiles",
    titre: "Sites web et applications\nmobiles *à votre image*.",
    texte: "Des sites et des applications iPhone et Android soignés, pensés pour vos clients et construits pour durer.",
    sites: "Voir nos sites clients",
    image: "/images/services/hero-web-vitre-ordinateur.webp",
    alt: "Un doigt effleure une vitre éclairée de bleu",
    focus: "70% 50%",
  },

  /* CE QU'ON CRÉE : six offres (`forme` : « grande », deux colonnes et
     titre plus grand, ou « normale »), puis ce qui est toujours inclus. */
  offres: {
    etiquette: "Ce qu’on crée",
    titre: "Du site vitrine à *l’application mobile*.",
    texte:
      "Chaque site ou application est relié à vos outils\u00a0: les demandes, commandes et inscriptions arrivent au bon endroit.",
    pour: "Pour",
    items: [
      {
        icone: "vitrine",
        forme: "grande",
        titre: "Sites vitrines",
        texte: "Ce que vous faites, expliqué clairement, avec une prise de contact simple.",
        pour: "les indépendants et les entreprises de services",
      },
      {
        icone: "sac",
        forme: "normale",
        titre: "Boutiques en ligne",
        texte: "Vos produits en ligne, avec le paiement, les stocks et les livraisons.",
        pour: "les commerces et les marques qui vendent en ligne",
      },
      {
        icone: "reservation",
        forme: "normale",
        titre: "Réservation et paiement en ligne",
        texte: "Rendez-vous, réservations ou ventes, sans échange d’e-mails.",
        pour: "les commerces, cabinets et prestataires",
      },
      {
        icone: "profil",
        forme: "normale",
        titre: "Espaces clients",
        texte: "Documents, commandes et suivi, accessibles par chaque client.",
        pour: "les entreprises qui suivent leurs clients dans la durée",
      },
      {
        icone: "mobile",
        forme: "normale",
        titre: "Applications pour vos clients",
        texte: "Commandes, réservations, fidélité, suivi\u00a0: votre service dans leur poche.",
        pour: "les marques et les services utilisés souvent",
      },
      {
        icone: "terrain",
        forme: "normale",
        titre: "Applications pour vos équipes",
        texte: "Interventions, photos, signatures et rapports sur le terrain, même sans connexion.",
        pour: "les équipes qui travaillent hors du bureau",
      },
    ],
    inclus: {
      icone: "coche",
      titre: "Toujours inclus",
      items: [
        "Vitesse de chargement",
        "Accessibilité",
        "RGPD",
        "Statistiques de visite",
        "Publication sur les stores pour les applications iPhone et Android",
      ],
      note: "Les langues du site sont fixées au cadrage.",
    },
  },

  /* NOS SITES CLIENTS : quatre cartes, chacune mène aux réalisations. */
  sites: {
    id: "sites",
    etiquette: "Nos sites clients",
    titre: "Une association, une communauté, *un commerce*, une entreprise.",
    tout: "Toutes les réalisations",
    voir: "Voir le projet",
    items: [
      {
        nom: "Group Cleaning & Services",
        categorie: "Entreprise, site de services",
        texte:
          "Tout le site, du design au développement, textes compris\u00a0: pages de services, formulaires de devis détaillés, site multilingue.",
        image: "/images/realisations/groupservices.png",
        alt: "Site de Group Cleaning & Services",
      },
      {
        nom: "BEHYBRID Run Club",
        categorie: "Communauté, site de club",
        texte: "Identité web, site du club, calendrier des sorties et newsletter, à l’énergie du club.",
        image: "/images/realisations/behybridrunclub.png",
        alt: "Site de BEHYBRID Run Club",
      },
      {
        nom: "Baert Antiquités",
        categorie: "Commerce, site métier",
        texte: "Site bilingue français et néerlandais, demande d’estimation en ligne, contenus pensés pour Google.",
        image: "/images/realisations/baert.png",
        alt: "Site de Baert Antiquités",
      },
      {
        nom: "Bâtisseurs d’Espoir",
        categorie: "ASBL, site associatif",
        texte: "Site en quatre langues, pages projets et événements, parcours de don.",
        image: "/images/realisations/batisseursdespoir.png",
        alt: "Site de Bâtisseurs d’Espoir",
      },
    ],
  },

  /* LA PREMIÈRE IMPRESSION, en une grande phrase. */
  impression:
    "Un site ou une application, c’est souvent la première chose que vos clients voient de vous. On les conçoit pour qu’on les *comprenne* en quelques secondes, qu’on les *utilise* sans effort et qu’ils *travaillent* pour vous, jour et nuit.",

  /* CE QUE ÇA CHANGE : quatre cartes. */
  gains: {
    etiquette: "Ce que ça change",
    titre: "Pour vos clients, votre équipe *et votre image*.",
    items: [
      {
        titre: "Plus de *demandes*.",
        texte:
          "Un parcours clair, des formulaires courts et une réponse rapide\u00a0: vos visiteurs passent plus facilement à l’action.",
      },
      {
        titre: "Moins *d’administratif*.",
        texte: "Réservations, paiements et documents se gèrent en ligne au lieu d’arriver par téléphone et par e-mail.",
      },
      {
        titre: "Des informations *au bon endroit*.",
        texte: "Chaque demande, commande ou inscription arrive directement dans vos outils, sans ressaisie.",
      },
      {
        titre: "Une image *à la hauteur*.",
        texte: "Un site ou une app soignés inspirent confiance avant même le premier échange.",
      },
    ],
  },

  /* LA REFONTE : ce qu'on garde → ce qu'on change. */
  refonte: {
    etiquette: "Refonte",
    titre: "Votre site ou votre app ne vous *ressemble plus*\u00a0?",
    texte:
      "On les reconstruit sans perdre ce qui fonctionne\u00a0: vos anciennes adresses sont redirigées, vos utilisateurs retrouvent leurs comptes.",
    garde: {
      titre: "Ce qu’on garde",
      items: ["Vos contenus qui fonctionnent", "Vos anciennes adresses", "Les comptes de vos utilisateurs"],
    },
    change: {
      titre: "Ce qu’on change",
      items: ["Le design", "La vitesse", "Le parcours de vos visiteurs", "Les liens avec vos outils"],
    },
  },

  /* DE L'IDÉE À LA MISE EN LIGNE : six étapes. */
  deroule: {
    etiquette: "Déroulé",
    titre: "De l’idée à *la mise en ligne*.",
    texte: "Vous validez chaque étape avant de passer à la suivante.",
    etapes: [
      {
        titre: "Cadrage",
        texte: "Vos objectifs, vos utilisateurs, les pages ou les écrans, le délai et le prix, par écrit.",
        etiquette: "Gratuit",
      },
      {
        titre: "Devis signé",
        texte: "Le prix du projet et celui de la maintenance. Rien ne démarre avant votre signature.",
        etiquette: null,
      },
      { titre: "Maquettes", texte: "Vous voyez chaque écran avant le développement et vous le validez.", etiquette: null },
      {
        titre: "Développement",
        texte: "Le site ou l’application prend forme, et vous le testez au fur et à mesure.",
        etiquette: null,
      },
      {
        titre: "Lancement",
        texte: "Mise en ligne du site ou publication sur les stores, redirections et prise en main.",
        etiquette: null,
      },
      {
        titre: "Suivi",
        texte:
          "Mises à jour par abonnement de maintenance\u00a0; chaque nouvelle page ou fonctionnalité fait l’objet d’un devis.",
        etiquette: null,
      },
    ],
  },

  faq: [
    {
      q: "Combien de temps faut-il pour un site ou une application\u00a0?",
      a: "Cela dépend du nombre de pages ou d’écrans, des fonctionnalités et des contenus disponibles. Le calendrier est fixé par écrit avant le démarrage.",
    },
    {
      q: "Faut-il deux applications pour iPhone et Android\u00a0?",
      a: "Non. On développe une seule base pour les deux, ce qui réduit le coût et facilite les mises à jour.",
    },
    {
      q: "Combien coûte la publication sur les stores\u00a0?",
      a: "Apple demande un abonnement annuel d’environ 100\u00a0€ et Google un paiement unique d’environ 25\u00a0€. Le compte est à votre nom, et on s’occupe de la publication.",
    },
    {
      q: "Mon site sera-t-il visible sur Google dès sa mise en ligne\u00a0?",
      a: "Il est construit pour Google\u00a0: rapide, bien structuré et lisible. La visibilité se construit ensuite dans le temps, avec des contenus utiles et régulièrement mis à jour.",
    },
    {
      q: "Qui s’occupe de l’hébergement et des mises à jour\u00a0?",
      a: "Les mises à jour passent par un abonnement mensuel de maintenance, chiffré dès le devis. L’hébergement est un abonnement à part\u00a0: on le gère pour vous, ou on travaille avec votre hébergeur actuel.",
    },
  ],

  appelFinal: {
    titre: "Quel site ou quelle app voulez-vous *lancer*\u00a0?",
    texte:
      "Un nouveau site, une refonte ou une application\u00a0: décrivez votre projet en une phrase, on vous dit en 30\u00a0minutes comment on s’y prendrait.",
  },
} as const;
