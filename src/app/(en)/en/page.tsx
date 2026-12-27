import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AccueilPage } from "@/components/accueil/accueil-page";
import { ROUTES, getContent } from "@/content";

const c = getContent("en").home;

export const metadata: Metadata = pageMetadata({ locale: "en", route: ROUTES.home, title: c.metaTitle, description: c.metaDescription });

export default function Page() {
  return <AccueilPage locale="en" />;
}
