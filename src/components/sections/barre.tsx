import Link from "next/link";
import { cx } from "@/lib/cx";

/**
 * LA BARRE NUMÉROTÉE en tête de chaque section, comme dans un dossier
 * technique : le numéro, le nom de la section, une note à droite (un lien
 * si `href` est donné). Du texte simple, pas un titre.
 *
 * `premiere` : sous un héros, sans filet du haut. `nuit` : sur bleu nuit.
 */
export function Barre({
  num,
  nom,
  note,
  href,
  id,
  premiere = false,
  nuit = false,
}: {
  num: number;
  nom: string;
  note: string;
  href?: string;
  id?: string;
  premiere?: boolean;
  nuit?: boolean;
}) {
  return (
    <div className={cx("sy-barre", premiere && "sy-barre-premiere", nuit && "sy-barre-nuit")} id={id}>
      <span className="sy-barre-num">{String(num).padStart(2, "0")}</span>
      <span className="sy-barre-nom">{nom}</span>
      {href ? (
        <Link className="sy-barre-note" href={href}>
          {note}
        </Link>
      ) : (
        <span className="sy-barre-note">{note}</span>
      )}
    </div>
  );
}
