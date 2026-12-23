import Image from "next/image";
import Link from "next/link";
import { ROUTES, getContent, path, type Locale } from "@/content";
import { cx } from "@/lib/cx";

/* L'image de chaque étude de cas : un écran d'ordinateur et un téléphone,
   posés sur bleu pâle (Nexus) ou bleu nuit (Coory). */
const APERCUS = {
  nexus: { src: "/images/realisations/apercu-nexus.png", width: 1736, height: 980, nuit: false },
  coory: { src: "/images/realisations/apercu-coory.png", width: 1708, height: 1110, nuit: true },
};

/**
 * LA VIGNETTE D'UNE ÉTUDE DE CAS : son image, qui grandit au survol sous un
 * voile « Voir l'étude de cas », puis son nom et sa phrase. `etiquette`
 * ajoute une petite ligne au-dessus du nom.
 */
export function VignetteEtude({ locale, slug, nom, image, etiquette, texte }: { locale: Locale; slug: string; nom: string; image: string; etiquette?: string; texte: string }) {
  const { nuit, ...apercu } = APERCUS[slug as keyof typeof APERCUS];

  return (
    <Link className="sy-cas sy-vignette sy-apparait" href={path(locale, `${ROUTES.work}/${slug}`)}>
      <span className={cx("sy-cas-cadre", nuit && "est-nuit")}>
        <Image className="sy-cas-image sy-zoom" {...apercu} alt={image} sizes="(max-width: 960px) 100vw, 660px" />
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
