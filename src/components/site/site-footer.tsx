import Link from "next/link";
import { NavLink } from "./nav-link";
import { CurrentYear } from "./current-year";
import { LogoSynode } from "./logo-synode";
import { ROUTES, bookingHref, homePath, path, servicePageHref, type Locale } from "@/lib/routes";
import type { SiteContent } from "@/content/types";
import { organizationProfiles } from "@/lib/organization";
import { cartes } from "@/lib/cartes";
import s from "./site-footer.module.css";

/* Le LinkedIn de l'agence, le même que celui que déclarent les données
   structurées. Google relie le site à l'entité par ces liens
   réciproques, et un acheteur y vérifie qui est derrière le site. */
const linkedin = organizationProfiles.find((u) => u.includes("linkedin.com"));

/**
 * LE PIED DE PAGE (16/12/2026, refonte V2, maquette v6.12b validée par
 * Antonino) : bleu nuit. À gauche, le logo, la phrase de l'agence et le
 * bouton principal ; puis trois colonnes, Services, Agence et Contact (les
 * deux fondateurs joignables directement, numéros de `@/lib/cartes`). En
 * bas, le copyright, les pages légales et la mention de la structure qui
 * porte l'activité, demandée par Smart (absente de la maquette, gardée).
 */
export function SiteFooter({ locale, site }: { locale: Locale; site: SiteContent["site"] }) {
  const year = new Date().getFullYear();
  const { pied } = site;
  /* « Antonino : … » en français (espace insécable avant les deux-points),
     « Antonino: … » en anglais. */
  const deuxPoints = locale === "fr" ? " : " : ": ";

  return (
    <footer className={`v2 ${s.pied}`}>
      <div className={s.colonne}>
        <div className={s.grille}>
          {/* Chaque bloc monte à son arrivée, l'un après l'autre
              (`ScrollReveal`). */}
          <div data-rv-bloc="bottom">
            <Link href={homePath(locale)} aria-label={site.homeLabel} className={s.logoLien}>
              <LogoSynode className={s.logo} deuxN decoratif />
            </Link>
            <p className={s.phrase}>{pied.phrase}</p>
            {/* « Prendre rendez-vous », vers le calendrier de la page
                Contact, comme dans le héros et l'appel final. */}
            <Link href={bookingHref(locale)} className={`pill bp ${s.bouton}`}>
              <span className="pill-t">{site.rendezVous}</span>
            </Link>
          </div>

          <nav aria-labelledby="pied-services" data-rv-bloc="bottom">
            <h2 id="pied-services" className={s.titre}>
              {pied.services.titre}
            </h2>
            <ul className={s.liste}>
              {pied.services.liens.map((lien) => (
                <li key={lien.key}>
                  <NavLink href={servicePageHref(locale, lien.key)} locale={locale} markCurrent>
                    {lien.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="pied-agence" data-rv-bloc="bottom">
            <h2 id="pied-agence" className={s.titre}>
              {pied.agence.titre}
            </h2>
            <ul className={s.liste}>
              {pied.agence.liens.map((lien) => (
                <li key={lien.href}>
                  <NavLink href={path(locale, lien.href)} locale={locale} markCurrent>
                    {lien.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div data-rv-bloc="bottom">
            <h2 className={s.titre}>{pied.contact.titre}</h2>
            <ul className={s.liste}>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              {[cartes.antonino, cartes.killian].map((fondateur) => (
                <li key={fondateur.slug}>
                  <a href={`tel:${fondateur.telephoneE164}`}>
                    {fondateur.prenom}
                    {deuxPoints}
                    <span className={s.numero}>{fondateur.telephone}</span>
                  </a>
                </li>
              ))}
              {linkedin && (
                <li>
                  <a href={linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </li>
              )}
              <li className={s.lieu}>{pied.contact.lieu}</li>
            </ul>
          </div>
        </div>

        <div className={s.bas} data-rv-bloc="bottom">
          <p>
            © <CurrentYear buildYear={year} /> {site.copyright}
          </p>
          <nav aria-label={site.legalLabel} className={s.legal}>
            <Link href={path(locale, ROUTES.legalNotice)}>{site.legalLinks.notice}</Link>
            <Link href={path(locale, ROUTES.privacy)}>{site.legalLinks.privacy}</Link>
          </nav>
          <p className={s.entite}>{site.entite}</p>
        </div>
      </div>
    </footer>
  );
}
