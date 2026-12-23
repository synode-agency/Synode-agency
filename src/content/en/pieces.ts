import { ctaLabel } from "../cta";
import type { SiteContent } from "../types";

/** The texts of the shared sections in English (see `../fr/pieces.ts`). */
export const pieces = {
  presentation: "Introduction",
  reserver: ctaLabel.en,
  accueil: "Back to home",
  etape: "Step",
  service: "Explore this service →",
  etudeDeCas: "Read the case study →",
  realisations: "All our work →",
  exemples: "Examples",

  appel: {
    champ: "Your project in one sentence",
    bouton: "Book a 30-min call →",
  },

  questions: {
    nom: "Questions",
    reponses: "answers",
    titre: "Common *questions*",
    relance: "Any other questions?",
  },

  temoignages: {
    nom: "Testimonials",
    note: "Three clients",
    titre: "What *our clients* say",
    avis: [
      {
        key: "betapro",
        texte: "Synode took the time to understand our trade before suggesting anything. Our quotes and our building sites are finally tracked in one place.",
        nom: "Salvatore B.",
        role: "Entrepreneur, BetaPro",
      },
      {
        key: "behybrid",
        texte: "From website to newsletter, everything is built for our members. Synode got the spirit of the club and turned it into simple tools we use every week.",
        nom: "Clara C.",
        role: "Manager, BEHYBRID",
      },
      {
        key: "batisseurs-espoir",
        texte: "For a non-profit like ours, every hour counts. Synode built our website in four languages, easy to keep up to date, without ever making things complicated.",
        nom: "Paolo L.",
        role: "Founder, Bâtisseurs d’Espoir",
      },
    ],
  },

  clients: {
    titre: "Clients",
    noms: {
      behybrid: "BEHYBRID",
      betapro: "BetaPro",
      baert: "Baert Antiquités",
      picarle: "Picarle Rénovation",
      "group-cleaning": "Group Cleaning & Services",
      "glb-coaching": "GLB Coaching",
      "batisseurs-espoir": "Bâtisseurs d’Espoir (non-profit)",
      "meta-unic": "Meta Unic Steel Works",
    },
  },

  sites: {
    "batisseurs-espoir": { nom: "Bâtisseurs d’Espoir", image: "Bâtisseurs d’Espoir website" },
    behybrid: { nom: "BEHYBRID Run Club", image: "BEHYBRID Run Club website" },
    baert: { nom: "Baert Antiquités", image: "Baert Antiquités website" },
    "group-cleaning": { nom: "Group Cleaning & Services", image: "Group Cleaning & Services website" },
  },
} as const satisfies SiteContent["pieces"];
