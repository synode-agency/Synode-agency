"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

/* Ce qui apparaît : un bloc (`sy-apparait`), chaque enfant d'un groupe
   (`sy-cascade`), un trait qui se tire (`sy-trait`). */
const CIBLES = ".sy-apparait, .sy-cascade > *, .sy-trait";

/* L'écart entre deux blocs arrivés ensemble, et le retard du dernier, en ms. */
const ECART = 90;
const RETARD_MAX = 600;

/* Deux blocs décalés de moins que ça, en pixels, sont sur la même rangée : de gauche à droite. */
const RANGEE = 80;

/* La toute première page : le navigateur a déjà choisi où l'afficher. */
let premierePage = true;

/**
 * LES APPARITIONS : chaque bloc sous l'écran attend, puis entre une seule
 * fois, quand on l'atteint. Ceux qui arrivent ensemble se suivent, dans
 * l'ordre de lecture. Les mouvements sont dans `synode.css` (« Les
 * apparitions ») ; ici, seulement le moment.
 *
 * `data-rv="avant"` cache un bloc, `data-rv="vu"` le fait entrer. Posé par
 * ce script et jamais par la page : sans JavaScript, ou si le visiteur
 * préfère moins d'animations, tout est simplement là. Un bloc déjà à
 * l'écran quand la page démarre ne bouge pas.
 */
export function Apparitions() {
  const page = usePathname();

  useLayoutEffect(() => {
    /* En changeant de page, on arrive en haut : ce sont les places dans la
       page qui comptent, pas celles de l'écran qu'on quitte. */
    const decalage = premierePage ? 0 : window.scrollY;
    premierePage = false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const blocs = Array.from(document.querySelectorAll<HTMLElement>(CIBLES)).filter(
      (bloc) => !bloc.parentElement?.closest(CIBLES) && bloc.getBoundingClientRect().top + decalage >= window.innerHeight,
    );
    const veille = new IntersectionObserver(
      (entrees) => {
        const arrivent = entrees.filter(({ isIntersecting }) => isIntersecting);
        const ecart = Math.min(ECART, RETARD_MAX / Math.max(arrivent.length - 1, 1));
        arrivent
          .sort(({ boundingClientRect: a }, { boundingClientRect: b }) => (Math.abs(a.top - b.top) > RANGEE ? a.top - b.top : a.left - b.left))
          .forEach(({ target }, i) => {
            (target as HTMLElement).style.setProperty("--rv", `${Math.round(i * ecart)}ms`);
            (target as HTMLElement).dataset.rv = "vu";
            veille.unobserve(target);
          });
        /* Dépassé sans avoir été vu (un lien vers le bas de la page) : il est là, sans mouvement. */
        for (const { isIntersecting, boundingClientRect, target } of entrees) {
          if (isIntersecting || boundingClientRect.height === 0 || boundingClientRect.bottom > 0) continue;
          (target as HTMLElement).removeAttribute("data-rv");
          veille.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    for (const bloc of blocs) {
      bloc.dataset.rv = "avant";
      veille.observe(bloc);
    }

    return () => {
      veille.disconnect();
      for (const bloc of blocs) bloc.removeAttribute("data-rv");
    };
  }, [page]);

  return null;
}
