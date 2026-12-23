"use client";

import { useState, type ReactNode } from "react";

type Cas = { titre: string; contenu: ReactNode };

/**
 * LES CAS CONCRETS : à gauche un bouton par cas, à droite le cas choisi. Les
 * quatre cas sont dans la page dès le départ, trois sont cachés : tout se
 * lit sans script. L'entrée du cas (`sy-change`) rejoue à chaque choix.
 */
export function ChoixDeCas({ nom, cas }: { nom: string; cas: readonly Cas[] }) {
  const [choisi, setChoisi] = useState(0);

  return (
    <div className="sy-choix">
      <div className="sy-choix-liste" role="group" aria-label={nom}>
        {cas.map(({ titre }, i) => (
          <button key={titre} className="sy-choix-bouton" type="button" aria-pressed={i === choisi} onClick={() => setChoisi(i)}>
            {titre}
          </button>
        ))}
      </div>
      <div className="sy-choix-contenu">
        {cas.map(({ titre, contenu }, i) => (
          <div key={titre} className="sy-change" hidden={i !== choisi}>
            {contenu}
          </div>
        ))}
      </div>
    </div>
  );
}
