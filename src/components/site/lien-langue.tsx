"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { translateHash, type Locale } from "@/lib/routes";

/**
 * LE LIEN VERS LA MÊME PAGE DANS L'AUTRE LANGUE : un lien ordinaire, qui
 * marche sans JavaScript. Au clic, il garde la section où l'on se trouve :
 * `/contact#reserver` mène à `/en/contact#book`. Un clic avec une touche
 * (nouvel onglet) garde le lien nu.
 *
 * Sans préchargement : les deux langues ont chacune leur layout racine,
 * changer de langue recharge la page entière.
 */
export function LienLangue({ href, langue, nom }: { href: string; langue: Locale; nom: string }) {
  const router = useRouter();

  function garderLaSection(event: MouseEvent) {
    const { hash } = window.location;
    if (!hash || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    router.push(`${href}${translateHash(hash, langue)}`);
  }

  return (
    <Link className="sy-lien-discret" href={href} hrefLang={langue} lang={langue} aria-label={nom} prefetch={false} onClick={garderLaSection}>
      {langue.toUpperCase()}
    </Link>
  );
}
