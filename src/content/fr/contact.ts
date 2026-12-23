/**
 * LA PAGE CONTACT : le héros et la carte du rendez-vous, puis « Écrire »
 * (les coordonnées et le formulaire) et « La suite » en trois étapes. Pas
 * de questions ni d'appel final : la page est elle-même l'appel.
 *
 * LE VOCABULAIRE DU RENDEZ-VOUS (05/12/2026, accord d'Antonino) : ni
 * « créneaux libres » ni « disponibilités » à l'écran : l'agenda fixe un
 * appel, sur rendez-vous.
 */
export const contact = {
  metaTitle: "Contact · Réserver un appel gratuit de 30 min · Synode Agency",
  metaDescription: "30 minutes en visio pour comprendre votre besoin et voir si nous pouvons vous aider. Gratuit et sans engagement.",

  heros: {
    titre: "Parlons de *votre projet.*",
    texte: "30 minutes en visio pour comprendre votre besoin et voir si nous pouvons vous aider. Gratuit et sans engagement.",
    promesses: [
      { titre: "30 minutes en visio", texte: "Sur rendez-vous." },
      { titre: "Gratuit, sans engagement", texte: "Vous ne nous devez rien." },
      { titre: "En français ou en anglais", texte: "Avec les deux fondateurs." },
    ],
  },

  /* LA CARTE DU RENDEZ-VOUS. Fermée : les deux photos, un texte et le
     bouton. Ouverte : le mois, les heures, puis le formulaire de Cal.com. */
  agenda: {
    fondateurs: ["Antonino Lo Bianco", "Killian Schoebben"],
    titre: "Choisissez votre rendez-vous",
    texte: "Un premier échange gratuit, sur rendez-vous. Un projet ne démarre qu’après un cadrage écrit et accepté.",
    votreProjet: "Votre projet\u00a0:",
    guillemets: ["«\u00a0", "\u00a0»"],
    bouton: "Prendre rendez-vous",
    enSavoirPlus: "En savoir plus",
    direct: "Ouvrir sur Cal.com",
    infos: ["30 min", "Google Meet", "Français ou anglais"],
    moisPrecedent: "Mois précédent",
    moisSuivant: "Mois suivant",
    semaine: ["lun.", "mar.", "mer.", "jeu.", "ven.", "sam.", "dim."],
    heures: "Heures de rendez-vous",
    chargementHeures: "Recherche des heures de rendez-vous…",
    aucunJour: "Aucun rendez-vous possible ce mois-ci",
    voirMoisSuivant: "Voir le mois suivant",
    fuseau: "Fuseau horaire\u00a0:",
    /** « jeudi 17 décembre à 14 h 00 ». */
    a: "à",
    votreRdv: "Votre rendez-vous\u00a0:",
    aucunChoix: "choisissez un jour, puis une heure",
    confirmer: "Confirmer",
    changer: "Choisir une autre heure",
    chargement: "Chargement de l’agenda…",
    chargementFormulaire: "Chargement du formulaire…",
    note: "L’agenda et la réservation sont gérés par Cal.com, chargé seulement à votre demande. Son formulaire peut alors utiliser ses propres cookies.",
  },

  ecrire: {
    nom: "Écrire",
    note: "Réponse par e-mail",
    titre: "Vous préférez *écrire*\u00a0?",
    texte: "Décrivez votre projet en quelques lignes\u00a0: on vous répond par e-mail. Un exemple concret vaut mieux qu’une description générale.",
  },

  /* Trois champs, au nom que l'API attend (`name`, `email`, `need`). */
  form: {
    champs: {
      name: { label: "Nom", exemple: "Votre nom" },
      email: { label: "E-mail", exemple: "vous@entreprise.be" },
      need: { label: "Votre message", exemple: "Par exemple : nos devis sont faits sur Excel, puis recopiés dans notre outil de facturation…" },
    },
    piege: "Laisser vide",
    note: "Réponse par e-mail, en français ou en anglais.",
    envoyer: "Envoyer mon message →",
    envoiEnCours: "Envoi en cours…",
    rgpd:
      "Vos informations servent uniquement à traiter votre demande et sont conservées 12 mois après le dernier échange. Responsables\u00a0: Antonino Lo Bianco et Killian Schoebben (Synode). Pas de newsletter, pas de revente.",
    rgpdLien: "Comment nous traitons vos\u00a0données",
    erreurs: {
      name: "Indiquez votre nom.",
      email: "Indiquez une adresse e-mail.",
      emailInvalide: "Cette adresse e-mail semble incorrecte.",
      need: "Décrivez votre besoin en quelques mots (10 caractères minimum).",
      tropDEnvois: "Vous venez d’envoyer une demande. Patientez un instant avant de recommencer.",
      serveur: "Nous n’avons pas pu enregistrer votre demande. Votre texte est conservé\u00a0: réessayez dans un instant.",
      nonConfigure:
        "L’envoi de messages n’est pas encore activé sur cette version du site. Votre texte est conservé ci-dessous\u00a0; écrivez-nous directement à contact@synode-agency.com en attendant.",
      sansJavascript: "Ce formulaire a besoin de JavaScript. Écrivez-nous à contact@synode-agency.com.",
    },
  },

  ensuite: {
    nom: "La suite",
    note: "3 étapes",
    titre: "Ce qui se passe _ensuite_.",
    texte: "Pas de discours commercial\u00a0: une vraie conversation sur votre projet.",
    etapes: [
      { titre: "On écoute votre projet.", texte: "Votre activité, vos outils, ce qui vous fait perdre du temps et ce que vous aimeriez construire." },
      { titre: "On vous répond franchement.", texte: "Si nous pouvons vous aider, on vous explique comment. Sinon, on vous le dit tout aussi clairement." },
      {
        titre: "On vous propose un cadrage.",
        texte: "Gratuit, il vous dit par écrit ce qu’on propose, comment, pourquoi, le délai et le prix, calcul à l’appui. Vous décidez ensuite, à votre rythme.",
      },
    ],
  },
} as const;
