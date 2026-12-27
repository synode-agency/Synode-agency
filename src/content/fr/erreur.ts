/**
 * LA PAGE D'ERREUR, affichée quand une page plante (`error.tsx`). Même
 * dessin que la 404.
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
