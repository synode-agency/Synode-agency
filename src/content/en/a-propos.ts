import type { PageAPropos } from "../a-propos-types";

/**
 * THE ABOUT PAGE IN ENGLISH (V2 redesign, mock-up v6.12b): the same
 * substance as the French page, in British English. A passage between
 * asterisks is in colour, `\n` starts a new line (`riche`).
 */
export const aPropos = {
  meta: {
    title: "About · Software development & AI in Brussels · Synode Agency",
    description:
      "Synode is a software development and AI agency founded in Brussels in 2026 by two developers. We design, build and maintain every solution ourselves.",
  },
  heros: {
    etiquette: "About",
    titre: "Connected neurons\n*working on your projects*.",
    texte:
      "Synode is a software development and AI agency founded in Brussels in 2026 by two developers. We design, build and maintain every solution ourselves, in French and English, and we come to you to understand your business.",
    equipe: "Meet the team",
  },
  equipe: {
    ancre: "team",
    etiquette: "The team",
    titre: "The people who build *your tools*.",
    texte: "From the first call to ongoing support, you deal directly with the two founders. They are the ones who design and develop your project.",
    linkedin: "LinkedIn",
    nouvelOnglet: "(new tab)",
    entreprise: "Synode Agency",
    lieu: "Brussels area",
    coordonnees: "Contact info",
    profil: "View LinkedIn profile",
    infos: "About",
    banniere: ["Software development", "AI & automation", "Integration & connected systems", "Websites & mobile apps"],
    personnes: [
      {
        key: "antonino",
        nom: "Antonino Lo Bianco",
        role: "Co-founder",
        specialites: "Software, mobile apps & websites",
        texte: "Antonino builds our clients’ software, mobile apps and websites. He starts from your processes and delivers a solution that fits into your environment.",
        photo: { src: "/equipe/antonino-lo-bianco.webp", largeur: 1100, hauteur: 1100, alt: "Portrait of Antonino Lo Bianco" },
      },
      {
        key: "killian",
        nom: "Killian Schoebben",
        role: "Co-founder",
        specialites: "Software, AI agents, automation & data",
        texte:
          "Killian builds software, designs AI agents, automates repetitive tasks and puts your data to work in useful dashboards. He turns the need defined during scoping into a tested solution.",
        photo: { src: "/equipe/killian-schoebben.webp", largeur: 1100, hauteur: 1100, alt: "Portrait of Killian Schoebben" },
      },
    ],
  },
  histoire: {
    etiquette: "Our story",
    date: "Founded in 2026",
    lieu: "in Brussels.",
    texte:
      "It all started with a conversation between two friends, both developers. As we talked about technology and our work, one thing became clear: many companies have the same problems. Tools that aren’t connected, no dedicated software, processes done by hand and a website that doesn’t reflect who they are. That’s how the idea was born: bring our *neurons* together and form a *strong node*. Synode, a blend of *synapse* and *node*.",
  },
  principes: {
    etiquette: "Our principles",
    titre: "What guides *every project*.",
    texte: "Four principles we stick to, from the first call to ongoing support, whatever the size of the project.",
    items: [
      {
        titre: "Your business comes first.",
        sousTitre: "Not an off-the-shelf solution.",
        texte:
          "Software, AI, connected tools or a website: we begin by understanding your trade, your tools and your clients, then choose what will really help you.",
      },
      {
        titre: "Custom-built, made to last.",
        sousTitre: "Robust, secure and ready to evolve.",
        texte: "Every piece of software, app or website is designed to grow with you, with technical choices explained simply.",
      },
      {
        titre: "Everything is in writing before we start.",
        sousTitre: "What we build, the timeline, the price.",
        texte:
          "Scoping, free of charge, sets out our proposal in writing. The signed quote is what fixes the price, before the first line of code.",
      },
      {
        titre: "We stick around.",
        sousTitre: "Launch, training and ongoing support.",
        texte:
          "We install the solution, train your team if needed and stay easy to reach. Maintenance continues by subscription, and each new feature gets its own quote.",
      },
    ],
  },
  metiers: {
    etiquette: "What we do",
    titre: "Four specialisms for your software, *your AI*, your tools and your website.",
    decouvrir: "Explore this service",
    items: [
      { key: "software", ligne: "Desktop, web and SaaS software", titre: "Software development", texte: "Custom software for desktop, the web or as SaaS." },
      { key: "ai", ligne: "AI agents, automations", titre: "AI & automation", texte: "AI agents that sort, draft and reply, with human sign-off." },
      {
        key: "connect",
        ligne: "CRM, accounting, invoicing, APIs",
        titre: "Integration",
        texte: "Your tools connected to each other: CRM, ERP, invoicing, with documented flows.",
      },
      { key: "web", ligne: "Websites, iPhone and Android", titre: "Web & mobile", texte: "Polished websites and iPhone and Android apps, built to last." },
    ],
  },
  ensemble: {
    etiquette: "Before we start",
    titre: "Are we the right fit to *work together*?",
    texte: "Better to know from the first call. Here, honestly, is when we are the right choice, and when we are not.",
    oui: {
      titre: "A good fit if",
      items: [
        "You want a tool built around the way you work.",
        "You would rather talk directly to the people who build it.",
        "You want to know the exact price before we start.",
        "You want to own the code once the project is paid for.",
      ],
    },
    non: {
      titre: "Not the right fit if",
      items: [
        "Off-the-shelf software already does what you need: we will tell you during scoping.",
        "You want to start without a written scope or a signed quote.",
        "You are only looking for the lowest price: we build tools made to last.",
      ],
    },
  },
  engagement:
    "When you call Synode, you talk to *the people who build it*. No middleman between you and the code: the two founders stay with your project from the first call to launch, and *beyond*.",
  confiance: "Clients who trust us",
  appelFinal: {
    titre: "What if we built *your next project*?",
    texte: "Software, an app, a website or AI: describe your project in one sentence and we’ll talk it through on a 30-minute call.",
  },
} as const satisfies PageAPropos;
