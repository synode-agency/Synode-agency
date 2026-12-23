import { cx } from "@/lib/cx";
import { riche, richeTexte } from "./riche";

/**
 * L'EN-TÊTE D'UNE SECTION : son titre et, souvent, une phrase dessous. Les
 * deux sont centrés et montent en entrant dans l'écran.
 *
 * `large` : un titre qui prend plus de largeur. `marge` : l'espace sous
 * l'en-tête, `largeurTexte` la largeur de la phrase, en pixels, quand la
 * page s'écarte du réglage courant.
 */
export function Tete({
  titre,
  texte,
  large = false,
  marge,
  largeurTexte,
}: {
  titre: string;
  texte?: string;
  large?: boolean;
  marge?: number;
  largeurTexte?: number;
}) {
  return (
    <div className="sy-tete" style={marge ? { marginBottom: marge } : undefined}>
      <h2 className={cx("sy-titre", large && "sy-titre-large", "sy-apparait")}>{riche(titre)}</h2>
      {texte && <SousTitre texte={texte} largeur={largeurTexte} />}
    </div>
  );
}

/** La phrase sous le titre d'une section. */
export function SousTitre({ texte, largeur }: { texte: string; largeur?: number }) {
  return (
    <p className="sy-sous-titre sy-apparait" style={largeur ? { maxWidth: largeur } : undefined}>
      {richeTexte(texte)}
    </p>
  );
}
