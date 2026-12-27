import type { SiteContent } from "../types";

/** The Contact page in English: `/en/contact` (see `../fr/contact.ts`). */
export const contact = {
  metaTitle: "Contact · Book a free 30-minute call · Synode Agency",
  metaDescription: "A 30-minute video call to understand your needs and see whether we can help. Free, with no obligation.",

  heros: {
    titre: "Let’s talk about *your project.*",
    texte: "A 30-minute video call to understand your needs and see whether we can help. Free, with no obligation.",
  },

  agenda: {
    fondateurs: ["Antonino Lo Bianco", "Killian Schoebben"],
    titre: "Choose your appointment",
    texte: "A free first call, by appointment, with both founders: you owe us nothing. A project only starts once a written scope has been agreed.",
    votreProjet: "Your project:",
    guillemets: ["“", "”"],
    enSavoirPlus: "Learn more",
    direct: "Open on Cal.com",
    infos: ["30 min", "Google Meet", "French or English"],
    moisPrecedent: "Previous month",
    moisSuivant: "Next month",
    semaine: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    heures: "Appointment times",
    chargementHeures: "Finding times…",
    aucunJour: "No appointment times this month",
    voirMoisSuivant: "See next month",
    fuseau: "Time zone:",
    a: "at",
    votreRdv: "Your appointment:",
    aucunChoix: "pick a day, then a time",
    confirmer: "Confirm",
    changer: "Choose another time",
    chargementFormulaire: "Loading the form…",
    panne: "Appointment times can’t be shown right now. You can pick yours directly on Cal.com.",
    sansJavascript: "This calendar needs JavaScript. You can open it on Cal.com, below.",
    note: "Bookings are handled by Cal.com, loaded only once you confirm. Its form may then use its own cookies.",
  },

  ecrire: {
    nom: "Write",
    titre: "Prefer to _write_?",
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
    titre: "What happens *next*.",
    texte: "No sales pitch: just a real conversation about your project.",
    etapes: [
      { titre: "We get to know your project.", texte: "Your business, your tools, what wastes your time and what you would like to build." },
      { titre: "We give you a straight answer.", texte: "If we can help, we explain how. If not, we tell you just as clearly." },
      { titre: "We propose a scope.", texte: "Free of charge, it sets out in writing what we propose, how, why, the timeline and the price, with the calculation. Then you decide, at your own pace." },
    ],
  },
} as const satisfies SiteContent["contact"];
