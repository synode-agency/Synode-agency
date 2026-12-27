import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { ServiceLogicielPage } from "@/components/services/service-logiciel";
import { ServiceIaPage } from "@/components/services/service-ia";
import { ServiceIntegrationPage } from "@/components/services/service-integration";
import { ServiceWebPage } from "@/components/services/service-web";
import { SERVICE_KEYS, SERVICE_PAGES, findServiceKey, servicePageRoute, serviceSlug } from "@/content";

/* LES PAGES DES QUATRE SERVICES, `/services/developpement-logiciel`… : les
   adresses viennent de `serviceSlug()`. Seules celles-là existent ; une
   autre reçoit la 404 globale, comme les réalisations. */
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
  /* Chaque service a sa page. */
  if (key === "software") return <ServiceLogicielPage locale="fr" />;
  if (key === "ai") return <ServiceIaPage locale="fr" />;
  if (key === "connect") return <ServiceIntegrationPage locale="fr" />;
  return <ServiceWebPage locale="fr" />;
}
