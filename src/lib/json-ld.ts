/**
 * Des données structurées (JSON-LD) prêtes à écrire dans une page.
 *
 * `<` y est échappé, comme le conseille Next : un texte du site qui
 * contiendrait « </script> » ne peut pas refermer la balise et devenir du
 * code dans la page.
 */
export const jsonLd = (donnees: object) => ({ __html: JSON.stringify(donnees).replace(/</g, "\\u003c") });
