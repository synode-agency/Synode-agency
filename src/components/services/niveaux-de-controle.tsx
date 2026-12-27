"use client";

import { useState } from "react";

type Niveau = { titre: string; texte: string };

/* Ce que l'IA fait seule, à chaque niveau. */
const AUTONOMIES = ["18%", "58%", "100%"];

/**
 * JUSQU'OÙ L'IA PEUT ALLER : trois cartes à choisir, la première au départ.
 * Seul le fond de la carte change ; la jauge, calée en bas, se tire une fois
 * en entrant dans l'écran.
 */
export function NiveauxDeControle({ autonomie, niveaux }: { autonomie: string; niveaux: readonly Niveau[] }) {
  const [choisi, setChoisi] = useState(0);

  return (
    <div className="sy-g3 sy-cascade">
      {niveaux.map(({ titre, texte }, i) => (
        <button key={titre} className="sy-niveau sy-souleve" type="button" aria-pressed={i === choisi} onClick={() => setChoisi(i)}>
          <strong className="sy-niveau-titre">{titre}</strong>
          <span className="sy-niveau-texte">{texte}</span>
          <span className="sy-label" style={{ marginTop: "auto" }}>
            {autonomie}
          </span>
          <span className="sy-niveau-jauge">
            <span className="sy-jauge sy-trait" style={{ width: AUTONOMIES[i] }} />
          </span>
        </button>
      ))}
    </div>
  );
}
