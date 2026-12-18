import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { ServiceDetailPage } from "@/components/site/service-detail/service-detail-page";
import { ServiceLogicielPage } from "@/components/services/service-logiciel";
import { ServiceIaPage } from "@/components/services/service-ia";
import { ServiceIntegrationPage } from "@/components/services/service-integration";
import { SERVICE_KEYS, SERVICE_PAGES, findServiceKey, servicePageRoute, serviceSlug } from "@/content";

/* THE FOUR SERVICE PAGES (28/11/2026): `/en/services/software`,
   `/en/services/ai`, `/en/services/integration`, `/en/services/web`. */
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_KEYS.map((key) => ({ slug: serviceSlug("en", key) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const key = findServiceKey("en", slug);
  if (!key) return {};
  const page = SERVICE_PAGES.en[key];
  return pageMetadata({ locale: "en", route: servicePageRoute(key), title: page.metaTitle, description: page.metaDescription });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const key = findServiceKey("en", slug);
  if (!key) notFound();
  /* La refonte V2 (tranche 3), page par page : les pages déjà refaites ont
     leur composant, les autres gardent l'ancien gabarit. */
  if (key === "software") return <ServiceLogicielPage locale="en" />;
  if (key === "ai") return <ServiceIaPage locale="en" />;
  if (key === "connect") return <ServiceIntegrationPage locale="en" />;
  return <ServiceDetailPage locale="en" page={SERVICE_PAGES.en[key]} />;
}
