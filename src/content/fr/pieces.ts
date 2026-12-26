import { ctaLabel } from "../cta";

/**
 * LES TEXTES DES PIÈCES COMMUNES, les mêmes d'une page à l'autre : l'appel
 * final, les questions, les témoignages, les vignettes d'étude de cas…
 *
 * Dans tous les textes du site : `*mot*` en serif bleu, `_mot_` surligné,
 * `\n` à la ligne (`riche()`).
 *
 * UN SEUL EFFET PAR SECTION, et les deux alternent d'une section à l'autre
 * (demande d'Antonino, 26/12/2026) : le héros en serif, la première section
 * surlignée, la suivante en serif, et ainsi de suite.
 */
export const pieces = {
  /* Le nom du héros, pour les lecteurs d'écran. */
  presentation: "Présentation",
  /* Le bouton de rendez-vous, le même partout sauf dans le héros de
     l'accueil. */
  reserver: ctaLabel.fr,
  accueil: "Revenir à l’accueil",
  etape: "Étape",
  service: "Découvrir ce service →",
  etudeDeCas: "Voir l’étude de cas →",
  realisations: "Toutes nos réalisations →",
  voirRealisations: "Voir toutes nos réalisations →",
  /* Le titre des exemples sur les pages des services. */
  exemples: "Nos réalisations",

  /* L'APPEL FINAL : la phrase du visiteur suit son rendez-vous jusqu'à
     Cal.com (`@/lib/projet`). */
  appel: {
    champ: "Votre projet en une phrase",
    bouton: "Réserver un appel de 30\u00a0min\u00a0→",
  },

  questions: {
    nom: "Questions",
    titre: "Questions _fréquentes_",
    relance: "Une autre question\u00a0?",
  },

  /* LES TÉMOIGNAGES : trois clients, avec leurs textes approuvés. */
  temoignages: {
    nom: "Témoignages",
    titre: "Ce qu’en disent _nos clients_",
    avis: [
      {
        key: "betapro",
        texte: "Synode a pris le temps de comprendre notre métier avant de proposer quoi que ce soit. Nos devis et nos chantiers sont enfin suivis au même endroit.",
        nom: "Salvatore B.",
        role: "Entrepreneur, BetaPro",
      },
      {
        key: "behybrid",
        texte: "Du site à la newsletter, tout est pensé pour nos membres. Synode a compris l’esprit du club et l’a traduit en outils simples, qu’on utilise chaque semaine.",
        nom: "Clara C.",
        role: "Manager, BEHYBRID",
      },
      {
        key: "batisseurs-espoir",
        texte: "Pour une ASBL comme la nôtre, chaque heure compte. Synode a créé notre site en quatre langues, simple à faire vivre, sans jamais nous compliquer la vie.",
        nom: "Paolo L.",
        role: "Fondateur, Bâtisseurs d’Espoir",
      },
    ],
  },

  /* LES CLIENTS du bandeau, par le nom de fichier de leur logo. */
  clients: {
    titre: "Clients",
    noms: {
      behybrid: "BEHYBRID",
      betapro: "BetaPro",
      baert: "Baert Antiquités",
      picarle: "Picarle Rénovation",
      "group-cleaning": "Group Cleaning & Services",
      "glb-coaching": "GLB Coaching",
      "batisseurs-espoir": "Bâtisseurs d’Espoir ASBL",
      "meta-unic": "Meta Unic Steel Works",
    },
  },

  /* LES SITES DE NOS CLIENTS, montrés sur Réalisations et sur la page des
     sites web : leur nom, et ce que montre leur image. */
  sites: {
    "batisseurs-espoir": { nom: "Bâtisseurs d’Espoir", image: "Site de Bâtisseurs d’Espoir" },
    behybrid: { nom: "BEHYBRID Run Club", image: "Site de BEHYBRID Run Club" },
    baert: { nom: "Baert Antiquités", image: "Site de Baert Antiquités" },
    "group-cleaning": { nom: "Group Cleaning & Services", image: "Site de Group Cleaning & Services" },
  },
} as const;
