import type { ReactNode } from "react";
import { Icone } from "@/components/sections/icone";
import { cx } from "@/lib/cx";

/** Les pictogrammes des cellules, au trait, dans un carré de 24. */
export const PICTOS = {
  duree: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.2V12l3.2 2",
  visio: "M5.5 6h7.5a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5.5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM15 10.8l5.5-3.3v9L15 13.2",
  langues: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3.6 9h16.8M3.6 15h16.8M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3z",
  email: "M5 5.5h14A1.5 1.5 0 0 1 20.5 7v10a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 17V7A1.5 1.5 0 0 1 5 5.5zM4 7.2l8 5.8 8-5.8",
  telephone: "M8.8 4H6a2 2 0 0 0-2 2.2A15.6 15.6 0 0 0 17.8 20a2 2 0 0 0 2.2-2v-2.8l-4.3-1.7-1.7 2.1a12 12 0 0 1-5.6-5.6l2.1-1.7z",
} as const;

export type Cellule = { cle: string; picto: keyof typeof PICTOS; contenu: ReactNode; lien?: string };

/**
 * LE BANDEAU DE TROIS CELLULES, en haut des deux cartes de la page Contact :
 * un pictogramme et un texte par cellule, séparées par un filet. Les
 * conditions du rendez-vous dans l'une, nos coordonnées dans l'autre.
 *
 * `empilees` : sur téléphone, une cellule par ligne (des textes longs, à
 * toucher), au lieu de trois petites colonnes.
 */
export function Cellules({ cellules, empilees = false }: { cellules: Cellule[]; empilees?: boolean }) {
  return (
    <ul className={cx("sy-cellules", empilees && "est-empilees")}>
      {cellules.map(({ cle, picto, contenu, lien }) => {
        const dedans = (
          <>
            <Icone trace={PICTOS[picto]} taille={21} epaisseur={1.7} />
            <span>{contenu}</span>
          </>
        );
        return (
          <li key={cle}>
            {lien ? (
              <a className="sy-cellule" href={lien}>
                {dedans}
              </a>
            ) : (
              <span className="sy-cellule">{dedans}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
