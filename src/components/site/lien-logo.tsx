"use client";

import Link from "next/link";
import type { ReactNode } from "react";

/**
 * LE LOGO DE LA BARRE : un lien vers l'accueil, qui marche sans JavaScript.
 *
 * Depuis une autre page, Next y mène et l'accueil s'ouvre tout en haut. Sur
 * l'accueil lui-même, un lien vers la page affichée ne fait rien : Next
 * garde la position. Le logo remonte donc lui-même tout en haut (en douceur,
 * sauf si le mouvement est réduit : c'est la feuille de style qui le règle),
 * et retire de l'adresse l'ancre où l'on était.
 *
 * `onNavigate` ne vaut que pour une navigation dans l'onglet : un clic avec
 * une touche (nouvel onglet) garde le lien nu.
 */
export function LienLogo({ href, nom, children }: { href: string; nom: string; children: ReactNode }) {
  function remonter(event: { preventDefault: () => void }) {
    const { pathname, search, hash } = window.location;
    if ((pathname.replace(/\/+$/, "") || "/") !== href) return;
    event.preventDefault();
    if (hash) window.history.replaceState(null, "", href + search);
    window.scrollTo({ top: 0 });
  }

  return (
    <Link className="sy-logo" href={href} aria-label={nom} onNavigate={remonter}>
      {children}
    </Link>
  );
}
