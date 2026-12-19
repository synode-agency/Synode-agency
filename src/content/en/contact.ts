import type { SiteContent } from "../types";

/** THE CONTACT PAGE IN ENGLISH (V2 redesign, 19/12/2026): the same substance as the French page. */
export const contact = {
  metaTitle: "Contact · Book a free 30-minute call · Synode Agency",
  metaDescription: "A 30-minute video call to understand your needs and see whether we can help. Free, with no obligation.",

  heros: {
    etiquette: "Contact",
    titre: "Let’s talk about *your project*.",
    texte: "A 30-minute video call to understand your needs and see whether we can help. Free, with no obligation.",
    faits: ["30-minute video call", "Free, no obligation", "In French or English"],
  },

  agenda: {
    origine: "Synode Agency",
    titre: "Discovery call",
    duree: "30 min",
    visio: "Google Meet",
    langues: "French or English",
    moisPrecedent: "Previous month",
    moisSuivant: "Next month",
    semaine: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    heures: "Appointment times",
    fermeTitre: "Choose your appointment",
    fermeTexte: "Show the calendar to see the days and times you can book.",
    afficher: "Show the calendar",
    chargementCreneaux: "Finding appointment times…",
    aucunJour: "No appointment times this month",
    voirMoisSuivant: "See next month",
    fuseau: "Time zone",
    a: "at",
    votreRdv: "Your appointment",
    aucunChoix: "pick a day, then a time",
    confirmer: "Confirm",
    changer: "Choose another time",
    chargement: "Loading the calendar…",
    chargementFormulaire: "Loading the form…",
    note: "The calendar and bookings are handled by Cal.com, loaded only when you ask. Its form may then use its own cookies.",
    noteLien: "Learn more",
    direct: "Open on Cal.com",
  },

  ecrire: {
    titre: "Prefer to *write*?",
    texte: "Tell us about your project in your own words. We’ll reply by email, in French or English.",
    origine: "Synode Agency",
    lieu: "Brussels, by appointment",
  },

  form: {
    fields: {
      name: { label: "Your name", placeholder: "First and last name" },
      email: { label: "Your email", placeholder: "you@company.com" },
      company: { label: "Company", optional: "(optional)", placeholder: "Your company’s name" },
      topic: {
        label: "Your project is about",
        options: ["Software", "AI", "Connecting our tools", "A website or an app", "I’m not sure yet"],
      },
      need: {
        label: "Your message",
        placeholder: "For example: we write our quotes in Excel, then retype them into our invoicing tool…",
        hint: "One concrete example beats a general description.",
      },
    },
    submit: "Send my message",
    sending: "Sending…",
    privacyNote: "Your details are used only to handle your enquiry and are kept for 12 months after the last exchange. Data controllers: Antonino Lo Bianco and Killian Schoebben (Synode). No newsletter, no reselling.",
    privacyLink: "How we handle your data",
    errors: {
      name: "Please enter your name.",
      email: "Please enter an email address.",
      emailInvalid: "That email address doesn’t look right.",
      need: "Tell us what you need in a few words (10 characters minimum).",
      tooLong: "This field is too long.",
      rateLimited: "You’ve just sent a message. Please wait a moment before trying again.",
      server: "We couldn’t send your message. Your text is still here, so please try again in a moment.",
      notConfigured:
        "Sending messages isn’t switched on yet in this version of the site. Your text is still below; in the meantime, email us directly at contact@synode-agency.com.",
    },
  },

  ensuite: {
    etiquette: "What happens next?",
    titre: "No sales pitch:\njust a real conversation about *your project*.",
    etapes: [
      {
        titre: "We get to know your project.",
        texte: "Your business, your tools, what wastes your time and what you would like to build.",
      },
      {
        titre: "We give you a straight answer.",
        texte: "If we can help, we explain how. If not, we tell you just as clearly.",
      },
      {
        titre: "We propose a scope.",
        texte: "Free of charge, it sets out in writing what we propose, how, why, the timeline and the price, with the workings shown.",
        tag: "Free",
      },
      {
        titre: "You decide.",
        texte: "If you go ahead, we send you the quote. Nothing starts until you sign.",
      },
    ],
  },

  faq: {
    titre: "Common *questions*.",
    texte: "Another question? Ask it on the call, or write to us.",
    rdv: "Book an appointment",
    items: [
      {
        q: "Do we have to replace the software we already use?",
        a: "No. We start with the tools you already use and connect them. We only replace what truly gets in the way.",
      },
      {
        q: "How much does a project cost?",
        a: "The first call and scoping are free of charge. The scope tells you what we propose, how, why and at what price, with all the workings shown. The quote then sets the price of the project and of its maintenance, by subscription. Supplier subscriptions (hosting, AI) are shown separately.",
      },
      {
        q: "How long does it take?",
        a: "It depends on the scope, the number of tools to connect, how available your data is and the testing needed. The schedule is agreed in writing before work starts.",
      },
      {
        q: "Do you build solutions without AI?",
        a: "Yes. We only add AI when it actually helps.",
      },
    ],
  },
} as const satisfies SiteContent["contact"];
