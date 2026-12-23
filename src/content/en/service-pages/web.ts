import type { PageWeb } from "../../service-page-types";

/** The “Websites & mobile apps” page in English (see `../../fr/service-pages/web.ts`). */
export const web = {
  key: "web",
  metaTitle: "Website and mobile app development in Brussels · Synode Agency",
  metaDescription: "Website and iPhone and Android app development in Brussels: polished, fast and connected to your tools. Free 30-min call.",

  heros: {
    titre: "Websites and mobile apps *that reflect you.*",
    texte: "Polished websites and iPhone and Android apps, designed for your customers and built to last.",
  },

  formats: {
    nom: "What we create",
    note: "Six formats",
    titre: "We create brochure websites, client areas, mobile apps and *booking websites*.",
    adresse: "Your project",
    vitrine: {
      titre: "Brochure websites",
      texte: "What you do, explained clearly, with an easy way to get in touch.",
      pour: "For freelancers and service companies",
      ecran: { contact: "Contact us" },
    },
    boutique: {
      titre: "Online shops",
      texte: "Your products online, with payment, stock and delivery.",
      pour: "For shops and brands selling online",
      ecran: { panier: "Basket" },
    },
    reservation: {
      titre: "Online booking and payment",
      texte: "Appointments, bookings or sales, without back-and-forth emails.",
      pour: "For shops, practices and service providers",
      ecran: { creneau: "Your slot", payer: "Pay" },
    },
    espace: {
      titre: "Client areas",
      texte: "Documents, orders and tracking, accessible to each client.",
      pour: "For companies that follow their clients over time",
      ecran: { titre: "My account", commande: { nom: "Order", etat: "tracked" }, documents: { nom: "Documents", etat: "available" } },
    },
    clients: {
      titre: "Apps for your customers",
      texte: "Orders, bookings, loyalty, tracking: your service in their pocket.",
      pour: "For brands and services used often",
      ecran: { titre: "Hello", fidelite: "Loyalty", commander: "Order now" },
    },
    equipes: {
      titre: "Apps for your teams",
      texte: "Jobs, photos, signatures and reports in the field, even offline.",
      pour: "For teams working away from the office",
      ecran: { titre: "Call-out", signee: "signed" },
    },
    inclus: {
      debut: "Always included:",
      suite: "French and English, fast loading, accessibility, GDPR, visitor analytics and, for iPhone and Android apps, publishing on the app stores.",
    },
  },

  exemples: "Bâtisseurs d’Espoir, BEHYBRID Run Club, Baert Antiquités and Group Cleaning & Services: a non-profit, a community, a shop and a company.",

  phrase:
    "A website or an app is often the first thing your customers see of you. We design them to be understood *in seconds*, used without effort and to work for you, _day and night_.",

  effets: {
    nom: "The difference it makes",
    note: "Four concrete effects",
    titre: "The difference it makes for your customers, for your team and for *your image*.",
    demandes: { titre: "More enquiries.", texte: "A clear journey, short forms and a quick reply make it easier for your visitors to take action." },
    administratif: { titre: "Less admin.", texte: "Bookings, payments and documents are handled online instead of arriving by phone and email." },
    informations: { titre: "Information in the right place.", texte: "Every enquiry, order or sign-up goes straight into your tools, with no re-keying." },
    image: { titre: "A first-rate image.", texte: "A polished website or app builds trust before the very first call." },
  },

  refonte: {
    nom: "Redesign",
    note: "Without losing what you have",
    titre: "Your website or app *no longer reflects you*?",
    texte: "We rebuild it without losing what works: your old links are redirected and your users keep their accounts.",
    garde: { titre: "What we keep", points: ["Your content that works", "Your existing web addresses", "Your users’ accounts"] },
    change: { titre: "What we change", points: ["The design", "The speed", "Your visitors’ journey", "The connections to your tools"] },
  },

  methode: {
    nom: "The method",
    note: "5 steps",
    titre: "From idea to _launch_.",
    texte: "You approve each stage before we move on to the next.",
    etapes: [
      { titre: "Scoping", texte: "Free of charge: your goals, your users, the pages or screens, the timeline and the price, in writing." },
      { titre: "Mock-ups", texte: "You see each screen before development and approve it." },
      { titre: "Development", texte: "The website or app takes shape, and you test it as we go." },
      { titre: "Launch", texte: "Website go-live or publishing on the app stores, redirects and handover." },
      { titre: "Monitoring", texte: "Updates through a maintenance subscription; each new page or feature gets its own quote." },
    ],
  },

  appel: {
    titre: "What website or app do you want to *launch*?",
    texte: "A new website, a redesign or an app: describe your project in one sentence, and on a 30-minute call we’ll tell you how we’d go about it.",
  },

  questions: [
    {
      question: "How long does it take to build a website or an app?",
      reponse: "It depends on the number of pages or screens, the features and the content available. The timeline is set in writing before we start.",
    },
    { question: "Do we need separate apps for iPhone and Android?", reponse: "No. We build a single codebase for both, which lowers the cost and makes updates easier." },
    {
      question: "How much does it cost to publish on the app stores?",
      reponse: "Apple charges an annual fee of about €100 and Google a one-off payment of about €25. The account is in your name, and we take care of publishing.",
    },
    {
      question: "Will my website show up on Google as soon as it goes live?",
      reponse: "It’s built to be search-engine friendly, but visibility builds over time, through useful content that’s regularly updated.",
    },
    {
      question: "Who takes care of hosting and updates?",
      reponse:
        "Updates are covered by a monthly maintenance subscription, priced upfront in the quote. Hosting is a separate subscription: we manage it for you, or work with your current host.",
    },
  ],
} as const satisfies PageWeb;
