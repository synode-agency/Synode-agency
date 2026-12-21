import Image from "next/image";
import Link from "next/link";
import { servicePageHref, type Locale, type SiteContent } from "@/content";

type Services = SiteContent["home"]["services"];

/**
 * LES QUATRE SERVICES EN TUILES PHOTO (refonte V2, accueil C), plus petites
 * et en verre (21/12/2026, demande d'Antonino : « réduire la taille des
 * cards, toujours sur 2 lignes, effet glass ») : sur la photo, un panneau
 * de verre sombre avec la ligne courte et le titre ; au survol ou au
 * clavier, il s'agrandit et montre la phrase et « Découvrir ce service »
 * (sur téléphone, tout reste visible). Chaque tuile mène à la page de son
 * service.
 */
export function TuilesServices({ locale, services }: { locale: Locale; services: Services }) {
  return (
    <div className="svc3-g svc3x-g">
      {services.items.map((item) => (
        /* `data-teinte` : la photo est sombre, le logo de la barre passe en
           blanc au-dessus (voir `SiteHeader`). */
        <Link key={item.key} href={servicePageHref(locale, item.key)} className="svc3x" data-teinte="sombre">
          <Image src={item.image} alt={item.alt} fill sizes="(max-width: 860px) 100vw, 44vw" style={{ objectPosition: item.focus }} />
          <div className="svc3x-p verre-nuit">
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
