import Image from "next/image";
import type { ReactNode } from "react";

/** Une tâche qui descend le long du fil : `rang` règle son tour. */
function Tache({ rang, children }: { rang: 1 | 2 | 3; children: ReactNode }) {
  return (
    <span className={`sy-fil-tache sy-fil-${rang}`}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
        {children}
      </svg>
    </span>
  );
}

/**
 * LE FIL DU HÉROS : un trait descend du haut de l'écran jusqu'au symbole de
 * Synode. Un e-mail, un document, puis un agenda le suivent, plongent dans
 * le cœur, et une coche apparaît. Un cycle dure 9 secondes, tout en CSS.
 */
export function FilDuHeros() {
  return (
    <div className="sy-fil" aria-hidden="true">
      <span className="sy-fil-ligne" />
      <Tache rang={1}>
        <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
        <path d="M3.8 7.5l8.2 6 8.2-6" />
      </Tache>
      <Tache rang={2}>
        <path d="M6 3.5h8.5L18.5 7.5V20.5H6z" />
        <path d="M9 11h6.5M9 14h6.5M9 17h4" />
      </Tache>
      <Tache rang={3}>
        <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
        <path d="M3.5 10h17M8 3v4M16 3v4" />
      </Tache>
      <span className="sy-fil-anneau" />
      <span className="sy-fil-noyau">
        <Image className="sy-symbole" src="/logo/symbole-blanc.png" alt="" width={290} height={217} sizes="28px" loading="eager" />
      </span>
      <span className="sy-fil-coche">
        <svg viewBox="0 0 12 12" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 6.2l2.1 2.1L9 4.2" />
        </svg>
      </span>
    </div>
  );
}
