import type { PageLogiciel } from "../../service-page-types";

/** The “Software development” page in English (see `../../fr/service-pages/logiciel.ts`). */
export const software = {
  key: "software",
  metaTitle: "Software development in Brussels · Synode Agency",
  metaDescription:
    "Whether it’s an internal tool, a client portal or a SaaS platform, Synode builds the software you have in mind: robust, secure and made to last. Free 30-min call.",

  heros: {
    titre: "Software built for *the people who use it.*",
    texte:
      "Internal tools, portals and SaaS platforms for your team, your clients or a whole market. We build the software you have in mind: robust, secure and made to last.",
  },

  offres: {
    nom: "What we build",
    note: "Seven types of software",
    titre: "_We build_ SaaS platforms, internal tools, client portals and MVPs.",
    saas: {
      titre: "SaaS platforms",
      texte: "Software you sell to your own customers by subscription: accounts, payments, an admin area and a separate space for each customer.",
      pour: "For founders and companies launching a product",
      ecran: {
        menu: ["Clients", "Subscriptions", "Payments", "Admin"],
        titre: "Your customers",
        lignes: [
          { nom: "Client A", etat: "subscribed" },
          { nom: "Client B", etat: "subscribed" },
          { nom: "Client C", etat: "on trial" },
        ],
      },
    },
    metier: {
      titre: "Business web applications",
      texte: "The software that replaces your Excel files, your emails and your patched-together tools, built around the way you work.",
      pour: "For companies and freelancers",
      ecran: {
        remplaces: [
          { nom: "Excel files", etat: "replaced" },
          { nom: "Emails", etat: "replaced" },
        ],
        application: { nom: "Your app", etat: "live" },
      },
    },
    bureau: {
      titre: "Desktop software",
      texte: "Software installed on your team’s computers, which works even offline and connects to your other tools.",
      pour: "For companies that work on computers every day",
      ecran: {
        connexion: { nom: "Internet connection", etat: "offline" },
        logiciel: { nom: "Your software", etat: "working" },
      },
    },
    interne: {
      titre: "Internal tools and back office",
      texte: "Scheduling, field jobs, stock, quotes, invoicing: one tool for your team, with the right access for everyone.",
      pour: "For teams from a few people to several hundred",
      ecran: { outils: ["Schedule", "Stock", "Quotes", "Invoicing"], acces: "Access: manager" },
    },
    portail: {
      titre: "Client portals",
      texte: "An online space where your clients track their cases, upload their documents and find their invoices.",
      pour: "For service companies and freelancers",
      ecran: {
        titre: "Client area",
        lignes: [
          { nom: "Your file", etat: "in progress" },
          { nom: "Your documents", etat: "uploaded" },
          { nom: "Your invoices", etat: "to download" },
        ],
      },
    },
    mvp: {
      titre: "MVPs",
      texte: "A solid first version of your idea, tested by real users and designed to grow from there.",
      pour: "For founders and start-ups",
      ecran: { idee: "Idea", version: "Version 1", suite: "Next" },
    },
    reprise: {
      titre: "Taking over existing software",
      texte: "Your tool was built by someone who is no longer around. We take it over, stabilise it and keep it evolving.",
      pour: "For those who don’t want to start from scratch",
      ecran: [
        { quoi: "The existing code", action: "We take it over" },
        { quoi: "The bugs", action: "We stabilise" },
        { quoi: "What’s next", action: "We develop it further" },
      ],
    },
  },

  exemples: {
    coory: { etiquette: "Platform · Coach workspace", texte: "The platform we’re building for GLB Coaching: athletes, programmes, calendar and payments, in one place." },
    nexus: { etiquette: "Our in-house tool · B2B prospecting", texte: "Our own prospecting software, built around the way we work, from finding companies to the first contact." },
  },

  conseil: {
    nom: "Our advice",
    note: "Depending on your needs",
    texte:
      "Custom software is an investment. For invoicing, scheduling or email marketing, an off-the-shelf tool often does the job. If your tools don’t talk to each other, an integration is sometimes enough. Custom software makes sense when your way of working is unique to you, and a SaaS platform when you want to sell your software to others.",
    promesse: "We’ll tell you which on the very first call.",
    besoins: [
      { besoin: "Invoicing, scheduling, email marketing", reponse: "→ An off-the-shelf tool" },
      { besoin: "Tools that don’t talk to each other", reponse: "→ An integration" },
      { besoin: "A way of working unique to you", reponse: "→ Custom software" },
      { besoin: "A product to sell on subscription", reponse: "→ A SaaS platform" },
    ],
  },

  compris: {
    nom: "Included",
    note: "In every build",
    titre: "What’s included in *every build*.",
    cartes: [
      { titre: "Access tailored to each person", texte: "An employee, a manager and a client don’t see the same information. You decide who can view, edit or delete what." },
      { titre: "Automatic backups", texte: "Your data is copied every day. If something goes wrong, it can be restored." },
      { titre: "Change history", texte: "You know who changed what, and when. A mistake is easy to find and fix." },
      { titre: "Secure sign-in", texte: "Protected passwords, two-factor authentication if needed and encrypted communications." },
      { titre: "Tests before every update", texte: "We check that a new version doesn’t break what already worked." },
      { titre: "Clear, documented code", texte: "Another developer can take over your software without relearning everything." },
    ],
    suite: "Once the project is paid for, the code belongs to you. If you ever change providers, you take everything with you: the code, the data and the documentation.",
  },

  deroulement: {
    nom: "The process",
    note: "5 steps",
    titre: "How we run a _software project_.",
    texte: "You always know where your software stands, and nothing is developed without your approval.",
    etapes: [
      { titre: "Scoping", texte: "Free of charge: we get to know your business and write down what the software must do, the timeline and the price, with the workings shown." },
      { titre: "Mock-ups", texte: "You see the screens before development and approve them with your team." },
      { titre: "Development", texte: "We move forward in stages and you test each part as we go, on your real cases." },
      { titre: "Go-live", texte: "We install the software, import your data and train the people who will use it." },
      { titre: "Ongoing development", texte: "The software grows with you: maintenance and updates by subscription, new features on a quote." },
    ],
  },

  appel: {
    titre: "What software would you like to *build*?",
    texte: "A tool for your team, a portal for your clients or a platform to sell: describe it in one sentence, and on a 30-minute call we’ll tell you where to start.",
  },

  questions: [
    {
      question: "Does the code belong to us?",
      reponse: "Yes, once the project is paid for. The code, the data and the documentation belong to you. You can change providers without starting from scratch.",
    },
    {
      question: "How much does custom software cost?",
      reponse:
        "It depends on the scope. The written scope, free of charge, details what we build, the timeline and the price, with the workings shown. The signed quote then fixes the price, before any development starts.",
    },
    { question: "Can we start small?", reponse: "Yes. We can start with a first version limited to the essentials, then add features once the tool has been adopted." },
    {
      question: "Can you take over software built by someone else?",
      reponse: "Yes. We first analyse the existing code and tell you honestly whether it’s better to keep developing it or to start again on solid foundations.",
    },
    {
      question: "Is there funding available for software?",
      reponse:
        "Depending on your region and your project, public digitalisation grants may cover part of the cost. We tell you which ones to look into during scoping.",
    },
    { question: "What happens after delivery?", reponse: "Maintenance and security updates are covered by a monthly subscription, priced upfront in the quote. Each new feature gets its own quote." },
  ],
} as const satisfies PageLogiciel;
