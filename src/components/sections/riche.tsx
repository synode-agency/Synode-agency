import { Fragment, type ReactNode } from "react";

/**
 * LES TITRES ET TEXTES DE LA REFONTE V2 (16/12/2026). Dans `src/content` :
 * - `*mot*` : un mot en couleur (`.ac`, Instrument Serif italique bleu) ;
 * - `\n` : la suite passe à la ligne, dans la classe `voix` si elle est
 *   donnée (la « seconde voix » grise des titres de la maquette : `dim`
 *   sur fond bleu nuit, `dim-l` ou `ap1-g` sur fond blanc).
 * Sans composant client : servi tel quel, utilisable partout.
 */
export function riche(texte: string, voix?: string): ReactNode {
  const [premiere, ...suite] = texte.split("\n");
  return (
    <>
      {accents(premiere)}
      {suite.map((ligne, i) => (
        <Fragment key={i}>
          <br />
          {voix ? <span className={voix}>{accents(ligne)}</span> : accents(ligne)}
        </Fragment>
      ))}
    </>
  );
}

function accents(texte: string): ReactNode {
  return texte.split("*").map((morceau, i) =>
    i % 2 === 1 ? (
      <span key={i} className="ac">
        {morceau}
      </span>
    ) : (
      <Fragment key={i}>{morceau}</Fragment>
    ),
  );
}
