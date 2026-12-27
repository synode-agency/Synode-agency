/**
 * LA PHRASE DU PROJET (26/11/2026, demande d'Antonino : « relier la demande
 * à la réservation »).
 *
 * Le visiteur la tape dans l'appel final, en bas des pages (`AppelFinal`).
 * Elle est gardée dans son navigateur le temps de l'onglet
 * (`sessionStorage`, aucun cookie), puis l'agenda de la page Contact
 * (`AgendaContact`) la reprend : il l'affiche, et la transmet à Cal.com
 * quand son formulaire s'ouvre, dans « Notes supplémentaires » (identifiant
 * `notes`, une question de base de Cal.com). Rien ne passe par notre
 * serveur ni par l'adresse du site.
 */
export const CLE_PROJET = "synode-projet";
/** L'identifiant de la question de Cal.com qui reçoit la phrase : « Notes supplémentaires ». */
export const CHAMP_CAL_PROJET = "notes";
/** Une phrase, pas un roman. */
export const LONGUEUR_PROJET = 200;

/* Le stockage peut être refusé (navigation privée, réglages) : jamais
   d'erreur, la réservation marche simplement sans la phrase. */
export function ecrireProjet(texte: string) {
  try {
    const propre = texte.trim().slice(0, LONGUEUR_PROJET);
    if (propre) sessionStorage.setItem(CLE_PROJET, propre);
    else sessionStorage.removeItem(CLE_PROJET);
  } catch {
    /* Sans stockage, la phrase n'est pas reprise. */
  }
}

export function lireProjet(): string | null {
  try {
    return sessionStorage.getItem(CLE_PROJET);
  } catch {
    return null;
  }
}
