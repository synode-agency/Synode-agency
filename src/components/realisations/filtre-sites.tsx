"use client";

import { useState, type ReactNode } from "react";

/**
 * LES SITES CLIENTS ET LEURS FILTRES : un bloc bleu nuit (`barre`, `titre`,
 * les boutons), puis la grille des sites, qui remonte par-dessus. Un seul
 * filtre est choisi ; les sites des autres catégories disparaissent aussitôt.
 */
export function FiltreSites({
  barre,
  titre,
  nom,
  tous,
  categories,
  sites,
}: {
  barre: ReactNode;
  titre: ReactNode;
  nom: string;
  tous: string;
  categories: readonly { key: string; nom: string }[];
  sites: readonly { key: string; categorie: string; contenu: ReactNode }[];
}) {
  /* La catégorie choisie ; aucune : tous les sites. */
  const [choisie, setChoisie] = useState<string>();

  return (
    <>
      <div className="sy-nuit">
        {barre}
        <div className="sy-sites-tete">
          {titre}
          <div className="sy-filtres sy-apparait" role="group" aria-label={nom}>
            {[{ key: undefined, nom: tous }, ...categories].map(({ key, nom }) => (
              <button key={nom} className="sy-filtre" type="button" aria-pressed={key === choisie} onClick={() => setChoisie(key)}>
                {nom}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="sy-sites-grille">
        {sites.map(({ key, categorie, contenu }) => (
          <div key={key} className="sy-apparait" hidden={choisie !== undefined && choisie !== categorie}>
            {contenu}
          </div>
        ))}
      </section>
    </>
  );
}
