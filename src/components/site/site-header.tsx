import Image from "next/image";
import Link from "next/link";
import type { SiteContent } from "@/content/types";
import { ROUTES, homePath, path, servicePageRoute, switchLocalePath, type Locale } from "@/lib/routes";
import { EnteteDefilee } from "./entete-defilee";
import { LienLangue } from "./lien-langue";
import { MenuTelephone } from "./menu-telephone";

/**
 * L'EN-TÊTE : une barre arrondie posée sur le héros, transparente en haut
 * de la page, bleu nuit pendant le héros, blanche une fois le héros dépassé. Le menu « Services » s'ouvre au
 * survol et au clavier, en CSS ; « Services » reste un lien vers sa page,
 * le menu n'est donc jamais indispensable. Sous 820 px, la barre ne garde
 * que le logo et le bouton ☰ : tous ses liens sont dans `MenuTelephone`.
 *
 * `route` est l'adresse française de la page (`ROUTES`) : elle donne la page
 * en cours et la même page dans l'autre langue. Sans elle (404, page
 * d'erreur), le lien de langue mène à l'accueil.
 */
export function SiteHeader({ locale, site, route }: { locale: Locale; site: SiteContent["site"]; route?: string }) {
  const autre: Locale = locale === "fr" ? "en" : "fr";
  const versAutre = <LienLangue href={switchLocalePath(path(locale, route), autre)} langue={autre} nom={site.autreLangue} />;
  const enCours = <span aria-current="true">{locale.toUpperCase()}</span>;
  const langues = (
    <span className="sy-langue">
      {locale === "fr" ? enCours : versAutre}
      {" / "}
      {locale === "fr" ? versAutre : enCours}
    </span>
  );
  const lien = (adresse: string) => ({ href: path(locale, adresse), "aria-current": adresse === route ? ("page" as const) : undefined });

  return (
    <header className="sy-entete">
      <EnteteDefilee />
      <div className="sy-entete-ligne">
        <Link className="sy-logo" href={homePath(locale)} aria-label={site.logo}>
          <span aria-hidden="true">SY</span>
          <span className="sy-logo-symbole" aria-hidden="true">
            <Image className="sy-logo-image" src="/logo/symbole-bleu.png" alt="" width={290} height={217} sizes="40px" loading="eager" />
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
          {langues}
          <Link className="sy-bouton-contact" {...lien(ROUTES.contact)}>
            {site.contact}
          </Link>
        </div>
        <MenuTelephone nom={site.menu}>
          <nav className="sy-menu-liens" aria-label={site.navigation}>
            {site.nav.map(({ href, label }) => (
              <Link key={href} className="sy-menu-lien" {...lien(href)}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="sy-menu-bas">
            {langues}
            <Link className="sy-bouton" {...lien(ROUTES.contact)}>
              {site.contact}
            </Link>
          </div>
        </MenuTelephone>
      </div>
    </header>
  );
}
