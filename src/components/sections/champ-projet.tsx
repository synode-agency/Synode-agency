"use client";

import { useRouter } from "next/navigation";
import { useRef, type FormEvent } from "react";
import { LONGUEUR_PROJET, ecrireProjet } from "@/lib/projet";

/**
 * LE CHAMP DE L'APPEL FINAL. À l'envoi, la phrase est gardée dans le
 * navigateur (`@/lib/projet`), puis le visiteur arrive sur l'agenda de la
 * page Contact, qui la reprend.
 *
 * Le champ n'a pas d'attribut `name`, exprès : la phrase ne passe jamais
 * dans l'adresse. Sans JavaScript, le formulaire mène simplement à la page
 * Contact.
 */
export function ChampProjet({ adresse, champ, bouton }: { adresse: string; champ: string; bouton: string }) {
  const router = useRouter();
  const saisie = useRef<HTMLInputElement>(null);

  function envoyer(event: FormEvent) {
    event.preventDefault();
    ecrireProjet(saisie.current?.value ?? "");
    router.push(adresse);
  }

  return (
    <form className="sy-appel-ligne" action={adresse} onSubmit={envoyer}>
      <label className="sy-appel-label">
        <span className="sy-invisible">{champ}</span>
        <input ref={saisie} className="sy-appel-champ" type="text" placeholder={champ} maxLength={LONGUEUR_PROJET} autoComplete="off" />
      </label>
      <button className="sy-appel-bouton" type="submit">
        {bouton}
      </button>
    </form>
  );
}
