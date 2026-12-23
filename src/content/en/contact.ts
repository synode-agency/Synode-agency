import type { SiteContent } from "../types";

/** The Contact page in English: `/en/contact` (see `../fr/contact.ts`). */
export const contact = {
  metaTitle: "Contact · Book a free 30-minute call · Synode Agency",
  metaDescription: "A 30-minute video call to understand your needs and see whether we can help. Free, with no obligation.",

  heros: {
    titre: "Let’s talk about *your project.*",
    texte: "A 30-minute video call to understand your needs and see whether we can help. Free, with no obligation.",
    promesses: [
      { titre: "30-minute video call", texte: "By appointment." },
      { titre: "Free, no obligation", texte: "You owe us nothing." },
      { titre: "In French or English", texte: "With both founders." },
    ],
  },

  agenda: {
    fondateurs: ["Antonino Lo Bianco", "Killian Schoebben"],
    titre: "Choose your appointment",
    texte: "A free first call, by appointment. A project only starts once a written scope has been agreed.",
    votreProjet: "Your project:",
    guillemets: ["“", "”"],
    bouton: "Book an appointment",
    enSavoirPlus: "Learn more",
    direct: "Open on Cal.com",
    infos: ["30 min", "Google Meet", "French or English"],
    moisPrecedent: "Previous month",
    moisSuivant: "Next month",
    semaine: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    heures: "Appointment times",
    chargementHeures: "Finding appointment times…",
    aucunJour: "No appointment times this month",
    voirMoisSuivant: "See next month",
    fuseau: "Time zone:",
    a: "at",
    votreRdv: "Your appointment:",
    aucunChoix: "pick a day, then a time",
    confirmer: "Confirm",
    changer: "Choose another time",
    chargement: "Loading the calendar…",
    chargementFormulaire: "Loading the form…",
    note: "The calendar and bookings are handled by Cal.com, loaded only when you ask. Its form may then use its own cookies.",
  },

  ecrire: {
    nom: "Write",
    note: "Reply by email",
    titre: "Prefer to *write*?",
    texte: "Describe your project in a few lines and we’ll reply by email. One concrete example beats a general description.",
  },

  form: {
    champs: {
      name: { label: "Name", exemple: "Your name" },
      email: { label: "Email", exemple: "you@company.com" },
      need: { label: "Your message", exemple: "For example: we write our quotes in Excel, then retype them into our invoicing tool…" },
    },
    piege: "Leave empty",
    note: "We reply by email, in French or English.",
    envoyer: "Send my message →",
    envoiEnCours: "Sending…",
    rgpd:
      "Your details are used only to handle your enquiry and are kept for 12 months after the last exchange. Data controllers: Antonino Lo Bianco and Killian Schoebben (Synode). No newsletter, no reselling.",
    rgpdLien: "How we handle your data",
    erreurs: {
      name: "Please enter your name.",
      email: "Please enter an email address.",
      emailInvalide: "That email address doesn’t look right.",
      need: "Tell us what you need in a few words (10 characters minimum).",
      tropDEnvois: "You’ve just sent a message. Please wait a moment before trying again.",
      serveur: "We couldn’t send your message. Your text is still here, so please try again in a moment.",
      nonConfigure:
        "Sending messages isn’t switched on yet in this version of the site. Your text is still below; in the meantime, email us directly at contact@synode-agency.com.",
      sansJavascript: "This form needs JavaScript. Write to us at contact@synode-agency.com.",
    },
  },

  ensuite: {
    nom: "What’s next",
    note: "3 steps",
    titre: "What happens _next_.",
    texte: "No sales pitch: just a real conversation about your project.",
    etapes: [
      { titre: "We get to know your project.", texte: "Your business, your tools, what wastes your time and what you would like to build." },
      { titre: "We give you a straight answer.", texte: "If we can help, we explain how. If not, we tell you just as clearly." },
      { titre: "We propose a scope.", texte: "Free of charge, it sets out in writing what we propose, how, why, the timeline and the price, with the calculation. Then you decide, at your own pace." },
    ],
  },
} as const satisfies SiteContent["contact"];
