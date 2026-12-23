import Image from "next/image";
import type { ServiceKey } from "@/lib/routes";

const PHOTOS: Record<ServiceKey, string> = {
  software: "/images/services/service-logiciel.webp",
  ai: "/images/services/service-ia.webp",
  connect: "/images/services/service-integration.webp",
  web: "/images/services/service-web.webp",
};

/**
 * LA PHOTO D'UN SERVICE, sur l'accueil et sur la page Services. `position` :
 * le point de la photo gardé au cadrage. Elle est décorative : le nom du
 * service est écrit à côté.
 */
export function PhotoService({ service, position, className }: { service: ServiceKey; position: string; className?: string }) {
  return (
    <Image
      className={className}
      src={PHOTOS[service]}
      alt=""
      width={1122}
      height={1402}
      sizes="(max-width: 760px) 100vw, (max-width: 1400px) 50vw, 660px"
      style={{ objectPosition: position }}
    />
  );
}
