import Link from "next/link";
import { getContent, path, type Locale } from "@/content";

/**
 * LE FIL D'ARIANE, la petite ligne au-dessus du titre d'une étude de cas :
 * « Réalisations / Nexus ». (Les pages des services n'en ont plus.)
 * `parent` : la route de la page du dessus, `page` le nom de celle-ci.
 */
export function FilAriane({ locale, parent, page }: { locale: Locale; parent: string; page: string }) {
  const lien = getContent(locale).site.nav.find(({ href }) => href === parent)?.label;

  return (
    <p className="sy-surtitre">
      <Link className="sy-lien-herite" href={path(locale, parent)}>
        {lien}
      </Link>{" "}
      / <span className="sy-surtitre-page">{page}</span>
    </p>
  );
}
