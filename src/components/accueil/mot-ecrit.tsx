"use client";

import { useEffect, useReducer } from "react";
import { useOnScreen } from "@/lib/use-on-screen";

type Mot = { texte: string; largeur: number };
type Etat = { mot: number; lettres: number; efface: boolean; pause: number };

/* Une lettre toutes les 85 ms. Les pauses se comptent en pas. */
const PAS = 85;
const PAUSE = { depart: 16, motComplet: 18, motSuivant: 3 };

const debut = (mots: readonly Mot[]): Etat => ({ mot: 0, lettres: mots[0].texte.length, efface: false, pause: PAUSE.depart });

function suivant(etat: Etat, mots: readonly Mot[]): Etat {
  const { mot, lettres, efface, pause } = etat;
  if (pause > 0) return { ...etat, pause: pause - 1 };
  if (!efface) return lettres < mots[mot].texte.length ? { ...etat, lettres: lettres + 1 } : { ...etat, efface: true, pause: PAUSE.motComplet };
  if (lettres > 0) return { ...etat, lettres: lettres - 1 };
  return { mot: (mot + 1) % mots.length, lettres: 0, efface: false, pause: PAUSE.motSuivant };
}

/**
 * LE MOT QUI S'ÉCRIT, à la fin du titre « Conçus pour les … » : il s'efface
 * lettre par lettre, puis le suivant s'écrit à sa place.
 *
 * Le reste du titre ne bouge jamais d'un pixel : le mot vit dans une case de
 * largeur fixe (`--case`, celle du premier mot). Sur téléphone, il passe sur
 * sa propre ligne et sa case prend sa largeur. Le titre complet est dans
 * l'`aria-label` du `h2`, ce mot est caché aux lecteurs d'écran.
 *
 * Il s'arrête hors de l'écran, et ne démarre pas si le visiteur demande
 * moins d'animations.
 */
export function MotEcrit({ mots }: { mots: readonly Mot[] }) {
  const [ref, visible] = useOnScreen<HTMLSpanElement>();
  const [{ mot, lettres }, avancer] = useReducer((etat: Etat, action: "pas" | "debut") => (action === "pas" ? suivant(etat, mots) : debut(mots)), mots, debut);

  useEffect(() => {
    if (!visible) return;
    const calme = matchMedia("(prefers-reduced-motion: reduce)");
    let minuteur: ReturnType<typeof setInterval> | undefined;
    const demarrer = () => {
      if (!calme.matches) minuteur = setInterval(() => avancer("pas"), PAS);
    };
    const changer = () => {
      clearInterval(minuteur);
      if (calme.matches) avancer("debut");
      demarrer();
    };
    demarrer();
    calme.addEventListener("change", changer);
    return () => {
      clearInterval(minuteur);
      calme.removeEventListener("change", changer);
    };
  }, [visible]);

  return (
    <span ref={ref} className="sy-mot-ecrit" style={{ width: `${mots[mot].largeur}em`, "--case": `${mots[0].largeur}em` }}>
      {mots[mot].texte.slice(0, lettres)}
      <span className="sy-curseur">|</span>
    </span>
  );
}
