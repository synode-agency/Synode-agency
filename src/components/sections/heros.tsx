import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/**
 * LE HÉROS : le premier écran de chaque page, bleu nuit, exactement à la
 * hauteur de la fenêtre, son contenu centré dans les deux sens.
 *
 * `nom` le désigne aux lecteurs d'écran. `fond` : une trame de points
 * bleus, sauf indication contraire (la photo des pages de service). `marges`
 * règle le `padding` du contenu, `bas` se colle au bas de l'écran.
 *
 * `cheval` : ce qui se pose à cheval sur le bas du bleu nuit et sur le blanc
 * qui suit (l'illustration de Nexus ou de Coory, l'agenda de Contact). Le
 * bleu s'arrête alors toujours au bas du premier écran, et la section
 * descend plus bas. `className` dit la hauteur de ce qu'on y pose, dont
 * dépend la place laissée au texte (`--visuel-h`, dans la feuille de style).
 */
export function Heros({
  nom,
  fond = <div className="sy-heros-points" aria-hidden="true" />,
  marges,
  accueil = false,
  bas,
  cheval,
  className,
  children,
}: {
  nom: string;
  fond?: ReactNode;
  marges?: string;
  accueil?: boolean;
  bas?: ReactNode;
  cheval?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const contenu = (
    <div className="sy-heros-contenu" style={marges ? { padding: marges } : undefined}>
      {children}
    </div>
  );

  if (cheval) {
    return (
      <section className={cx("sy-heros sy-cheval", className)} aria-label={nom}>
        <div className="sy-cheval-nuit sy-nuit">{fond}</div>
        {contenu}
        <div className="sy-cheval-pose">{cheval}</div>
      </section>
    );
  }

  return (
    <section className={cx("sy-heros sy-nuit sy-plein", accueil && "sy-heros-accueil", className)} aria-label={nom}>
      {fond}
      {contenu}
      {bas}
    </section>
  );
}
