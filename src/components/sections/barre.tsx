import { cx } from "@/lib/cx";

/**
 * LA BARRE NUMÉROTÉE en tête de chaque section, comme dans un dossier
 * technique : le numéro et le nom de la section, rien d'autre, pour tenir
 * sur une ligne au téléphone. Du texte simple, pas un titre.
 *
 * `premiere` : contre le bleu nuit d'un héros, sans filet du haut (sous un
 * héros à cheval, elle est sur le blanc : elle le garde). `nuit` : sur bleu
 * nuit.
 */
export function Barre({ num, nom, id, premiere = false, nuit = false }: { num: number; nom: string; id?: string; premiere?: boolean; nuit?: boolean }) {
  return (
    <div className={cx("sy-barre", premiere && "sy-barre-premiere", nuit && "sy-barre-nuit")} id={id}>
      <span className="sy-barre-num">{String(num).padStart(2, "0")}</span>
      <span className="sy-barre-nom">{nom}</span>
    </div>
  );
}
