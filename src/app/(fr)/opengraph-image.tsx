import { ogContentType, ogSize } from "@/lib/og-card";
import { ogAltDe, ogImagePage } from "@/lib/og-image";

/* L'image de l'accueil, et le repli de toutes les pages de la langue
   sans image propre (Next l'ajoute aux métadonnées `openGraph` et
   `twitter`). Voir `@/lib/og-image`. */
export const alt = ogAltDe("fr-accueil");
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImagePage("fr-accueil");
}
