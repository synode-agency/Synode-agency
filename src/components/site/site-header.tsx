import Image from "next/image";
import Link from "next/link";
import type { SiteContent } from "@/content/types";
import { ROUTES, homePath, path, servicePageRoute, switchLocalePath, type Locale } from "@/lib/routes";
import { EnteteDefilee } from "./entete-defilee";
import { LienLangue } from "./lien-langue";

/**
 * L'EN-TÊTE : une barre arrondie posée sur le héros, transparente en haut
 * de la page, blanche dès qu'on défile. Le menu « Services » s'ouvre au
 * survol et au clavier, en CSS ; « Services » reste un lien vers sa page,
 * le menu n'est donc jamais indispensable. Sous 820 px, l'en-tête passe sur
 * deux lignes, sans bouton ☰.
 *
 * `route` est l'adresse française de la page (`ROUTES`) : elle donne la page
 * en cours et la même page dans l'autre langue. Sans elle (404, page
 * d'erreur), le lien de langue mène à l'accueil.
 */
export function SiteHeader({ locale, site, route }: { locale: Locale; site: SiteContent["site"]; route?: string }) {
  const autre: Locale = locale === "fr" ? "en" : "fr";
  const versAutre = <LienLangue href={switchLocalePath(path(locale, route), autre)} langue={autre} nom={site.autreLangue} />;
  const enCours = <span aria-current="true">{locale.toUpperCase()}</span>;
  const lien = (adresse: string) => ({ href: path(locale, adresse), "aria-current": adresse === route ? ("page" as const) : undefined });

  return (
    <header className="sy-entete">
      <EnteteDefilee />
      <div className="sy-entete-ligne">
        <Link className="sy-logo" href={homePath(locale)} aria-label={site.logo}>
          <span aria-hidden="true">SY</span>
          <span className="sy-logo-symbole" aria-hidden="true">
            <Image className="sy-logo-image sy-logo-blanc" src="/logo/symbole-blanc.png" alt="" width={290} height={217} sizes="40px" loading="eager" />
            <Image className="sy-logo-image sy-logo-nuit" src="/logo/symbole-nuit.png" alt="" width={290} height={217} sizes="40px" loading="eager" />
          </span>
          <span aria-hidden="true">ODE</span>
        </Link>
        <nav className="sy-nav" aria-label={site.navigation}>
          {site.nav.map(({ href, label }) =>
            href === ROUTES.services ? (
              <div key={href} className="sy-deroulant">
                <Link className="sy-nav-menu" {...lien(href)}>
                  {label}
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M2 4l4 4 4-4" />
                  </svg>
                </Link>
                <div className="sy-panneau">
                  {site.services.map(({ key, nom, note }) => (
                    <Link key={key} className="sy-panneau-lien" {...lien(servicePageRoute(key))}>
                      {nom}
                      <span className="sy-panneau-note">{note}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={href} className="sy-nav-lien" {...lien(href)}>
                {label}
              </Link>
            ),
          )}
        </nav>
        <div className="sy-entete-droite">
          <span className="sy-langue">
            {locale === "fr" ? enCours : versAutre}
            {" / "}
            {locale === "fr" ? versAutre : enCours}
          </span>
          <Link className="sy-bouton-contact" {...lien(ROUTES.contact)}>
            {site.contact}
          </Link>
        </div>
      </div>
    </header>
  );
}
