"use client";

import { useEffect } from "react";

/* Ce qui part dans le bouton ☰ quand la barre se replie, de gauche à droite.
   Le logo n'en est pas : il reste, réduit à son N. */
const VERS_LE_BOUTON = ".sy-nav-lien, .sy-nav-menu, .sy-entete-droite > .sy-langue, .sy-bouton-contact";

/* La barre se replie dès que la page a défilé de plus de 24 px. */
const SEUIL_DU_REPLI = 24;

/* Sous cette luminance, un fond est « sombre » : le blanc s'y lit mieux que
   le bleu nuit. Au-dessus, c'est l'inverse. */
const SEUIL_DU_CLAIR = 0.18;

/* La position d'un élément dans la page, sans ses transformations : le
   mouvement en cours ne fausse donc pas la mesure, et elle est dans les
   mêmes pixels que la feuille de style (la page est réduite à 90 %). */
function gauche(element: HTMLElement) {
  let x = 0;
  for (let n: HTMLElement | null = element; n; n = n.offsetParent as HTMLElement | null) x += n.offsetLeft;
  return x;
}

/* La luminance d'une couleur calculée (« rgb(…) » ou « rgba(…) »), ou `null`
   si elle est transparente (moins de 50 % d'opacité). */
function luminance(couleur: string) {
  const valeurs = couleur.match(/[\d.]+/g)?.map(Number);
  if (!valeurs || valeurs.length < 3) return null;
  if ((valeurs[3] ?? 1) < 0.5) return null;
  const [r, g, b] = valeurs.slice(0, 3).map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/* Le fond de la page sous un point de l'écran, barre exclue : le premier
   fond opaque en remontant depuis l'élément qui s'y trouve. Avec `bandes`,
   seuls comptent les fonds qui vont d'un bord de l'écran à l'autre : une
   carte sombre posée sur une section blanche, même large, ne compte pas. */
function luminanceSous(x: number, y: number, bandes: boolean) {
  const dessous = document.elementsFromPoint(x, y).find((element) => !element.closest(".sy-entete"));
  const large = document.documentElement.clientWidth * 0.95;
  for (let n: Element | null = dessous ?? null; n && n !== document.body; n = n.parentElement) {
    if (bandes && n.getBoundingClientRect().width < large) continue;
    const l = luminance(getComputedStyle(n).backgroundColor);
    if (l !== null) return l;
  }
  return luminance(getComputedStyle(document.body).backgroundColor) ?? 1;
}

/**
 * L'EN-TÊTE SUIT LA PAGE. Ce composant n'affiche rien : il pose des classes
 * et des mesures sur la barre, et la feuille de style fait le reste.
 *
 * SUR ORDINATEUR, la barre se replie dans le bouton ☰ dès que la page défile
 * (`est-replie`). Il mesure le chemin de chaque lien jusqu'au bouton
 * (`--vers-bouton`), son rang à l'aller et au retour (`--rang`,
 * `--rang-retour`), le recul du N (`--recul-n`), puis, à chaque défilement,
 * le fond de la page sous le N et sous le bouton : sombre ou clair
 * (`data-voile` pour le voile du haut de l'écran, `data-fond` pour le
 * bouton, `data-fond-logo` pour le N).
 *
 * SUR TÉLÉPHONE, la barre change seulement de couleur, et c'est la feuille
 * de style qui le fait seule (animation liée au défilement). Firefox ne la
 * connaît pas encore : `est-sombre` y est posé dès que la page défile, puis
 * `est-defile` quand le bas du héros atteint la barre.
 */
export function EnteteDefilee() {
  /* Échap referme le menu « Services » : le focus en sort, et sous la souris
     il reste fermé jusqu'à ce qu'elle le quitte. */
  useEffect(() => {
    const fermer = (event: KeyboardEvent) => {
      const menu = document.querySelector<HTMLElement>(".sy-deroulant");
      if (event.key !== "Escape" || !menu) return;
      if (menu.contains(document.activeElement)) (document.activeElement as HTMLElement).blur();
      if (!menu.matches(":hover")) return;
      menu.dataset.ferme = "";
      menu.addEventListener(
        "pointerleave",
        () => {
          /* Barre repliée, le menu reste fermé : c'est le repli qui décide. */
          if (!menu.closest(".est-replie")) delete menu.dataset.ferme;
        },
        { once: true },
      );
    };
    document.addEventListener("keydown", fermer);
    return () => document.removeEventListener("keydown", fermer);
  }, []);

  /* Le repli de la barre dans le bouton ☰ (ordinateur). */
  useEffect(() => {
    const barre = document.querySelector<HTMLElement>(".sy-entete");
    const bouton = barre?.querySelector<HTMLElement>(".sy-menu-bouton");
    const logo = barre?.querySelector<HTMLElement>(".sy-logo");
    const symbole = barre?.querySelector<HTMLElement>(".sy-logo-symbole");
    const services = barre?.querySelector<HTMLElement>(".sy-deroulant");
    if (!barre || !bouton || !logo || !symbole) return;
    /* Le script est là : les couleurs liées au défilement lui cèdent la place. */
    barre.classList.add("est-pliable");

    /* Le chemin de chaque élément jusqu'au centre du bouton, et son rang. */
    const chemins = () => {
      const elements = Array.from(barre.querySelectorAll<HTMLElement>(VERS_LE_BOUTON)).filter((element) => element.offsetWidth > 0);
      const cible = gauche(bouton) + bouton.offsetWidth / 2;
      elements.forEach((element, rang) => {
        const centre = gauche(element) + element.offsetWidth / 2;
        element.style.setProperty("--vers-bouton", `${Math.round(cible - centre)}px`);
        element.style.setProperty("--rang", String(rang));
        element.style.setProperty("--rang-retour", String(elements.length - 1 - rang));
      });
      /* Le N recule jusqu'au bord gauche du logo, à la place du S. */
      barre.style.setProperty("--recul-n", `${symbole.offsetLeft - logo.offsetLeft}px`);
    };

    /* Le fond sous le bouton et sous le N. Le voile du haut de l'écran suit
       la partie de la page qui passe dessous ; sur un voile clair, tout est
       foncé ; sur un voile sombre, chacun regarde ce qu'il a sous lui (une
       carte blanche dans une partie sombre, par exemple). */
    const couleurs = () => {
      const sous = (element: HTMLElement, bandes: boolean) => {
        const r = element.getBoundingClientRect();
        return luminanceSous(r.left + r.width / 2, r.top + r.height / 2, bandes) > SEUIL_DU_CLAIR ? "clair" : "sombre";
      };
      const voile = sous(bouton, true);
      barre.dataset.voile = voile;
      barre.dataset.fond = voile === "clair" ? "clair" : sous(bouton, false);
      barre.dataset.fondLogo = voile === "clair" ? "clair" : sous(symbole, false);
    };

    /* Les mouvements ne sont permis qu'une fois la page arrivée : chargée, et
       placée par le navigateur là où elle doit s'ouvrir (une ancre, ou
       l'endroit où on l'avait laissée avant de la recharger). Jusque-là, la
       barre prend son état d'un coup : une page ouverte au milieu arrive
       repliée, sans que rien ne file. */
    let arrivee = false;
    let attente = 0;
    const arriver = () => {
      attente = window.setTimeout(() => {
        arrivee = true;
      }, 250);
    };
    if (document.readyState === "complete") arriver();
    else window.addEventListener("load", arriver, { once: true });

    let replie: boolean | null = null;
    let raf = 0;
    let minuteurs: number[] = [];
    const suivre = () => {
      raf = 0;
      const maintenant = window.scrollY > SEUIL_DU_REPLI;
      if (maintenant !== replie) {
        if (arrivee) barre.classList.add("est-animee");
        replie = maintenant;
        barre.classList.toggle("est-replie", replie);
        /* Repliée, la barre n'a plus de menu « Services » à ouvrir, et le
           focus ne reste pas sur un lien qui disparaît. */
        if (services) {
          if (replie) services.dataset.ferme = "";
          else delete services.dataset.ferme;
        }
        const actif = document.activeElement;
        if (replie && actif instanceof HTMLElement && barre.contains(actif) && !actif.closest(".sy-logo, .sy-menu")) actif.blur();
      }
      couleurs();
    };
    /* Une mesure par image au plus, puis deux autres une fois le défilement
       arrêté : ce qui apparaît dans la page peut encore bouger sous le N ou
       sous le bouton pendant près d'une seconde. */
    const demander = () => {
      if (!raf) raf = requestAnimationFrame(suivre);
      minuteurs.forEach((id) => window.clearTimeout(id));
      minuteurs = [160, 900].map((delai) => window.setTimeout(couleurs, delai));
    };

    chemins();
    suivre();
    const observateur = new ResizeObserver(chemins);
    observateur.observe(barre);
    let monte = true;
    document.fonts?.ready.then(() => {
      if (monte) chemins();
    });
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", demander);
    return () => {
      monte = false;
      observateur.disconnect();
      window.removeEventListener("load", arriver);
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", demander);
      cancelAnimationFrame(raf);
      window.clearTimeout(attente);
      minuteurs.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  /* Les couleurs de la barre du téléphone, pour Firefox. Sur ordinateur, la
     barre se replie : ces deux classes n'y sont jamais posées. */
  useEffect(() => {
    if (CSS.supports("animation-timeline: view()")) return;
    const ordinateur = window.matchMedia("(min-width: 821px)");
    const suivre = () => {
      const barre = document.querySelector(".sy-entete");
      /* Le héros, ou son bleu nuit seul quand quelque chose descend sur le blanc. */
      const heros = document.querySelector(".sy-cheval-nuit") ?? document.querySelector(".sy-heros");
      if (!barre || !heros) return;
      barre.classList.toggle("est-sombre", !ordinateur.matches && window.scrollY > 16);
      barre.classList.toggle("est-defile", !ordinateur.matches && heros.getBoundingClientRect().bottom <= barre.getBoundingClientRect().bottom);
    };
    suivre();
    window.addEventListener("scroll", suivre, { passive: true });
    window.addEventListener("resize", suivre);
    return () => {
      window.removeEventListener("scroll", suivre);
      window.removeEventListener("resize", suivre);
    };
  }, []);

  return null;
}
