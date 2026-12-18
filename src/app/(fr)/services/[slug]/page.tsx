import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { ServiceDetailPage } from "@/components/site/service-detail/service-detail-page";
import { ServiceLogicielPage } from "@/components/services/service-logiciel";
import { ServiceIaPage } from "@/components/services/service-ia";
import { ServiceIntegrationPage } from "@/components/services/service-integration";
import { SERVICE_KEYS, SERVICE_PAGES, findServiceKey, servicePageRoute, serviceSlug } from "@/content";

/* LES PAGES DES QUATRE SERVICES (28/11/2026) : `/services/logiciel`,
   `/services/ia`, `/services/integration`, `/services/web`. Seules ces
   adresses existent ; une autre reçoit la 404 globale, comme les
   réalisations. */
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_KEYS.map((key) => ({ slug: serviceSlug("fr", key) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const key = findServiceKey("fr", slug);
  if (!key) return {};
  const page = SERVICE_PAGES.fr[key];
  return pageMetadata({ locale: "fr", route: servicePageRoute(key), title: page.metaTitle, description: page.metaDescription });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const key = findServiceKey("fr", slug);
  if (!key) notFound();
  /* La refonte V2 (tranche 3), page par page : les pages déjà refaites ont
     leur composant, les autres gardent l'ancien gabarit. */
  if (key === "software") return <ServiceLogicielPage locale="fr" />;
  if (key === "ai") return <ServiceIaPage locale="fr" />;
  if (key === "connect") return <ServiceIntegrationPage locale="fr" />;
  return <ServiceDetailPage locale="fr" page={SERVICE_PAGES.fr[key]} />;
}
