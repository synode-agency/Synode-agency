import Image from "next/image";
import Link from "next/link";
import { riche } from "@/components/sections/riche";
import type { SiteContent } from "@/content/types";
import { organizationProfiles } from "@/lib/organization";
import { ROUTES, homePath, path, servicePageHref, type Locale } from "@/lib/routes";
import { CurrentYear } from "./current-year";

/* Le LinkedIn de l'agence, le même que celui que déclarent les données
   structurées : Google relie le site à l'entreprise par ces liens. */
const LINKEDIN = organizationProfiles.find((adresse) => adresse.includes("linkedin.com"));

/**
 * LE PIED DE PAGE : le bleu nuit des héros et leurs petits points, quatre
 * colonnes (l'agence, la navigation, les services, le contact), puis le
 * copyright et les pages légales.
 */
export function SiteFooter({ locale, site }: { locale: Locale; site: SiteContent["site"] }) {
  const { pied } = site;

  return (
    <footer className="sy-pied sy-nuit">
      <div className="sy-heros-points" />
      <div className="sy-pied-contenu">
        <div className="sy-pied-grille">
          <div>
            <Link className="sy-pied-logo" href={homePath(locale)} aria-label={site.logo}>
              <span aria-hidden="true">SY</span>
              <Image className="sy-pied-symbole" src="/logo/symbole-blanc.png" alt="" width={290} height={217} sizes="44px" />
              <span aria-hidden="true">ODE</span>
            </Link>
            <p className="sy-pied-phrase">{riche(pied.phrase)}</p>
          </div>
          <div>
            <p className="sy-pied-titre">{pied.navigation}</p>
            {[...site.nav, { href: ROUTES.contact, label: site.contact }].map(({ href, label }) => (
              <Link key={href} className="sy-pied-lien" href={path(locale, href)}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <p className="sy-pied-titre">{pied.services}</p>
            {site.services.map(({ key, nom }) => (
              <Link key={key} className="sy-pied-lien" href={servicePageHref(locale, key)}>
                {nom}
              </Link>
            ))}
          </div>
          <div>
            <p className="sy-pied-titre">{pied.contact}</p>
            <a className="sy-pied-lien" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            {site.telephones.map(({ prenom, numero, lien }) => (
              <a key={prenom} className="sy-pied-lien" href={lien}>
                <span className="sy-pied-prenom">{prenom}</span> {numero}
              </a>
            ))}
            <a className="sy-pied-lien" href={LINKEDIN} target="_blank" rel="noopener">
              LinkedIn<span className="sy-invisible"> {site.nouvelOnglet}</span>
            </a>
          </div>
        </div>
        <div className="sy-pied-bas">
          <span className="sy-pied-copyright">
            © <CurrentYear buildYear={new Date().getFullYear()} /> {pied.copyright}
          </span>
          <Link className="sy-lien-herite" href={path(locale, ROUTES.legalNotice)}>
            {pied.mentions}
          </Link>
          <Link className="sy-lien-herite" href={path(locale, ROUTES.privacy)}>
            {pied.confidentialite}
          </Link>
        </div>
      </div>
    </footer>
  );
}
