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

/** LA COCHE RONDE, bleue, devant les points d'une liste. */
export function Coche() {
  return (
    <svg className="sy-coche-icone" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="11" fill="#3a64ae" />
      <path d="M7 12.5l3 3 7-7" stroke="#fff" strokeWidth="2" fill="none" />
    </svg>
  );
}
