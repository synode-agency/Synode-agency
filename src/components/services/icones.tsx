import type { ReactNode } from "react";

/**
 * LES PICTOGRAMMES DES PAGES DE SERVICE (refonte V2, maquette v6.12b) :
 * un trait de 1,6, aux bouts arrondis, sur une grille de 24. Le contenu
 * les appelle par leur nom (`icone`).
 */
const TRACES: Record<string, ReactNode> = {
  /* Développement logiciel : les offres. */
  fenetre: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M3 9h18" />
      <path d="M7 13h10M7 16.5h6" />
    </>
  ),
  couches: (
    <>
      <path d="M12 3l9 5-9 5-9-5z" />
      <path d="M3 12.5l9 5 9-5" />
      <path d="M3 16.5l9 5 9-5" />
    </>
  ),
  grille: (
    <>
      <rect x="3" y="3" width="7.5" height="7.5" rx="1.8" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.8" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.8" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.8" />
    </>
  ),
  portail: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <circle cx="12" cy="10" r="3" />
      <path d="M7 18c1-2.4 2.8-3.6 5-3.6s4 1.2 5 3.6" />
    </>
  ),
  ecran: (
    <>
      <rect x="3" y="4" width="18" height="12.5" rx="2" />
      <path d="M8.5 20.5h7M12 16.5v4" />
    </>
  ),
  drapeau: (
    <>
      <path d="M5 21V4" />
      <path d="M5 4h11.5l-2.2 4 2.2 4H5" />
    </>
  ),
  reprise: (
    <>
      <path d="M20 11a8 8 0 0 0-14.3-4.9" />
      <path d="M5 3v4h4" />
      <path d="M4 13a8 8 0 0 0 14.3 4.9" />
      <path d="M19 21v-4h-4" />
    </>
  ),
  /* Développement logiciel : ce qui est compris. */
  cle: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="M11 12l9-9M16.5 6.5l2.5 2.5M14 9l2 2" />
    </>
  ),
  base: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
      <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
    </>
  ),
  historique: (
    <>
      <path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1" />
      <path d="M3 4v4.5h4.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  cadenas: (
    <>
      <rect x="4.5" y="10.5" width="15" height="10.5" rx="2.2" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
      <path d="M12 15v2" />
    </>
  ),
  bouclier: (
    <>
      <path d="M12 3l7.5 3v5.5c0 4.4-3.1 8.2-7.5 9.5-4.4-1.3-7.5-5.1-7.5-9.5V6z" />
      <path d="M8.8 12.2l2.2 2.2 4.2-4.4" />
    </>
  ),
  code: <path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5M13.5 5l-3 14" />,

  /* IA & automatisation : les offres. */
  etincelles: (
    <>
      <path d="M11 3.5l1.9 5.6 5.6 1.9-5.6 1.9L11 18.5l-1.9-5.6-5.6-1.9 5.6-1.9z" />
      <path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
    </>
  ),
  flux: (
    <>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <rect x="15.5" y="3.5" width="5" height="5" rx="1.2" />
      <path d="M8.5 6h7M18 8.5v7M6 8.5v6.5a3 3 0 0 0 3 3h6.5" />
    </>
  ),
  /* Un trait de 2, comme la maquette. */
  barres: (
    <g strokeWidth="2">
      <path d="M4 20.5h16" />
      <path d="M7 17V11M12 17V6M17 17v-4" />
    </g>
  ),
  formation: (
    <>
      <path d="M2.5 9L12 4.5 21.5 9 12 13.5z" />
      <path d="M6.5 11v4.8c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3V11" />
      <path d="M21.5 9v5.5" />
    </>
  ),

  /* Intégration & systèmes connectés : les offres. */
  equipe: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 19.5c.8-3.2 3.2-5.2 6-5.2s5.2 2 6 5.2" />
      <circle cx="17.5" cy="9" r="2.4" />
      <path d="M16.8 14.2c2.3.2 3.9 1.9 4.5 4.6" />
    </>
  ),
  recu: (
    <>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
      <path d="M9 8h6M9 11.5h6M9 15h3" />
    </>
  ),
  carte: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.2" />
      <path d="M3 10h18M7 14.5h3.5" />
    </>
  ),
  agenda: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2.2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  prise: (
    <>
      <path d="M9 3v5M15 3v5" />
      <path d="M7 8h10v3a5 5 0 0 1-10 0z" />
      <path d="M12 16v5" />
    </>
  ),

  /* Sites web & applications mobiles : les offres. */
  vitrine: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M3 9h18" />
      <path d="M7 13h7M7 16.5h4" />
    </>
  ),
  sac: (
    <>
      <path d="M5 8h14l-1.2 12.5H6.2z" />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
    </>
  ),
  reservation: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2.2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
      <path d="M9 15.2l2 2 4-4" />
    </>
  ),
  profil: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <circle cx="12" cy="10" r="3" />
      <path d="M7 18c1-2.4 2.8-3.6 5-3.6s4 1.2 5 3.6" />
    </>
  ),
  mobile: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.6" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  terrain: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2.2" />
      <rect x="9" y="2.5" width="6" height="3.5" rx="1" />
      <path d="M9 13.2l2 2 4-4" />
    </>
  ),
  /* Un trait de 2, comme la maquette. */
  coche: (
    <g strokeWidth="2">
      <path d="M20 6.5L9.5 17 4 11.5" />
    </g>
  ),
};

/** Un pictogramme dans sa pastille (`.of-i`). */
export function Icone({ nom }: { nom: string }) {
  return (
    <span className="of-i">
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {TRACES[nom]}
      </svg>
    </span>
  );
}
