import { ogContentType, ogSize } from "@/lib/og-card";
import { ogAltDe, ogImagePage } from "@/lib/og-image";

/* L'image de partage de la page, reposée ici parce que la page déclare
   son propre `openGraph`, qui sinon l'effacerait. Voir `@/lib/og-image`. */
export const alt = ogAltDe("fr-mentions-legales");
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImagePage("fr-mentions-legales");
}
