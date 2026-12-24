import Image from "next/image";
import type { ServiceKey } from "@/lib/routes";

const PHOTOS: Record<ServiceKey, string> = {
  software: "/images/services/service-logiciel.webp",
  ai: "/images/services/service-ia.webp",
  connect: "/images/services/service-integration.webp",
  web: "/images/services/service-web.webp",
};

/* Le point de chaque photo gardé au cadrage, dans les menus. */
export const CADRAGES_MENU: Record<ServiceKey, string> = { software: "50% 55%", ai: "55% 38%", connect: "62% 52%", web: "45% 42%" };

/**
 * LA PHOTO D'UN SERVICE, sur l'accueil, sur la page Services et dans les
 * menus. `position` : le point de la photo gardé au cadrage. `sizes` : la
 * largeur affichée, si elle est petite. Elle est décorative : le nom du
 * service est écrit à côté.
 */
export function PhotoService({
  service,
  position,
  className,
  sizes = "(max-width: 760px) 100vw, (max-width: 1400px) 50vw, 660px",
}: {
  service: ServiceKey;
  position: string;
  className?: string;
  sizes?: string;
}) {
  return (
    <Image
      className={className}
      src={PHOTOS[service]}
      alt=""
      width={1122}
      height={1402}
      sizes={sizes}
      style={{ objectPosition: position }}
    />
  );
}
