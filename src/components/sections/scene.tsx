import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/lib/cx";
import { riche } from "./riche";

/**
 * UNE CARTE À MINI-ÉCRAN : en haut, un petit écran d'application dessiné en
 * HTML (`children`), décoratif et caché aux lecteurs d'écran ; en bas, un
 * titre, une phrase, et « Pour qui », calé en bas. `plate` : sur un fond
 * uni, plutôt que sur les points.
 */
export function Scene({
  carte: { titre, texte, pour },
  className,
  plate = false,
  children,
}: {
  carte: { titre: string; texte: string; pour: string };
  className?: string;
  plate?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <div className={plate ? "sy-scene-plate sy-scene" : "sy-scene sy-points"} aria-hidden="true">
        {children}
      </div>
      <div className="sy-scene-texte">
        <h3 className="sy-scene-titre">{titre}</h3>
        <p className="sy-scene-description">{riche(texte)}</p>
        <p className="sy-pour-qui">{pour}</p>
      </div>
    </div>
  );
}

/** L'étiquette d'un état, dans un mini-écran : pâle, ou pleine. */
export function Etiquette({ texte, pleine = false, style }: { texte: string; pleine?: boolean; style?: CSSProperties }) {
  return (
    <span className={cx("sy-etiquette", pleine && "est-plein")} style={style}>
      {texte}
    </span>
  );
}

/** Une ligne d'un mini-écran : un nom et, à droite, son état. */
export function MiniLigne({ nom, etat, pleine, className }: { nom: ReactNode; etat: string; pleine?: boolean; className?: string }) {
  return (
    <div className={cx(className, "sy-mini-ligne")}>
      <span>{nom}</span>
      <Etiquette texte={etat} pleine={pleine} />
    </div>
  );
}

/** La première ligne d'un mini-écran : son titre, en petits caractères. */
export function MiniTitre({ texte }: { texte: string }) {
  return (
    <div className="sy-mini-ligne">
      <span className="sy-mono">{texte}</span>
    </div>
  );
}
