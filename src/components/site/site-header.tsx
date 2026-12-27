import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { CADRAGES_MENU, PhotoService } from "@/components/sections/photo-service";
import type { SiteContent } from "@/content/types";
import { ROUTES, homePath, path, servicePageRoute, switchLocalePath, type Locale } from "@/lib/routes";
import { EnteteDefilee } from "./entete-defilee";
import { LienLangue } from "./lien-langue";
import { LienLogo } from "./lien-logo";
import { MenuTelephone } from "./menu-telephone";

/**
 * L'EN-TÊTE, posé sur le héros : un contour fin, transparent, logo tout blanc.
 *
 * SUR ORDINATEUR, dès que la page défile, la barre se replie dans le bouton ☰
 * (comme sur le site d'avant) : les liens, la langue et « Contact » partent
 * l'un après l'autre vers la droite et s'y fondent, le logo se réduit à son
 * N, qui fait un tour sur lui-même. Tout en haut, tout en ressort. Le haut de
 * l'écran se floute derrière le N et le bouton (`sy-entete-voile`). C'est
 * `EnteteDefilee` qui suit la page ; le mouvement est dans la feuille de
 * style. Sans JavaScript, la barre reste entière : bleu nuit sur le héros,
 * blanche ensuite.
 *
 * Le menu « Services » s'ouvre au survol et au clavier, en CSS : la barre
 * devient blanche et se déplie en un grand panneau de quatre cartes-photos.
 * « Services » reste un lien vers sa page, le menu n'est donc jamais
 * indispensable.
 *
 * SOUS 821 px, la barre ne garde que le N et le bouton ☰ : bleu nuit tant
 * que le héros passe dessous, blanche ensuite, avec le N bleu. Tous ses
 * liens sont dans `MenuTelephone`, le menu du bouton ☰ aux deux tailles.
 *
 * Le logo mène à l'accueil ; quand on y est déjà, il remonte tout en haut de
 * la page (`LienLogo`).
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
      {/* Le voile du haut de l'écran, barre repliée : trois couches de flou,
          puis une teinte bleu nuit et une teinte blanche (une seule à la
          fois, selon la partie de la page qui passe dessous). */}
      <div className="sy-entete-voile" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="sy-entete-ligne">
        <LienLogo href={homePath(locale)} nom={site.logo}>
          <span className="sy-logo-lettres" aria-hidden="true">SY</span>
          <span className="sy-logo-symbole" aria-hidden="true">
            <Image className="sy-logo-image sy-logo-blanc" src="/logo/symbole-blanc.png" alt="" width={290} height={217} sizes="40px" loading="eager" />
            <Image className="sy-logo-image sy-logo-bleu" src="/logo/symbole-bleu.png" alt="" width={290} height={217} sizes="40px" loading="eager" />
          </span>
          <span className="sy-logo-lettres" aria-hidden="true">ODE</span>
        </LienLogo>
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
