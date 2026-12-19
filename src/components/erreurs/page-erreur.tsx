"use client";

import Link from "next/link";
import { riche } from "@/components/sections/riche";
import { BoutonsAimantes } from "@/components/site/boutons-aimantes";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { site as siteFr } from "@/content/fr/common";
import { site as siteEn } from "@/content/en/common";
import { erreur as erreurFr } from "@/content/fr/erreur";
import { erreur as erreurEn } from "@/content/en/erreur";
import { homePath, type Locale } from "@/lib/routes";
import { SITE_THEME } from "@/lib/site-theme";

/**
 * LA PAGE D'ERREUR DE LA REFONTE V2 (19/12/2026, maquette v6.12b),
 * affichée par `error.tsx` quand une page plante : plein écran, bleu nuit,
 * centrée. La page entière est remplacée, d'où la barre du haut et le pied
 * de page refaits ici, comme dans `Shell`.
 *
 * Un composant client (les pages d'erreur de Next le sont) : il ne lit que
 * `common.ts` et `erreur.ts` de chaque langue, jamais l'index des contenus,
 * qui tirerait tout le texte du site dans le JavaScript de chaque page.
 *
 * « Réessayer » appelle `retry` (Next 16) : la page est redemandée au
 * serveur et réaffichée si elle passe.
 */
export function PageErreur({ locale, retry }: { locale: Locale; retry: () => void }) {
  const site = locale === "fr" ? siteFr : siteEn;
  const t = locale === "fr" ? erreurFr : erreurEn;

  return (
    <div className={`site-page site-theme-${SITE_THEME}`}>
      <title>{`${t.documentTitle} · Synode Agency`}</title>
      <a href="#contenu" className="skip">
        {site.skip}
      </a>
      <SiteHeader locale={locale} copy={{ site }} />
      <BoutonsAimantes />
      <main id="contenu">
        <div className="v2">
          <section className="nuit hsec er">
            <div className="voile" aria-hidden="true" />
            <div className="wrap rel heros center">
              <h1 className="t-hero">{riche(t.titre)}</h1>
              <p className="lead">
                {t.texte} <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>
              <div className="ctas">
                <button type="button" className="pill bp" onClick={() => retry()}>
                  <span className="pill-t">{t.reessayer}</span>
                </button>
                <Link href={homePath(locale)} className="pill bgd">
                  <span className="pill-t">{t.accueil}</span>
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter locale={locale} site={site} />
    </div>
  );
}
