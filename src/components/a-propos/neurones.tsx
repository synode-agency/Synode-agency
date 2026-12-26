/**
 * LE FOND DU HÉROS D'« À PROPOS » : « Des neurones connectés ». Deux
 * neurones, de part et d'autre du titre, reliés par deux fils ; une
 * impulsion part du premier, arrive au second, qui s'allume, puis revient.
 * Décor seulement : caché aux lecteurs d'écran.
 *
 * Deux dessins, un en largeur et un pour le téléphone : la feuille de style
 * montre celui qui convient. Les courbes sont calculées ici, une fois.
 */
export function NeuronesDuHeros() {
  return (
    <div className="sy-heros-fond" aria-hidden="true">
      <div className="sy-heros-points" />
      <Reseau nom="large" reseau={LARGE} />
      <Reseau nom="haut" reseau={HAUT} />
    </div>
  );
}

type Point = readonly [x: number, y: number];
/** Une branche : où elle va, sa courbure, et les plus petites qui en partent. */
type Branche = readonly [vers: Point, courbure: number, fins: readonly (readonly [vers: Point, courbure: number])[]];
type Neurone = { centre: Point; branches: readonly Branche[] };
/** Un fil d'un neurone à l'autre : `de` et `vers` désignent une branche et une de ses fins. */
type Fil = { de: readonly [branche: number, fin: number]; vers: readonly [branche: number, fin: number]; c1: Point; c2: Point };
type Donnees = { largeur: number; hauteur: number; soma: number; a: Neurone; b: Neurone; aller: Fil; retour: Fil };

const LARGE: Donnees = {
  largeur: 1600,
  hauteur: 900,
  soma: 25,
  a: {
    centre: [262, 452],
    branches: [
      [[318, 268], 0.12, [[[430, 205], -0.12], [[262, 140], 0.14]]],
      [[118, 262], -0.12, [[[20, 170], 0.1], [[176, 148], -0.14]]],
      [[60, 470], 0.1, [[[-60, 396], -0.12], [[-40, 566], 0.14]]],
      [[150, 660], -0.12, [[[40, 760], 0.12], [[214, 800], -0.12]]],
      [[352, 640], 0.12, [[[470, 735], 0.12], [[318, 812], -0.12]]],
      [[410, 420], -0.14, []],
    ],
  },
  b: {
    centre: [1352, 428],
    branches: [
      [[1262, 250], -0.12, [[[1180, 190], 0.12], [[1330, 120], -0.12]]],
      [[1490, 250], 0.12, [[[1610, 180], -0.1], [[1450, 128], 0.14]]],
      [[1548, 446], -0.1, [[[1670, 372], 0.12], [[1650, 548], -0.12]]],
      [[1478, 640], 0.12, [[[1600, 736], -0.12], [[1420, 796], 0.12]]],
      [[1270, 638], -0.12, [[[1150, 730], -0.12], [[1300, 810], 0.12]]],
      [[1206, 468], 0.14, []],
    ],
  },
  aller: { de: [0, 0], vers: [0, 0], c1: [640, 104], c2: [960, 112] },
  retour: { de: [4, 0], vers: [4, 0], c1: [960, 838], c2: [660, 836] },
};

const HAUT: Donnees = {
  largeur: 390,
  hauteur: 844,
  soma: 17,
  a: {
    centre: [292, 152],
    branches: [
      [[348, 212], 0.14, [[[374, 268], 0.14], [[404, 196], -0.14]]],
      [[222, 100], -0.12, [[[150, 124], 0.16], [[184, 58], -0.14]]],
      [[348, 104], 0.12, [[[410, 84], -0.12]]],
      [[216, 194], 0.14, [[[156, 196], -0.16]]],
    ],
  },
  b: {
    centre: [100, 768],
    branches: [
      [[172, 728], -0.12, [[[238, 716], 0.14], [[236, 772], -0.16]]],
      [[44, 716], 0.12, [[[14, 664], 0.14], [[-14, 726], -0.14]]],
      [[52, 816], -0.12, [[[-10, 830], 0.12]]],
      [[158, 814], 0.12, [[[210, 846], -0.12]]],
    ],
  },
  aller: { de: [0, 0], vers: [0, 0], c1: [400, 470], c2: [390, 756] },
  retour: { de: [1, 0], vers: [1, 0], c1: [-8, 500], c2: [-4, 210] },
};

/* ---------- Les courbes ---------- */

