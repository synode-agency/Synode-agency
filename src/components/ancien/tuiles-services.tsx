import Image from "next/image";
import Link from "next/link";
import { servicePageHref, type Locale, type SiteContent } from "@/content";

type Services = SiteContent["home"]["services"];

/**
 * LES QUATRE SERVICES EN TUILES PHOTO (refonte V2, accueil C), plus petites
 * (21/12/2026, demande d'Antonino : « réduire la taille des cards, toujours
 * sur 2 lignes ») et EN VERRE LIQUIDE (maquette validée le 21/12/2026) : la
 * tuile entière devient une vitre (`.verre-photo`, posé sur la photo), la
 * ligne courte et le titre restent sur la photo, sans panneau. Au survol ou
 * au clavier, la phrase et « Découvrir ce service » apparaissent (sur
 * téléphone, tout reste visible). Chaque tuile mène à la page de son service.
 */
export function TuilesServices({ locale, services }: { locale: Locale; services: Services }) {
  return (
    <div className="svc3-g svc3x-g">
      {services.items.map((item) => (
        /* `data-teinte` : la photo est sombre, le logo de la barre passe en
           blanc au-dessus (voir `SiteHeader`). */
        <Link key={item.key} href={servicePageHref(locale, item.key)} className="svc3x" data-teinte="sombre">
          <Image src={item.image} alt={item.alt} fill sizes="(max-width: 860px) 100vw, 44vw" style={{ objectPosition: item.focus }} />
          <span className="verre-photo" aria-hidden="true" />
          <div className="svc3x-p">
            <span>{item.ligne}</span>
            <h3>{item.titre}</h3>
            <div className="svc3x-d">
              <div className="svc3x-di">
                <p>{item.texte}</p>
                <em>{services.decouvrir}</em>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
