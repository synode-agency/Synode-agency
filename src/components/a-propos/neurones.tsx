/**
 * LE FOND DU HÉROS D'« À PROPOS » : « Des neurones connectés ». Deux petits
 * groupes de points reliés, en haut à droite et en bas à gauche du titre : un
 * noyau, quelques points autour, des liens courbes. De temps en temps, une
 * lueur passe de l'un à l'autre. Un décor discret, petit et transparent
 * (27/12/2026), caché aux lecteurs d'écran.
 */
export function NeuronesDuHeros() {
  return (
    <div className="sy-heros-fond" aria-hidden="true">
      <div className="sy-heros-points" />
      <Groupe cote="haut" neurone={HAUT} />
      <Groupe cote="bas" neurone={BAS} />
    </div>
  );
}

type Point = readonly [x: number, y: number];
/** Le noyau est le premier point. `liens` : d'un point à l'autre, et leur courbure. `lueur` : les points par où elle passe. */
type Neurone = { points: readonly Point[]; liens: readonly (readonly [de: number, vers: number, courbure: number])[]; lueur: readonly number[] };

const HAUT: Neurone = {
  points: [[154, 76], [70, 30], [8, 64], [104, 140], [212, 8], [256, 110]],
  liens: [[0, 1, 0.1], [1, 2, -0.14], [0, 3, -0.12], [0, 4, 0.12], [0, 5, -0.1]],
  lueur: [2, 1, 0, 5],
};

const BAS: Neurone = {
  points: [[112, 66], [194, 112], [256, 76], [50, 12], [8, 126]],
  liens: [[0, 1, -0.1], [1, 2, 0.14], [0, 3, 0.12], [0, 4, 0.12]],
  lueur: [2, 1, 0, 3],
};

const n = (x: number) => Math.round(x * 10) / 10;

/** La suite d'un tracé, d'un point à l'autre : courbée à côté de son milieu, et la même dans les deux sens. */
function vers({ points, liens }: Neurone, a: number, b: number) {
  const [de, , courbure] = liens.find(([x, y]) => (x === a && y === b) || (x === b && y === a))!;
  const k = de === a ? courbure : -courbure;
  const [[ax, ay], [bx, by]] = [points[a], points[b]];
  return `Q${n((ax + bx) / 2 - (by - ay) * k)} ${n((ay + by) / 2 + (bx - ax) * k)} ${bx} ${by}`;
}

function Groupe({ cote, neurone }: { cote: "haut" | "bas"; neurone: Neurone }) {
  const { points, liens, lueur } = neurone;
  const [[x, y], ...autour] = points;
  const depart = (i: number) => `M${points[i].join(" ")}`;

  return (
    <svg className={`sy-neurone sy-neurone-${cote}`} viewBox="0 0 264 148" fill="none">
      <path className="sy-neurone-lien" d={liens.map(([a, b]) => depart(a) + vers(neurone, a, b)).join("")} />
      <path className="sy-neurone-lueur" d={depart(lueur[0]) + lueur.slice(1).map((b, i) => vers(neurone, lueur[i], b)).join("")} pathLength={1} />
      {autour.map(([cx, cy], i) => (
        <circle key={cx} className="sy-neurone-point" cx={cx} cy={cy} r={i % 2 ? 2.8 : 3.6} />
      ))}
      <circle className="sy-neurone-noyau" cx={x} cy={y} r={8.5} />
      <circle className="sy-neurone-coeur" cx={x} cy={y} r={2.8} />
    </svg>
  );
}
