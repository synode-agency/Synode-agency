/**
 * LES COORDONNÉES DE SYNODE, À UN SEUL ENDROIT (30/11/2026).
 *
 * Le numéro de téléphone d'Antonino, ajouté au site à sa demande : pied de
 * page, page Contact, mentions légales, données structurées. Les signatures
 * e-mail (accusé de réception, Gmail, Brevo) reprennent les mêmes valeurs.
 * Celui de Killian le suit dans le pied de page et sur la page Contact
 * (26/12/2026). Un changement de numéro se fait ICI, puis dans les signatures
 * de Gmail et de Brevo et dans les cartes de visite (`@/lib/cartes`), qui
 * n'en sont qu'une copie.
 */
export const EMAIL = "contact@synode-agency.com";
/** Le numéro tel qu'il s'affiche. */
export const TELEPHONE = "+32 487 30 18 90";
/** Le même, pour les liens `tel:` et les données structurées. */
export const TELEPHONE_LIEN = "+32487301890";
/** Les deux fondateurs, chacun à son numéro : pied de page et page Contact. */
export const TELEPHONES = [
  { prenom: "Antonino", numero: TELEPHONE, lien: `tel:${TELEPHONE_LIEN}` },
  { prenom: "Killian", numero: "+32 493 99 31 63", lien: "tel:+32493993163" },
] as const;
