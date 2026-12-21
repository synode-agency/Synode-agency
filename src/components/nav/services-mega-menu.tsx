"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { NavLink } from "@/components/site/nav-link";
import { ROUTES, path, type Locale } from "@/lib/routes";
import type { HeaderCopy } from "@/content";
import { cx } from "@/lib/cx";
import { lienService } from "./menu-service";
import s from "./services-mega-menu.module.css";

type MenuServices = HeaderCopy["site"]["menuServices"];

/**
 * LE MÉGA-MENU « SERVICES » DE LA BARRE, à partir de 1024px.
 *
 * Au survol de « Services » (ou au clavier : focus, puis Entrée), la barre
 * passe en clair (`data-mega` sur la barre, voir `refonte.css`) et un
 * panneau BLANC se déroule dessous, sur toute la largeur de l'écran. Un
 * voile sombre couvre la page derrière.
 *
 * SON CONTENU, « INDEX ET APERÇU » (16/12/2026, maquette v6.12b, proposition
 * A retenue par Antonino : le panneau précédent, une rangée de grandes
 * photos, ressemblait trop à celui d'In The Pocket) : à gauche, les quatre
 * services en liste, leur nom et leur ligne courte ; à droite, une grande
 * photo et la phrase du service survolé (le premier par défaut) ; sous la
 * liste, « Voir tous nos services » et l'appel de 30 minutes. Tout monte en
 * cascade à l'ouverture.
 *
 * Il se ferme quand la souris quitte la barre et le panneau (elle bouge
 * alors sur le voile, ou sort de la fenêtre), au survol d'un autre lien de
 * la barre, au clic sur le voile, à Échap, quand le focus en sort et dès
 * que la page défile (la barre se replie alors dans le bouton ☰).
 */
