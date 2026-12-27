import Image from "next/image";
import { getContent, type Locale } from "@/content";

/**
 * LES SITES DE NOS CLIENTS, dans l'ordre où ils sont montrés partout : leur
 * adresse et la capture de leur page d'accueil.
 */
export const SITES_CLIENTS = [
  { key: "batisseurs-espoir", url: "https://batisseursdespoir.be/", capture: "/images/realisations/batisseursdespoir.png" },
  { key: "behybrid", url: "https://www.behybridrunclub.com/", capture: "/images/realisations/behybridrunclub.png" },
  { key: "baert", url: "https://www.baert-antiquites.be/", capture: "/images/realisations/baert.png" },
  { key: "group-cleaning", url: "https://www.groupservices.be/fr/", capture: "/images/realisations/groupservices.png" },
] as const;

export type SiteClient = (typeof SITES_CLIENTS)[number];

/** LA CAPTURE D'UN SITE CLIENT : entière, son cadre a ses proportions, et elle grandit au survol. */
export function ImageSite({ locale, site: { key, capture }, sizes }: { locale: Locale; site: SiteClient; sizes: string }) {
  return <Image className="sy-site-image sy-zoom" src={capture} alt={getContent(locale).pieces.sites[key].image} width={1425} height={891} sizes={sizes} />;
}
