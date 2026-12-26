import type { PageIa } from "../../service-page-types";

/** The “AI & automation” page in English (see `../../fr/service-pages/ia.ts`). */
export const ai = {
  metaTitle: "AI agents and automation in Brussels · Synode Agency",
  metaDescription: "AI agents connected to your tools and documents, tested on your real files: you decide what they can do on their own. Free 30-min call.",

  heros: {
    titre: "AI agents and automation: AI at work on *your real files.*",
    texte: "AI agents connected to your tools and your documents. They prepare, sort and reply, and you decide what they can do on their own.",
  },

  solutions: {
    nom: "What we set up",
    titre: "We set up AI agents, automations, analysis and _reporting_.",
    agents: {
      titre: "AI agents",
      texte:
        "They carry out a task from start to finish in your tools, and hand control back to you when a decision is yours to make. An AI agent can also work internally: it answers your team’s questions using your own information.",
      pour: "For teams buried in repetitive tasks or searches",
      ecran: { titre: "Quote to approve", demande: "Customer enquiry", etat: "prepared by the agent", modifier: "Edit", valider: "Approve" },
    },
    automatisations: {
      titre: "Smart automations",
      texte: "Workflows where AI makes the simple decisions and leaves the rest to you.",
      pour: "For companies and freelancers",
      ecran: { titre: "Request received", simple: { nom: "Simple case", etat: "handled" }, delicat: { nom: "Tricky case", etat: "for you" } },
    },
    rapports: {
      titre: "Analysis and reporting",
      texte: "AI gathers your figures and writes the summaries you still prepare by hand.",
      pour: "For directors and managers",
      ecran: { titre: "Summary", nom: "Written by AI", etat: "to review" },
    },
    formation: {
      titre: "Training your teams",
      texte: "Learning to use AI day to day, on your own cases, while keeping your data under control.",
      pour: "For every team that wants to get started",
      ecran: { question: "How do I summarise this file?", reponse: "Let’s do it together, on your case." },
    },
  },

  exemples: {
    nexus: { etiquette: "Our in-house tool · B2B prospecting", texte: "AI finds and qualifies companies, then drafts a first message. Every message is approved by a person." },
    coory: { etiquette: "Platform · Coach workspace", texte: "The AI assistant prepares sessions, programmes and tasks from a simple request, and the coach approves." },
  },

  cas: {
    nom: "Real cases",
    titre: "AI agents that prepare your quotes, answer your customers, know your documents and *process your invoices*.",
    texte: "No gimmicks: agents that work inside your tools, on tasks that matter to your business. Click a case to see what it involves.",
    choisir: "Choose a case",
    savoir: "What takes real expertise",
    exemple: "For example",
    liste: [
      {
        titre: "Quotes from incomplete requests",
        texte:
          "Requests come in by email or through a form, with a plan, photos or three lines of text. The agent reads them, finds the client in your CRM, applies your price list and margins, and prepares a detailed quote. If information is missing, it drafts the question to ask the client.",
        savoir:
          "Connecting the agent to your prices, your stock and your past quotes, teaching it your calculation rules, then testing its quotes on your real files before trusting it.",
        exemple: "A complete quote ready to review, instead of half a day of calculations.",
      },
      {
        titre: "Connected customer service",
        texte:
          "Where’s my order? When is the technician coming? What’s this amount on my invoice? The agent answers in French, Dutch or English using the real data in your tools, checks the customer’s identity before discussing their account and passes tricky cases to the right person, with a summary.",
        savoir:
          "A wrong answer to a customer is costly. You have to limit what the agent is allowed to say, measure the quality of its answers and correct its behaviour over time.",
        exemple: "Repetitive questions handled around the clock, within the limits you set, while your team keeps the exchanges that matter.",
      },
      {
        titre: "An AI agent across all your documentation",
        texte:
          "Procedures, contracts, technical data sheets, past correspondence: thousands of documents spread across several tools. The agent answers questions about them, cites its sources, updates itself when a document changes and says clearly when it doesn’t know.",
        savoir:
          "Each person should see only what they’re allowed to see: someone in HR, a salesperson and a subcontractor don’t have the same access. That’s what separates a prototype from a tool you can roll out.",
        exemple: "A sourced answer in seconds, with no information leaking between departments.",
      },
      {
        titre: "Incoming invoices & documents",
        texte:
          "Supplier invoices, purchase orders, contracts, scanned forms: the agent reads each document, extracts the information, checks it against the order and the delivery, then enters it into your accounting system, within the limits you set.",
        savoir:
          "Different formats, poor-quality scans, duplicates, amounts that don’t match: the agent must spot anomalies and set questionable cases aside for human review.",
        exemple: "No more re-keying, and discrepancies flagged before payment.",
      },
    ],
  },

  controle: {
    nom: "Control",
    titre: "_You_ set the rules.",
    texte: "For each task, you choose how far the AI can go. You can change this setting at any time.",
    autonomie: "AI autonomy",
    niveaux: [
      { titre: "You approve everything", texte: "The AI prepares, you review and approve each action before it goes out. Ideal for getting started." },
      { titre: "Only what’s sensitive", texte: "The AI handles simple tasks on its own. Anything involving a customer, money or sensitive data waits for your approval." },
      { titre: "The AI handles it", texte: "The AI handles well-established tasks on its own. Every action is logged and can be reviewed at any time." },
    ],
  },

  demarrage: {
    nom: "Getting started",
    titre: "How we start *an AI project*.",
    texte: "We start small, on a specific case, and measure the result before going further.",
    etapes: [
      { titre: "Scoping", texte: "Free of charge: we analyse your processes and your data to spot the tasks where AI will really make a difference." },
      { titre: "Prototype", texte: "A first agent on a specific case, to measure its reliability before going further." },
      { titre: "Integration", texte: "We connect it to your tools, with access rights, approval rules and alerts." },
      { titre: "Monitoring", texte: "We measure the quality of the results over time and improve the agent." },
    ],
    suite: "Is your data scattered across files, emails and several tools? Sorting that out is often the real first step, and we take care of it too.",
  },

  limites: {
    nom: "Our limits",
    titre: "What we _won’t do_.",
    texte: "That’s also why every project starts with a written scope.",
    points: [
      "Connect an AI to all your data without limiting its access.",
      "Promise you it will never make mistakes.",
      "Add AI where a simple rule is enough.",
    ],
  },

  appel: {
    titre: "What do you want to *automate*?",
    texte: "Quotes, follow-ups, replies, documents to sort: describe the task in one sentence, and on a 30-minute call we’ll tell you whether AI can really help.",
  },

  questions: [
    { question: "Does our data need to be perfectly organised to start?", reponse: "No. Scoping shows what can be used as it is and what needs organising first. That’s often where we start." },
    { question: "Is our data used to train the AI?", reponse: "No. We use professional AI services whose terms rule out training on your data, and we confirm this in writing in the scope." },
    { question: "Which AI models do you use?", reponse: "We choose the model based on the task, the language and your confidentiality requirements, and we can switch if a better one comes along." },
    {
      question: "How much does AI cost day to day?",
      reponse: "AI usage costs are listed separately from development in the quote. The quote gives an estimate of what it will cost to run each month.",
    },
  ],
} as const satisfies PageIa;
