import Image from "next/image";
import Link from "next/link";
import { ROUTES, getContent, path, type Locale } from "@/content";
import { cx } from "@/lib/cx";
import { APERCUS } from "./apercus";

/**
 * LA VIGNETTE D'UNE ÉTUDE DE CAS : son image, sur bleu pâle (Nexus) ou bleu
 * nuit (Coory), qui grandit au survol sous un voile « Voir l'étude de cas »,
 * puis son nom et sa phrase. `etiquette` ajoute une petite ligne au-dessus
 * du nom.
 */
export function VignetteEtude({ locale, slug, nom, image, etiquette, texte }: { locale: Locale; slug: string; nom: string; image: string; etiquette?: string; texte: string }) {
  return (
    <Link className="sy-cas sy-vignette sy-apparait" href={path(locale, `${ROUTES.work}/${slug}`)}>
      <span className={cx("sy-cas-cadre", slug === "coory" && "est-nuit")}>
        <Image className="sy-cas-image sy-zoom" {...APERCUS[slug as keyof typeof APERCUS]} alt={image} sizes="(max-width: 960px) 100vw, 660px" />
        <span className="sy-voile">{getContent(locale).pieces.etudeDeCas}</span>
      </span>
      <span className={cx("sy-cas-texte", etiquette && "sy-cas-texte-22")}>
        {etiquette && <span className="sy-label sy-label-bloc">{etiquette}</span>}
        <strong className="sy-cas-nom" style={etiquette ? { margin: "6px 0 4px" } : undefined}>
          {nom}
        </strong>
        <span className="sy-cas-resume" style={etiquette ? undefined : { maxWidth: 480, fontSize: 18 }}>
          {texte}
        </span>
      </span>
    </Link>
  );
}
