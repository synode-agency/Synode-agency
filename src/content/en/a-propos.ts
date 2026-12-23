import type { PageAPropos } from "../a-propos-types";

/** The About page in English: `/en/about` (see `../fr/a-propos.ts`). */
export const aPropos = {
  meta: {
    title: "About · Software development & AI in Brussels · Synode Agency",
    description:
      "Synode is a software development and AI agency founded in Brussels in 2026 by two developers. We design, build and maintain every solution ourselves.",
  },

  heros: {
    titre: "Connected neurons *working on your projects.*",
    texte:
      "Synode is a software development and AI agency founded in Brussels in 2026 by two passionate developers. We design, build and maintain every solution ourselves. We work in French and English, and we come to you to understand your\u00a0business.",
  },

  histoire: {
    nom: "Our story",
    note: "Founded in Brussels in 2026",
    texte:
      "It all started with a conversation between two friends, both developers. As we talked about technology and our work, one thing became clear: many companies have the same problems. Tools that aren’t connected, no dedicated software, processes done by hand and a website that doesn’t reflect who they are. That’s how the idea was born: bring our neurons together and form _a strong node_. Synode, a blend of *synapse* and *node*.",
    photos: { tableau: "The two founders at a whiteboard", debout: "One of the founders explains a diagram on screen" },
  },

  fondateurs: {
    nom: "The founders",
    note: "Antonino and Killian",
    titre: "The people who _build_ your tools.",
    texte: "From the first call to ongoing support, you deal directly with the two founders. They are the ones who design and develop your project.",
    role: "Co-founder",
    antonino: {
      nom: "Antonino Lo Bianco",
      metiers: ["Software developer", "Mobile apps", "Websites"],
      texte: "Antonino builds our clients’ software, mobile apps and websites. He starts from your processes and delivers a solution that fits into your environment.",
    },
    killian: {
      nom: "Killian Schoebben",
      metiers: ["Software developer", "AI agents", "Automation", "Data"],
      texte:
        "Killian builds software, designs AI agents, automates repetitive tasks and puts your data to work in useful dashboards. He turns the need defined during scoping into a tested solution tailored to your business.",
    },
  },

  principes: {
    nom: "Our principles",
    note: "Four principles",
    titre: "What guides *every project*.",
    texte: "Four principles we stick to, from the first call to ongoing support, whatever the size of the project.",
    liste: [
      {
        titre: "Your business comes first.",
        resume: "Not an off-the-shelf solution.",
        texte: "Software, AI, connected tools or a website: we begin by understanding your trade, your tools and your clients, then choose what will really help you.",
      },
      {
        titre: "Custom-built, made to last.",
        resume: "Robust, secure and ready to evolve.",
        texte: "Every piece of software, app or website is designed to grow with you, with technical choices explained simply.",
      },
      {
        titre: "Everything is in writing before we start.",
        resume: "What we build, the timeline, the price.",
        texte: "Scoping, free of charge, sets out our proposal in writing. The signed quote is what fixes the price, before the first line of code.",
      },
      {
        titre: "We stick around.",
        resume: "Launch, training and ongoing support.",
        texte: "We install the solution, train your team if needed and stay easy to reach. Maintenance continues by subscription, and each new feature gets its own quote.",
      },
    ],
  },

  metiers: {
    nom: "What we do",
    note: "What we do",
    titre: "Four specialisms for your software, your AI, your tools and *your website*.",
    textes: {
      software: "Custom software for desktop, the web or as SaaS.",
      ai: "AI agents that sort, draft and reply, with limited access and human approval at the level you choose.",
      connect: "Your tools connected to each other: CRM, ERP, invoicing, with documented flows.",
      web: "Polished websites and iPhone and Android apps, built to last.",
    },
  },

  phrase:
    "When you call Synode, you talk to *the people who build it*. No middleman between you and the code: the two founders stay with your project _from the first call_ to launch, and beyond.",

  clients: { nom: "Clients who trust us", note: "Eight clients" },

  appel: {
    titre: "What if we built your *next project*?",
    texte: "Software, an app, a website or AI: describe your project in one sentence and we’ll talk it through on a 30-minute call.",
  },
} as const satisfies PageAPropos;
