"use client";

import { useEffect, useRef } from "react";
import s from "./service-detail.module.css";

/* Le bloc actif : le dernier dont le haut a passé 55 % de la hauteur de l'écran. */
const SEUIL = 0.55;

/**
 * LES TROIS FLUX (page Intégration, 28/11/2026), à côté de la photo qui
 * reste à l'écran : le bloc qu'on lit porte un petit trait bleu sur son
 * filet (`data-actif`). Tous restent nets (12/12/2026 : les autres
 * s'estompaient avant, trop pâles pour être lus). Sans script, sur
 * tablette et téléphone, pas de trait (la feuille de style ne le pose
 * qu'avec `data-pret`, dès 1025px).
 */
export function FluxBlocs({ blocs }: { blocs: readonly { titre: string; chaine: string; texte: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const liste = ref.current;
    if (!liste) return;
    const items = Array.from(liste.children) as HTMLElement[];
    let raf = 0;
    const maj = () => {
      raf = 0;
      const limite = window.innerHeight * SEUIL;
      let actif = 0;
      items.forEach((item, i) => {
        if (item.getBoundingClientRect().top < limite) actif = i;
      });
      items.forEach((item, i) => item.toggleAttribute("data-actif", i === actif));
    };
    const demander = () => {
      if (!raf) raf = requestAnimationFrame(maj);
    };
    liste.setAttribute("data-pret", "");
    maj();
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", demander);
    return () => {
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", demander);
      cancelAnimationFrame(raf);
      liste.removeAttribute("data-pret");
    };
  }, []);

  return (
    <ol ref={ref} className={s.fluxBlocs} data-rv-groupe="bottom">
      {blocs.map((b) => (
        <li key={b.titre} className={s.fluxBloc}>
          <h3 className={s.fluxTitre}>{b.titre}</h3>
          <p className={s.fluxChaine}>{b.chaine}</p>
          <p className={s.fluxTexte}>{b.texte}</p>
        </li>
      ))}
    </ol>
  );
}
