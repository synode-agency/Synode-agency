import Link from "next/link";
import { PhotoService } from "@/components/sections/photo-service";
import { getContent, servicePageHref, type Locale, type ServiceKey } from "@/content";

/* Le point de chaque photo gardé au cadrage. */
const POSITIONS: Record<ServiceKey, string> = { software: "50% 16%", ai: "50% 10%", connect: "50% 52%", web: "50% 21%" };

/**
 * LES QUATRE SERVICES de l'accueil, en cartes-photos : toute la carte mène à
 * la page du service. Sur ordinateur, ses points se dévoilent au survol.
 * L'onglet « Découvrir » est découpé dans le coin de la photo.
 */
export function CartesServices({ locale }: { locale: Locale }) {
  const { site, services, home } = getContent(locale);

  return (
    <div className="sy-services sy-apparait">
      {site.services.map(({ key, nom, note }) => (
        <Link key={key} className="sy-service" href={servicePageHref(locale, key)}>
          <span className="sy-service-photo">
            <PhotoService service={key} position={POSITIONS[key]} />
          </span>
          <div className="sy-service-texte">
            <strong>{nom}</strong>
            <span>{note}</span>
            <div className="sy-service-detail">
              <ul>
                {services.fiches[key].points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
          <span className="sy-service-onglet">
            <svg viewBox="0 0 153 79" aria-hidden="true">
              <path d="M150 0A22 22 0 0 1 128 22H44A22 22 0 0 0 22 44V54A22 22 0 0 1 0 76V79H153V0Z" fill="#fff" />
            </svg>
            <span>
              {home.services.decouvrir} <i aria-hidden="true">→</i>
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
