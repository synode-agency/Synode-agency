/**
 * LA LIMITE D'ENVOI DU FORMULAIRE, COMMUNE À TOUS LES SERVEURS (27/12/2026).
 *
 * La route `/api/contact` compte déjà les envois, mais chaque instance du
 * serveur tient son propre compte : une rafale en réveille plusieurs, et
 * passe. Netlify compte ici pour toutes, avant même d'appeler la route : cinq
 * envois par adresse IP en trois minutes, puis une erreur 429, que le
 * formulaire sait lire. Personne n'écrit cinq demandes en trois minutes, et
 * un robot ne vide plus le quota d'e-mails de Brevo.
 *
 * La fonction est vide exprès : ne rien renvoyer laisse la demande continuer
 * vers le site. POST seulement : la page Contact lit aussi cette adresse
 * (GET) pour savoir si le formulaire est prêt.
 *
 * Sans effet en local, où Netlify n'est pas là. L'offre gratuite permet deux
 * règles de ce genre par projet :
 * https://docs.netlify.com/manage/security/secure-access-to-sites/rate-limiting/
 */
export default function limiteContact() {}

export const config = {
  path: "/api/contact",
  method: "POST",
  onError: "bypass",
  rateLimit: { windowLimit: 5, windowSize: 180, aggregateBy: ["ip", "domain"] },
};