export function ServicesMegaMenu({
  locale,
  pathname,
  label,
  labelOuvrir,
  services,
  tousLesServices,
  appel,
}: {
  locale: Locale;
  pathname: string;
  label: string;
  /** Le nom de la petite flèche, pour les lecteurs d'écran. */
  labelOuvrir: string;
  services: MenuServices;
  /** « Voir tous nos services », sous la liste. */
  tousLesServices: string;
  /** Le libellé du bouton principal (« Réserver un appel de 30 min »). */
  appel: string;
}) {
  const [ouvert, setOuvert] = useState(false);
  /* Le service montré à droite : le dernier survolé (ou atteint au
     clavier), le premier à chaque ouverture. */
  const [actif, setActif] = useState(0);
  /* LA FERMETURE DIFFÉRÉE (21/12/2026, demande d'Antonino : « quand on va
     trop vite, le sous-menu disparaît directement ») : la souris qui sort
     de la barre, glisse sur le voile ou croise un autre lien en descendant
     en biais vers le panneau ne ferme plus tout de suite. Le menu attend
     un court instant, et reste ouvert si elle revient sur « Services » ou
     sur le panneau. */
  const minuteur = useRef<number | undefined>(undefined);
  const annuleFermeture = useCallback(() => {
    window.clearTimeout(minuteur.current);
    minuteur.current = undefined;
  }, []);
  const fermePlusTard = useCallback((delai = 220) => {
    if (minuteur.current !== undefined) return;
    minuteur.current = window.setTimeout(() => {
      minuteur.current = undefined;
      setOuvert(false);
    }, delai);
  }, []);
  useEffect(() => () => window.clearTimeout(minuteur.current), []);
  const ouvrir = () => {
    annuleFermeture();
    if (!ouvert) setActif(0);
    setOuvert(true);
  };
  const racine = useRef<HTMLDivElement>(null);
  const declencheur = useRef<HTMLButtonElement>(null);
  /* Le type du dernier appui sur « Services » : à la souris, le survol a
     déjà ouvert le menu et le clic ne doit pas le refermer ; au doigt et au
     clavier, le clic ouvre et ferme. */
  const dernierAppui = useRef<string>("");
  const id = "mega-services";
  const courant = pathname === path(locale, ROUTES.services);

  /* La barre passe en clair tant que le menu est ouvert. */
  useEffect(() => {
    const barre = racine.current?.closest<HTMLElement>(".site-header");
    barre?.toggleAttribute("data-mega", ouvert);
    return () => barre?.removeAttribute("data-mega");
  }, [ouvert]);

  useEffect(() => {
    if (!ouvert) {
      annuleFermeture();
      return;
    }
    const barre = racine.current?.closest<HTMLElement>(".site-header-bar");
    const sort = () => fermePlusTard();
    // Sur « Services » ou sur le panneau : on reste ouvert. Sur un autre
    // lien (ou bouton) de la barre : on referme, après le court délai.
    const survol = (e: PointerEvent) => {
      const cible = e.target instanceof Element ? e.target : null;
      if (!cible || cible.closest(`.${s.voile}`)) return;
      const lien = cible.closest("a, button");
      if (lien && !racine.current?.contains(lien)) fermePlusTard();
      else annuleFermeture();
    };
    const touche = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const dedans = racine.current?.contains(document.activeElement);
      setOuvert(false);
      if (dedans) declencheur.current?.focus();
    };
    const defile = () => {
      if (window.scrollY > 24) setOuvert(false);
    };
    barre?.addEventListener("pointerleave", sort);
    barre?.addEventListener("pointerover", survol);
    document.addEventListener("keydown", touche);
    window.addEventListener("scroll", defile, { passive: true });
    return () => {
      barre?.removeEventListener("pointerleave", sort);
      barre?.removeEventListener("pointerover", survol);
      document.removeEventListener("keydown", touche);
      window.removeEventListener("scroll", defile);
    };
  }, [ouvert, annuleFermeture, fermePlusTard]);

  return (
    <div
      ref={racine}
      className={s.racine}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOuvert(false);
      }}
    >
      {/* « Services » (demande d'Antonino du 25/11/2026) : le MOT est un lien
          vers la page Services ; au survol (souris), le menu s'ouvre. La
          petite FLÈCHE est un bouton : elle ouvre et ferme le menu au clavier
          et au doigt. */}
      <div
        className={s.declencheur}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") ouvrir();
        }}
      >
        <NavLink
          href={path(locale, ROUTES.services)}
          locale={locale}
          onNavigate={() => setOuvert(false)}
          className={cx("site-nav-link", s.lien, courant && "is-current")}
        >
          {/* Le mot deux fois, l'un sur l'autre : droit, et en Instrument
              Serif italique, montré sur la page Services, la page en cours
              (28/11/2026 ; à l'ouverture du menu avant). La place est celle
              du plus large : les autres liens ne bougent pas. */}
          <span className={s.mots}>
            <span className={s.motDroit}>{label}</span>
            <span className={s.motCastoro} aria-hidden="true">
              {label}
            </span>
          </span>
        </NavLink>
        <button
          type="button"
          ref={declencheur}
          className={cx("site-nav-link", s.fleche)}
          aria-expanded={ouvert}
          aria-controls={id}
          aria-label={labelOuvrir}
          onPointerDown={(e) => {
            dernierAppui.current = e.pointerType;
          }}
          onClick={() => {
            if (dernierAppui.current === "mouse" || !ouvert) ouvrir();
            else setOuvert(false);
            dernierAppui.current = "";
          }}
        >
          <ChevronDown aria-hidden />
        </button>
      </div>

      {/* Le voile : il couvre la page derrière le panneau. La souris qui
          BOUGE dessus a quitté la barre et le panneau : on referme. (Pas à
          son apparition : ouvert au clavier, le menu se refermait aussitôt
          sous une souris immobile posée sur la page.) */}
      <div
        className={cx(s.voile, ouvert && s.voileOuvert)}
        aria-hidden="true"
        onPointerMove={(e) => {
          if (e.pointerType === "mouse") fermePlusTard();
        }}
        onClick={() => setOuvert(false)}
      />

      <div id={id} className={cx(s.panneau, ouvert && s.ouvert)} inert={!ouvert}>
        <div className={s.contenu}>
          <div className={s.index}>
            <div className={s.liste}>
              {services.map((service, i) => (
                <NavLink
                  key={service.key}
                  href={lienService(locale, service.key)}
                  locale={locale}
                  onNavigate={() => setOuvert(false)}
                  onPointerEnter={() => setActif(i)}
                  onFocus={() => setActif(i)}
                  className={cx(s.rang, i === actif && s.rangActif)}
                  style={{ "--i": i } as CSSProperties}
                >
                  <span>
                    <span className={s.nom}>{service.title}</span>
                    <span className={s.ligne}>{service.text}</span>
                  </span>
                </NavLink>
              ))}
              <div className={s.pied}>
                <NavLink href={path(locale, ROUTES.services)} locale={locale} onNavigate={() => setOuvert(false)}>
                  {tousLesServices}
                </NavLink>
                <NavLink href={path(locale, ROUTES.contact)} locale={locale} onNavigate={() => setOuvert(false)} className={s.appel}>
                  {appel}
                </NavLink>
              </div>
            </div>
            {/* L'aperçu : la photo et la phrase du service actif. Décoratif,
                la liste dit déjà tout. */}
            <div className={s.apercu} aria-hidden="true">
              {services.map((service, i) => (
                <div key={service.key} className={cx(s.vue, i === actif && s.vueActive)}>
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="(max-width: 1920px) 40vw, 770px"
                    className={s.photo}
                    style={{ objectPosition: service.focus }}
                  />
                  <p>{service.phrase}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
