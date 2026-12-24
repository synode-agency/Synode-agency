import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { CADRAGES_MENU, PhotoService } from "@/components/sections/photo-service";
import type { SiteContent } from "@/content/types";
import { ROUTES, homePath, path, servicePageRoute, switchLocalePath, type Locale } from "@/lib/routes";
import { EnteteDefilee } from "./entete-defilee";
import { LienLangue } from "./lien-langue";
import { MenuTelephone } from "./menu-telephone";

/**
 * L'EN-TÊTE, posé sur le héros : transparent en haut de la page, bleu nuit
 * tant que le héros passe dessous, blanc une fois le héros dépassé. Le logo
 * est tout blanc, puis son N devient bleu avec la barre blanche.
 *
 * Le menu « Services » s'ouvre au survol et au clavier, en CSS : la barre
 * devient blanche et se déplie en un grand panneau de quatre cartes-photos.
 * « Services » reste un lien vers sa page, le menu n'est donc jamais
 * indispensable. Sous 821 px, la barre ne garde que le N et le bouton ☰ :
 * tous ses liens sont dans `MenuTelephone`.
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
          <span className="sy-logo-lettres" aria-hidden="true">SY</span>
          <span className="sy-logo-symbole" aria-hidden="true">
            <Image className="sy-logo-image sy-logo-blanc" src="/logo/symbole-blanc.png" alt="" width={290} height={217} sizes="40px" loading="eager" />
            <Image className="sy-logo-image sy-logo-bleu" src="/logo/symbole-bleu.png" alt="" width={290} height={217} sizes="40px" loading="eager" />
          </span>
          <span className="sy-logo-lettres" aria-hidden="true">ODE</span>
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
                  <div className="sy-panneau-grille">
                    {site.services.map(({ key, nom, note, phrase }, i) => (
                      <Link key={key} className="sy-panneau-carte" style={{ "--i": i } as CSSProperties} {...lien(servicePageRoute(key))}>
                        <PhotoService className="sy-panneau-photo" service={key} position={CADRAGES_MENU[key]} sizes="(max-width: 1440px) 25vw, 340px" />
                        <span className="sy-panneau-voile" />
                        <span className="sy-panneau-corps">
                          <strong className="sy-panneau-nom">{nom}</strong>
                          <span className="sy-panneau-note">{note}</span>
                          <span className="sy-panneau-phrase">
                            <span>{phrase}</span>
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                  <Link className="sy-panneau-tous" href={path(locale, ROUTES.services)}>
                    {site.menu.tousServices} <span aria-hidden="true">→</span>
                  </Link>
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
        <MenuTelephone locale={locale} site={site} route={route} langues={langues} />
      </div>
    </header>
  );
}
