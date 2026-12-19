import type { PageLogiciel } from "../../service-page-types";

/** The “Software development” page of the V2 redesign (18/12/2026), the English version of `fr/service-pages/logiciel.ts`. */
export const software = {
  key: "software",
  metaTitle: "Software development in Brussels · Synode Agency",
  metaDescription:
    "Whether it’s an internal tool, a client portal or a SaaS platform, Synode builds the software you have in mind: robust, secure and made to last. Free 30-min call.",

  heros: {
    etiquette: "Software development",
    titre: "Software designed\nfor *the people who use it*.",
    texte:
      "Internal tools, portals and SaaS platforms for your team, your clients or a whole market. We build the software you have in mind: robust, secure and made to last.",
    exemple: "See an example",
    image: "/images/services/hero-logiciel-blocs-ordinateur.webp",
    alt: "Hands assembling concrete blocks in a dim blue light",
    focus: "70% 55%",
  },

  offres: {
    etiquette: "What we build",
    titre: "Seven ways to *work better*.",
    texte: "From a first MVP to a platform sold on subscription, every piece of software is built around the way you work.",
    pour: "For",
    items: [
      {
        icone: "fenetre",
        forme: "grande",
        titre: "Business web applications",
        texte:
          "The software that replaces your Excel files, your emails and your patched-together tools, built around the way you work.",
        pour: "companies and freelancers",
      },
      {
        icone: "couches",
        forme: "normale",
        titre: "SaaS platforms",
        texte:
          "Software you sell to your own customers by subscription: accounts, payments, an admin area and a separate space for each customer.",
        pour: "founders and companies launching a product",
      },
      {
        icone: "grille",
        forme: "normale",
        titre: "Internal tools and back office",
        texte: "Scheduling, field jobs, stock, quotes, invoicing: one tool for your team, with the right access for everyone.",
        pour: "teams from a few people to several hundred",
      },
      {
        icone: "portail",
        forme: "normale",
        titre: "Client portals",
        texte: "An online space where your clients track their cases, upload their documents and find their invoices.",
        pour: "service companies and freelancers",
      },
      {
        icone: "ecran",
        forme: "normale",
        titre: "Desktop software",
        texte: "Software installed on your team’s computers, which works even offline and connects to your other tools.",
        pour: "companies that work on computers every day",
      },
      {
        icone: "drapeau",
        forme: "normale",
        titre: "MVPs",
        texte: "A solid first version of your idea, tested by real users and designed to grow from there.",
        pour: "founders and startups",
      },
    ],
    reprise: {
      icone: "reprise",
      titre: "Taking over existing software",
      texte:
        "Your tool was built by someone who is no longer around: we take it over, stabilise it and keep it evolving, without starting from scratch.",
      bouton: "Let’s talk",
    },
  },

  exemple: {
    id: "example",
    titre: "Live software, *used every day*.",
    categorie: "GLB Coaching · Coaching platform",
    nom: "Coory, a coach’s whole job *in one tool*.",
    texte:
      "The platform we’re building for GLB Coaching: athletes, programmes, calendar and payments in one place, with an AI assistant whose every action the coach approves.",
    points: ["Coach workspace on desktop and mobile", "Programmes exported as PDF", "In beta, used every day by the coach"],
    etude: "Read the case study",
    nexus: "Nexus, our in-house tool",
    image: { src: "/images/realisations/apercu-coory.png", largeur: 1708, hauteur: 1110, alt: "Coory on a computer and a phone", fond: "#eef2f8" },
  },

  conseil: {
    titre: "Custom software, *only when it’s needed*.",
    texte:
      "Custom software is an investment. Depending on your needs, an off-the-shelf tool or an integration is sometimes enough. We’ll tell you on the very first call.",
    items: [
      { besoin: "Invoicing, scheduling, email marketing", reponse: "An off-the-shelf tool" },
      { besoin: "Tools that don’t talk to each other", reponse: "An integration" },
      { besoin: "A way of working unique to you", reponse: "Custom software" },
      { besoin: "A product to sell on subscription", reponse: "A SaaS platform" },
    ],
  },

  compris: {
    titre: "What’s included *in every build*.",
    items: [
      {
        icone: "cle",
        titre: "Access tailored to everyone",
        texte: "An employee, a manager and a client don’t see the same information. You decide who can view, edit or delete what.",
      },
      { icone: "base", titre: "Automatic backups", texte: "Your data is copied every day. If something goes wrong, it can be restored." },
      { icone: "historique", titre: "Change history", texte: "You know who changed what, and when. A mistake is easy to find and fix." },
      { icone: "cadenas", titre: "Secure sign-in", texte: "Protected passwords, two-factor authentication if needed and encrypted communications." },
      { icone: "bouclier", titre: "Tests before every update", texte: "We check that a new version doesn’t break what already worked." },
      { icone: "code", titre: "Clear, documented code", texte: "Another developer can take over your software without relearning everything." },
    ],
    propriete:
      "Once the project is paid for, the code *belongs to you*. If you ever change providers, you take everything with you: the code, the data and the documentation.",
  },

  deroule: {
    titre: "How we run *a software project*.",
    texte: "You always know where your software stands, and nothing is developed without your approval.",
    etapes: [
      {
        titre: "Scoping",
        texte: "Free of charge: we get to know your business and write down what the software must do, the timeline and the price, with the workings shown.",
        etiquette: "Free",
      },
      { titre: "Signed quote", texte: "The price of the project and of its maintenance. Nothing starts until you sign.", etiquette: null },
      { titre: "Mock-ups", texte: "You see the screens before development and approve them with your team.", etiquette: null },
      { titre: "Development", texte: "We move forward in stages and you test each part as we go, on your real cases.", etiquette: null },
      { titre: "Go-live", texte: "We install the software, import your data and train the people who will use it.", etiquette: null },
      { titre: "Ongoing development", texte: "Maintenance and updates by subscription, new features quoted separately.", etiquette: null },
    ],
  },

  faq: [
    {
      q: "Does the code belong to us?",
      a: "Yes, once the project is paid for. The code, the data and the documentation belong to you. You can change providers without starting from scratch.",
    },
    {
      q: "How much does custom software cost?",
      a: "It depends on the scope. The written scope, free of charge, details what we build, the timeline and the price, with the workings shown. The signed quote then fixes the price, before any development starts.",
    },
    {
      q: "Can we start small?",
      a: "Yes. We can start with a first version limited to the essentials, then add features once the tool has been adopted.",
    },
    {
      q: "Can you take over software built by someone else?",
      a: "Yes. We first analyse the existing code and tell you honestly whether it’s better to keep developing it or to start again on solid foundations.",
    },
    {
      q: "Is there funding available for software?",
      a: "Depending on your region and your project, public digitalisation grants may cover part of the cost. We tell you which ones to look into during scoping.",
    },
    {
      q: "What happens after delivery?",
      a: "Maintenance and security updates are covered by a monthly subscription, priced upfront in the quote. Each new feature gets its own quote.",
    },
  ],

  appelFinal: {
    titre: "What software would you like to *build*?",
    texte:
      "A tool for your team, a portal for your clients or a platform to sell: describe it in one sentence, and on a 30-minute call we’ll tell you where to start.",
  },
} as const satisfies PageLogiciel;
