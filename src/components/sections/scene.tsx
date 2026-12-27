import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/lib/cx";
import { riche } from "./riche";

/**
 * UNE CARTE À MINI-ÉCRAN : en haut, un petit écran d'application dessiné en
 * HTML (`children`), décoratif et caché aux lecteurs d'écran ; en bas, un
 * titre, une phrase et, s'il y en a un, « Pour qui », calé en bas. `plate` :
 * sur un fond uni, plutôt que sur les points.
 */
export function Scene({
  carte: { titre, texte, pour },
  className,
  plate = false,
  children,
}: {
  carte: { titre: string; texte: string; pour?: string };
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
        {pour && <p className="sy-pour-qui">{pour}</p>}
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

/** Une ligne d'un mini-écran : un nom (`mono` : en petits caractères) et, à droite, son état. */
export function MiniLigne({ nom, etat, pleine, mono, className }: { nom: ReactNode; etat: string; pleine?: boolean; mono?: boolean; className?: string }) {
  return (
    <div className={cx(className, "sy-mini-ligne")}>
      <span className={mono ? "sy-mono" : undefined}>{nom}</span>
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

/** Un parcours en trois points : le premier est fait, le deuxième en cours, le dernier à venir. */
export function MiniFrise({ fait, enCours, aVenir }: { fait: string; enCours: string; aVenir: string }) {
  return (
    <div className="sy-mini" style={{ padding: "24px 20px 20px" }}>
      <div className="sy-mini-frise">
        <div className="sy-mini-frise-etape">
          <span className="sy-mini-frise-fait" />
          <span className="sy-mini-frise-point" />
          <span className="sy-mini-frise-nom">{fait}</span>
        </div>
        <div className="sy-mini-frise-etape">
          <span className="sy-mini-frise-reste" />
          <span className="sy-mini-frise-point" />
          <span className="sy-mini-frise-nom est-actif">{enCours}</span>
        </div>
        <div className="sy-mini-frise-etape">
          <span className="sy-mini-frise-point est-vide" />
          <span className="sy-mini-frise-nom">{aVenir}</span>
        </div>
      </div>
    </div>
  );
}
