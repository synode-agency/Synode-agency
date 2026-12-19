import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Shell } from "@/components/site/shell";
import { PageSysteme } from "@/components/site/page-systeme";
import { renderLines } from "@/lib/lines";
import { getContent, homePath, type Locale } from "@/content";

/**
 * La page 404 (maquette « A », choisie par Antonino le 28/11/2026) : le
 * surtitre, le titre, la phrase et le seul bouton de retour, en plein
 * écran, sans autre lien (sa demande).
 *
 * La 404 globale (`global-not-found.tsx`) sert TOUTES les adresses
 * inconnues, celles sous /en comprises, et ne sait pas laquelle a été
 * demandée : elle reste en français, la langue par défaut.
 */
export function NotFoundPage({ locale }: { locale: Locale }) {
  const { notFound } = getContent(locale);

  return (
    <Shell locale={locale}>
      <PageSysteme>
        <p className="page-systeme-surtitre">{notFound.eyebrow}</p>
        <h1>{renderLines(notFound.title, notFound.accents, "title-accent")}</h1>
        <p className="page-systeme-texte">{notFound.text}</p>
        <div className="btn-row page-systeme-actions">
          <Link href={homePath(locale)} className="btn btn--primary">
            <span className="btn-lib">
              {notFound.homeCta}
              <ArrowRight aria-hidden />
            </span>
          </Link>
        </div>
      </PageSysteme>
    </Shell>
  );
}
