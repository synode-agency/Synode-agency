import Image from "next/image";
import { getContent, type Locale } from "@/content";

/* La page d'accueil de chaque site client, en capture. */
const CAPTURES = {
  "batisseurs-espoir": "/images/realisations/batisseursdespoir.png",
  behybrid: "/images/realisations/behybridrunclub.png",
  baert: "/images/realisations/baert.png",
  "group-cleaning": "/images/realisations/groupservices.png",
};

export type SiteClient = keyof typeof CAPTURES;

/** Les quatre sites, dans l'ordre où ils sont montrés partout. */
export const SITES_CLIENTS: readonly SiteClient[] = ["batisseurs-espoir", "behybrid", "baert", "group-cleaning"];

/** LA CAPTURE D'UN SITE CLIENT : elle remplit son cadre par le haut, et grandit au survol. */
export function ImageSite({ locale, site, sizes }: { locale: Locale; site: SiteClient; sizes: string }) {
  return <Image className="sy-site-image sy-zoom" src={CAPTURES[site]} alt={getContent(locale).pieces.sites[site].image} width={1425} height={891} sizes={sizes} />;
}
