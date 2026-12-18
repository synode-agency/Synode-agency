import type { LegalTexts } from "../legal-shared";

/** Titres et descriptions des deux pages légales. */
export const legal = {
  noticeTitle: "Mentions légales",
  noticeDescription: "Mentions légales du site de Synode.",
  privacyTitle: "Politique de confidentialité",
  privacyDescription: "Quelles données personnelles Synode traite, pour quelles finalités, avec quels prestataires, pendant combien de temps, et comment exercer vos droits.",
  updated: "Dernière mise à jour",
  /* LES TITRES DES HEROS (29/11/2026, refonte des pages légales) : leurs
     lignes, le passage entre astérisques en couleur. */
  noticeLignes: ["Mentions *légales.*"],
  privacyLignes: ["Politique de", "*confidentialité.*"],
  sommaire: "Sommaire",
} as const;

/**
 * Le texte des pages légales en français, validé par Antonino le 23/11/2026.
 * Voir `../legal-shared.ts` pour les règles d'écriture.
 */
export const legalTexts: LegalTexts = {
  updated: "18 décembre 2026",

  /* --------------------------------------------------- Mentions légales */
  notice: [],

  /* --------------------------------------- Politique de confidentialité */
  privacy: [
    {
      title: "1. Qui est responsable de vos données ?",
      blocks: [
        "**Pour les données collectées par ce site** (formulaire de contact, réservation d’un échange, e-mails) **et pour notre prospection** : Killian Schoebben et Antonino Lo Bianco, qui exercent sous le nom commercial **Synode**, sont responsables conjoints du traitement.\nContact : {email}, rue des Alcyons 86, 1082 Bruxelles, Belgique. Vous pouvez exercer vos droits auprès de l’un ou l’autre.",
      ],
    },
    {
      title: "2. Données collectées",
      blocks: [
        {
          list: [
            "**Formulaire de contact** : nom, e-mail et message (obligatoires). S’y ajoutent la date de la demande et la langue de la page.",
            "**Réservation d’un échange (Cal.com)** : au minimum nom, e-mail, date et heure du rendez-vous, et la phrase qui décrit votre projet, si vous l’avez écrite sur le site.",
            "**E-mails** que vous échangez avec nous.",
            "**Données techniques** : notre hébergeur Netlify traite les données de connexion, dont l’adresse IP. Notre serveur utilise l’adresse IP temporairement, en mémoire, pour limiter les envois répétés du formulaire, sans l’enregistrer. Il garde de la même façon l’adresse e-mail, pour n’envoyer qu’un accusé de réception par jour.",
            "**Phrase de votre projet** : le champ « Votre projet en une phrase », en bas de plusieurs pages du site, fonctionne dans votre navigateur. Le site ne nous envoie rien : la phrase n’est transmise qu’à Cal.com, lorsque vous ouvrez son formulaire de réservation.",
            "**Prospection** : si votre entreprise figure dans nos recherches, nous enregistrons les informations publiques de sa fiche Google Maps (nom, adresse, téléphone, site, catégorie), le nom et la fonction de la personne à contacter lorsqu’ils y figurent, nos notes de qualification et l’historique de nos échanges.",
          ],
        },
      ],
    },
    {
      title: "3. Finalités et bases légales",
      blocks: [
        {
          list: [
            "**Traiter et suivre votre demande, organiser un rendez-vous** : mesures précontractuelles (art. 6.1.b) si vous envisagez un contrat pour vous-même ; sinon intérêt légitime (art. 6.1.f), par exemple si vous écrivez pour une entreprise.",
            "**Envoyer un accusé de réception** : intérêt légitime (art. 6.1.f).",
            "**Protéger le site et le formulaire contre les abus** : intérêt légitime (art. 6.1.f).",
            "**Prospecter des entreprises susceptibles d’avoir besoin de nos services** : intérêt légitime (art. 6.1.f), celui de faire connaître notre activité aux entreprises. Notre premier message dit qui nous sommes, d’où viennent vos coordonnées et comment refuser la suite. Vous pouvez vous y opposer à tout moment, sans justification (art. 21.2) : répondez simplement à notre message ou écrivez à {email}.",
          ],
        },
        "Nous n’envoyons pas de newsletter et ne revendons pas vos données. Notre prospection reste individuelle : par e-mail ou par téléphone, chaque message est relu et envoyé par une personne, jamais en envoi de masse. Aucun traitement ne repose sur le consentement.",
      ],
    },
    {
      title: "4. Sous-traitants",
      blocks: [
        "Nous faisons appel aux prestataires suivants, qui traitent les données pour notre compte :",
        {
          list: [
            "**Brevo** (France) : enregistrement des demandes, notifications et accusé de réception ;",
            "**Netlify** (États-Unis) : hébergement du site et réception du formulaire ;",
            "**Cal.com** (États-Unis) : gestion des réservations ;",
            "**Hostinger** (Chypre) : hébergement de la boîte e-mail ;",
            "**Google Ireland** (Irlande) : agenda relié à Cal.com, visioconférence Google Meet et boîte Gmail de contact ;",
            "**Anthropic** (États-Unis) : analyse, par l’IA Claude, des informations publiques des entreprises que nous prospectons ;",
            "**Supabase** (Singapour) : base de données de notre outil de prospection.",
          ],
        },
        "Vos données ne sont ni vendues ni cédées.",
      ],
    },
    {
      title: "5. Transferts hors de l’Union européenne",
      blocks: [
        "Netlify, Cal.com et Google LLC déclarent participer au EU-U.S. Data Privacy Framework, couvert par la décision d’adéquation de la Commission européenne du 10 juillet 2023. Google peut également recourir aux clauses contractuelles types. Brevo et Hostinger recourent aux clauses contractuelles types pour leurs éventuels sous-traitants situés hors de l’Union européenne. Anthropic et Supabase recourent aux clauses contractuelles types prévues par leur contrat de traitement.",
      ],
    },
    {
      title: "6. Durées de conservation",
      blocks: [
        {
          list: [
            "**Demandes, réservations et échanges** : 12 mois après le dernier échange, puis suppression dans Brevo, Cal.com, l’agenda et la boîte e-mail.",
            "**Prospection** : 12 mois après le dernier contact resté sans suite, puis suppression. Si vous vous opposez, vos données sont supprimées ; nous gardons seulement votre adresse e-mail ou votre numéro dans une liste d’opposition, pour ne plus vous contacter.",
            "**Si un contrat est conclu** : les documents contractuels et comptables sont conservés pendant la durée imposée par la loi.",
            "**Données de connexion** : selon la politique de Netlify.",
          ],
        },
      ],
    },
    {
      title: "7. Cookies et traceurs",
      blocks: [
        "Le site ne dépose aucun cookie et n’utilise ni mesure d’audience, ni publicité, ni module de réseau social. Il n’affiche donc pas de bandeau cookies.",
        {
          list: [
            "**Stockage de session** : la phrase qui décrit votre projet, écrite dans le champ « Votre projet en une phrase », reste dans votre navigateur jusqu’à la fermeture de l’onglet ; elle n’est transmise à Cal.com que lorsque vous ouvrez son formulaire de réservation (voir ci-dessous).",
            "**Cal.com** : rien n’est demandé à Cal.com avant que vous cliquiez sur « Prendre rendez-vous ». Votre navigateur lui demande alors les heures de rendez-vous possibles, sans cookie ; comme pour toute connexion, Cal.com reçoit votre adresse IP et des informations techniques sur votre navigateur. Son formulaire de réservation ne se charge qu’une fois une heure choisie : Cal.com dépose alors un cookie technique de sécurité (« __cf_bm », 30 minutes) et un identifiant de session (« uid »), effacé à la fermeture du navigateur. Si ces heures ne peuvent pas être lues, l’agenda complet de Cal.com se charge dès votre clic, avec les mêmes cookies.",
            "**E-mails** : Brevo mesure l’ouverture et les clics de manière anonymisée, sans lien avec votre adresse.",
          ],
        },
      ],
    },
    {
      title: "8. Vos droits",
      blocks: [
        "Vous pouvez demander l’accès à vos données (art. 15), leur rectification (art. 16), leur effacement (art. 17), la limitation du traitement (art. 18), la portabilité des données fournies dans le cadre de mesures précontractuelles (art. 20), et vous opposer aux traitements fondés sur l’intérêt légitime (art. 21).",
        "Écrivez-nous à {email}. Nous répondons dans un délai d’un mois (art. 12) et pouvons demander une vérification d’identité en cas de doute.",
      ],
    },
    {
      title: "9. Décisions automatisées",
      blocks: [
        "Aucune décision exclusivement automatisée, profilage compris (art. 22), n’est prise. Chaque demande est lue et traitée par une personne. Dans notre prospection, l’IA aide à évaluer la pertinence d’une entreprise, mais la décision de la contacter est toujours prise par une personne.",
      ],
    },
    {
      title: "10. Sécurité",
      blocks: [
        "Le site est servi en HTTPS et l’accès aux comptes des outils utilisés est réservé aux deux fondateurs.",
      ],
    },
    {
      title: "11. Réclamation",
      blocks: [
        "Vous pouvez introduire une réclamation auprès de l’**Autorité de protection des données**, rue de la Presse 35, 1000 Bruxelles (<<autoriteprotectiondonnees.be|https://www.autoriteprotectiondonnees.be>>).",
      ],
    },
  ],
};