const n = (x: number) => Math.round(x * 10) / 10;
const pt = ([x, y]: Point) => `${n(x)} ${n(y)}`;
/** Le point qui courbe une branche : à côté de son milieu. */
const courber = ([ax, ay]: Point, [bx, by]: Point, k: number): Point => [(ax + bx) / 2 - (by - ay) * k, (ay + by) / 2 + (bx - ax) * k];
const arc = (a: Point, b: Point, k: number) => `Q${pt(courber(a, b, k))} ${pt(b)}`;

/** Le chemin d'une impulsion : du centre d'un neurone au centre de l'autre, par ses branches et le fil. */
function trajet(depart: Neurone, arrivee: Neurone, { de, vers, c1, c2 }: Fil) {
  const [d1, k1, fins1] = depart.branches[de[0]];
  const [d2, k2] = fins1[de[1]];
  const [a1, k3, fins2] = arrivee.branches[vers[0]];
  const [a2, k4] = fins2[vers[1]];
  // À l'arrivée, on remonte les branches : la même courbe, prise à l'envers.
  return `M${pt(depart.centre)}${arc(depart.centre, d1, k1)}${arc(d1, d2, k2)}C${pt(c1)} ${pt(c2)} ${pt(a2)}Q${pt(courber(a1, a2, k4))} ${pt(a1)}Q${pt(courber(arrivee.centre, a1, k3))} ${pt(arrivee.centre)}`;
}

/** Un fil seul, entre deux fins de branches. */
function fil(depart: Neurone, arrivee: Neurone, { de, vers, c1, c2 }: Fil) {
  return `M${pt(depart.branches[de[0]][2][de[1]][0])}C${pt(c1)} ${pt(c2)} ${pt(arrivee.branches[vers[0]][2][vers[1]][0])}`;
}

/* ---------- Le dessin ---------- */

function Reseau({ nom, reseau }: { nom: string; reseau: Donnees }) {
  const { largeur, hauteur, soma, a, b, aller, retour } = reseau;
  const halo = `neurone-halo-${nom}`;

  return (
    <svg className={`sy-neurones sy-neurones-${nom}`} viewBox={`0 0 ${largeur} ${hauteur}`} preserveAspectRatio="xMidYMid slice" fill="none">
      <defs>
        <radialGradient id={halo}>
          <stop offset=".3" stopColor="#7ea2e6" stopOpacity=".6" />
          <stop offset="1" stopColor="#7ea2e6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path className="sy-neurone-fil" d={fil(a, b, aller) + fil(b, a, retour)} />
      <Impulsion className="sy-impulsion" d={trajet(a, b, aller)} />
      <Impulsion className="sy-impulsion est-retour" d={trajet(b, a, retour)} />
      <Cellule neurone={a} soma={soma} halo={halo} className="sy-neurone" />
      <Cellule neurone={b} soma={soma} halo={halo} className="sy-neurone est-second" />
    </svg>
  );
}

/** L'impulsion : un trait de lumière et son halo. */
function Impulsion({ className, d }: { className: string; d: string }) {
  return (
    <g className={className}>
      <path d={d} pathLength={1} className="est-halo" />
      <path d={d} pathLength={1} />
    </g>
  );
}

/** Un neurone : ses branches, un point à chaque fourche et à chaque bout, son noyau. */
function Cellule({ neurone: { centre, branches }, soma, halo, className }: { neurone: Neurone; soma: number; halo: string; className: string }) {
  const [x, y] = centre;
  const fins = branches.flatMap(([de, , suites]) => suites.map(([vers, k]) => ({ de, vers, k })));

  return (
    <g className={className}>
      <path className="sy-neurone-branche" d={branches.map(([vers, k]) => `M${pt(centre)}${arc(centre, vers, k)}`).join("")} />
      <path className="sy-neurone-fin" d={fins.map(({ de, vers, k }) => `M${pt(de)}${arc(de, vers, k)}`).join("")} />
      {branches.map(([[bx, by]]) => (
        <circle key={`${bx} ${by}`} className="sy-neurone-noeud" cx={bx} cy={by} r={soma * 0.19} />
      ))}
      {fins.map(({ vers: [fx, fy] }) => (
        <circle key={`${fx} ${fy}`} className="sy-neurone-bout" cx={fx} cy={fy} r={soma * 0.12} />
      ))}
      <circle className="sy-neurone-halo" cx={x} cy={y} r={soma * 2.9} fill={`url(#${halo})`} />
      <circle className="sy-neurone-corps" cx={x} cy={y} r={soma} />
      <circle className="sy-neurone-coeur" cx={x} cy={y} r={soma * 0.3} />
    </g>
  );
}
