/** LA PASTILLE À FLÈCHE : elle dit qu'une image ou une carte s'ouvre, sans attendre le survol. */
export function FlecheRonde() {
  return (
    <span className="sy-fleche-ronde" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}
