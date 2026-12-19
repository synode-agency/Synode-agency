/**
 * LA PAGE CONTACT DE LA REFONTE V2 (19/12/2026, maquette v6.12b) : le
 * héros, l'agenda dans sa carte blanche, « Vous préférez écrire ? » et le
 * formulaire, « Et ensuite ? » en quatre étapes, puis la FAQ (venue de
 * l'accueil). Dans les textes : `*mot*` en couleur, `\n` à la ligne (voir
 * `riche`).
 *
 * LE VOCABULAIRE DU RENDEZ-VOUS (05/12/2026, accord d'Antonino) : ni
 * « créneaux libres » ni « disponibilités » à l'écran : l'agenda fixe un
 * appel, sur rendez-vous.
 */
const N = "\u00a0";

export const contact = {
  metaTitle: "Contact · Réserver un appel gratuit de 30 min · Synode Agency",
  metaDescription:
    "30 minutes en visio pour comprendre votre besoin et voir si nous pouvons vous aider. Gratuit et sans engagement.",

  heros: {
    etiquette: "Contact",
    titre: "Parlons de *votre projet*.",
    texte: "30 minutes en visio pour comprendre votre besoin et voir si nous pouvons vous aider. Gratuit et sans engagement.",
    faits: ["30 minutes en visio", "Gratuit, sans engagement", "En français ou en anglais"],
  },

  /* L'AGENDA : rien n'est demandé à Cal.com avant le clic sur « Afficher
     l'agenda » (règle du 29/11/2026). Avant, le mois s'affiche sans jour de
     rendez-vous ; après, les jours et les heures viennent de Cal.com, et
     « Confirmer » charge son formulaire pour l'heure choisie. */
  agenda: {
    origine: "Synode Agency",
    titre: "Appel découverte",
    duree: "30 min",
    visio: "Google Meet",
    langues: "Français ou anglais",
    moisPrecedent: "Mois précédent",
    moisSuivant: "Mois suivant",
    /** Écrits ici, pas calculés : le même texte au serveur et dans le navigateur. */
    semaine: ["lun.", "mar.", "mer.", "jeu.", "ven.", "sam.", "dim."],
    heures: "Heures de rendez-vous",
    fermeTitre: "Choisissez votre rendez-vous",
    fermeTexte: "Affichez l’agenda pour voir les jours et les heures de rendez-vous.",
    afficher: "Afficher l’agenda",
    chargementCreneaux: "Recherche des heures de rendez-vous…",
    aucunJour: "Aucun rendez-vous possible ce mois-ci",
    voirMoisSuivant: "Voir le mois suivant",
    fuseau: "Fuseau horaire",
    /** « jeudi 17 décembre à 14 h 00 ». */
    a: "à",
    votreRdv: "Votre rendez-vous",
    aucunChoix: "choisissez un jour, puis une heure",
    confirmer: "Confirmer",
    changer: "Choisir une autre heure",
    chargement: "Chargement de l’agenda…",
    chargementFormulaire: "Chargement du formulaire…",
    note: "L’agenda et la réservation sont gérés par Cal.com, chargé seulement à votre demande. Son formulaire peut alors utiliser ses propres cookies.",
    noteLien: "En savoir plus",
    direct: "Ouvrir sur Cal.com",
  },

  ecrire: {
    titre: `Vous préférez *écrire*${N}?`,
    texte: "Racontez-nous votre projet avec vos mots. On vous répond par e-mail, en français ou en anglais.",
    origine: "Synode Agency",
    lieu: "Bruxelles, sur rendez-vous",
  },

  form: {
    fields: {
      name: { label: "Votre nom", placeholder: "Prénom et nom" },
      email: { label: "Votre e-mail", placeholder: "vous@entreprise.be" },
      company: { label: "Entreprise", optional: "(facultatif)", placeholder: "Le nom de votre entreprise" },
      /* Facultatif, un seul choix, aucun choisi d'avance : le sujet part
         dans la notification et la note Brevo. */
      topic: {
        label: "Votre projet concerne",
        options: ["Un logiciel", "De l’IA", "Relier nos outils", "Un site ou une app", "Je ne sais pas encore"],
      },
      need: {
        label: "Votre message",
        placeholder: "Par exemple : nos devis sont faits sur Excel, puis recopiés dans notre outil de facturation…",
        hint: "Un exemple concret vaut mieux qu’une description générale.",
      },
    },
    submit: "Envoyer mon message",
    sending: "Envoi en cours…",
    privacyNote: "Vos informations servent uniquement à traiter votre demande et sont conservées 12 mois après le dernier échange. Responsables : Antonino Lo Bianco et Killian Schoebben (Synode). Pas de newsletter, pas de revente.",
    privacyLink: "Comment nous traitons vos données",
    errors: {
      name: "Indiquez votre nom.",
      email: "Indiquez une adresse e-mail.",
      emailInvalid: "Cette adresse e-mail semble incorrecte.",
      need: "Décrivez votre besoin en quelques mots (10 caractères minimum).",
      tooLong: "Ce champ est trop long.",
      rateLimited: "Vous venez d’envoyer une demande. Patientez un instant avant de recommencer.",
      server: "Nous n’avons pas pu enregistrer votre demande. Votre texte est conservé : réessayez dans un instant.",
      notConfigured:
        "L’envoi de messages n’est pas encore activé sur cette version du site. Votre texte est conservé ci-dessous ; écrivez-nous directement à contact@synode-agency.com en attendant.",
    },
  },

  ensuite: {
    etiquette: `Et ensuite${N}?`,
    titre: `Pas de discours commercial${N}:\nune vraie conversation sur *votre projet*.`,
    etapes: [
      {
        titre: "On écoute votre projet.",
        texte: "Votre activité, vos outils, ce qui vous fait perdre du temps et ce que vous aimeriez construire.",
      },
      {
        titre: "On vous répond franchement.",
        texte: "Si nous pouvons vous aider, on vous explique comment. Sinon, on vous le dit tout aussi clairement.",
      },
      {
        titre: "On vous propose un cadrage.",
        texte: "Gratuit, il vous dit par écrit ce qu’on propose, comment, pourquoi, le délai et le prix, calcul à l’appui.",
        tag: "Gratuit",
      },
      {
        titre: "Vous décidez.",
        texte: "Si vous avancez, on vous envoie le devis. Rien ne démarre avant votre signature.",
      },
    ],
  },

  /* La FAQ de l'accueil, venue ici avec la refonte V2 (mots de la
     maquette, sans la question sur la Smart). */
  faq: {
    titre: "Questions *fréquentes*.",
    texte: `Une autre question${N}? Posez-la pendant l’appel, ou écrivez-nous.`,
    rdv: "Prendre rendez-vous",
    items: [
      {
        q: `Faut-il changer nos logiciels${N}?`,
        a: "Non. On part de vos outils actuels et on les connecte. On ne remplace que ce qui bloque vraiment.",
      },
      {
        q: `Combien coûte un projet${N}?`,
        a: "Le premier appel et le cadrage sont gratuits. Le cadrage vous dit ce qu’on propose, comment, pourquoi et pour quel prix, avec le détail du calcul. Le devis fixe ensuite le prix du projet et celui de sa maintenance, par abonnement. Les abonnements des fournisseurs (hébergement, IA) sont annoncés à part.",
      },
      {
        q: `Combien de temps faut-il${N}?`,
        a: "La durée dépend du périmètre, du nombre d’outils à relier, de la disponibilité des données et des tests nécessaires. Le calendrier est fixé par écrit avant le démarrage.",
      },
      {
        q: `Proposez-vous des solutions sans IA${N}?`,
        a: "Oui. On ajoute de l’IA uniquement quand elle apporte quelque chose.",
      },
    ],
  },
} as const;
