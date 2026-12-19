import type { PageIntegration } from "../../service-page-types";

/**
 * THE “INTEGRATION & CONNECTED SYSTEMS” PAGE (`/en/services/integration-connected-systems`),
 * the English version of `fr/service-pages/integration.ts`.
 *
 * The scrolling tools (`outils.rangees`) are the mockup’s. Since the audit
 * of 15/12/2026, the title says “tools we can connect”: it does not claim
 * they are all connected already.
 */
export const integration = {
  key: "connect",
  metaTitle: "Software integration, APIs and Peppol in Brussels · Synode Agency",
  metaDescription:
    "Synode connects HubSpot, Teamleader, Odoo, Exact, Yuki or Shopify so information entered once is accurate everywhere, and links your invoicing to Peppol.",

  heros: {
    etiquette: "Integration & connected systems",
    titre: "Tools that\n*finally talk to each other*.",
    texte:
      "CRM, accounting, online shop, calendar: we connect your software so that information entered once is accurate everywhere, with no re-keying or exports.",
    peppol: "Peppol e-invoicing",
    image: "/images/services/hero-integration-fibres-ordinateur.webp",
    alt: "Glass tubes crossing and joining against a midnight blue background",
    focus: "72% 50%",
  },

  offres: {
    etiquette: "What we connect",
    titre: "We connect your CRM, your accounting, *your online shop* and your calendar.",
    texte: "And when a tool has no ready-made connection, we build the missing bridge.",
    items: [
      {
        icone: "equipe",
        titre: "CRM and sales",
        texte: "Contacts, enquiries and opportunities land in your CRM on their own, with no copy-pasting.",
        outils: ["HubSpot", "Pipedrive", "Teamleader"],
      },
      {
        icone: "recu",
        titre: "Invoicing and accounting",
        texte: "Quotes, invoices and payments synced with your accounting, with no double entry.",
        outils: ["Odoo", "Exact Online", "Yuki"],
      },
      {
        icone: "carte",
        titre: "Shop and payments",
        texte: "Orders, stock and payments up to date everywhere, from the website to the invoice.",
        outils: ["Shopify", "WooCommerce", "Stripe", "Mollie"],
      },
      {
        icone: "agenda",
        titre: "Calendar, email and documents",
        texte: "Appointments, emails and files stored in the right place and shared with the right people.",
        outils: ["Google Workspace", "Microsoft 365"],
      },
      {
        icone: "prise",
        titre: "Software with no connector",
        texte: "When a tool offers no standard connection, we build the missing bridge.",
        outils: ["industry-specific software", "an internal database"],
      },
    ],
    appel: {
      titre: "List your software: *we’ll tell you what can flow on its own*.",
      bouton: "Book an appointment",
    },
  },

  role: "Every company works with several pieces of software. Our job is to make them *work together*, so that information flows on its own, to the right place at the right time, and your tools become *a single system*.",

  peppol: {
    id: "peppol",
    etiquette: "Mandatory in Belgium since 1 January 2026",
    titre: "E-invoicing with *Peppol*.",
    texte:
      "For invoices between Belgian companies, a PDF is no longer enough: they must be sent and received in a structured format through the Peppol network. We connect your invoicing and your accounting to Peppol, without changing the way you work.",
    bouton: "Check my invoicing tool",
    liste: {
      titre: "What we set up",
      items: [
        "Sending and receiving your invoices through Peppol, from your current tools",
        "Automatic sync with your accounting",
        "Checking incoming invoices before payment",
        "The groundwork for e-reporting, planned for 2028",
      ],
    },
  },

  flux: {
    etiquette: "Example flows",
    titre: "Flows that *hold up over time*.",
    texte:
      "Connecting two tools takes an hour. Making sure it still works a year from now, with errors handled and duplicates avoided, is our job.",
    items: [
      {
        titre: "An enquiry that moves on its own",
        texte: "No more enquiries lost in an inbox: each one is recorded, assigned and followed up until it’s answered.",
        chemin: ["Website form", "CRM record", "Right person notified", "Reply tracked"],
      },
      {
        titre: "Every new client, fully onboarded",
        texte: "Every new client follows the same path, whoever is looking after them.",
        chemin: ["Contract signed", "File created", "Documents requested", "Team notified"],
      },
      {
        titre: "Invoices chased at the right time",
        texte: "Follow-ups go out on their own, and your team only steps in when it’s really needed.",
        chemin: ["Invoice issued", "Follow-up with a payment link", "Payment received or alert", "Accounts up to date"],
      },
    ],
  },

  outils: {
    etiquette: "Tools",
    titre: "Tools we can *connect*.",
    texte: "And if yours isn’t on the list, even complex or older software, we build the missing bridge.",
    rangees: [
      [
        "Salesforce", "HubSpot", "Pipedrive", "Zoho CRM", "Microsoft Dynamics 365", "SAP", "Odoo", "Teamleader", "monday.com",
        "Sellsy", "Axonaut", "NetSuite", "Sage", "Exact Online", "Yuki", "Octopus", "WinBooks", "BOB 50", "Horus", "Clearfacts",
        "Billit", "Banqup", "Codabox", "Ponto", "Isabel", "QuickBooks", "Xero",
      ],
      [
        "Shopify", "WooCommerce", "PrestaShop", "Magento", "Lightspeed", "WordPress", "Webflow", "Wix", "Stripe", "Mollie",
        "PayPal", "Payconiq", "SumUp", "Adyen", "Mailchimp", "Brevo", "Klaviyo", "ActiveCampaign", "Meta Ads", "Google Ads",
        "LinkedIn", "Google Analytics", "Typeform", "Tally", "Calendly", "Cal.com", "Peppol",
      ],
      [
        "Google Workspace", "Microsoft 365", "Outlook", "Gmail", "Teams", "Slack", "Notion", "Airtable", "ClickUp", "Asana",
        "Trello", "Jira", "Zendesk", "Intercom", "Freshdesk", "Twilio", "WhatsApp Business", "DocuSign", "Yousign", "Dropbox",
        "SharePoint", "OneDrive", "Google Sheets", "Excel", "Zapier", "Make", "n8n", "Power Automate", "PostgreSQL", "MySQL",
        "Supabase", "Firebase", "AWS", "Azure", "Google Cloud", "OpenAI", "Claude", "Mistral AI", "Your industry software",
        "Your website",
      ],
    ],
  },

  deroule: {
    etiquette: "How it works",
    titre: "How we run *an integration*.",
    texte: "Before we connect anything, we work out what flows through your business, and why.",
    etapes: [
      {
        titre: "Scoping",
        texte: "We list your software, what each one holds and what your team copies over by hand.",
        etiquette: "Free",
      },
      { titre: "Signed quote", texte: "The price of the integration and of maintaining the connections.", etiquette: null },
      {
        titre: "Flow mapping",
        texte: "For each piece of data, we decide which tool is the source of truth and the path the data must follow.",
        etiquette: null,
      },
      {
        titre: "Connection and testing",
        texte: "We connect your tools and test each flow on your real data, including the tricky cases.",
        etiquette: null,
      },
      { titre: "Go-live", texte: "Flows are switched on one by one, then monitored over time.", etiquette: null },
    ],
  },

  faq: [
    {
      q: "Is our invoicing software ready for Peppol?",
      a: "Not always. We check what your tool supports, then connect it to Peppol or recommend the simplest solution.",
    },
    {
      q: "Will our business be interrupted during setup?",
      a: "No. Each flow is tested separately, then switched on when it’s ready. Your team keeps working as usual.",
    },
    {
      q: "How long does an integration take?",
      a: "It depends on the number of tools and the quality of the data. The timeline is set in writing at the end of scoping.",
    },
    {
      q: "Who looks after the connections over time?",
      a: "Software vendors keep updating their tools. A maintenance subscription, priced upfront in the quote, keeps your connections up to date.",
    },
  ],

  appelFinal: {
    titre: "Which tools would you like to *connect*?",
    texte:
      "List your software and what you copy over by hand today: on a 30-minute call, we’ll tell you what can flow on its own.",
  },
} as const satisfies PageIntegration;
