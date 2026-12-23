import { cx } from "@/lib/cx";
import { riche } from "./riche";

type Etape = { titre: string; texte: string };

/**
 * LES ÉTAPES : un trait bleu qui se tire depuis la gauche, puis une colonne
 * centrée par étape, avec sa pastille « Étape 1 » (pleine pour la première,
 * pâle pour les suivantes). `min` : la largeur minimale d'une colonne, en
 * pixels ; `mot` : « Étape » ou « Step ».
 */
export function Etapes({ etapes, mot, min }: { etapes: readonly Etape[]; mot: string; min?: number }) {
  return (
    <>
      <div className="sy-etapes-ligne sy-trait" />
      <ol className="sy-etapes" style={min ? { "--min": `${min}px` } : undefined}>
        {etapes.map(({ titre, texte }, i) => (
          <li key={titre} className="sy-etape sy-apparait">
            <span className={cx("sy-etape-num", i === 0 && "est-plein")}>
              {mot} {i + 1}
            </span>
            <h3 className="sy-etape-titre">{riche(titre)}</h3>
            <p className="sy-gris-texte">{riche(texte)}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
