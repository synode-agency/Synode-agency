/**
 * LA PAGE MERCI, affichée après l'envoi du formulaire (`/merci`, hors
 * index) : le message, puis les trois étapes qui suivent. `{telephone}`
 * devient le numéro de Synode, en lien `tel:`.
 *
 * Aucun délai de réponse n'est promis tant qu'il n'est pas tenable.
 * L'accusé de réception part de notre boîte après l'enregistrement
 * (`sendAcknowledgement`).
 */
export const thanks = {
  metaTitle: "Message bien reçu",
  titre: "Votre message a *bien été reçu.*",
  texte: "Nous l’avons enregistré. Voici ce qui se passe maintenant.",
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
