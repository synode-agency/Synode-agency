/**
 * JAMAIS UN MOT SEUL À LA DERNIÈRE LIGNE (demande d'Antonino, 26/12/2026).
 *
 * Les navigateurs l'évitent chacun à leur façon, et pas dans les longs
 * paragraphes. Ici, les derniers mots de chaque texte sont donc liés par des
 * espaces insécables : deux au moins, trois ou quatre s'ils sont courts
 * (« jour et nuit »). Ils passent à la ligne ensemble, partout.
 *
 * Fait une fois pour toutes sur les textes du site (`index.ts`) : rien à
 * écrire dans `fr/` ni dans `en/`.
 */

/* En dessous, un texte tient sur une ou deux lignes, que `text-wrap` équilibre. */
const TEXTE_MIN = 35;
/* La fin liée : assez longue pour ne pas paraître seule, assez courte pour la carte la plus étroite. */
const FIN_MIN = 11;
const FIN_MAX = 22;

const compterMots = (texte: string) => texte.split("\u00a0").filter((mot) => /[\p{L}\d]/u.test(mot)).length;

export function lierLaFin(texte: string): string {
  if (texte.length < TEXTE_MIN) return texte;
  const mots = texte.split(" ");
  let fin = mots.pop() ?? "";
  while (mots.length > 1 && (compterMots(fin) < 2 || fin.length < FIN_MIN)) {
    const avant = mots[mots.length - 1];
    if (avant.length + 1 + fin.length > FIN_MAX || /\n/.test(avant + fin)) break;
    fin = `${mots.pop()}\u00a0${fin}`;
  }
  return [...mots, fin].join(" ");
}

/* Laissés tels quels : les textes des moteurs de recherche, les titres et les noms, courts et déjà équilibrés par la feuille de style. */
const LAISSES = /^(meta.*|titre|nom|question|noeud)$/;

/** Tous les textes d'un contenu, sauf les titres. */
export function lierLesFins<T>(contenu: T): T {
  if (typeof contenu === "string") return lierLaFin(contenu) as T;
  if (Array.isArray(contenu)) return contenu.map(lierLesFins) as T;
  if (contenu === null || typeof contenu !== "object") return contenu;
  return Object.fromEntries(Object.entries(contenu).map(([cle, valeur]) => [cle, LAISSES.test(cle) ? valeur : lierLesFins(valeur)])) as T;
}
