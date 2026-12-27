import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { ServiceLogicielPage } from "@/components/services/service-logiciel";
import { ServiceIaPage } from "@/components/services/service-ia";
import { ServiceIntegrationPage } from "@/components/services/service-integration";
import { ServiceWebPage } from "@/components/services/service-web";
import { SERVICE_KEYS, SERVICE_PAGES, findServiceKey, servicePageRoute, serviceSlug } from "@/content";

/* THE FOUR SERVICE PAGES, `/en/services/software-development`…: their
   addresses come from `serviceSlug()`. */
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
  if (key === "software") return <ServiceLogicielPage locale="en" />;
  if (key === "ai") return <ServiceIaPage locale="en" />;
  if (key === "connect") return <ServiceIntegrationPage locale="en" />;
  return <ServiceWebPage locale="en" />;
}
