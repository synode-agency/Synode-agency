import { ROUTES } from "@/lib/routes";
import type { SiteContent } from "../types";

/* The Services page of the V2 redesign (18/12/2026, see fr/services.ts). */
export const services = {
  metaTitle: "Services · Software, AI, integrations, websites · Synode Agency",
  metaDescription:
    "Custom software, AI and automation, integrations, websites and mobile apps: four services, from freelancers to large companies.",

  heros: {
    etiquette: "Our services",
    titre: "Four services to move your business *forward*.",
    texte:
      "For companies and freelancers alike, we build what’s missing, connect what already exists and add AI when it genuinely helps.",
    realisations: "See our work",
  },

  approche: {
    titre: "Company or freelancer, ~everyone has\ntheir own tools, data and *rules*.",
    texte:
      "We don’t sell off-the-shelf solutions: we build custom software, connect what already exists and add artificial intelligence only when it genuinely helps.",
  },

  idealSi: "Ideal if",
  decouvrir: "Explore this service",
  items: [
    {
      key: "software",
      nom: "Software development",
      titre: "Software built for *the people who use it*.",
      texte:
        "For your team, your clients or an entire market, we build the desktop software, web app or SaaS platform you have in mind: robust and secure.",
      livrables: [
        "Desktop software, web apps, SaaS platforms",
        "Internal tools, client portals, MVPs",
        "Accounts, role-based access, backups, change history",
      ],
      ideal: "you run your business on spreadsheets, or on a tool you’ve outgrown.",
      exemple: { label: "Example: Coory", route: `${ROUTES.work}/coory` },
      image: "/images/services/hero-logiciel-blocs-ordinateur.webp",
      alt: "Hands assembling concrete blocks in a dim blue light",
      focus: "86% 50%",
    },
    {
      key: "ai",
      nom: "AI & automation",
      titre: "AI at work on *your real files*.",
      texte:
        "We automate repetitive tasks and put AI to work on your tools and documents: time saved, with human oversight at the level you choose.",
      livrables: [
        "Repetitive tasks automated: follow-ups, quotes, data entry",
        "AI agents that sort, draft, reply and act in your tools",
        "Limited access, human approval, tested on your real cases",
      ],
      ideal: "your team spends hours on repetitive tasks or searching for information.",
      exemple: { label: "Example: Nexus", route: `${ROUTES.work}/nexus` },
      image: "/images/services/hero-ia-lumiere-ordinateur.webp",
      alt: "A silhouette crossed by a veil of blue light",
      focus: "78% 40%",
    },
    {
      key: "connect",
      nom: "Integration &\nconnected systems",
      titre: "Tools that finally *talk to each other*.",
      texte:
        "CRM, accounting, online shop, calendar: we connect your tools so your data is accurate everywhere, with no double entry. And your invoicing moves to Peppol.",
      livrables: [
        "API, CRM, ERP and invoicing connections",
        "Duplicates and errors handled, alerts when a flow gets stuck",
        "Every flow documented",
      ],
      ideal: "you keep typing the same information from one tool into another.",
      exemple: null,
      image: "/images/services/hero-integration-fibres-ordinateur.webp",
      alt: "Glass tubes crossing and joining against a midnight blue background",
      focus: "82% 50%",
    },
    {
      key: "web",
      nom: "Websites &\nmobile apps",
      titre: "An online presence *that reflects you*.",
      texte: "Fast, polished websites and iPhone and Android apps, connected to your tools.",
      livrables: [
        "Brochure websites, online shops, online booking and payments",
        "Client areas and admin dashboards",
        "iPhone and Android apps, published on the app stores",
        "Performance, accessibility, GDPR",
      ],
      ideal: "your website no longer reflects your business, or you don’t have one yet.",
      exemple: { label: "Our client websites", route: ROUTES.work },
      image: "/images/services/hero-web-vitre-ordinateur.webp",
      alt: "A finger brushing a pane of glass lit in blue",
      focus: "80% 55%",
    },
  ],

  inclus: {
    etiquette: "Included",
    titre: "Included in *every project*.",
    texte: "We don’t stop at delivery: you walk away with a project that is live, understood and documented.",
    items: [
      {
        titre: "Installation",
        texte: "Website launched, app published, software or AI agent up and running, with your data.",
        image: "/images/services/inclus-installation.webp",
        alt: "Glass tubes joined by a metal fitting",
      },
      {
        titre: "Training",
        texte: "Your team learns to use it on your own cases, so everyone can work independently.",
        image: "/images/services/inclus-formation.webp",
        alt: "A hand touching a row of glass panels",
      },
      {
        titre: "Documentation",
        texte: "A clear guide to what was delivered: access, settings, procedures.",
        image: "/images/services/inclus-documentation.webp",
        alt: "Metal blades traced by a thread of light",
      },
      {
        titre: "Support",
        texte: "After launch, we stay available for the handover period set out in the quote.",
        image: "/images/services/inclus-accompagnement.webp",
        alt: "Two hands around a ribbon of light",
      },
    ],
    abonnement:
      "After that, maintenance (security updates, fixes, ongoing support) is covered by a *monthly subscription*, priced in the quote from the start. Supplier services (hosting, AI) are separate subscriptions, and each new feature gets its own quote.",
  },

  tarifs: {
    etiquette: "Pricing",
    titre: "How we price *your project*.",
    texte: "No guesswork: every project is priced individually, in writing, before we start.",
    etapes: [
      {
        titre: "A first call, *free of charge*.",
        texte: "30 minutes to understand your business and what you’d like to improve.",
      },
      {
        titre: "A *written* scope.",
        texte: "Also free of charge: what we propose, how, why, and the price worked out in detail.",
      },
      {
        titre: "A *signed* quote.",
        texte:
          "The price of the project and of its maintenance. Supplier subscriptions are shown separately. Nothing starts until you sign.",
      },
    ],
  },

  faq: {
    titre: "Common *questions*.",
    texte: "Another question? Ask it on the call, or write to us.",
    ecrire: "Write to us",
    items: [
      {
        q: "How long does a project take?",
        a: "It depends on the scope, the number of tools to connect, the availability of your data and the testing required. The schedule is set in writing before we start.",
      },
      {
        q: "Who pays for AI and hosting costs?",
        a: "You do. They are separate subscriptions, monthly or yearly depending on the supplier, and shown in the quote. We manage them for you, or you sign up directly with the providers.",
      },
      {
        q: "What happens to our data?",
        a: "Each tool only accesses the data it needs, every action is logged, and you choose which actions need your approval. Your data stays yours, hosted in Europe when required.",
      },
      {
        q: "What if the AI gets it wrong?",
        a: "You choose the level of control: approve every action, only sensitive ones, or let the AI handle it within the limits you set.",
      },
      {
        q: "Can the solution evolve?",
        a: "Yes. Each new feature gets its own quote, approved in writing before it’s built.",
      },
    ],
  },

  autres: {
    titre: "Our other *services*.",
    items: [
      { key: "software", nom: "Software development", ligne: "Desktop, web and SaaS software" },
      { key: "ai", nom: "AI & automation", ligne: "AI agents, automations" },
      { key: "connect", nom: "Integration & connected systems", ligne: "CRM, accounting, invoicing, APIs" },
      { key: "web", nom: "Websites & mobile apps", ligne: "Websites, iPhone and Android" },
    ],
  },

  appelFinal: {
    titre: "Which service *to start with*?",
    texte:
      "Whether it’s software, AI, tools to connect, a website or an app, describe your project in one sentence and we’ll help you choose on a 30-minute call.",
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
      points: ["API, CRM, ERP and invoicing connections", "Duplicates and errors handled, alerts when a flow gets stuck", "Every flow documented"],
    },
    web: {
      titre: "An online presence that reflects you.",
      texte: "Fast, polished websites and iPhone and Android apps, connected to your tools.",
      points: [
        "Brochure websites, online shops, online booking and payments",
        "Client areas and admin dashboards",
        "iPhone and Android apps, published on the app stores",
        "Performance, accessibility, GDPR",
      ],
    },
  },
} as const satisfies SiteContent["services"];
