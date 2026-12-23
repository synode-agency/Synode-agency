import Link from "next/link";
import { Coche } from "@/components/sections/icone";
import { PhotoService } from "@/components/sections/photo-service";
import { getContent, serviceAnchor, servicePageHref, type Locale, type ServiceKey } from "@/content";

/* Le point de chaque photo gardé au cadrage. */
const POSITIONS: Record<ServiceKey, string> = { software: "50% 60%", ai: "55% 30%", connect: "62% 46%", web: "45% 36%" };

/**
 * UN SERVICE EN DOSSIER : sa photo dépasse derrière une fiche blanche, dont
 * l'onglet porte son nom. Le dossier porte aussi son ancre : d'anciennes
 * adresses y mènent.
 */
export function DossierService({ locale, service, nom }: { locale: Locale; service: ServiceKey; nom: string }) {
  const { services, pieces } = getContent(locale);
  const { titre, texte, points } = services.fiches[service];
  const adresse = servicePageHref(locale, service);

  return (
    <article className="sy-dossier sy-apparait" id={serviceAnchor(locale, service)}>
      {/* La photo mène où mène le bouton : elle n'a pas à s'arrêter au clavier. */}
      <Link className="sy-dossier-photo" href={adresse} tabIndex={-1} aria-hidden="true">
        <PhotoService className="sy-dossier-image" service={service} position={POSITIONS[service]} />
      </Link>
      <div className="sy-dossier-corps">
        <span className="sy-dossier-onglet">{nom}</span>
        <h3 className="sy-dossier-titre">{titre}</h3>
        <p className="sy-dossier-texte">{texte}</p>
        <ul className="sy-coches">
          {points.map((point) => (
            <li key={point} className="sy-coche">
              <Coche />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <p className="sy-dossier-action">
          <Link className="sy-bouton-contour sy-bouton-petit sy-souleve" href={adresse}>
            {pieces.service}
          </Link>
        </p>
      </div>
    </article>
  );
}
