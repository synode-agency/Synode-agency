import { Fragment, type ReactNode } from "react";

/**
 * LES TEXTES DU SITE, tels qu'ils sont écrits dans `src/content` :
 * - `*mot*` : en serif italique bleu ;
 * - `_mot_` : surligné, d'un trait qui se dessine en défilant ;
 * - `\n` : à la ligne.
 *
 * Et ce qui ne se coupe pas en fin de ligne : « e-mail » et « e-reporting »
 * après leur trait d'union (un caractère invisible, U+2060),
 * « aimeriez-vous » et « voulez-vous » dans les titres des appels finaux.
 *
 * Sans composant client : servi tel quel, utilisable partout.
 */
const MORCEAUX = /(\*[^*]+\*|_[^_]+_|\n|aimeriez-vous|voulez-vous)/;

const souder = (texte: string) => texte.replace(/\b(e-)(mail|reporting)/gi, "$1\u2060$2");

export function riche(texte: string, serif: "sy-serif" | "sy-serif-texte" = "sy-serif"): ReactNode {
  return souder(texte)
    .split(MORCEAUX)
    .map((morceau, i) => {
      if (i % 2 === 0) return morceau;
      if (morceau === "\n") return <br key={i} />;
      if (morceau.startsWith("*")) {
        return (
          <em key={i} className={serif}>
            {morceau.slice(1, -1)}
          </em>
        );
      }
      if (morceau.startsWith("_")) {
        return (
          <span key={i} className="sy-surligne">
            {morceau.slice(1, -1)}
          </span>
        );
      }
      return (
        <span key={i} className="sy-insecable">
          {morceau}
        </span>
      );
    });
}

/** Le même, pour un paragraphe : ses mots en serif sont un peu plus grands que le texte. */
export const richeTexte = (texte: string) => riche(texte, "sy-serif-texte");

/**
 * LE GRAND TITRE D'UN HÉROS : chaque mot est à part, pour entrer l'un après
 * l'autre (`--i`, son rang). Les mots entre `*` sont en serif.
 */
export function titreHeros(texte: string): ReactNode {
  let serif = false;
  return texte.split(" ").map((mot, i) => {
    if (mot.startsWith("*")) serif = true;
    const classe = serif ? "sy-mot sy-serif" : "sy-mot";
    if (mot.endsWith("*")) serif = false;
    return (
      <Fragment key={i}>
        {i > 0 && " "}
        <span className={classe} style={{ "--i": i }}>
          {mot.replaceAll("*", "")}
        </span>
      </Fragment>
    );
  });
}
