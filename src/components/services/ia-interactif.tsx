"use client";

import { useState } from "react";
import { PauseHorsEcran } from "@/components/site/pause-hors-ecran";

/* LES DEUX PARTIES INTERACTIVES DE LA PAGE IA (refonte V2, maquette
   v6.12b) : les cas d'usage en onglets et le réglage du contrôle humain.
   Les textes arrivent en props (un composant interactif n'importe pas
   `@/content`, constat K9). */

type Cas = { onglet: string; description: string; savoir: string; exemple: string };

/** LES CAS D'USAGE : un bouton par cas, le cas choisi en dessous. */
export function CasUsage({ libelle, savoir, exemple, items }: { libelle: string; savoir: string; exemple: string; items: readonly Cas[] }) {
  const [actif, setActif] = useState(0);
  const cas = items[actif];
  return (
    <>
      <div className="tabs t4" role="group" aria-label={libelle}>
        {items.map((item, i) => (
          <button key={item.onglet} type="button" className={i === actif ? "tabb on" : "tabb"} aria-pressed={i === actif} onClick={() => setActif(i)}>
            {item.onglet}
          </button>
        ))}
      </div>
      <div className="casp" aria-live="polite">
        <div className="casp-a">
          <h3>{cas.onglet}</h3>
          <p>{cas.description}</p>
        </div>
        <div className="casp-b">
          <div>
            <h4>{savoir}</h4>
            <p>{cas.savoir}</p>
          </div>
          <div>
            <h4>{exemple}</h4>
            <p>{cas.exemple}</p>
          </div>
        </div>
      </div>
    </>
  );
}

/** LE RÉGLAGE : les trois niveaux, qui s'allument seuls l'un après l'autre
 *  (21/12/2026 : plus rien à cocher). L'horloge est la jauge de la carte
 *  allumée : quand elle est pleine, la suivante s'allume. Elle s'arrête
 *  hors de l'écran et au survol ; en mouvement réduit, rien ne tourne et
 *  le niveau `depart` reste allumé. */
export function NiveauxControle({ libelle, depart, niveaux }: { libelle: string; depart: number; niveaux: readonly { titre: string; texte: string }[] }) {
  const [actif, setActif] = useState(depart);
  return (
    <div className="lvl" role="group" aria-label={libelle}>
      <PauseHorsEcran />
      {niveaux.map((niveau, i) => (
        <div
          key={niveau.titre}
          className={i === actif ? "lvlb on" : "lvlb"}
          onAnimationEnd={i === actif ? () => setActif((i + 1) % niveaux.length) : undefined}
        >
          <b>{niveau.titre}</b>
          <span>{niveau.texte}</span>
        </div>
      ))}
    </div>
  );
}
