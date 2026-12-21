/**
 * LE VERRE LIQUIDE (21/12/2026, maquette validée par Antonino : « comme une
 * goutte d'eau »). Les pièces partagées par les pages ; le style est dans
 * `src/styles/verre.css`.
 *
 * - `FiltresVerre` : les trois filtres SVG qui déforment ce qui passe derrière
 *   le bord d'une vitre. Rendus une seule fois, dans `SiteShell`. Chrome et
 *   Edge seulement : Safari et Firefox gardent le flou (voir la feuille).
 * - `Reflet` : le bord lumineux d'une carte en verre, à placer en premier
 *   enfant de l'élément `.verre` (il ne prend pas de place).
 * - `Halos` et `halo` : les halos bleus, très légers, sur les côtés des
 *   sections blanches ; la section reçoit la classe `a-halos`.
 */

/** Un filtre : la carte (une image de bords arrondis) dit de combien décaler chaque point. */
function Filtre({ id, carte, force }: { id: string; carte: string; force: number }) {
  return (
    <filter
      id={id}
      x="0"
      y="0"
      width="1"
      height="1"
      primitiveUnits="objectBoundingBox"
      colorInterpolationFilters="sRGB"
    >
      <feImage href={carte} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="carte" />
      <feDisplacementMap in="SourceGraphic" in2="carte" scale={force} xChannelSelector="R" yChannelSelector="G" />
    </filter>
  );
}

export function FiltresVerre() {
  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
    >
      {/* Cartes en hauteur (étapes, principes, témoignages). */}
      <Filtre id="refr-c" carte="/verre/refr-c.png" force={0.11} />
      {/* Cartes larges (appel final, services empilés, Contact). */}
      <Filtre id="refr-w" carte="/verre/refr-w.png" force={0.08} />
      {/* Tuiles photo. */}
      <Filtre id="refr-t" carte="/verre/refr-t.png" force={0.12} />
    </svg>
  );
}

export function Reflet() {
  return <span className="verre-reflet" aria-hidden="true" />;
}

/** Une tache de halo : [gauche %, haut %, largeur %, hauteur %] de la section. */
export type Tache = readonly [number, number, number, number];

/**
 * Les deux places possibles : à gauche ou à droite, à moitié hors de l'écran.
 * `haut` et `hauteur` en % de la section ; la tache s'éteint avant ses bords,
 * il n'y a donc jamais de coupure nette en haut ou en bas d'une section.
 * RÈGLE D'ANTONINO (21/12/2026) : un halo dans une petite section, deux au
 * plus dans une grande (plus de 1000 px de haut), en changeant de côté d'une
 * section à l'autre.
 */
export const halo = {
  gauche: (haut: number, hauteur = 64): Tache => [-20, haut, 52, hauteur],
  droite: (haut: number, hauteur = 64): Tache => [68, haut, 52, hauteur],
};

export function Halos({ taches }: { taches: readonly Tache[] }) {
  return (
    <div className="halos" aria-hidden="true">
      {taches.map(([gauche, haut, largeur, hauteur], i) => (
        <i key={i} style={{ left: `${gauche}%`, top: `${haut}%`, width: `${largeur}%`, height: `${hauteur}%` }} />
      ))}
    </div>
  );
}
