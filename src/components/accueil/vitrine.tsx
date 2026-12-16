"use client";

import Image from "next/image";
import { useEffect, useId, useRef } from "react";
import type { SiteContent } from "@/content";

type Vitrine = SiteContent["home"]["heros"]["vitrine"];

/* Le défilement des sites : il part 1,6 s après l'arrivée (puis 1,1 s de
   plus par fenêtre), à une vitesse proportionnelle à la largeur de la
   fenêtre ; il s'arrête sous la souris ou au clavier, 3,5 s après une
   molette ou un doigt ; en bas, il attend 1,8 s, remonte, puis repart
   2,4 s plus tard. Rien quand les animations sont réduites. */
const DEPART = 1600;
const ECART = 1100;
const PAUSE_GESTE = 3500;
const PAUSE_SORTIE = 1200;
const PAUSE_BAS = 1800;
const PAUSE_HAUT = 2400;

/**
 * LA VITRINE DU HÉROS DE L'ACCUEIL (refonte V2, maquette v6.12b) : cinq
 * fenêtres de nos projets sur un plateau incliné. Nexus et Coory changent
 * d'écran tout seuls ; leurs onglets (des boutons radio cachés, que les
 * étiquettes cochent) montrent un écran au choix, sans JavaScript. Les
 * trois sites défilent dans leur fenêtre (ci-dessous). Sur téléphone :
 * Nexus et Coory seulement (`accueil.css`).
 */
export function Vitrine({ vitrine }: { vitrine: Vitrine }) {
  const racine = useRef<HTMLDivElement>(null);
  const uid = useId();

  useEffect(() => {
    const bloc = racine.current;
    if (!bloc || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const maintenant = () => performance.now();
    const fenetres = Array.from(bloc.querySelectorAll<HTMLElement>(".win-sc")).map((el, i) => ({
      el,
      y: 0,
      attente: maintenant() + DEPART + i * ECART,
      survol: false,
      retour: false,
    }));
    const nettoyages: Array<() => void> = [];
    for (const f of fenetres) {
      const geste = () => {
        f.attente = maintenant() + PAUSE_GESTE;
      };
      const entre = () => {
        f.survol = true;
      };
      const sort = () => {
        f.survol = false;
        f.attente = maintenant() + PAUSE_SORTIE;
      };
      const quitte = () => {
        f.survol = false;
      };
      f.el.addEventListener("wheel", geste, { passive: true });
      f.el.addEventListener("touchstart", geste, { passive: true });
      f.el.addEventListener("pointerenter", entre);
      f.el.addEventListener("pointerleave", sort);
      f.el.addEventListener("focus", entre);
      f.el.addEventListener("blur", quitte);
      nettoyages.push(() => {
        f.el.removeEventListener("wheel", geste);
        f.el.removeEventListener("touchstart", geste);
        f.el.removeEventListener("pointerenter", entre);
        f.el.removeEventListener("pointerleave", sort);
        f.el.removeEventListener("focus", entre);
        f.el.removeEventListener("blur", quitte);
      });
    }

    let image = 0;
    let dernier = maintenant();
    const pas = (t: number) => {
      const dt = Math.min(64, t - dernier);
      dernier = t;
      for (const f of fenetres) {
        const el = f.el;
        const max = el.scrollHeight - el.clientHeight;
        /* Le visiteur a fait défiler lui-même : on repart de là. */
        if (Math.abs(el.scrollTop - f.y) > 2) f.y = el.scrollTop;
        if (max <= 0 || f.survol || t < f.attente) continue;
        if (f.retour) {
          f.retour = false;
          el.scrollTo({ top: 0, behavior: "smooth" });
          f.y = 0;
          f.attente = t + PAUSE_HAUT;
          continue;
        }
        if (el.scrollTop >= max - 1) {
          f.retour = true;
          f.attente = t + PAUSE_BAS;
          continue;
        }
        f.y = Math.min(max, f.y + dt * 0.05 * (el.clientWidth / 380));
        el.scrollTop = f.y;
      }
      image = requestAnimationFrame(pas);
    };
    /* Seulement quand la vitrine est à l'écran. */
    const observateur = new IntersectionObserver(([entree]) => {
      cancelAnimationFrame(image);
      if (entree.isIntersecting) {
        dernier = maintenant();
        image = requestAnimationFrame(pas);
      }
    });
    observateur.observe(bloc);

    return () => {
      observateur.disconnect();
      cancelAnimationFrame(image);
      nettoyages.forEach((n) => n());
    };
  }, []);

  return (
    <div className="show" ref={racine}>
      <div className="show-f">
        <div className="show-g">
          {vitrine.applications.map((app, a) => (
            <figure key={app.nom} className="win w2 app">
              {app.ecrans.map((ecran, i) => (
                <input key={ecran.onglet} type="radio" name={`${uid}-${a}`} id={`${uid}-${a}-${i}`} className={`win-r r${i}`} aria-label={ecran.label} />
              ))}
              <div className="win-bar">
                <i aria-hidden="true" />
                <i aria-hidden="true" />
                <i aria-hidden="true" />
                <b className="win-n">{app.nom}</b>
                <div className="win-tabs" aria-hidden="true">
                  {app.ecrans.map((ecran, i) => (
                    <label key={ecran.onglet} htmlFor={`${uid}-${a}-${i}`} className={`win-tab t${i}`}>
                      {ecran.onglet}
                    </label>
                  ))}
                </div>
              </div>
              <div
                className={`win-v k${app.ecrans.length}`}
                style={{ aspectRatio: `${app.ecrans[0].image.largeur} / ${app.ecrans[0].image.hauteur}` }}
              >
                {app.ecrans.map((ecran, i) => (
                  <Image
                    key={ecran.onglet}
                    className={`win-s s${i}`}
                    src={ecran.image.src}
                    alt={ecran.alt}
                    width={ecran.image.largeur}
                    height={ecran.image.hauteur}
                    sizes="(max-width: 860px) 100vw, (max-width: 1300px) 46vw, 580px"
                    loading={i === 0 ? "eager" : "lazy"}
                    fetchPriority={a === 0 && i === 0 ? "high" : undefined}
                  />
                ))}
              </div>
            </figure>
          ))}
          {vitrine.sites.map((site) => (
            <figure key={site.domaine} className="win w3">
              <div className="win-bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>{site.domaine}</span>
              </div>
              <div className="win-sc" tabIndex={0} aria-label={site.label}>
                <Image
                  src={site.image.src}
                  alt={site.alt}
                  width={site.image.largeur}
                  height={site.image.hauteur}
                  sizes="(max-width: 1300px) 31vw, 380px"
                />
              </div>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
