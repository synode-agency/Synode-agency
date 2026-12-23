import type { SiteContent } from "../types";

/** The home page in English (see `../fr/home.ts`). */
export const home = {
  metaTitle: "Synode Agency · Software development & AI agency in Brussels",
  metaDescription: "Custom software, AI agents, integrations and websites in Brussels, from freelancers to large companies. Free 30-min call.",

  heros: {
    titre: "Software development & AI agency · Brussels",
    slogan: "AI that works *for your company.*",
    texte:
      "Synode, a software development & AI agency in Brussels, designs and builds software, websites and mobile apps. We integrate artificial intelligence, connect your systems and automate your processes to support your company’s growth.",
    rendezVous: "Book an appointment",
    realisations: "See our work",
  },

  methode: {
    nom: "Our method",
    note: "Brussels",
    titre: "Every company has its own ambitions, needs and _way of working_.",
    texte:
      "From custom *software* development to websites and mobile apps, we design tools suited to your business, integrate *artificial intelligence* and connect your systems to simplify your processes and support your\u00a0growth.",
    photos: {
      tableau: "The two founders at a whiteboard",
      bureau: "Antonino and Killian, the two founders, working at their screens",
      debout: "One of the founders explains a diagram on screen",
    },
  },

  services: {
    nom: "Our services",
    note: "Four specialisms",
    titre: "Built for small businesses, SMEs, companies and freelancers.",
    debut: "Built for",
    mots: [
      { texte: "companies.", largeur: 3.912 },
      { texte: "freelancers.", largeur: 3.89 },
      { texte: "small businesses.", largeur: 5.702 },
      { texte: "SMEs.", largeur: 1.956 },
    ],
    texte:
      "Solo or fifty strong, you have your trade. We have four: building the software you’re missing, leaving the repetitive work to AI, connecting your tools to one another and creating your website or mobile app.",
    decouvrir: "Explore",
    tous: "See all our services →",
  },

  realisations: {
    nom: "Work",
    titre: "What we’ve developed, connected, integrated and *automated*.",
  },

  etapes: {
    nom: "The steps",
    note: "Step by step",
    titre: "Let’s build what’s next, _together_, for your business and step by step.",
    appel: { titre: "A 30-min call.", texte: "You tell us about your business and what you’d like to improve." },
    cadrage: { titre: "A written scope.", texte: "Free of charge: what we propose, how, why, and the price worked out in detail." },
    livraison: { titre: "Delivery and support.", texte: "We install it, train your team if needed, then maintenance continues by subscription." },
  },

  appel: {
    titre: "What would you like to *build*?",
    texte:
      "Whether it’s software, a website, an app, an AI agent or tools that finally work together, describe your project in one sentence and we’ll talk it through on a 30-minute call.",
  },

  questions: [
    { question: "Do we have to replace the software we already use?", reponse: "No. We start with the tools you already use and connect them. We only replace what truly gets in the way." },
    {
      question: "How much does it cost?",
      reponse:
        "The first call and scoping are free of charge. The scope tells you what we propose, how, why and at what price, with the full calculation. The quote then sets the price of the project and of its maintenance, by subscription. Supplier subscriptions (hosting, AI) are shown separately, and each new feature gets its own quote.",
    },
    {
      question: "How long does it take?",
      reponse:
        "It depends on the scope, the number of tools to connect, how available your data is and the testing needed. The schedule is agreed in writing before work starts.",
    },
    { question: "Do you build solutions without AI?", reponse: "Yes. We only add AI when it actually helps." },
  ],
} as const satisfies SiteContent["home"];
