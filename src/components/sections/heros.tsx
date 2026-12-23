import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/**
 * LE HÉROS : le premier écran de chaque page, bleu nuit, exactement à la
 * hauteur de la fenêtre, son contenu centré dans les deux sens.
 *
 * `nom` le désigne aux lecteurs d'écran. `fond` : une trame de points
 * bleus, sauf indication contraire (la photo des pages de service). `marges`
 * règle le `padding` du contenu, `bas` se colle au bas de l'écran.
 */
export function Heros({
  nom,
  fond = <div className="sy-heros-points" aria-hidden="true" />,
  marges,
  accueil = false,
  bas,
  children,
}: {
  nom: string;
  fond?: ReactNode;
  marges?: string;
  accueil?: boolean;
  bas?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className={cx("sy-heros sy-nuit sy-plein", accueil && "sy-heros-accueil")} aria-label={nom}>
      {fond}
      <div className="sy-heros-contenu" style={marges ? { padding: marges } : undefined}>
        {children}
      </div>
      {bas}
    </section>
  );
}
