/**
 * LA PAGE D'ERREUR DE LA REFONTE V2 (19/12/2026, maquette v6.12b),
 * affichée quand une page plante (`error.tsx`). `*mot*` en couleur.
 *
 * Hors de l'index des contenus, exprès : la page d'erreur est un composant
 * client, et l'index tirerait tout le contenu du site (les deux langues,
 * les textes légaux) dans le JavaScript de chaque page. Elle ne lit que ce
 * fichier et `common.ts`.
 *
 * Le texte s'arrête avant l'adresse e-mail, ajoutée en lien par la page.
 */
export const erreur = {
  documentTitle: "Problème technique",
  titre: "Un problème *technique* est survenu.",
  texte: "La page n’a pas pu s’afficher. Réessayez dans un instant\u00a0; si le problème continue, écrivez-nous à",
  reessayer: "Réessayer",
  accueil: "Revenir à l’accueil",
} as const;
