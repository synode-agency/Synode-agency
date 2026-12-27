import { ogContentType, ogSize } from "@/lib/og-card";
import { imagePartage, ogAltDe, ogImagePage } from "@/lib/og-image";

export { generateStaticParams } from "./page";

/* L'image de partage du service, reposée ici parce que la page déclare son
   propre `openGraph`, qui sinon l'effacerait. Une par service : son nom et
   son texte alternatif dépendent de l'adresse. Voir `@/lib/og-image`. */
export function generateImageMetadata({ params }: { params: { slug: string } }) {
  return [{ id: "carte", alt: ogAltDe(imagePartage("fr", `service-${params.slug}`)), size: ogSize, contentType: ogContentType }];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return ogImagePage(imagePartage("fr", `service-${slug}`));
}
