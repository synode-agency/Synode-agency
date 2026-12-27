import { ROUTES } from "@/lib/routes";
import { EMAIL, TELEPHONE, TELEPHONES, TELEPHONE_LIEN } from "../coordonnees";
import type { SiteContent } from "../types";

/** The shared base in English: contact details, header and footer (see `../fr/common.ts`). */
export const site = {
  email: EMAIL,
  telephone: TELEPHONE,
  telephoneLien: `tel:${TELEPHONE_LIEN}`,
  telephones: TELEPHONES,

  evitement: "Skip to content",
  logo: "Synode, home",
  navigation: "Main navigation",
  menu: { nom: "Menu", ouvrir: "Open menu", fermer: "Close menu", tousServices: "See all our services" },
  nav: [
    { href: ROUTES.home, label: "Home" },
    { href: ROUTES.services, label: "Services" },
    { href: ROUTES.work, label: "Work" },
    { href: ROUTES.about, label: "About" },
  ],
  contact: "Contact",
  autreLangue: "Version française",
  nouvelOnglet: "(new tab)",

  services: [
    { key: "software", nom: "Software development", note: "Desktop, web and SaaS software", phrase: "For your team, your clients or an entire market, we build the software you have in mind: robust and secure." },
    { key: "ai", nom: "Artificial intelligence & automation", note: "Automations, AI agents", phrase: "We automate repetitive tasks and put AI to work on your tools and documents." },
    { key: "connect", nom: "Integration & connected systems", note: "CRM, ERP, invoicing, APIs", phrase: "CRM, accounting, online shop, calendar: we connect your tools so your data is accurate everywhere, with no double entry." },
    { key: "web", nom: "Websites & mobile apps", note: "Websites, iPhone and Android", phrase: "Fast, polished websites and iPhone and Android apps, connected to your tools." },
  ],

  pied: {
    phrase: "Software · AI · Systems · Web\nBrussels, Belgium\nBy appointment",
    navigation: "Navigation",
    services: "Services",
    contact: "Contact",
    copyright: "Synode Agency",
    mentions: "Legal notice",
    confidentialite: "Privacy",
  },
} as const satisfies SiteContent["site"];
