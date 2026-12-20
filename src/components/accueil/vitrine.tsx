"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef } from "react";
import type { SiteContent } from "@/content";

type Vitrine = SiteContent["home"]["heros"]["vitrine"];

/* Le défilement des sites : il part 1,6 s après l'arrivée (puis 1,1 s de
   plus par fenêtre), à une vitesse proportionnelle à la largeur de la
   fenêtre ; en bas, il attend 1,8 s, remonte, puis repart 2,4 s plus tard.
   Sans interaction (20/12/2026, demande d'Antonino : un visiteur pressé ne
   doit pas avoir à faire défiler lui-même) : ni la souris, ni la molette,
   ni le doigt ne l'arrêtent. Rien quand les animations sont réduites. */
const DEPART = 1600;
const ECART = 1100;
const PAUSE_BAS = 1800;
const PAUSE_HAUT = 2400;

/* LE PLATEAU QUI SE REDRESSE (20/12/2026, demande d'Antonino, d'après
   FounderOS) : à l'arrivée, il est incliné de `INCLINAISON` degrés vers
   l'arrière autour de son bord du bas ; il est droit quand son haut atteint
   `FIN` de la hauteur de l'écran. Entre les deux, l'angle suit le
   défilement, plus vite au début (`COURBE`), comme FounderOS. */
const INCLINAISON = 45;
const FIN = 0.16;
const COURBE = 1.5;
/* La perspective de `.show` (`accueil.css`) : elle entre dans le calcul. */
const PERSPECTIVE = 1600;

/* La position d'un élément dans la page, sans ses transformations (une
   apparition en cours ne fausse donc pas la mesure). */
function hautDe(element: HTMLElement) {
  let y = 0;
  for (let n: HTMLElement | null = element; n; n = n.offsetParent as HTMLElement | null) y += n.offsetTop;
  return y;
}

/**
 * LA VITRINE DU HÉROS DE L'ACCUEIL (refonte V2, maquette v6.12b) : cinq
 * fenêtres de nos projets sur un plateau, posé à plat à l'arrivée et qui se
 * redresse au défilement (20/12/2026, plus bas). Nexus et Coory changent
 * d'écran tout seuls (leurs onglets suivent, `accueil.css`) ; les trois
 * sites défilent seuls dans leur fenêtre (ci-dessous). Une illustration,
 * pas un outil (20/12/2026, demande d'Antonino) : rien ne s'y clique ni ne
 * s'y fait défiler, la souris la traverse. Sur téléphone : Nexus et Coory
 * seulement.
 */
export function Vitrine({ vitrine }: { vitrine: Vitrine }) {
  const racine = useRef<HTMLDivElement>(null);

  /* Le plateau qui se redresse. Avant le premier affichage
     (`useLayoutEffect`), pour qu'il ne saute pas depuis la position
     approchée de `accueil.css`. Le plateau remonte d'autant que son
     inclinaison l'abaisse : son bord du haut reste à sa place, et c'est le
     plateau qui se relève vers nous. */
  useLayoutEffect(() => {
    const bloc = racine.current;
    const plateau = bloc?.querySelector<HTMLElement>(".show-f");
    if (!bloc || !plateau) return;
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)");
    let haut = 0;
    let hauteur = 0;
    let image = 0;
    const mesure = () => {
      haut = hautDe(bloc);
      hauteur = plateau.offsetHeight;
    };
    const dessine = () => {
      image = 0;
      if (reduit.matches) {
        plateau.style.transform = "none";
        return;
      }
      const course = haut - window.innerHeight * FIN;
      const p = course > 0 ? Math.min(1, Math.max(0, window.scrollY / course)) : 1;
      const angle = INCLINAISON * Math.pow(1 - p, COURBE);
      const a = (angle * Math.PI) / 180;
      /* Le haut du plateau incliné, vu à travers la perspective (centrée sur
         `.show`) : il descend de `chute`. On le remonte d'autant (`f` : la
         réduction de la perspective à sa profondeur). */
      const f = PERSPECTIVE / (PERSPECTIVE + hauteur * Math.sin(a));
      const chute = hauteur * (0.5 + (0.5 - Math.cos(a)) * f);
      plateau.style.transform = `translateY(${(-chute / f).toFixed(2)}px) rotateX(${angle.toFixed(3)}deg)`;
    };
    const demande = () => {
      if (!image) image = requestAnimationFrame(dessine);
    };
    const remesure = () => {
      mesure();
      demande();
    };
    mesure();
    dessine();
    window.addEventListener("scroll", demande, { passive: true });
    window.addEventListener("resize", remesure);
    const observateur = new ResizeObserver(remesure);
    observateur.observe(plateau);
    return () => {
      window.removeEventListener("scroll", demande);
      window.removeEventListener("resize", remesure);
      observateur.disconnect();
      cancelAnimationFrame(image);
    };
  }, []);

  useEffect(() => {
    const bloc = racine.current;
    if (!bloc || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const maintenant = () => performance.now();
    const fenetres = Array.from(bloc.querySelectorAll<HTMLElement>(".win-sc")).map((el, i) => ({
      el,
      y: 0,
      attente: maintenant() + DEPART + i * ECART,
      retour: false,
    }));

    let image = 0;
    let dernier = maintenant();
    const pas = (t: number) => {
      const dt = Math.min(64, t - dernier);
      dernier = t;
      for (const f of fenetres) {
        const el = f.el;
        const max = el.scrollHeight - el.clientHeight;
        if (max <= 0 || t < f.attente) continue;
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
    };
  }, []);

  return (
    <div className="show" ref={racine}>
      <div className="show-f">
        <div className="show-g">
          {vitrine.applications.map((app, a) => (
            <figure key={app.nom} className="win w2 app">
              <div className="win-bar">
                <i aria-hidden="true" />
                <i aria-hidden="true" />
                <i aria-hidden="true" />
                <b className="win-n">{app.nom}</b>
                <div className="win-tabs" aria-hidden="true">
                  {app.ecrans.map((ecran, i) => (
                    <span key={ecran.onglet} className={`win-tab t${i}`}>
                      {ecran.onglet}
                    </span>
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
              <div className="win-sc">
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
