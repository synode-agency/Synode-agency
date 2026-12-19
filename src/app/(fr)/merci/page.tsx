import type { Metadata } from "next";
import { pageMetadata, withBrand } from "@/lib/seo";
import { MerciPage } from "@/components/merci/merci-page";
import { ROUTES, getContent } from "@/content";

const c = getContent("fr").thanks;

/* Hors index : cette page n'a de sens qu'après un envoi. */
export const metadata: Metadata = pageMetadata({ locale: "fr", route: ROUTES.thanks, title: withBrand(c.metaTitle), description: c.texte, noindex: true });

export default function Page() {
  return <MerciPage locale="fr" />;
}
