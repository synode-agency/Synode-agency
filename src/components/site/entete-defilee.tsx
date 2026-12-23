"use client";

import { useEffect } from "react";

/**
 * L'EN-TÊTE BLANC EN DÉFILANT, POUR FIREFOX. Partout ailleurs, c'est la
 * feuille de style qui le fait seule (animation liée au défilement).
 * Firefox ne la connaît pas encore : ce composant pose alors la classe
 * `est-defile` dès que la page a défilé de 60 px. Il n'affiche rien.
 */
export function EnteteDefilee() {
  useEffect(() => {
    if (CSS.supports("animation-timeline: view()")) return;
    const suivre = () => document.querySelector(".sy-entete")?.classList.toggle("est-defile", window.scrollY > 60);
    suivre();
    window.addEventListener("scroll", suivre, { passive: true });
    return () => window.removeEventListener("scroll", suivre);
  }, []);

  return null;
}
