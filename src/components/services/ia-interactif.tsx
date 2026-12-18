"use client";

import { useState } from "react";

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

/** LE RÉGLAGE : jusqu'où l'IA peut aller, un niveau choisi (`depart` au départ). */
export function NiveauxControle({ libelle, depart, niveaux }: { libelle: string; depart: number; niveaux: readonly { titre: string; texte: string }[] }) {
  const [actif, setActif] = useState(depart);
  return (
    <div className="lvl" role="group" aria-label={libelle}>
      {niveaux.map((niveau, i) => (
        <button key={niveau.titre} type="button" className={i === actif ? "lvlb on" : "lvlb"} aria-pressed={i === actif} onClick={() => setActif(i)}>
          <i aria-hidden="true" />
          <b>{niveau.titre}</b>
          <span>{niveau.texte}</span>
        </button>
      ))}
    </div>
  );
}
