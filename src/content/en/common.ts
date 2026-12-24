import { ROUTES } from "@/lib/routes";
import { EMAIL, TELEPHONE, TELEPHONE_LIEN } from "../coordonnees";
import type { SiteContent } from "../types";

/** The shared base in English: contact details, header and footer (see `../fr/common.ts`). */
export const site = {
  email: EMAIL,
  telephone: TELEPHONE,
  telephoneLien: `tel:${TELEPHONE_LIEN}`,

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
    { key: "software", nom: "Software development", note: "Desktop, web and SaaS software" },
    { key: "ai", nom: "Artificial intelligence & automation", note: "Automations, AI agents" },
    { key: "connect", nom: "Integration & connected systems", note: "CRM, ERP, invoicing, APIs" },
    { key: "web", nom: "Websites & mobile apps", note: "Websites, iPhone and Android" },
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
