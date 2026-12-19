/**
 * LA PAGE MERCI DE LA REFONTE V2 (19/12/2026, maquette v6.12b), affichée
 * après l'envoi du formulaire (`/merci`, hors index) : le message au
 * centre, puis les trois étapes qui suivent. `*mot*` en couleur ;
 * `{telephone}` devient le numéro de Synode, en lien `tel:` (audit du
 * 15/12 : en cas d'urgence, on donne le téléphone plutôt qu'un e-mail).
 *
 * Aucun délai de réponse n'est promis tant qu'il n'est pas tenable.
 * L'accusé de réception part par Brevo après l'enregistrement
 * (`sendAcknowledgement`).
 */
export const thanks = {
  metaTitle: "Message bien reçu",
  titre: "Votre *message* a bien été reçu.",
  texte: "Nous l’avons enregistré. Voici ce qui se passe maintenant.",
  accueil: "Revenir à l’accueil",
  etapes: [
    {
      titre: "Un accusé de réception",
      texte: "Un e-mail de confirmation part à l’adresse que vous avez indiquée.",
    },
    {
      titre: "Notre réponse",
      texte: "Nous lisons votre demande et nous vous recontactons dans les plus brefs délais.",
    },
    {
      titre: "Si c’est urgent",
      texte: "Appelez-nous au {telephone}. Vous pouvez aussi réserver directement un appel.",
    },
  ],
} as const;
