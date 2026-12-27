import type { CSSProperties, ReactNode } from "react";

/**
 * LE FOND DU HÉROS DE « RÉALISATIONS » : les plans de nos outils, une
 * application et un site avec son téléphone, qui se dessinent au trait de
 * chaque côté du titre (« Des outils qui servent, construits pour… »).
 * Décor seulement : caché aux lecteurs d'écran, sans texte à lire.
 *
 * Chaque tracé a une longueur de 1 (`pathLength`) : la feuille de style les
 * dessine tous de la même façon, l'un après l'autre (`--i`).
 */
export function PlansDuHeros() {
  return (
    <div className="sy-heros-fond" aria-hidden="true">
      <div className="sy-heros-points" />
      <div className="sy-plan sy-plan-site">
        <SiteEtTelephone />
      </div>
      <div className="sy-plan sy-plan-application">
        <Application />
      </div>
    </div>
  );
}

/** Une application : son menu, trois chiffres, une courbe et une liste. */
function Application() {
  return (
    <Dessin largeur={560} hauteur={404}>
      <Cadre x={20} y={16} l={520} h={336} r={16} fond i={0} />
      <Trait d="M20 54H540" i={1} />
      <Trait d="M136 54V352" i={2} />
      <Trait d="M40 35h.1M56 35h.1M72 35h.1" i={2} points />
      <Cadre x={200} y={26} l={170} h={18} r={9} i={3} />
      <Cadre x={34} y={72} l={88} h={24} r={7} i={3} clair />
      <Trait d="M46 84h48M46 118h60M46 146h42M46 174h56M46 202h36M46 230h50" i={4} doux />
      {[156, 284, 412].map((x, k) => (
        <g key={x}>
          <Cadre x={x} y={72} l={110} h={62} r={10} i={4 + k} />
          <Trait d={`M${x + 14} 94h34M${x + 14} 114h${[58, 44, 66][k]}`} i={6 + k} doux />
        </g>
      ))}
      <Cadre x={156} y={152} l={238} h={182} r={10} i={7} />
      <Trait d="M172 212H378M172 252H378M172 292H378" i={8} doux />
      <Trait d="M172 306C196 300 206 262 230 268S266 232 290 240S326 196 378 178" i={10} clair />
      <Trait d="M378 178h.1" i={14} points clair />
      <Cadre x={412} y={152} l={110} h={182} r={10} i={8} />
      <Trait d="M430 176h.1M430 206h.1M430 236h.1M430 266h.1M430 296h.1" i={10} points />
      <Trait d="M446 176h52M446 206h38M446 236h58M446 266h44M446 296h50" i={10} doux />
      <Cote d="M20 382H540M20 376v12M540 376v12" i={12} />
    </Dessin>
  );
}

/** Un site web, et la même chose sur un téléphone, devant. */
function SiteEtTelephone() {
  return (
    <Dessin largeur={560} hauteur={440}>
      <Cadre x={16} y={20} l={450} h={318} r={16} fond i={0} />
      <Trait d="M16 58H466" i={1} />
      <Trait d="M36 39h.1M52 39h.1M68 39h.1" i={2} points />
      <Trait d="M286 39h28M330 39h28M374 39h28" i={3} doux />
      <Cadre x={416} y={30} l={36} h={18} r={9} i={3} clair />
      <Trait d="M126 104H316M156 130H286" i={4} epais />
      <Trait d="M146 156H296" i={5} doux />
      <Cadre x={176} y={176} l={90} h={26} r={13} i={6} clair />
      {[36, 146, 256].map((x, k) => (
        <g key={x}>
          <Cadre x={x} y={228} l={96} h={86} r={10} i={6 + k} />
          <Trait d={`M${x + 12} 292l20-22 16 15 12-11 22 18`} i={8 + k} doux />
        </g>
      ))}
      <Cadre x={372} y={92} l={164} h={330} r={28} fond opaque i={5} />
      <Cadre x={430} y={106} l={48} h={12} r={6} i={7} />
      <Trait d="M396 148H470M396 168H446" i={8} epais />
      <Cadre x={392} y={190} l={124} h={74} r={12} i={9} />
      <Trait d="M406 246l24-26 18 17 14-12 40 21" i={10} doux />
      <Trait d="M396 286H512M396 304H490M396 322H502" i={10} doux />
      <Cadre x={392} y={348} l={124} h={32} r={16} i={11} clair />
      <Trait d="M432 404H476" i={12} epais />
      <Cote d="M16 366H344M16 360v12M344 360v12" i={12} />
    </Dessin>
  );
}

/* ---------- Les pièces d'un dessin ---------- */

const rang = (i: number) => ({ "--i": i }) as CSSProperties;

function Dessin({ largeur, hauteur, children }: { largeur: number; hauteur: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${largeur} ${hauteur}`} width={largeur} height={hauteur} fill="none" strokeLinejoin="round">
      {children}
    </svg>
  );
}

function Cadre({ x, y, l, h, r, i, fond, opaque, clair }: { x: number; y: number; l: number; h: number; r: number; i: number; fond?: boolean; opaque?: boolean; clair?: boolean }) {
  const boite = { x, y, width: l, height: h, rx: r };
  return (
    <>
      {fond && <rect {...boite} className={opaque ? "sy-plan-fond est-opaque" : "sy-plan-fond"} />}
      <rect {...boite} className={clair ? "sy-plan-trait est-clair" : "sy-plan-trait"} pathLength={1} style={rang(i)} />
    </>
  );
}

function Trait({ d, i, doux, epais, clair, points }: { d: string; i: number; doux?: boolean; epais?: boolean; clair?: boolean; points?: boolean }) {
  const allure = [doux && "est-doux", epais && "est-epais", clair && "est-clair", points && "est-point"].filter(Boolean).join(" ");
  return <path d={d} className={`sy-plan-trait ${allure}`} pathLength={points ? undefined : 1} style={rang(i)} />;
}

/** Une cote de plan : la largeur de l'écran, comme sur un dessin d'architecte. */
function Cote({ d, i }: { d: string; i: number }) {
  return <path d={d} className="sy-plan-trait est-cote" pathLength={1} style={rang(i)} />;
}
