/**
 * LE TEXTE DES PAGES LÉGALES, EN FRANÇAIS ET EN ANGLAIS.
 *
 * Texte validé par Antonino le 23/11/2026, revu le 18/12/2026 en attendant
 * la SRL de Synode. Le 23/12/2026, la politique de confidentialité suit le
 * nouveau site : trois champs au formulaire, et la phrase du projet qui
 * accompagne une réservation. L'anglais est la traduction fidèle du
 * français : les noms propres, les adresses, les numéros et les articles du
 * RGPD ne sont pas traduits.
 *
 * Écriture des paragraphes (lue dans `components/legal/page-legale.tsx`) :
 *   **texte**            texte en gras
 *   {email}              l'adresse de contact du site, en lien mailto
 *   <<libellé|https://>> lien externe (ou mailto:, ou tel:)
 *   <<libellé|@privacy>> lien vers la page Confidentialité de la langue
 *   <<libellé|@notice>>  lien vers la page Mentions légales de la langue
 *   un retour à la ligne (\n) devient un saut de ligne dans le paragraphe
 *
 * ⚠ Les prestataires cités doivent TOUJOURS correspondre à ceux réellement
 * branchés : un changement d'hébergeur, de boîte e-mail ou d'agenda change
 * ce fichier.
 */

export type LegalBlock = string | { list: string[] };
export type LegalSection = { title: string; blocks: LegalBlock[] };
export type LegalTexts = {
  /** La date de dernière mise à jour, propre à chaque page. */
  updated: { notice: string; privacy: string };
  notice: LegalSection[];
  privacy: LegalSection[];
};
