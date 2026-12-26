import { ROUTES } from "@/lib/routes";
import { EMAIL, TELEPHONE, TELEPHONES, TELEPHONE_LIEN } from "../coordonnees";

/**
 * LE SOCLE COMMUN : le nom, les coordonnées, l'en-tête et le pied de page.
 *
 * La page d'erreur, un composant client, lit ce fichier : n'y mettre que ce
 * dont l'enveloppe des pages a besoin. Les textes partagés par les pages
 * sont dans `pieces.ts`.
 */
export const site = {
  email: EMAIL,
  telephone: TELEPHONE,
  telephoneLien: `tel:${TELEPHONE_LIEN}`,
  telephones: TELEPHONES,

  evitement: "Aller au contenu",
  logo: "Synode, accueil",
  navigation: "Navigation principale",
  /* Le menu du bouton ☰. */
  menu: { nom: "Menu", ouvrir: "Ouvrir le menu", fermer: "Fermer le menu", tousServices: "Voir tous nos services" },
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
     accueil et page Services. `phrase` : ce que la carte du menu « Services »
     dévoile au survol. */
  services: [
    { key: "software", nom: "Développement logiciel", note: "Logiciels de bureau, web et SaaS", phrase: "Pour votre équipe, vos clients ou tout un marché, on développe le logiciel que vous imaginez, solide et sécurisé." },
    { key: "ai", nom: "Intelligence artificielle & automatisation", note: "Automatisations, agents IA", phrase: "On automatise les tâches répétitives et on met l’IA au travail sur vos outils et vos documents." },
    { key: "connect", nom: "Intégration & systèmes connectés", note: "CRM, ERP, facturation, API", phrase: "CRM, comptabilité, boutique, agenda\u00a0: on relie vos outils pour que vos données soient justes partout, sans ressaisie." },
    { key: "web", nom: "Sites web & applications mobiles", note: "Sites, iPhone et Android", phrase: "Des sites et des applications iPhone et Android rapides, soignés et reliés à vos outils." },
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
} as const;
