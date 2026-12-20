import Image from "next/image";
import Link from "next/link";
import { Fleche } from "@/components/sections/fleche";
import { servicePageHref, type Locale, type SiteContent } from "@/content";

type Services = SiteContent["home"]["services"];

/**
 * LES QUATRE SERVICES EN TUILES PHOTO (refonte V2, accueil C) : la ligne
 * courte, le titre et la phrase sur la photo ; au survol ou au clavier,
 * les trois livrables se déplient et la photo s'assombrit (sur téléphone,
 * ils restent visibles). Chaque tuile mène à la page de son service.
 */
export function TuilesServices({ locale, services }: { locale: Locale; services: Services }) {
  return (
    <div className="svc3-g svc3x-g">
      {services.items.map((item) => (
        /* `data-teinte` : la photo est sombre, le logo de la barre passe en
           blanc au-dessus (voir `SiteHeader`). */
        <Link key={item.key} href={servicePageHref(locale, item.key)} className="svc3 svc3x" data-teinte="sombre">
          <Image src={item.image} alt={item.alt} fill sizes="(max-width: 860px) 100vw, 46vw" style={{ objectPosition: item.focus }} />
          <div className="svc3-b">
            <span>{item.ligne}</span>
            <h3>{item.titre}</h3>
            <p>{item.texte}</p>
            <div className="svc3-d">
              <div className="svc3-di">
                <ul>
                  {item.livrables.map((livrable) => (
                    <li key={livrable}>{livrable}</li>
                  ))}
                </ul>
              </div>
            </div>
            <em>
              {services.decouvrir}
              <Fleche />
            </em>
          </div>
        </Link>
      ))}
    </div>
  );
}
