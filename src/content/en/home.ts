import type { SiteContent } from "../types";

export const home = {
  metaTitle: "Synode Agency · Software development & AI agency in Brussels",
  metaDescription: "Custom software, AI agents, integrations and websites in Brussels, from freelancers to large companies. Free 30-min call.",

  /* The hero: the eyebrow is the H1 (see the French file). */
  heros: {
    surtitre: "Software development & AI agency in Brussels",
    titre: "We build your digital *ecosystem*.\nConnected, automated, *smart*.",
    texte:
      "Custom software, AI agents, integrations, websites and mobile apps: we design your tools and connect them to one another, from freelancers to large companies.",
    realisations: "See our work",
    note: "Free 30-min call and written scope, with no obligation.",
    vitrine: {
      legende: "Screens from our projects: switch screens or scroll through the websites. Nexus shows sample data.",
      applications: [
        {
          nom: "Nexus",
          ecrans: [
            {
              onglet: "Leads",
              label: "Nexus, leads screen",
              image: { src: "/images/realisations/nexus-desk-leads.png", largeur: 2000, hauteur: 1036 },
              alt: "Nexus, the table of companies found and qualified",
            },
            {
              onglet: "Calls",
              label: "Nexus, calls screen",
              image: { src: "/images/realisations/nexus-desk-appels.png", largeur: 2000, hauteur: 1031 },
              alt: "Nexus, the list of calls to make",
            },
          ],
        },
        {
          nom: "Coory",
          ecrans: [
            {
              onglet: "Dashboard",
              label: "Coory, dashboard",
              image: { src: "/images/realisations/coory-dashboard.png", largeur: 2000, hauteur: 1038 },
              alt: "Coory, the coach’s dashboard",
            },
            {
              onglet: "Programme",
              label: "Coory, training programme",
              image: { src: "/images/realisations/coory-programme.png", largeur: 2000, hauteur: 1039 },
              alt: "Coory, a training programme",
            },
            {
              onglet: "AI assistant",
              label: "Coory, AI assistant",
              image: { src: "/images/realisations/coory-assistant.png", largeur: 2000, hauteur: 1038 },
              alt: "Coory, the coach’s AI assistant",
            },
          ],
        },
      ],
      sites: [
        {
          domaine: "groupservices.be",
          label: "The Group Cleaning & Services website, scrollable",
          image: { src: "/images/realisations/groupservices-page.webp", largeur: 760, hauteur: 3296 },
          alt: "The full home page of the Group Cleaning & Services website",
        },
        {
          domaine: "behybridrunclub.com",
          label: "The BEHYBRID Run Club website, scrollable",
          image: { src: "/images/realisations/behybridrunclub-page.webp", largeur: 760, hauteur: 2644 },
          alt: "The full home page of the BEHYBRID Run Club website",
        },
        {
          domaine: "batisseursdespoir.be",
          label: "The Bâtisseurs d’Espoir website, scrollable",
          image: { src: "/images/realisations/batisseursdespoir-page.webp", largeur: 760, hauteur: 2177 },
          alt: "The full home page of the Bâtisseurs d’Espoir website",
        },
      ],
    },
  },

  proof: {
    logosLabel: "Clients who trust us",
    logos: [
      { src: "/clients/behybrid.png", alt: "BEHYBRID", width: 900, height: 90, display: 16 },
      { src: "/clients/betapro.png", alt: "BetaPro, construction and renovation", width: 198, height: 160, display: 48 },
      { src: "/clients/baert.png", alt: "Baert", width: 434, height: 88, display: 24 },
      { src: "/clients/picarle.png", alt: "Picarle Rénovation", width: 155, height: 160, display: 48 },
      { src: "/clients/group-cleaning.png", alt: "Group Cleaning & Services", width: 133, height: 160, display: 48 },
      { src: "/clients/glb-coaching.png", alt: "GLB Coaching", width: 437, height: 160, display: 32 },
      { src: "/clients/batisseurs-espoir.png", alt: "Bâtisseurs d’Espoir (non-profit)", width: 460, height: 160, display: 36 },
      { src: "/clients/meta-unic.png", alt: "Meta Unic Steel Works", width: 511, height: 395, display: 44 },
    ] as readonly { src: string; alt: string; width: number; height: number; display: number }[],
    rating: "",
    quote: { text: "", author: "" },
  },

  approche: {
    titre: "Every company has its own *ambitions*,\nneeds and way of working.",
    texte:
      "From custom *software* development to websites and mobile apps, we design tools suited to your business, integrate *artificial intelligence* and connect your systems to simplify your processes and support your growth.",
    photos: [
      { src: "/images/approche-equipe-bureau.jpg", largeur: 1600, hauteur: 809, alt: "Antonino and Killian, Synode’s two founders, working side by side at their screens" },
      { src: "/images/approche-equipe-debout.jpg", largeur: 796, hauteur: 672, alt: "One of Synode’s founders walks the other through a diagram on screen" },
      { src: "/images/approche-tableau-blanc.jpg", largeur: 798, hauteur: 608, alt: "Synode’s two founders at a whiteboard sketching out a project’s architecture" },
    ],
  },

  services: {
    etiquette: "Our services",
    titre: "Four areas of expertise,\none team to *connect it all*.",
    texte: "We build what’s missing, connect what already exists and add AI only when it genuinely helps.",
    decouvrir: "Explore this service",
    items: [
      {
        key: "software",
        ligne: "Desktop, web and SaaS software",
        titre: "Software development",
        texte: "The software you have in mind, for your team, your clients or a whole market: robust, secure and ready to grow.",
        livrables: ["Business web apps and SaaS platforms", "Internal tools and client portals", "MVPs to test an idea"],
        image: "/images/services/hero-logiciel-blocs-ordinateur.webp",
        alt: "Hands assembling concrete blocks in the blue half-light",
        focus: "62% 50%",
      },
      {
        key: "ai",
        ligne: "AI agents and automations",
        titre: "AI & automation",
        texte: "AI at work on your real files: follow-ups, quotes, sorting requests, with human sign-off at whatever level you choose.",
        livrables: ["AI agents in your tools", "Smart automations", "Analysis, reports and training"],
        image: "/images/services/hero-ia-lumiere-ordinateur.webp",
        alt: "A silhouette crossed by a veil of blue light",
        focus: "70% 40%",
      },
      {
        key: "connect",
        ligne: "CRM, accounting, invoicing, APIs",
        titre: "Integration & connected systems",
        texte: "Tools that finally talk to each other: information entered once and right everywhere, with no re-keying or exports.",
        livrables: ["CRM, sales and accounting", "Peppol e-invoicing", "Online shop and payments"],
        image: "/images/services/hero-integration-fibres-ordinateur.webp",
        alt: "Glass tubes crossing and joining against a midnight-blue background",
        focus: "72% 50%",
      },
      {
        key: "web",
        ligne: "Websites, iPhone and Android",
        titre: "Websites & mobile apps",
        texte: "Polished, fast websites and apps connected to your tools, designed for your clients and built to last.",
        livrables: ["Showcase websites and online shops", "Bookings and client areas", "iPhone and Android apps"],
        image: "/images/services/hero-web-vitre-ordinateur.webp",
        alt: "A finger brushing a pane of glass lit in blue",
        focus: "70% 50%",
      },
    ] as const,
  },

  realisations: {
    etiquette: "Our work",
    titre: "What we’ve *built*.\nDeveloped, integrated, launched.",
    cas: [
      {
        slug: "nexus",
        categorie: "Our in-house tool · B2B prospecting",
        titre: "Nexus, our *AI-powered* prospecting.",
        texte: "It finds the companies that match our solutions, ranks them by relevance and drafts a first message. Every message is reviewed by a person.",
        tags: ["Custom software", "AI agent", "Integration"],
        image: { src: "/images/realisations/apercu-nexus.png", largeur: 1736, hauteur: 980 },
        alt: "Nexus on desktop and phone",
        fond: "#0f1a30",
        ajuste: true,
      },
      {
        slug: "coory",
        categorie: "GLB Coaching · Coaching platform",
        titre: "Coory, the whole coaching business *in one tool*.",
        texte: "Athletes, programmes, calendar and payments in one place, with an AI assistant the coach signs off on. The coach area is in beta and used every day.",
        tags: ["SaaS platform", "AI assistant", "Desktop and phone"],
        image: { src: "/images/realisations/apercu-coory.png", largeur: 1708, hauteur: 1110 },
        alt: "Coory on desktop and phone",
        fond: "#eef2f8",
        ajuste: false,
      },
    ],
    lien: "View the case study",
    aussi: "We’ve also built websites for Group Cleaning & Services, BEHYBRID, Baert Antiquités and Bâtisseurs d’Espoir.",
    toutes: "See all our work",
  },

  methode: {
    etiquette: "Our method",
    titre: "From the first call *to ongoing support*.\nNothing starts without your written agreement.",
    etapes: [
      { titre: "Discovery call", texte: "30 minutes by video call to understand your business and what you need.", garantie: "Free, with no obligation." },
      { titre: "Written scope", texte: "What we propose, how, why, the timeline and the price, with the calculation shown.", garantie: "Free. Everything is in writing before we start." },
      { titre: "Signed quote", texte: "Issued by Smart: the price of the project and of its maintenance.", garantie: "Nothing starts until you sign." },
      { titre: "Design and development", texte: "You approve the mock-ups, then test as we go.", garantie: "Once the project is paid for, the code is yours." },
      { titre: "Launch and support", texte: "Set-up, training, documentation, then maintenance by subscription.", garantie: "We’re still here after launch." },
    ],
    equipe: "You speak directly to both founders, from the first call to ongoing support.",
    equipeLien: "Meet the team",
  },

  /* The three texts are approved by the clients (29/11/2026): this is their
     English translation. A testimonial whose `valide` is false only shows
     locally: see the French content. */
  temoignages: {
    etiquette: "Testimonials",
    titre: "What *our clients* say.",
    title: "What our clients say",
    accent: "clients",
    precedent: "Previous testimonial",
    suivant: "Next testimonial",
    items: [
      {
        texte:
          "Synode took the time to understand our trade before suggesting anything. Our quotes and our job sites are finally tracked in one place.",
        cle: "in one place",
        nom: "Salvatore B.",
        poste: "Entrepreneur",
        entreprise: "BetaPro",
        logo: { src: "/clients/betapro.png", width: 198, height: 160, hauteur: 36 },
        valide: true,
      },
      {
        texte:
          "From website to newsletter, everything is built for our members. Synode got the spirit of the club and turned it into simple tools we use every week.",
        cle: "the spirit of the club",
        nom: "Clara C.",
        poste: "Manager",
        entreprise: "BEHYBRID",
        logo: { src: "/clients/behybrid.png", width: 900, height: 90, hauteur: 13 },
        valide: true,
      },
      {
        texte:
          "For a non-profit like ours, every hour counts. Synode built our website in four languages, easy to keep up to date, without ever making things complicated.",
        cle: "every hour counts",
        nom: "Paolo L.",
        poste: "Founder",
        entreprise: "Bâtisseurs d’Espoir",
        logo: { src: "/clients/batisseurs-espoir.png", width: 460, height: 160, hauteur: 28 },
        valide: true,
      },
    ],
  },

  appelFinal: {
    titre: "What would you like to *build*?",
    texte: "Describe your project in one sentence: we’ll talk it through for 30 minutes, directly with both founders.",
  },

  appel: {
    titreAvant: "What would you like to",
    accent: "build",
    titreApres: "?",
    texte:
      "Whether it’s software, a website, an app, an AI agent or tools that finally work together, describe your project in one sentence and we’ll talk it through on a 30-minute call.",
    label: "Your project in one sentence",
    attente: "Describe your project in one sentence",
    exemples: [
      "Software to manage our quotes",
      "A website that brings in clients",
      "An app for our members",
      "An AI agent that answers clients",
      "Connect our CRM to our invoicing",
      "Automate our follow-ups",
    ],
  },

  faq: {
    title: "Common questions",
    accent: "Common",
    more: "Any other questions?",
    items: [
      {
        q: "Do we have to replace the software we already use?",
        a: "No. We start with the tools you already use and connect them. We only replace what truly gets in the way.",
      },
      {
        q: "How much does it cost?",
        a: "The first call and scoping are free of charge. The scope tells you what we propose, how, why and at what price, with the full calculation. The quote then sets the price of the project and of its maintenance, by subscription. Supplier subscriptions (hosting, AI) are shown separately, and each new feature gets its own quote.",
      },
      {
        q: "How long does it take?",
        a: "It depends on the scope, the number of tools to connect, how available your data is and the testing needed. The schedule is agreed in writing before work starts.",
      },
      {
        q: "Do you build solutions without AI?",
        a: "Yes. We only add AI when it actually helps.",
      },
    ],
  },
} as const satisfies SiteContent["home"];
