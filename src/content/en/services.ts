import type { SiteContent } from "../types";

/** The Services page in English (see `../fr/services.ts`). */
export const services = {
  metaTitle: "Services · Software, AI, integrations, websites · Synode Agency",
  metaDescription: "Custom software, AI and automation, integrations, websites and mobile apps: four services, from freelancers to large companies.",

  heros: {
    titre: "Four services to move your business *forward.*",
    texte: "For companies and freelancers alike, we build what’s missing, connect what already exists and add AI when it genuinely helps.",
  },

  approche: {
    nom: "Our approach",
    titre: "Company or freelancer, everyone has their own tools, data and _rules_.",
    texte: "We don’t sell off-the-shelf solutions: we build custom software, connect what already exists and add artificial intelligence only when it genuinely helps.",
  },

  liste: {
    nom: "Our services",
    titre: "Four services to build, automate, connect and *launch*.",
  },

  fiches: {
    software: {
      titre: "Software built for the people who use it.",
      texte: "For your team, your clients or an entire market, we build the desktop software, web app or SaaS platform you have in mind: robust and secure.",
      points: [
        "Desktop software, web apps, SaaS platforms",
        "Internal tools, client portals, MVPs",
        "Accounts, role-based access, backups, change history",
      ],
    },
    ai: {
      titre: "AI at work on your real files.",
      texte: "We automate repetitive tasks and put AI to work on your tools and documents: time saved, with human oversight at the level you choose.",
      points: [
        "Repetitive tasks automated: follow-ups, quotes, data entry",
        "AI agents that sort, draft, reply and act in your tools",
        "Limited access, human approval at the level you choose, tested on your real cases",
      ],
    },
    connect: {
      titre: "Tools that finally talk to each other.",
      texte: "CRM, accounting, online shop, calendar: we connect your tools so your data is accurate everywhere, with no double entry.",
      points: ["API, CRM, ERP and invoicing\u00a0connections", "Duplicates and errors handled, alerts when a flow gets stuck", "Every flow documented"],
    },
    web: {
      titre: "An online presence that reflects you.",
      texte: "Fast, polished websites and iPhone and Android apps, connected to your tools.",
      points: [
        "Brochure websites, online shops, online booking and\u00a0payments",
        "Client areas and admin dashboards",
        "iPhone and Android apps, published on the app stores",
        "Performance, accessibility,\u00a0GDPR",
      ],
    },
  },

  inclus: {
    nom: "Included",
    titre: "Included in _every project_.",
    texte: "Software, AI, integrations, website or app: we don’t stop at delivery. You walk away with a project that is live, understood and documented.",
    voir: "Show details",
    installation: {
      titre: "Installation",
      texte: "Website launched, app published, software or AI agent up and running, with your data.",
      detail:
        "We handle the setup: hosting and domain name, publishing on the App Store and Google Play, setup on your servers or in the cloud. Hosting is included in the maintenance, and other subscriptions are shown in the quote.",
    },
    formation: {
      titre: "Training",
      texte: "Depending on the project, your team learns to use it: app, software or AI agent.",
      detail:
        "We show your team how to use it day to day: editing the website’s content, using the app, the software or the AI agent. We use your own cases, so everyone can work independently.",
    },
    documentation: {
      titre: "Documentation",
      texte: "A clear guide to what was delivered: access, settings, procedures.",
      detail: "You get a clear guide: access, settings, procedures and, for an integration, what flows between your tools. Your team, or another provider, can take over.",
    },
    accompagnement: {
      titre: "Support",
      texte: "After launch, we stay available for the handover period set out in the quote.",
      detail: "After launch, we answer your questions, fix what needs fixing and fine-tune the settings, throughout the handover period set out in the quote.",
    },
    suite:
      "After delivery, maintenance (hosting, security updates, fixes, ongoing support) is covered by a monthly subscription, priced in the quote from the start. Other supplier services, such as AI, are separate subscriptions, and each new feature gets its own quote.",
  },

  chiffrage: {
    nom: "Pricing",
    titre: "How we price your project, every step, with *no surprises*.",
    etapes: [
      { titre: "A first call, free of charge.", texte: "30 minutes to understand your business and what you’d like to improve." },
      { titre: "A written scope.", texte: "Also free of charge: what we propose, how, why, and the price worked out in detail." },
      { titre: "A detailed quote.", texte: "The price of the project and of its maintenance, hosting included. Other supplier subscriptions are shown separately, from the start." },
    ],
  },

  appel: {
    titre: "Which service *to start with*?",
    texte: "Whether it’s software, AI, tools to connect, a website or an app, describe your project in one sentence and we’ll help you choose on a 30-minute call.",
  },

  questions: [
    {
      question: "How long does a project take?",
      reponse:
        "It depends on the scope, the number of tools to connect, how available your data is and the testing needed. The schedule is agreed in writing before work starts.",
    },
    {
      question: "Who pays for AI and hosting costs?",
      reponse:
        "Hosting is included in your maintenance subscription. AI costs are a separate subscription, monthly or yearly depending on the supplier, and shown in the quote. We manage it for you, or you sign up directly with the supplier.",
    },
    {
      question: "What happens to our data?",
      reponse:
        "Each tool only accesses the data it needs, every action is logged, and you choose which actions need your approval. Your data stays yours, hosted in Europe when required.",
    },
    { question: "What if the AI gets it wrong?", reponse: "You choose the level of control: approve every action, only sensitive ones, or let the AI handle it within the limits you set." },
    { question: "Can the solution evolve?", reponse: "Yes. Each new feature gets its own quote, approved in writing before it’s built." },
  ],
} as const satisfies SiteContent["services"];
