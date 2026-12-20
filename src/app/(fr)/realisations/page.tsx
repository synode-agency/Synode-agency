import type { Metadata } from "next";
import { ogAltDe } from "@/lib/og-image";
import { pageMetadata } from "@/lib/seo";
import { RealisationsPage } from "@/components/realisations/realisations-page";
import { ROUTES, REALISATIONS } from "@/content";

const page = REALISATIONS["fr"];
const base = pageMetadata({ locale: "fr", route: ROUTES.work, title: page.meta.title, description: page.meta.description });
/* La carte de partage de la page (voir `@/lib/og-image`). */
const image = { url: "/og/fr-realisations.jpg", width: 1200, height: 630, alt: ogAltDe("fr-realisations") };

export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, images: [image] },
  twitter: { ...base.twitter, images: [image.url] },
};

export default function Page() {
  return <RealisationsPage locale="fr" />;
}
