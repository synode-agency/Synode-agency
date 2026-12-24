"use client";

import { useRef, type FocusEvent, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";

/**
 * LE MENU DU TÉLÉPHONE : le bouton ☰ de l'en-tête, et sous la barre un
 * panneau plein écran avec tous ses liens.
 *
 * C'est un `<details>` : il s'ouvre et se referme sans JavaScript, et les
 * lecteurs d'écran l'annoncent « ouvert » ou « fermé ». Ce composant ajoute
 * seulement ce que le navigateur ne fait pas : se refermer après un clic sur
 * un lien, avec Échap, ou quand le clavier en sort.
 */
export function MenuTelephone({ nom, children }: { nom: string; children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);

  function fermer() {
    if (menu.current) menu.current.open = false;
  }

  function auClic(event: MouseEvent) {
    if ((event.target as Element).closest("a")) fermer();
  }

  function auClavier(event: KeyboardEvent) {
    if (event.key !== "Escape" || !menu.current?.open) return;
    fermer();
    menu.current.querySelector("summary")?.focus();
  }

  function auDepart(event: FocusEvent) {
    if (event.relatedTarget && !menu.current?.contains(event.relatedTarget as Node)) fermer();
  }

  return (
    <details ref={menu} className="sy-menu" onKeyDown={auClavier} onBlur={auDepart}>
      <summary className="sy-menu-bouton" aria-label={nom}>
        <span className="sy-menu-traits" aria-hidden="true" />
      </summary>
      <div className="sy-menu-panneau" onClick={auClic}>
        {children}
      </div>
    </details>
  );
}
