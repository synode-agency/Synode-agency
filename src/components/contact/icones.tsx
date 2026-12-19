/* Les icônes de la page Contact (celles de la maquette v6.12b), 16 × 16,
   dans la couleur du texte. */

export function IconeDuree() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 4.8V8l2.2 1.4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function IconeVisio() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <rect x="1.5" y="4" width="9" height="8" rx="2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10.5 7.2 14.5 5v6l-4-2.2" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

export function IconeLangues() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M1.8 8h12.4M8 1.8c1.8 1.8 2.6 3.9 2.6 6.2S9.8 12.4 8 14.2C6.2 12.4 5.4 10.3 5.4 8S6.2 3.6 8 1.8Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

const trait = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function IconeEmail() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" {...trait}>
      <rect x="2" y="3.5" width="12" height="9" rx="1.6" />
      <path d="M2.6 4.6 8 8.6l5.4-4" />
    </svg>
  );
}

export function IconeTelephone() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" {...trait}>
      <path d="M5.6 2.5H3.9a1.2 1.2 0 0 0-1.2 1.3c.5 5 4.5 9 9.5 9.5a1.2 1.2 0 0 0 1.3-1.2v-1.7l-2.6-1-1.3 1.3a7.6 7.6 0 0 1-3.6-3.6l1.3-1.3z" />
    </svg>
  );
}

export function IconeLieu() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" {...trait}>
      <path d="M8 14s4.5-4.2 4.5-7.6a4.5 4.5 0 0 0-9 0C3.5 9.8 8 14 8 14z" />
      <circle cx="8" cy="6.4" r="1.6" />
    </svg>
  );
}

export function ChevronGauche() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M10 3.5 5.5 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronDroite() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
