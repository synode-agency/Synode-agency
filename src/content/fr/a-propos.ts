/**
 * LA PAGE À PROPOS EN FRANÇAIS (refonte V2, maquette v6.12b validée le
 * 16/12/2026). Un passage entre astérisques est en couleur, `\n` passe à
 * la ligne (`riche`). Les liens LinkedIn et les adresses e-mail des
 * fondateurs viennent des cartes de visite (`src/lib/cartes.ts`, par leur `key`).
 */
const N = "\u00a0";

export const aPropos = {
  meta: {
    title: "À propos · Développement logiciel & IA à Bruxelles · Synode Agency",
    description:
      "Agence de développement logiciel et d’IA fondée à Bruxelles par deux développeurs. Nous concevons, construisons et maintenons nous-mêmes chaque solution.",
  },
  heros: {
    etiquette: "À propos",
    titre: "Des neurones connectés\n*au service de vos projets*.",
    texte:
      "Synode est une agence de développement logiciel et d’IA fondée en 2026 à Bruxelles par deux développeurs. Nous concevons, construisons et maintenons nous-mêmes chaque solution, en français et en anglais, et nous nous déplaçons chez vous pour comprendre votre activité.",
    equipe: "Rencontrer l’équipe",
  },
  equipe: {
    /** L'ancre de la section, visée par « Rencontrer l’équipe ». */
    ancre: "equipe",
    etiquette: "L’équipe",
    titre: "Ceux qui construisent *vos outils*.",
    texte: "Du premier appel au suivi, vous parlez directement aux deux fondateurs. Ce sont eux qui conçoivent et développent votre projet.",
    linkedin: "LinkedIn",
    nouvelOnglet: "(nouvel onglet)",
    /* LA CARTE PROFIL FAÇON LINKEDIN (20/12/2026, demande d'Antonino) :
       l'entreprise, le lieu, le lien des coordonnées et celui du profil,
       le titre de la présentation, et les services du bandeau (ceux de la
       bannière LinkedIn de Synode). */
    entreprise: "Synode Agency",
    lieu: "Bruxelles et périphérie",
    coordonnees: "Coordonnées",
    profil: "Voir le profil LinkedIn",
    infos: "Infos",
    banniere: ["Développement logiciel", "IA & automatisation", "Intégration & systèmes connectés", "Sites web & applications mobiles"],
    personnes: [
      {
        key: "antonino",
        nom: "Antonino Lo Bianco",
        role: "Cofondateur",
        specialites: "Logiciels, applications mobiles & sites web",
        texte:
          "Antonino développe les logiciels, les applications mobiles et les sites web de nos clients. Il part de vos processus pour livrer une solution intégrée à votre environnement.",
        photo: { src: "/equipe/antonino-lo-bianco.webp", largeur: 1100, hauteur: 1100, alt: "Portrait d’Antonino Lo Bianco" },
      },
      {
        key: "killian",
        nom: "Killian Schoebben",
        role: "Cofondateur",
        specialites: "Logiciels, agents IA, automatisation & data",
        texte:
          "Killian développe des logiciels, conçoit les agents IA, automatise les tâches répétitives et exploite vos données pour en tirer des tableaux de bord utiles. Il transforme le besoin cadré en une solution testée.",
        photo: { src: "/equipe/killian-schoebben.webp", largeur: 1100, hauteur: 1100, alt: "Portrait de Killian Schoebben" },
      },
    ],
  },
  histoire: {
    etiquette: "Notre histoire",
    date: "Fondée en 2026",
    lieu: "à Bruxelles.",
    texte: `Tout est parti d’une discussion entre deux amis, tous deux développeurs. En parlant de technologie et de nos métiers, un constat s’est imposé${N}: beaucoup d’entreprises ont les mêmes problèmes. Des outils qui ne sont pas connectés, pas de logiciel dédié, des processus faits à la main et un site qui ne leur ressemble pas. C’est là qu’est née l’idée de rassembler nos *neurones* et de former un *nœud solide*${N}: Synode, le mélange de *synapse* et de *node*.`,
  },
  principes: {
    etiquette: "Nos principes",
    titre: "Ce qui guide *chaque projet*.",
    texte: "Quatre principes qu’on applique du premier appel au suivi, quelle que soit la taille du projet.",
    items: [
      {
        titre: "On part de votre activité.",
        sousTitre: "Pas d’une solution toute faite.",
        texte: `Logiciel, IA, outils connectés ou site web${N}: on commence par comprendre votre métier, vos outils et vos clients, puis on choisit ce qui vous sert vraiment.`,
      },
      {
        titre: "Du sur-mesure, construit pour durer.",
        sousTitre: "Solide, sécurisé et prêt à évoluer.",
        texte: "Chaque logiciel, application ou site est pensé pour grandir avec vous, avec des choix techniques expliqués simplement.",
      },
      {
        titre: "Tout est écrit avant de commencer.",
        sousTitre: "Ce qu’on construit, le délai, le prix.",
        texte:
          "Le cadrage, gratuit, propose tout par écrit. C’est le devis signé qui fixe le prix, avant la première ligne de code.",
      },
      {
        titre: "On reste là après.",
        sousTitre: "Mise en ligne, formation et suivi.",
        texte:
          "Nous installons la solution, formons votre équipe si besoin et restons joignables. La maintenance continue par abonnement, et chaque nouvelle fonctionnalité fait l’objet d’un nouveau devis.",
      },
    ],
  },
  /* Les tuiles reprennent la photo et sa description de l'accueil
     (`home.services`, même `key`). */
  metiers: {
    etiquette: "Ce que nous faisons",
    titre: "Quatre métiers pour vos logiciels, *votre IA*, vos outils et votre site.",
    decouvrir: "Découvrir ce service",
    items: [
      { key: "software", ligne: "Logiciels de bureau, web et SaaS", titre: "Développement logiciel", texte: "Des logiciels sur mesure, sur ordinateur, sur le web ou en SaaS." },
      {
        key: "ai",
        ligne: "Agents IA, automatisations",
        titre: "IA & automatisation",
        texte: "Des agents IA qui trient, rédigent et répondent, avec une validation humaine.",
      },
      {
        key: "connect",
        ligne: "CRM, comptabilité, facturation, API",
        titre: "Intégration",
        texte: `Vos outils reliés entre eux${N}: CRM, ERP, facturation, avec des flux documentés.`,
      },
      { key: "web", ligne: "Sites, iPhone et Android", titre: "Web & mobile", texte: "Des sites et des applications iPhone et Android soignés, construits pour durer." },
    ],
  },
  ensemble: {
    etiquette: "Avant de se lancer",
    titre: `Est-ce qu’on est faits pour *travailler ensemble*${N}?`,
    texte: "Mieux vaut le savoir dès le premier appel. Voici, honnêtement, quand nous sommes le bon choix, et quand nous ne le sommes pas.",
    oui: {
      titre: "Plutôt oui si",
      items: [
        "Vous voulez un outil construit pour votre façon de travailler.",
        "Vous préférez parler directement à ceux qui le construisent.",
        "Vous voulez connaître le prix exact avant de commencer.",
        "Vous voulez que le code vous appartienne une fois le projet payé.",
      ],
    },
    non: {
      titre: "Plutôt non si",
      items: [
        `Un logiciel du marché fait déjà ce qu’il vous faut${N}: on vous le dira au cadrage.`,
        "Vous voulez démarrer sans cadrage écrit ni devis signé.",
        `Vous cherchez seulement le prix le plus bas${N}: on construit des outils faits pour durer.`,
      ],
    },
  },
  engagement: `Quand vous appelez Synode, vous parlez à *ceux qui construisent*. Pas d’intermédiaire entre vous et le code${N}: les deux fondateurs suivent votre projet du premier appel à la mise en ligne, et *après*.`,
  confiance: "Ils nous font confiance",
  appelFinal: {
    titre: `Et si on construisait *votre prochain projet*${N}?`,
    texte: `Un logiciel, une application, un site web ou de l’IA${N}: décrivez votre projet en une phrase, on en parle pendant 30${N}minutes.`,
  },
} as const;
