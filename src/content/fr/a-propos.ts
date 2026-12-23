/**
 * LA PAGE À PROPOS : l'histoire de Synode, ses deux fondateurs, ses
 * principes et ses métiers. Les noms des services sont dans `common.ts`.
 */
export const aPropos = {
  meta: {
    title: "À propos · Développement logiciel & IA à Bruxelles · Synode Agency",
    description:
      "Agence de développement logiciel et d’IA fondée à Bruxelles par deux développeurs. Nous concevons, construisons et maintenons nous-mêmes chaque solution.",
  },

  heros: {
    titre: "Des neurones connectés *au service de vos projets.*",
    texte:
      "Synode est une agence de développement logiciel et d’IA fondée en 2026 à Bruxelles par deux développeurs passionnés. Nous concevons, construisons et maintenons nous-mêmes chaque solution. Nous travaillons en français et en anglais, et nous nous déplaçons chez vous pour comprendre votre\u00a0activité.",
  },

  histoire: {
    nom: "Notre histoire",
    note: "Fondée en 2026 à Bruxelles",
    texte:
      "Tout est parti d’une discussion entre deux amis, tous deux développeurs. En parlant de technologie et de nos métiers, un constat s’est imposé\u00a0: beaucoup d’entreprises ont les mêmes problèmes. Des outils qui ne sont pas connectés, pas de logiciel dédié, des processus faits à la main et un site qui ne leur ressemble pas. C’est là qu’est née l’idée de rassembler nos neurones et de former _un nœud solide_\u00a0: Synode, le mélange de *synapse* et de *node*.",
    photos: { tableau: "Les deux fondateurs devant un tableau blanc", debout: "L’un des fondateurs explique un schéma affiché à l’écran" },
  },

  fondateurs: {
    nom: "Les fondateurs",
    note: "Antonino et Killian",
    titre: "Ceux qui _construisent_ vos outils.",
    texte: "Du premier appel au suivi, vous parlez directement aux deux fondateurs. Ce sont eux qui conçoivent et développent votre projet.",
    role: "Cofondateur",
    antonino: {
      nom: "Antonino Lo Bianco",
      metiers: ["Développeur logiciel", "Applications mobiles", "Sites web"],
      texte:
        "Antonino développe les logiciels, les applications mobiles et les sites web de nos clients. Il part de vos processus pour livrer une solution intégrée à votre environnement.",
    },
    killian: {
      nom: "Killian Schoebben",
      metiers: ["Développeur logiciel", "Agents IA", "Automatisation", "Data"],
      texte:
        "Killian développe des logiciels, conçoit les agents IA, automatise les tâches répétitives et exploite vos données pour en tirer des tableaux de bord utiles. Il transforme le besoin cadré en une solution testée et adaptée à votre activité.",
    },
  },

  principes: {
    nom: "Nos principes",
    note: "Quatre principes",
    titre: "Ce qui guide *chaque projet*.",
    texte: "Quatre principes qu’on applique du premier appel au suivi, quelle que soit la taille du projet.",
    liste: [
      {
        titre: "On part de votre activité.",
        resume: "Pas d’une solution toute faite.",
        texte:
          "Logiciel, IA, outils connectés ou site web\u00a0: on commence par comprendre votre métier, vos outils et vos clients, puis on choisit ce qui vous sert vraiment.",
      },
      {
        titre: "Du sur-mesure, construit pour durer.",
        resume: "Solide, sécurisé et prêt à évoluer.",
        texte: "Chaque logiciel, application ou site est pensé pour grandir avec vous, avec des choix techniques expliqués simplement.",
      },
      {
        titre: "Tout est écrit avant de commencer.",
        resume: "Ce qu’on construit, le délai, le prix.",
        texte: "Le cadrage, gratuit, propose tout par écrit. C’est le devis signé qui fixe le prix, avant la première ligne de code.",
      },
      {
        titre: "On reste là après.",
        resume: "Mise en ligne, formation et suivi.",
        texte:
          "Nous installons la solution, formons votre équipe si besoin et restons joignables. La maintenance continue par abonnement, et chaque nouvelle fonctionnalité fait l’objet d’un nouveau devis.",
      },
    ],
  },

  metiers: {
    nom: "Nos métiers",
    note: "Ce que nous faisons",
    titre: "Quatre métiers pour vos logiciels, votre IA, vos outils et *votre site*.",
    textes: {
      software: "Des logiciels sur mesure, sur ordinateur, sur le web ou en SaaS.",
      ai: "Des agents IA qui trient, rédigent et répondent, avec un accès limité et une validation humaine, au niveau que vous choisissez.",
      connect: "Vos outils reliés entre eux\u00a0: CRM, ERP, facturation, avec des flux documentés.",
      web: "Des sites et des applications iPhone et Android soignés, construits pour durer.",
    },
  },

  phrase:
    "Quand vous appelez Synode, vous parlez à *ceux qui construisent*. Pas d’intermédiaire entre vous et le code\u00a0: les deux fondateurs suivent votre projet _du premier appel_ à la mise en ligne, et après.",

  clients: { nom: "Ils nous font confiance", note: "Huit clients" },

  appel: {
    titre: "Et si on construisait votre *prochain projet*\u00a0?",
    texte: "Un logiciel, une application, un site web ou de l’IA\u00a0: décrivez votre projet en une phrase, on en parle pendant 30 minutes.",
  },
} as const;
