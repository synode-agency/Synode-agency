import Link from "next/link";
import { riche } from "@/components/sections/riche";
import { Shell } from "@/components/site/shell";
import { getContent, homePath, type Locale } from "@/content";

/**
 * LA PAGE 404 DE LA REFONTE V2 (19/12/2026, maquette v6.12b) : plein
 * écran, bleu nuit, centrée ; le titre, la phrase et le seul bouton de
 * retour. Textes : `src/content/{fr,en}/not-found.ts`.
 *
 * La 404 globale (`global-not-found.tsx`) sert TOUTES les adresses
 * inconnues, celles sous /en comprises, et ne sait pas laquelle a été
 * demandée : elle reste en français, la langue par défaut.
 */
export function PageIntrouvable({ locale }: { locale: Locale }) {
  const { notFound } = getContent(locale);

  return (
    <Shell locale={locale} introuvable>
      <div className="v2">
        <section className="nuit hsec er">
          <div className="voile" aria-hidden="true" />
          <div className="wrap rel heros center">
            <p className="kicker">{notFound.etiquette}</p>
            <h1 className="t-hero">{riche(notFound.titre)}</h1>
            <p className="lead">{notFound.texte}</p>
            <div className="ctas">
              <Link href={homePath(locale)} className="pill bp">
                <span className="pill-t">{notFound.accueil}</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Shell>
  );
}
