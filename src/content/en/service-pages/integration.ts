import type { PageIntegration } from "../../service-page-types";

/** The “Integration & connected systems” page in English (see `../../fr/service-pages/integration.ts`). */
export const integration = {
  key: "connect",
  metaTitle: "Software integration, APIs and Peppol in Brussels · Synode Agency",
  metaDescription: "Synode connects HubSpot, Teamleader, Odoo, Exact, Yuki or Shopify so information entered once is accurate everywhere, and links your invoicing to Peppol.",

  heros: {
    titre: "Software integration: tools that finally *talk to each other.*",
    texte: "CRM, accounting, online shop, calendar: we connect your software so that information entered once is accurate everywhere, with no re-keying or exports.",
  },

  outils: {
    nom: "What we connect",
    note: "Five families of tools",
    titre: "We connect your CRM, your accounting, your online shop and _your calendar_.",
    exemple: "For example",
    relie: "connected",
    pont: "bridge",
    familles: [
      {
        titre: "CRM and sales",
        texte: "Contacts, enquiries and opportunities land in your CRM on their own, with no copy-pasting.",
        noms: ["HubSpot", "Pipedrive", "Teamleader"],
      },
      {
        titre: "Invoicing and accounting",
        texte: "Quotes, invoices and payments synced with your accounting, with no double entry.",
        noms: ["Odoo", "Exact Online", "Yuki"],
      },
      {
        titre: "Shop and payments",
        texte: "Orders, stock and payments up to date everywhere, from the website to the invoice.",
        noms: ["Shopify", "WooCommerce", "Stripe", "Mollie"],
      },
      {
        titre: "Calendar, email and documents",
        texte: "Appointments, emails and files stored in the right place and shared with the right people.",
        noms: ["Google Workspace", "Microsoft 365"],
      },
    ],
    sansConnexion: {
      titre: "Software with no connector",
      texte: "When a tool offers no standard connection, we build the missing bridge.",
      noms: ["Industry software", "An in-house database"],
    },
    noeud: "Information entered once, accurate everywhere",
  },

  phrase:
    "Every company works with several pieces of software: a CRM, an accounting package, a shop, a calendar, sometimes an industry-specific tool. Our job is to make them work together, so that information *flows on its own*, to the right place at the right time, and your tools form _a single system_ instead of each holding a piece of your data.",

  peppol: {
    nom: "Peppol",
    note: "Since 1 January 2026",
    obligatoire: "Mandatory in Belgium since 1 January 2026",
    titre: "E-invoicing with *Peppol*.",
    texte:
      "For invoices between Belgian companies, a PDF is no longer enough: they must be sent and received in a structured format through the Peppol network. We connect your invoicing and your accounting to Peppol, without changing the way you work.",
    sousTitre: "What we set up",
    points: [
      "Sending and receiving your invoices through Peppol, from your current tools",
      "Automatic sync with your accounting",
      "Checking incoming invoices before payment",
      "The groundwork for e-reporting, planned for 2028",
    ],
  },

  flux: {
    nom: "Solid flows",
    note: "Three examples",
    titre: "Flows that *hold up over time*.",
    texte: "Connecting two tools takes an hour. Making sure it still works a year from now, with errors handled and duplicates avoided, is our job.",
    exemples: [
      {
        titre: "An enquiry that moves on its own",
        etapes: ["Website form", "CRM record", "Assigned to the right person", "Reply tracked"],
        texte: "No more enquiries lost in an inbox: each one is recorded, assigned and followed up until it’s answered.",
      },
      {
        titre: "Every new client, fully onboarded",
        etapes: ["Contract signed", "File created", "Documents requested", "Team notified"],
        texte: "Every new client follows the same path, whoever is looking after them.",
      },
      {
        titre: "Invoices chased at the right time",
        etapes: ["Invoice issued", "Follow-up with a payment link", "Alert if a call is needed"],
        texte: "Follow-ups go out on their own, and your team only steps in when it’s really needed.",
      },
    ],
  },

  noms: {
    nom: "Your tools",
    note: "And many more",
    titre: "Tools we can *connect*.",
    liste: [
      "HubSpot",
      "Pipedrive",
      "Teamleader",
      "Odoo",
      "Exact Online",
      "Yuki",
      "Stripe",
      "Mollie",
      "Shopify",
      "WooCommerce",
      "Google Workspace",
      "Microsoft 365",
      "Outlook",
      "Gmail",
      "Notion",
      "Airtable",
      "Slack",
      "Calendly",
      "Excel",
      "Your website",
    ],
  },

  demarche: {
    nom: "The approach",
    note: "4 steps",
    titre: "How we run _an integration_.",
    texte: "Before we connect anything, we work out what flows through your business, and why.",
    etapes: [
      { titre: "Scoping", texte: "Free of charge: we list your software, what each one holds and what your team copies over by hand." },
      { titre: "Flow mapping", texte: "For each piece of data, we decide which tool is the source of truth and the path the data must follow." },
      { titre: "Connection and testing", texte: "We connect your tools and test each flow on your real data, including the tricky cases." },
      { titre: "Go-live", texte: "Flows are switched on one by one, then monitored over time." },
    ],
  },

  appel: {
    titre: "Which tools would you like to *connect*?",
    texte: "List your software and what you copy over by hand today: on a 30-minute call, we’ll tell you what can flow on its own.",
  },

  questions: [
    { question: "Is our invoicing software ready for Peppol?", reponse: "Not always. We check what your tool supports, then connect it to Peppol or recommend the simplest solution." },
    { question: "Will our business be interrupted during setup?", reponse: "No. Each flow is tested separately, then switched on when it’s ready. Your team keeps working as usual." },
    { question: "How long does an integration take?", reponse: "It depends on the number of tools and the quality of the data. The timeline is set in writing at the end of scoping." },
    {
      question: "Who looks after the connections over time?",
      reponse: "Software vendors keep updating their tools. A maintenance subscription, priced upfront in the quote, keeps your connections up to date.",
    },
  ],
} as const satisfies PageIntegration;
