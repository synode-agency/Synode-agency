import type { EtudeCoory, EtudeNexus, PageRealisations } from "../realisations-types";

/** The work pages in English: `/en/work` and the two case studies (see `../fr/realisations.ts`). */
export const pageRealisations = {
  meta: {
    title: "Work · Software, AI and websites · Synode Agency",
    description:
      "Software, artificial intelligence and websites: Nexus, Coory and the sites Synode has built for its clients in Brussels.",
  },

  heros: {
    titre: "Tools already in use, built for *real needs.*",
    texte: "Software, artificial intelligence and websites: here is what we have built for our clients, starting with ourselves.",
  },

  projets: {
    nom: "Our projects",
    note: "Nexus and Coory",
    fait: "What we did:",
    statut: "Status:",
    nexus: {
      image: "Nexus on desktop and phone",
      etiquette: "Our in-house tool · B2B prospecting",
      accroche: "Our prospecting, powered by AI.",
      texte:
        "Our own prospecting software. It finds companies that match our solutions, gathers useful information, ranks them by relevance and drafts a first message. Every message is reviewed and approved by a person.",
      fait: "custom software, AI agent, integration of public sources",
      statut: "in production at Synode",
      note: "Nexus is the tool we use for our own prospecting: it is not for sale. The screens show sample data.",
    },
    coory: {
      image: "Coory on desktop and phone",
      etiquette: "Platform · Coach workspace",
      accroche: "A coach’s whole job, in one tool.",
      texte:
        "GLB Coaching, a Brussels-based sports coach, came up with the idea, and we are building it for him. Coory brings together his athletes, programmes, calendar and payments, with an AI assistant to help him every day. The coach workspace is in beta: he uses it daily and his feedback shapes what comes next. In time, GLB Coaching wants to offer Coory to other coaches, internationally and on the app stores.",
      fait: "coach workspace on desktop and mobile, AI assistant",
      statut: "coach workspace in beta, in development",
      note: "",
    },
  },

  sites: {
    nom: "Client websites",
    note: "Four websites online",
    titre: "Websites for non-profits, shops, communities and *companies*.",
    filtrer: "Filter the websites",
    filtres: { tous: "All", association: "Non-profit", communaute: "Community", commerce: "Shop", entreprise: "Company" },
    liste: {
      "batisseurs-espoir": {
        categorie: "Non-profit · Charity website",
        texte: "A non-profit that has been supporting vulnerable people in Belgium and Togo since 2008. The site presents its work and events, and makes donating easy.",
        fait: "website in four languages, project and event pages, donation journey",
      },
      behybrid: {
        categorie: "Community · Club website",
        texte: "A Brussels run club that brings runners of every level together each week. A site that captures the club’s energy, with its calendar of runs.",
        fait: "web identity, club website, events calendar, newsletter",
      },
      baert: {
        categorie: "Shop · Trade website",
        texte: "An antiques dealer specialising in valuing and buying antiques in Belgium. The site showcases its expertise and lets visitors request a valuation online.",
        fait: "bilingual FR/NL website, online valuation requests, content for Google",
      },
      "group-cleaning": {
        categorie: "Company · Services website",
        texte: "A professional cleaning company. Each service has its own page and a detailed quote form: surface area, frequency and timing.",
        fait: "the whole website, from design to development, copywriting included: service pages, quote forms, multilingual site",
      },
    },
  },

  phrase:
    "Behind every project is a team that now *works differently*. We don’t hand over a file and vanish: we set it up, we explain it and _we stay on hand_ when the tool needs to evolve.",

  appel: {
    titre: "What if your project were *the next one*?",
    texte: "Software, a website, an app, an AI agent or tools to connect: describe your project in one sentence and we’ll talk it through on a 30-minute call.",
  },
} as const satisfies PageRealisations;

