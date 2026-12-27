import type { Metadata } from "next";
import { imagePartage, ogAltDe } from "@/lib/og-image";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { EtudeDeCasPage } from "@/components/realisations/etude-de-cas-page";
import { ETUDES, ROUTES, findEtude } from "@/content";

/* Seules les adresses générées existent. Une adresse inconnue est refusée
   dès le routage et reçoit la 404 globale (`global-not-found.tsx`) : avec
   deux layouts racine, `notFound()` servait une page vide (constat C30 de
   l'audit du 23/11/2026). */
export const dynamicParams = false;

export function generateStaticParams() {
  return ETUDES["en"].map(({ key }) => ({ slug: key }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const etude = findEtude("en", slug);
  if (!etude) return {};
  const base = pageMetadata({ locale: "en", route: `${ROUTES.work}/${slug}`, title: etude.meta.title, description: etude.meta.description });
  /* La carte de partage de l'étude de cas (voir `@/lib/og-image`). */
  const nom = imagePartage("en", `etude-${etude.key}`);
  const image = { url: `/og/${nom}.jpg`, width: 1200, height: 630, alt: ogAltDe(nom) };
  return { ...base, openGraph: { ...base.openGraph, images: [image] }, twitter: { ...base.twitter, images: [image.url] } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const etude = findEtude("en", slug);
  if (!etude) notFound();
  return <EtudeDeCasPage locale="en" etude={etude} />;
}
