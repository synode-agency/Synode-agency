import { ROUTES } from "@/lib/routes";
import { ctaLabel } from "../cta";
import { EMAIL, TELEPHONE, TELEPHONE_LIEN } from "../coordonnees";

/**
 * LE SOCLE COMMUN : le nom, les coordonnées, l'en-tête et le pied de page.
 *
 * La page d'erreur, un composant client, lit ce fichier : n'y mettre que ce
 * dont l'enveloppe des pages a besoin. Les textes partagés par les pages
 * sont dans `pieces.ts`.
 */
export const site = {
  name: "Synode",
  email: EMAIL,
  telephone: TELEPHONE,
  telephoneLien: `tel:${TELEPHONE_LIEN}`,
  /* Comment Synode se présente (données structurées). */
  agency: "Agence de développement logiciel & IA à Bruxelles",

  evitement: "Aller au contenu",
  logo: "Synode, accueil",
  navigation: "Navigation principale",
  /* Les pages de l'en-tête et du pied. « Services » y ouvre aussi le menu
     des quatre services ; « Contact » est le bouton de droite. */
  nav: [
    { href: ROUTES.home, label: "Accueil" },
    { href: ROUTES.services, label: "Services" },
    { href: ROUTES.work, label: "Réalisations" },
    { href: ROUTES.about, label: "À propos" },
  ],
  contact: "Contact",
  autreLangue: "English version",
  /* Après chaque lien qui s'ouvre dans un nouvel onglet, pour les lecteurs
     d'écran. */
  nouvelOnglet: "(nouvel onglet)",

  /* LES QUATRE SERVICES, leur nom et leur précision : menu, pied de page,
     accueil et page Services. */
  services: [
    { key: "software", nom: "Développement logiciel", note: "Logiciels de bureau, web et SaaS" },
    { key: "ai", nom: "Intelligence artificielle & automatisation", note: "Automatisations, agents IA" },
    { key: "connect", nom: "Intégration & systèmes connectés", note: "CRM, ERP, facturation, API" },
    { key: "web", nom: "Sites web & applications mobiles", note: "Sites, iPhone et Android" },
  ],

  pied: {
    phrase: "Logiciel · IA · Systèmes · Web\nBruxelles, Belgique\nSur rendez-vous",
    navigation: "Navigation",
    services: "Services",
    contact: "Contact",
    /* « Synode Agency » en toutes lettres : c'est ce que les gens tapent
       dans Google. */
    copyright: "Synode Agency",
    mentions: "Mentions légales",
    confidentialite: "Confidentialité",
  },

  /* ANCIEN DESSIN, le temps de refaire les pages. */
  cta: ctaLabel.fr,
  rendezVous: "Réserver un appel",
  ecrire: "Écrire un message",
  appelNote: "Gratuit et sans engagement, avec les deux fondateurs. En français ou en anglais.",
} as const;