export const nexus = {
  key: "nexus",
  nom: "Nexus",
  meta: {
    title: "Nexus, AI-powered sales prospecting software · Synode Agency",
    description:
      "Nexus, Synode’s prospecting software: company research, AI qualification and a drafted first message, with every message approved by a person.",
  },

  heros: {
    titre: "Our sales prospecting, *powered by AI.*",
    texte: "Nexus is the software we use every day to find new clients. It handles the research and qualification, and prepares a relevant first approach.",
    image: "Nexus on desktop and phone",
  },

  contexte: {
    nom: "The context",
    note: "At a glance",
    texte:
      "A sales team spends hours looking for companies, understanding what they do and deciding who to contact. We built Nexus to do this research and qualification _for us_, and to prepare a first approach tailored to each\u00a0company.",
    bref: "At a glance",
    lignes: [
      { nom: "Use", valeur: "Synode’s B2B prospecting" },
      { nom: "Area", valeur: "Brussels and Belgium" },
      { nom: "Sources", valeur: "Public business information" },
      { nom: "AI", valeur: "Analysis and drafting, every message approved by a person" },
    ],
  },

  construit: {
    nom: "What we built",
    note: "Nexus",
    titre: "What we *built*.",
    veille: {
      titre: "Company research",
      texte: "Finding companies whose business matches our solutions, using public business sources.",
      ecran: { entreprise: { nom: "Company", etat: "found" }, source: { nom: "Source", etat: "public" }, activite: { nom: "Business", etat: "a match" } },
    },
    qualification: {
      titre: "AI qualification",
      texte: "Gathering useful information, understanding what each company does and giving it a relevance score.",
      ecran: { titre: "Relevance score", activite: { nom: "Business", etat: "understood" }, informations: { nom: "Information", etat: "gathered" } },
    },
    contact: {
      titre: "First contact, prepared",
      texte: "A personalised message drafted for each qualified company, ready to be reviewed.",
      ecran: { message: { nom: "First message", etat: "to review" }, modifier: "Edit", valider: "Approve" },
    },
    suivi: {
      titre: "Pipeline tracking",
      texte: "An overview of the whole journey, from discovery to first contact, with calls and follow-ups.",
      ecran: { reperee: "Found", qualifiee: "Qualified", contact: "Contact" },
    },
  },

  ecrans: {
    nom: "The screens",
    note: "Sample data",
    grand: { image: "Discovery", titre: "Discovery.", texte: "Searches run on demand or on a schedule, and you can watch the processing queue live." },
    telephone: {
      etiquette: "On mobile",
      titre: "The same tool, everywhere.",
      texte: "Prospecting can be run from a phone too: leads, their status and the whole menu stay within reach.",
      captures: [
        { image: "Leads on mobile", titre: "Leads.", texte: "Every company with its score and status." },
        { image: "Menu on mobile", titre: "Menu.", texte: "Every step, from discovery to errors." },
      ],
    },
    deux: [
      { image: "Leads", titre: "Leads.", texte: "The companies found, with their contact, relevance score and status, in one table." },
      { image: "Calls", titre: "Calls.", texte: "The best leads first, and one click records the outcome of the call." },
    ],
  },

  demo: {
    nom: "The demo",
    note: "A demo preview",
    titre: "A tool we keep *for ourselves*.",
    texte:
      "Nexus is our own prospecting software: we use it for our business and it is not for sale. The demo is in French only: it shows Nexus with sample data, and nothing in it is ever actually sent. We can, however, design a similar custom solution for your sales\u00a0team.",
    bouton: "Open the demo ↗",
  },

  ia: {
    nom: "AI",
    note: "Always approved",
    titre: "AI analyses, *a person approves*.",
    texte:
      "AI analyses and summarises the public information gathered about each company. It helps us understand what the company does, spot possible needs and prepare the first message.",
    citation: "A person always approves the decision to contact a company, and every message that goes out.",
  },

  objectifs: {
    nom: "The goals",
    note: "Before measurement",
    titre: "What we are _aiming for_.",
    texte: "These are goals, not measured results: nothing will be published until it has been measured in real-world conditions.",
    points: [
      "Spend less time preparing each first contact.",
      "Find the right companies and contacts faster.",
      "Avoid contacting companies where our work wouldn’t make sense.",
    ],
  },

  appel: {
    titre: "A prospecting tool for *your team*?",
    texte: "Your criteria, your sources, your CRM: describe how you prospect in one sentence and on a 30-minute call we’ll tell you what a custom tool could do.",
  },

  autre: { key: "coory", etiquette: "Next project", nom: "Coory →" },
} as const satisfies EtudeNexus;

