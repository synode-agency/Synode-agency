import Image from "next/image";
import { FilAriane } from "@/components/sections/fil-ariane";
import { Heros } from "@/components/sections/heros";
import { titreHeros } from "@/components/sections/riche";
import { ROUTES, getContent, type Locale, type ServiceKey } from "@/content";

/* La photo de chaque service, et le point gardé au cadrage. */
const PHOTOS: Record<ServiceKey, { src: string; position: string }> = {
  software: { src: "/images/services/hero-logiciel-blocs-ordinateur.webp", position: "86% 50%" },
  ai: { src: "/images/services/hero-ia-lumiere-ordinateur.webp", position: "78% 40%" },
  connect: { src: "/images/services/hero-integration-fibres-ordinateur.webp", position: "82% 50%" },
  web: { src: "/images/services/hero-web-vitre-ordinateur.webp", position: "80% 55%" },
};

/**
 * LE HÉROS D'UN SERVICE : sa photo couvre tout l'écran, un voile sombre au
 * centre garde le texte lisible, et le fil d'Ariane ramène à la page
 * Services.
 */
export function HerosService({ locale, service, heros }: { locale: Locale; service: ServiceKey; heros: { titre: string; texte: string } }) {
  const { site, pieces } = getContent(locale);
  const { src, position } = PHOTOS[service];

  return (
    <Heros
      nom={pieces.presentation}
      fond={
        <>
          <Image className="sy-heros-photo" src={src} alt="" width={1536} height={1024} sizes="100vw" preload style={{ objectPosition: position }} />
          <div className="sy-heros-ombre" />
        </>
      }
    >
      <FilAriane locale={locale} parent={ROUTES.services} page={site.services.find(({ key }) => key === service)!.nom} />
      <h1 className="sy-h1">{titreHeros(heros.titre)}</h1>
      <p className="sy-heros-texte">{heros.texte}</p>
    </Heros>
  );
}
