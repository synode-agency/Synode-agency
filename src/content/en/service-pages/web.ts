import type { PageWeb } from "../../service-page-types";

/** THE “WEBSITES & MOBILE APPS” PAGE (`/en/services/website-mobile-app`), the English version of `fr/service-pages/web.ts`. */
export const web = {
  key: "web",
  metaTitle: "Website and mobile app development in Brussels · Synode Agency",
  metaDescription:
    "Website and iPhone and Android app development in Brussels: polished, fast and connected to your tools. Free 30-min call.",

  heros: {
    etiquette: "Websites & mobile apps",
    titre: "Websites and mobile apps\n*that reflect you*.",
    texte: "Polished websites and iPhone and Android apps, designed for your customers and built to last.",
    sites: "See our client websites",
    image: "/images/services/hero-web-vitre-ordinateur.webp",
    alt: "A finger brushing against a pane of glass lit in blue",
    focus: "70% 50%",
  },

  offres: {
    etiquette: "What we create",
    titre: "From brochure websites to *mobile apps*.",
    texte: "Every website or app is connected to your tools: enquiries, orders and sign-ups land in the right place.",
    pour: "For",
    items: [
      {
        icone: "vitrine",
        forme: "grande",
        titre: "Brochure websites",
        texte: "What you do, explained clearly, with an easy way to get in touch.",
        pour: "freelancers and service companies",
      },
      {
        icone: "sac",
        forme: "normale",
        titre: "Online shops",
        texte: "Your products online, with payment, stock and delivery.",
        pour: "shops and brands that sell online",
      },
      {
        icone: "reservation",
        forme: "normale",
        titre: "Online booking and payment",
        texte: "Appointments, bookings or sales, without back-and-forth emails.",
        pour: "shops, practices and service providers",
      },
      {
        icone: "profil",
        forme: "normale",
        titre: "Client areas",
        texte: "Documents, orders and tracking, accessible to each client.",
        pour: "companies that work with clients over the long term",
      },
      {
        icone: "mobile",
        forme: "normale",
        titre: "Apps for your customers",
        texte: "Orders, bookings, loyalty, tracking: your service in their pocket.",
        pour: "brands and services people use often",
      },
      {
        icone: "terrain",
        forme: "normale",
        titre: "Apps for your teams",
        texte: "Jobs, photos, signatures and reports in the field, even offline.",
        pour: "teams that work away from the office",
      },
    ],
    inclus: {
      icone: "coche",
      titre: "Always included",
      items: ["Loading speed", "Accessibility", "GDPR", "Visitor statistics", "App store publishing for iPhone and Android apps"],
      note: "The website’s languages are set during scoping.",
    },
  },

  sites: {
    id: "websites",
    etiquette: "Our client websites",
    titre: "A non-profit, a community, *a shop*, a company.",
    tout: "All our work",
    voir: "See the project",
    items: [
      {
        nom: "Group Cleaning & Services",
        categorie: "Company, services website",
        texte:
          "The whole website, from design to development, copy included: service pages, detailed quote forms, a multilingual site.",
        image: "/images/realisations/groupservices.png",
        alt: "Group Cleaning & Services website",
      },
      {
        nom: "BEHYBRID Run Club",
        categorie: "Community, club website",
        texte: "Web identity, the club’s website, a run calendar and a newsletter, capturing the club’s energy.",
        image: "/images/realisations/behybridrunclub.png",
        alt: "BEHYBRID Run Club website",
      },
      {
        nom: "Baert Antiquités",
        categorie: "Shop, trade website",
        texte: "A bilingual French and Dutch website, online valuation requests, content written with Google in mind.",
        image: "/images/realisations/baert.png",
        alt: "Baert Antiquités website",
      },
      {
        nom: "Bâtisseurs d’Espoir",
        categorie: "Non-profit, charity website",
        texte: "A website in four languages, project and event pages, a donation journey.",
        image: "/images/realisations/batisseursdespoir.png",
        alt: "Bâtisseurs d’Espoir website",
      },
    ],
  },

  impression:
    "A website or an app is often your customers’ first impression of you. We design them to be *understood* in seconds and *used* without effort, and to *work* for you, day and night.",

  gains: {
    etiquette: "The difference it makes",
    titre: "For your customers, your team *and your image*.",
    items: [
      {
        titre: "More *enquiries*.",
        texte: "A clear journey, short forms and a quick reply make it easier for your visitors to take action.",
      },
      {
        titre: "Less *admin*.",
        texte: "Bookings, payments and documents are handled online instead of arriving by phone and email.",
      },
      {
        titre: "Information *in the right place*.",
        texte: "Every enquiry, order or sign-up goes straight into your tools, with no re-keying.",
      },
      {
        titre: "A *first-rate* image.",
        texte: "A polished website or app builds trust before the very first call.",
      },
    ],
  },

  refonte: {
    etiquette: "Redesign",
    titre: "Your website or app *no longer reflects you*?",
    texte: "We rebuild it without losing what works: your old links are redirected and your users keep their accounts.",
    garde: {
      titre: "What we keep",
      items: ["Your content that works", "Your existing web addresses", "Your users’ accounts"],
    },
    change: {
      titre: "What we change",
      items: ["The design", "The speed", "Your visitors’ journey", "The connections to your tools"],
    },
  },

  deroule: {
    etiquette: "How it works",
    titre: "From idea *to launch*.",
    texte: "You approve each stage before we move on to the next.",
    etapes: [
      {
        titre: "Scoping",
        texte: "Your goals, your users, the pages or screens, the timeline and the price, in writing.",
        etiquette: "Free",
      },
      {
        titre: "Signed quote",
        texte: "The price of the project and of its maintenance. Nothing starts until you sign.",
        etiquette: null,
      },
      { titre: "Mock-ups", texte: "You see each screen before development and approve it.", etiquette: null },
      { titre: "Development", texte: "The website or app takes shape, and you test it as we go.", etiquette: null },
      { titre: "Launch", texte: "Website go-live or publishing on the app stores, redirects and handover.", etiquette: null },
      {
        titre: "Ongoing support",
        texte: "Updates through a maintenance subscription; each new page or feature gets its own quote.",
        etiquette: null,
      },
    ],
  },

  faq: [
    {
      q: "How long does it take to build a website or an app?",
      a: "It depends on the number of pages or screens, the features and the content available. The timeline is set in writing before we start.",
    },
    {
      q: "Do we need separate apps for iPhone and Android?",
      a: "No. We build a single codebase for both, which lowers the cost and makes updates easier.",
    },
    {
      q: "How much does it cost to publish on the app stores?",
      a: "Apple charges an annual fee of about €100 and Google a one-off payment of about €25. The account is in your name, and we take care of publishing.",
    },
    {
      q: "Will my website show up on Google as soon as it goes live?",
      a: "It’s built for Google: fast, well structured and easy to read. Visibility then builds over time, through useful content that’s regularly updated.",
    },
    {
      q: "Who takes care of hosting and updates?",
      a: "Updates are covered by a monthly maintenance subscription, priced upfront in the quote. Hosting is a separate subscription: we manage it for you, or work with your current host.",
    },
  ],

  appelFinal: {
    titre: "What website or app do you want to *launch*?",
    texte:
      "A new website, a redesign or an app: describe your project in one sentence, and on a 30-minute call we’ll tell you how we’d go about it.",
  },
} as const satisfies PageWeb;
