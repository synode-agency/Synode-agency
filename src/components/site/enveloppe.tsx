import type { ReactNode } from "react";
import type { SiteContent } from "@/content/types";
import type { Locale } from "@/lib/routes";
import { Apparitions } from "./apparitions";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

/**
 * CE QUI ENTOURE CHAQUE PAGE : le lien d'évitement (le premier élément
 * atteint au clavier), l'en-tête, le contenu et le pied de page.
 *
 * Les textes arrivent en `props` : la page d'erreur, un composant client,
 * s'en sert aussi sans tirer tous les textes du site dans le navigateur.
 * Les autres pages passent par `Shell`.
 */
export function Enveloppe({ locale, site, route, children }: { locale: Locale; site: SiteContent["site"]; route?: string; children: ReactNode }) {
  return (
    <div className="sy-page" id="top">
      <a className="sy-evitement" href="#contenu">
        {site.evitement}
      </a>
      <SiteHeader locale={locale} site={site} route={route} />
      <main id="contenu">{children}</main>
      <Apparitions />
      <SiteFooter locale={locale} site={site} />
    </div>
  );
}
