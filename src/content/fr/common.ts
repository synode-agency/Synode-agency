import { ROUTES } from "@/lib/routes";
import { ctaLabel } from "../cta";
import { EMAIL, TELEPHONE, TELEPHONE_LIEN } from "../coordonnees";
import { services } from "./services";

/* Le menu du haut : l'accueil et trois pages, le bouton mène à Contact
   (brief, 4.2). « Accueil » ajouté le 25/11/2026 (demande d'Antonino) : au
   défilement, le logo part dans le bouton ☰, et le menu doit permettre de
   revenir à l'accueil. Même liste pour la barre, le menu ☰ et le pied. */
const nav = [
  { href: ROUTES.home, label: "Accueil" },
  { href: ROUTES.services, label: "Services" },
  { href: ROUTES.work, label: "Réalisations" },
  { href: ROUTES.about, label: "À propos" },
] as const;

/** Le socle commun : nom, contact, menu, bouton, pied de page et appel final. */
/* La phrase d'un service (celle de la page Services), pour le menu
   « Services » de la barre, où elle apparaît au survol (28/11/2026). Le
   retour à la ligne voulu pour la page Services n'y a pas sa place. */
const phraseDe = (key: string) => services.items.find((item) => item.key === key)?.sentence.replace(/\n/g, " ") ?? "";

export const site = {
  name: "Synode",
  email: EMAIL,
  /* Le téléphone d'Antonino (30/11/2026, `../coordonnees.ts`). */
  telephone: TELEPHONE,
  telephoneLien: `tel:${TELEPHONE_LIEN}`,
  /* Comment Synode se présente (décision d'Antonino du 24/11/2026). */
  agency: "Agence de développement logiciel & IA à Bruxelles",
  nav,
  /* LE PIED DE PAGE (16/12/2026, refonte V2, maquette v6.12b) : la phrase
     de l'agence et le bouton principal, puis trois colonnes, Services,
     Agence et Contact. Les deux mentions demandées par Smart (mail du
     04/12/2026, accord d'Antonino le 05/12) y restent : « sur
     rendez-vous » avec la ville (`contact.lieu`), et la phrase de la
     structure qui porte l'activité sous le copyright (`entite`). */
  pied: {
    phrase: "Agence de développement logiciel & IA à Bruxelles. Des indépendants aux grandes entreprises.",
    services: {
      titre: "Services",
      liens: [
        { key: "software", label: "Développement logiciel" },
        { key: "ai", label: "IA & automatisation" },
        { key: "connect", label: "Intégration" },
        { key: "web", label: "Web & mobile" },
      ],
    },
    agence: {
      titre: "Agence",
      liens: [
        { href: ROUTES.work, label: "Réalisations" },
        { href: ROUTES.about, label: "À propos" },
        { href: ROUTES.contact, label: "Contact" },
      ],
    },
    contact: { titre: "Contact", lieu: "Bruxelles, sur rendez-vous" },
  },
  entite: "Un projet administré par Productions Associées ASBL, Rue Coenraets 72, 1060 Saint-Gilles, Belgique. Numéro d’entreprise 0896.755.397. TVA BE 0896.755.397.",
  cta: ctaLabel.fr,
  /* LES BOUTONS DES PAGES DE LA REFONTE V2 (maquette v6.12b) : « Prendre
     rendez-vous » mène au calendrier de la page Contact (héros, appels
     finaux, pied de page), « Écrire un message » à son formulaire. Les
     menus gardent `cta`. */
  rendezVous: "Prendre rendez-vous",
  ecrire: "Écrire un message",
  /* Sous les boutons de l'appel final, le même sur toutes les pages. */
  appelNote: "Gratuit et sans engagement, avec les deux fondateurs. En français ou en anglais.",
  /* Le bouton de la barre (maquette du 24/11/2026) : « Contact », vers la
     page Contact. Le bouton principal reste dans les pages. */
  contactLabel: "Contact",
  /* LES MENUS (25/11/2026, fiche d'Antonino) : le méga-menu « Services » de
     la barre et les deux menus plein écran du bouton ☰ (ordinateur et
     téléphone). Les quatre services y sont les mêmes, avec leur photo (celle
     des cartes de l'accueil) et son cadrage (`focus`). */
  menuServices: [
    { key: "software", title: "Développement logiciel", text: "Logiciels de bureau, web et SaaS", image: "/images/services/service-logiciel.webp", focus: "50% 55%", phrase: phraseDe("software") },
    { key: "ai", title: "Intelligence artificielle & automatisation", text: "Automatisations, agents IA", image: "/images/services/service-ia.webp", focus: "55% 38%", phrase: phraseDe("ai") },
    { key: "connect", title: "Intégration & systèmes connectés", text: "CRM, ERP, facturation, API", image: "/images/services/service-integration.webp", focus: "62% 52%", phrase: phraseDe("connect") },
    { key: "web", title: "Sites web & applications mobiles", text: "Sites, iPhone et Android", image: "/images/services/service-web.webp", focus: "45% 42%", phrase: phraseDe("web") },
  ] as const,
  menuOpen: "Ouvrir le menu",
  /* La petite flèche à côté de « Services » : ouvre la liste des services
     (le mot, lui, mène à la page Services). */
  servicesToggle: "Afficher les services",
  /* Le lien vers la page Services, sous les quatre cartes du menu ☰ de
     téléphone, où toucher « Services » déplie les cartes (28/11/2026). */
  servicesAll: "Voir tous nos services",
  menuClose: "Fermer le menu",
  menuDialog: "Menu",
  homeLabel: "Synode, retour à l’accueil",
  skip: "Aller au contenu",
  langLabel: "Langue",
  navLabel: "Navigation principale",
  legalLabel: "Informations légales",
  legalLinks: { notice: "Mentions légales", privacy: "Confidentialité" },
  /* « Synode Agency » en toutes lettres dans le pied de page (01/12/2026) :
     c'est ce que les gens tapent dans Google, et le seul endroit visible
     où les deux mots apparaissent ensemble. */
  copyright: "Synode Agency",
  /* L'appel de fin de page, le même partout (brief, 6.1 et 6.2). */
  finalCta: {
    title: "Une tâche vous fait perdre du temps ?",
    text: "Parlons-en 30 minutes. Un seul processus à améliorer suffit pour commencer.",
  },
} as const;
