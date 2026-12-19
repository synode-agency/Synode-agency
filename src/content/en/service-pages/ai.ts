import type { PageIa } from "../../service-page-types";

/** THE “ARTIFICIAL INTELLIGENCE & AUTOMATION” PAGE (`/en/services/ai-automation`), the English version of `fr/service-pages/ia.ts`. */
export const ai = {
  key: "ai",
  metaTitle: "AI agents and automation in Brussels · Synode Agency",
  metaDescription:
    "AI agents connected to your tools and documents, tested on your real files: you decide what they can do on their own. Free 30-min call.",

  heros: {
    etiquette: "AI agents and automation",
    titre: "AI put to work\non *your real files*.",
    texte:
      "AI agents connected to your tools and your documents. They prepare, sort and reply, and you decide what they can do on their own.",
    cas: "See real use cases",
    image: "/images/services/hero-ia-lumiere-ordinateur.webp",
    alt: "A silhouette crossed by a veil of blue light",
    focus: "70% 40%",
  },

  offres: {
    etiquette: "What we set up",
    titre: "Four ways to *put AI to work*.",
    texte: "We start small, on one specific task, and measure the result before going further.",
    pour: "For",
    items: [
      {
        icone: "etincelles",
        forme: "grande",
        titre: "AI agents",
        texte:
          "They carry out a task from start to finish in your tools, and hand control back to you when a decision is yours to make. An AI agent can also answer your team’s questions using your own information.",
        pour: "teams swamped by repetitive tasks or endless searches for information",
      },
      {
        icone: "flux",
        forme: "normale",
        titre: "Smart automations",
        texte: "Workflows where AI makes the simple decisions and leaves the rest to you.",
        pour: "companies and freelancers",
      },
      {
        icone: "barres",
        forme: "normale",
        titre: "Analysis and reporting",
        texte: "AI gathers your figures and writes the summaries you still prepare by hand.",
        pour: "executives and managers",
      },
      {
        icone: "formation",
        forme: "large",
        titre: "Training your teams",
        texte: "Learning to use AI day to day, on your own cases, while keeping your data under control.",
        pour: "every team that wants to get started",
      },
    ],
  },

  cas: {
    id: "use-cases",
    etiquette: "Use cases",
    titre: "No gimmicks: *tasks that matter*.",
    texte: "Agents that work inside your tools. Pick a case to see what it involves.",
    libelle: "Use cases",
    savoir: "What takes real expertise",
    exemple: "For example",
    items: [
      {
        onglet: "Quotes from incomplete requests",
        description:
          "Requests come in by email or through a form, with a plan, photos or three lines of text. The agent reads them, finds the client in your CRM, applies your price list and margins, and prepares a detailed quote. If information is missing, it drafts the question to ask the client.",
        savoir:
          "Connecting the agent to your prices, your stock and your past quotes, teaching it your calculation rules, then testing its quotes on your real files before trusting it.",
        exemple: "A complete quote ready to review, instead of half a day of calculations.",
      },
      {
        onglet: "Connected customer service",
        description:
          "Where’s my order? When is the technician coming? What’s this amount on my invoice? The agent answers in French, Dutch or English using the real data in your tools, checks the customer’s identity before discussing their account and passes tricky cases to the right person, with a summary.",
        savoir:
          "A wrong answer to a customer is costly. You have to limit what the agent is allowed to say, measure the quality of its answers and correct its behaviour over time.",
        exemple:
          "Repetitive questions handled around the clock, within the limits you set, while your team keeps the exchanges that matter.",
      },
      {
        onglet: "An AI agent on your documentation",
        description:
          "Procedures, contracts, technical data sheets, past correspondence: thousands of documents spread across several tools. The agent answers questions about them, cites its sources, updates itself when a document changes and says clearly when it doesn’t know.",
        savoir:
          "Each person should see only what they’re allowed to see: someone in HR, a salesperson and a subcontractor don’t have the same access. That’s what separates a prototype from a tool you can roll out.",
        exemple: "A sourced answer in seconds, with no information leaking between departments.",
      },
      {
        onglet: "Incoming invoices & documents",
        description:
          "Supplier invoices, purchase orders, contracts, scanned forms: the agent reads each document, extracts the information, checks it against the order and the delivery, then enters it into your accounting system, within the limits you set.",
        savoir:
          "Different formats, poor-quality scans, duplicates, amounts that don’t match: the agent must spot anomalies and set questionable cases aside for human review.",
        exemple: "No more re-keying, and discrepancies flagged before payment.",
      },
    ],
  },

  controle: {
    etiquette: "Human control",
    titre: "You set *the rules*.",
    texte: "For each task, you choose how far the AI can go. You can change this setting at any time.",
    libelle: "How far the AI can go",
    depart: 1,
    niveaux: [
      {
        titre: "You approve everything",
        texte: "The AI prepares, you review and approve each action before it goes out. Ideal for getting started.",
      },
      {
        titre: "Only what’s sensitive",
        texte:
          "The AI handles simple tasks on its own. Anything involving a customer, money or sensitive data waits for your approval.",
      },
      {
        titre: "The AI handles it",
        texte: "The AI handles well-established tasks on its own. Every action is logged and can be reviewed at any time.",
      },
    ],
    chemin: {
      titre: "The journey of a task handed to *an AI agent*.",
      etapes: [
        { titre: "A request comes in", texte: "An email, a form, a document or an alert in your tools.", vous: false },
        { titre: "The agent reads", texte: "It searches your information and applies your rules.", vous: false },
        { titre: "It prepares", texte: "The reply, the document or the action, ready to go.", vous: false },
        {
          titre: "You decide",
          texte: "At the level chosen above: approve everything, only what’s sensitive, or let the agent handle it within the limits you set.",
          vous: true,
        },
        { titre: "The action goes out", texte: "It is logged and can be reviewed at any time.", vous: false },
      ],
      phrase: "The agent prepares. You choose *what it can do on its own*.",
    },
  },

  exemple: {
    titre: "AI analyses, *a person approves*.",
    categorie: "Our in-house tool · B2B prospecting",
    nom: "Nexus, our *AI-powered* prospecting.",
    texte:
      "AI finds and qualifies companies, then drafts a first message. The decision to contact a company and every message sent are still approved by a person.",
    points: ["Company research and qualification by AI", "First message drafted, reviewed before sending", "In production at Synode"],
    etude: "Read the case study",
    coory: "Coory’s AI assistant",
    image: { src: "/images/realisations/apercu-nexus.png", largeur: 1736, hauteur: 980, alt: "Nexus on a computer and a phone" },
  },

  demarrage: {
    titre: "How we start *an AI project*.",
    texte: "We start small, on a specific case, and measure the result before going further.",
    etapes: [
      {
        titre: "Scoping",
        texte: "We analyse your processes and your data to spot the tasks where AI will really make a difference.",
        etiquette: "Free",
      },
      {
        titre: "Signed quote",
        texte: "The price of the project and of its maintenance, with AI usage costs listed separately. Nothing starts until you sign.",
        etiquette: null,
      },
      {
        titre: "Prototype",
        texte: "A first agent on a specific case, to measure its reliability before going further.",
        etiquette: null,
      },
      {
        titre: "Integration",
        texte: "We connect it to your tools, with access rights, approval rules and alerts.",
        etiquette: null,
      },
      { titre: "Monitoring", texte: "We measure the quality of the results over time and improve the agent.", etiquette: null },
    ],
    note: "Is your data scattered across files, emails and several tools? Sorting that out is often the real first step, and we take care of it too.",
  },

  refus: {
    titre: "What we *won’t do*.",
    texte: "That’s also why every project starts with a written scope.",
    items: [
      "Connect an AI to all your data without limiting its access.",
      "Promise you it will never make mistakes.",
      "Add AI where a simple rule is enough.",
    ],
  },

  faq: [
    {
      q: "Does our data need to be perfectly organised to start?",
      a: "No. Scoping shows what can be used as it is and what needs organising first. That’s often where we start.",
    },
    {
      q: "Is our data used to train the AI?",
      a: "No. We use professional AI services whose terms rule out training on your data, and we confirm this in writing in the scope.",
    },
    {
      q: "Which AI models do you use?",
      a: "We choose the model based on the task, the language and your confidentiality requirements, and we can switch if a better one comes along.",
    },
    {
      q: "How much does AI cost day to day?",
      a: "AI usage costs are listed separately from development in the quote. The quote gives an estimate of what it will cost to run each month.",
    },
  ],

  appelFinal: {
    titre: "What do you want to *automate*?",
    texte:
      "Quotes, follow-ups, replies, documents to sort: describe the task in one sentence, and on a 30-minute call we’ll tell you whether AI can really help.",
  },
} as const satisfies PageIa;
