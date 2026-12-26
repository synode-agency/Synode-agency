"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { CADRAGES_MENU, PhotoService } from "@/components/sections/photo-service";
import { ctaLabel } from "@/content/cta";
import type { SiteContent } from "@/content/types";
import { cx } from "@/lib/cx";
import { ROUTES, bookingHref, path, servicePageHref, type Locale } from "@/lib/routes";

/* Ce que l'écran du menu recouvre : hors d'atteinte tant qu'il est ouvert. */
const DERRIERE = ".sy-page > main, .sy-page > footer, .sy-evitement, .sy-logo";

/**
 * LE MENU DU BOUTON ☰ : trois traits inégaux qui deviennent une croix, et un
 * écran blanc qui sort du bouton en cercle et y retourne (c'est dans la
 * feuille de style). De grands liens, tous dans la même police, puis la
 * langue et le bouton de rendez-vous.
 *
 * Sur téléphone (sous 821 px), le bouton est toujours dans la barre et
 * l'écran prend toute la place. Sur ordinateur, le bouton n'existe qu'une
 * fois la barre repliée (`EnteteDefilee`), et l'écran est un panneau à
 * droite : la page s'assombrit derrière (`sy-menu-fond`), un clic dessus
 * referme le menu.
 *
 * « Services » est un bouton : il déplie les quatre services, et les liens
 * réduisent pour leur faire de la place. La page Services est au bout de la
 * liste. Le lien de la page en cours est en bleu, « Services » compris, mais
 * pas quand on est sur la page d'un seul service.
 *
 * Fermé, l'écran est `inert` ; ouvert, c'est la page derrière lui qui
 * l'est. Échap le referme et rend le focus au bouton.
 */
export function MenuTelephone({ locale, site, route, langues }: { locale: Locale; site: SiteContent["site"]; route?: string; langues: ReactNode }) {
  const [ouvert, setOuvert] = useState(false);
  const [services, setServices] = useState(false);
  const bouton = useRef<HTMLButtonElement>(null);
  const ecran = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ouvert) {
      /* Les services se replient une fois l'écran sorti, pas pendant. */
      const id = window.setTimeout(() => setServices(false), 700);
      return () => window.clearTimeout(id);
    }
    const derriere = document.querySelectorAll<HTMLElement>(DERRIERE);
    derriere.forEach((element) => (element.inert = true));
    ecran.current?.focus();
    return () => derriere.forEach((element) => (element.inert = false));
  }, [ouvert]);

  /* Le menu n'est pas le même de part et d'autre de 821 px (plein écran, puis
     panneau d'une barre repliée) : si la fenêtre passe de l'un à l'autre
     pendant qu'il est ouvert, il se referme. */
  useEffect(() => {
    const ordinateur = window.matchMedia("(min-width: 821px)");
    const refermer = () => setOuvert(false);
    ordinateur.addEventListener("change", refermer);
    return () => ordinateur.removeEventListener("change", refermer);
  }, []);

  function fermer() {
    setOuvert(false);
  }

  function auClavier(event: KeyboardEvent) {
    if (event.key !== "Escape" || !ouvert) return;
    fermer();
    bouton.current?.focus();
  }

  const liens = [...site.nav, { href: ROUTES.contact, label: site.contact }];

  return (
    <div className={cx("sy-menu", ouvert && "est-ouvert")} onKeyDown={auClavier}>
      <button
        ref={bouton}
        className="sy-menu-bouton"
        type="button"
        aria-expanded={ouvert}
        aria-controls="menu-telephone"
        aria-label={ouvert ? site.menu.fermer : site.menu.ouvrir}
        onClick={() => setOuvert(!ouvert)}
      >
        <span className="sy-menu-traits" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <div className="sy-menu-fond" aria-hidden="true" onClick={fermer} />
      <div ref={ecran} id="menu-telephone" className="sy-menu-ecran" role="dialog" aria-modal="true" aria-label={site.menu.nom} tabIndex={-1} inert={!ouvert}>
        <nav className={cx("sy-menu-liens", services && "est-deplie")} aria-label={site.navigation}>
          {liens.map(({ href, label }, i) =>
            href === ROUTES.services ? (
              <div key={href}>
                <span className="sy-menu-ligne">
                  <button
                    className="sy-menu-lien sy-menu-services"
                    type="button"
                    aria-current={href === route ? "page" : undefined}
                    style={{ "--i": i } as CSSProperties}
                    aria-expanded={services}
                    aria-controls="menu-services"
                    onClick={() => setServices(!services)}
                  >
                    {label}
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                </span>
                <div id="menu-services" className="sy-menu-pli" inert={!services}>
                  <div className="sy-menu-pli-boite">
                    <div className="sy-menu-pli-liste">
                      {site.services.map(({ key, nom, note }, j) => (
                        <Link key={key} className="sy-menu-service" href={servicePageHref(locale, key)} style={{ "--j": j } as CSSProperties} onClick={fermer}>
                          <PhotoService className="sy-menu-photo" service={key} position={CADRAGES_MENU[key]} sizes="(min-width: 821px) 15vw, 64px" />
                          <span>
                            <span className="sy-menu-service-nom">{nom}</span>
                            <span className="sy-menu-service-note">{note}</span>
                          </span>
                        </Link>
                      ))}
                      <Link className="sy-menu-tous" href={path(locale, ROUTES.services)} style={{ "--j": site.services.length } as CSSProperties} onClick={fermer}>
                        {site.menu.tousServices} <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <span key={href} className="sy-menu-ligne">
                <Link className="sy-menu-lien" href={path(locale, href)} aria-current={href === route ? "page" : undefined} style={{ "--i": i } as CSSProperties} onClick={fermer}>
                  {label}
                </Link>
              </span>
            ),
          )}
        </nav>
        <div className="sy-menu-bas">
          <Link className="sy-menu-rdv" href={bookingHref(locale)} onClick={fermer}>
            {ctaLabel[locale]} <span aria-hidden="true">→</span>
          </Link>
          {langues}
        </div>
      </div>
    </div>
  );
}
