"use client";

import { useEffect } from "react";

/**
 * L'EN-TÊTE BLANC UNE FOIS LE HÉROS DÉPASSÉ, POUR FIREFOX. Partout
 * ailleurs, c'est la feuille de style qui le fait seule (animation liée au
 * défilement). Firefox ne la connaît pas encore : ce composant pose alors
 * `est-sombre` dès que la page défile (le texte du héros passe sous la
 * barre), puis `est-defile` quand le bas du héros l'atteint. Il n'affiche
 * rien.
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
      menu.addEventListener("pointerleave", () => delete menu.dataset.ferme, { once: true });
    };
    document.addEventListener("keydown", fermer);
    return () => document.removeEventListener("keydown", fermer);
  }, []);

  useEffect(() => {
    if (CSS.supports("animation-timeline: view()")) return;
    const suivre = () => {
      const barre = document.querySelector(".sy-entete");
      const heros = document.querySelector(".sy-heros");
      if (!barre || !heros) return;
      barre.classList.toggle("est-sombre", window.scrollY > 16);
      barre.classList.toggle("est-defile", heros.getBoundingClientRect().bottom <= barre.getBoundingClientRect().bottom);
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
