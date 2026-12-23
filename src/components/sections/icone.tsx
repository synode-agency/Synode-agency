/** UN PICTOGRAMME AU TRAIT, dessiné dans un carré de 24 : `trace` est son tracé, `taille` son côté en pixels. */
export function Icone({ trace, taille, epaisseur }: { trace: string; taille: number; epaisseur: number }) {
  return (
    <svg
      className="sy-icone"
      aria-hidden="true"
      width={taille}
      height={taille}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#0b1424"
      strokeWidth={epaisseur}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={trace} />
    </svg>
  );
}