export const coory = {
  key: "coory",
  nom: "Coory",
  meta: {
    title: "Coory, a coaching platform with an AI assistant · Synode Agency",
    description:
      "Coory, GLB Coaching’s coach workspace built by Synode: athletes, programmes, calendar and payments in one place, with an AI assistant whose every action the coach approves.",
  },

  heros: {
    titre: "A coach’s whole job, *in one tool.*",
    texte:
      "The idea came from GLB Coaching, a sports coach in Brussels, and we are building it for him. The coach workspace brings together his athletes, programmes, calendar and payments, with an AI assistant to help him every day. It is currently in\u00a0beta.",
    image: "Coory on desktop and phone",
  },

  contexte: {
    nom: "The context",
    note: "At a glance",
    texte:
      "The coach built his programmes in spreadsheets, copied exercises, paces and loads by hand, then exported each programme to PDF. His sessions, athletes and payments lived in separate tools. GLB Coaching came up with Coory to bring all this work into _a single app_, with AI to save him time.",
    bref: "At a glance",
    lignes: [
      { nom: "Project owner", valeur: "GLB Coaching, Brussels" },
      { nom: "Status", valeur: "Coach workspace in beta" },
      { nom: "Disciplines", valeur: "Strength, running, Hyrox, hybrid" },
      { nom: "Used on", valeur: "Desktop and mobile" },
      { nom: "AI", valeur: "Every action approved by the coach" },
    ],
  },

  construit: {
    nom: "What we built",
    note: "Coory",
    titre: "What we *built*.",
    fiches: {
      titre: "Athlete profiles",
      texte: "Goals, availability, pace and load benchmarks, history: everything you need to know about each athlete.",
      ecran: { titre: "Athlete profile", objectifs: { nom: "Goals", etat: "set" }, disponibilites: { nom: "Availability", etat: "noted" }, historique: { nom: "History", etat: "complete" } },
    },
    programmes: {
      titre: "Training programmes",
      texte: "Strength, running, Hyrox or hybrid, built from templates and handed to the athlete as a PDF.",
      ecran: { titre: "Programme, 12 weeks", phases: ["Base", "Development", "Taper"] },
    },
    agenda: {
      titre: "Coach calendar",
      texte: "One-to-one sessions, group sessions and appointments, several a day if needed.",
      ecran: { jours: ["Mon", "Tue", "Wed", "Thu", "Fri"] },
    },
    paiements: {
      titre: "Payments and accounting",
      texte: "Payments received, amounts due, expenses and daily tasks, all tracked in one place.",
      ecran: { titre: "This month", recus: { nom: "Payments received", etat: "tracked" }, attendus: { nom: "To collect", etat: "pending" }, depenses: { nom: "Expenses", etat: "noted" } },
    },
  },

  ecrans: {
    nom: "The screens",
    note: "Desktop and mobile",
    grand: { image: "Dashboard", titre: "Dashboard.", texte: "The next session, tasks, this week’s payments and upcoming sessions, at a glance." },
    telephone: {
      etiquette: "On mobile",
      titre: "The same app, in your pocket.",
      texte: "Between sessions, the coach checks his week and his accounts without opening his laptop.",
      captures: [
        { image: "Calendar on mobile", titre: "Calendar.", texte: "The week, session by session." },
        { image: "Accounting on mobile", titre: "Accounting.", texte: "Income, expenses and the month’s net result." },
      ],
    },
    deux: [
      { image: "Programmes", titre: "Programmes.", texte: "A 12-week programme organised in phases, built session by session and exported to PDF." },
      { image: "AI assistant", titre: "AI assistant.", texte: "“I suggest, you decide”: the assistant prepares sessions, programmes and tasks, and the coach approves." },
    ],
  },

  demo: {
    nom: "The demo",
    note: "Live demo",
    titre: "Try Coory *for yourself*.",
    texte: "A shared demo account, AI assistant included. Coory is currently available in French only. Don’t enter any real data: everything is reset every night.",
    adresse: "Email:",
    motDePasse: "Password:",
    bouton: "Open the demo ↗",
  },

  ia: {
    nom: "AI",
    note: "Always approved",
    titre: "An AI that suggests, *the coach decides*.",
    texte:
      "The assistant helps the coach with everyday tasks: adding a session to the calendar, creating a task, finding information or drafting a programme from a simple request.",
    citation: "Every action the assistant prepares is reviewed and approved by the coach before it is saved.",
  },

  objectifs: {
    nom: "The goals",
    note: "Before measurement",
    titre: "What Coory changes _for the coach_.",
    texte:
      "Coory is a large app, still in development. GLB Coaching uses the beta every day and his feedback shapes what comes next. Figures will be published once they have been measured.",
    points: [
      "Less time spent copying programmes and exporting PDFs.",
      "The whole business in one place: athletes, sessions, payments.",
      "In time, an app GLB Coaching can offer to other coaches, internationally and on the app stores.",
    ],
  },

  appel: {
    titre: "A similar platform for *your business*?",
    texte:
      "A gym, a club or a coaching business that wants to run everything from one place: describe what you need in one sentence and we’ll talk it through on a 30-minute call.",
  },

  autre: { key: "nexus", etiquette: "Previous project", nom: "Nexus →" },
} as const satisfies EtudeCoory;

export const etudes = [nexus, coory] as const;
