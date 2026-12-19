/**
 * LA PAGE « INTÉGRATION & SYSTÈMES CONNECTÉS » DE LA REFONTE V2
 * (18/12/2026, maquette v6.12b validée par Antonino). Dans l'ordre : le
 * héros ; ce qu'on relie (cinq offres et une carte d'appel) ; la phrase du
 * rôle de Synode ; Peppol (bleu nuit) ; trois exemples de flux ; les
 * outils qui défilent (bleu nuit) ; le déroulé d'une intégration ; la
 * FAQ ; nos autres services ; l'appel final. Le titre et le texte de la
 * FAQ, la liste des autres services sont communs (`services.ts`).
 * Dans les titres : `*mot*` en couleur, `\n` un retour à la ligne.
 * `icone` : le nom d'un pictogramme de `components/services/icones.tsx`.
 *
 * Les outils qui défilent (`outils.rangees`) sont ceux de la maquette.
 * Depuis l'audit du 15/12/2026, le titre dit « des outils que nous
 * pouvons relier » : il ne promet pas qu'ils sont déjà tous reliés.
 */
export const integration = {
  key: "connect",
  metaTitle: "Intégration de logiciels, API et Peppol à Bruxelles · Synode Agency",
  metaDescription:
    "Synode relie HubSpot, Teamleader, Odoo, Exact, Yuki ou Shopify pour qu’une information saisie une fois soit juste partout, et votre facturation à Peppol.",

  /* LE HÉROS : la photo du service en fond. Le premier bouton est commun
     (`site.rendezVous`), le second descend jusqu'à Peppol. */
  heros: {
    etiquette: "Intégration & systèmes connectés",
    titre: "Des outils\nqui *se parlent enfin*.",
    texte:
      "CRM, comptabilité, boutique, agenda\u00a0: on relie vos logiciels pour qu’une information saisie une fois soit juste partout, sans ressaisie ni export.",
    peppol: "Facturation Peppol",
    image: "/images/services/hero-integration-fibres-ordinateur.webp",
    alt: "Des tubes de verre qui se croisent et se rejoignent, sur fond bleu nuit",
    focus: "72% 50%",
  },

  /* CE QU'ON RELIE : cinq offres, chacune avec des exemples d'outils,
     puis une carte bleu nuit qui mène au rendez-vous. */
  offres: {
    etiquette: "Ce qu’on relie",
    titre: "On relie votre CRM, votre comptabilité, *votre boutique* et votre agenda.",
    texte: "Et quand un outil n’a pas de connexion prévue, on construit le pont qui manque.",
    items: [
      {
        icone: "equipe",
        titre: "CRM et ventes",
        texte: "Les contacts, les demandes et les opportunités arrivent seuls dans votre CRM, sans copier-coller.",
        outils: ["HubSpot", "Pipedrive", "Teamleader"],
      },
      {
        icone: "recu",
        titre: "Facturation et comptabilité",
        texte: "Devis, factures et paiements synchronisés avec votre comptabilité, sans double encodage.",
        outils: ["Odoo", "Exact Online", "Yuki"],
      },
      {
        icone: "carte",
        titre: "Boutique et paiements",
        texte: "Commandes, stocks et paiements à jour partout, du site jusqu’à la facture.",
        outils: ["Shopify", "WooCommerce", "Stripe", "Mollie"],
      },
      {
        icone: "agenda",
        titre: "Agenda, e-mail et documents",
        texte: "Rendez-vous, e-mails et fichiers rangés au bon endroit et partagés avec les bonnes personnes.",
        outils: ["Google Workspace", "Microsoft 365"],
      },
      {
        icone: "prise",
        titre: "Logiciels sans connexion prévue",
        texte: "Quand un outil n’offre pas de connexion standard, on construit le pont qui manque.",
        outils: ["un logiciel métier", "une base de données interne"],
      },
    ],
    appel: {
      titre: "Listez vos logiciels, *on vous dit ce qui peut circuler seul*.",
      bouton: "Prendre rendez-vous",
    },
  },

  /* LA PHRASE DU RÔLE DE SYNODE, en grand. */
  role: "Chaque entreprise travaille avec plusieurs logiciels. Notre rôle est de les faire *travailler ensemble*, pour que l’information circule seule, au bon endroit et au bon moment, et que vos outils forment *un seul système*.",

  /* PEPPOL : l'obligation, le bouton, puis ce qu'on met en place. */
  peppol: {
    id: "peppol",
    etiquette: "Obligatoire en Belgique depuis le 1er janvier 2026",
    titre: "Facturation électronique *Peppol*.",
    texte:
      "Entre entreprises belges, une facture PDF ne suffit plus\u00a0: elle doit être envoyée et reçue en format structuré via le réseau Peppol. On relie votre facturation et votre comptabilité à Peppol, sans changer votre façon de travailler.",
    bouton: "Vérifier mon outil de facturation",
    liste: {
      titre: "Ce qu’on met en place",
      items: [
        "L’envoi et la réception de vos factures via Peppol, depuis vos outils actuels",
        "La synchronisation automatique avec votre comptabilité",
        "Le contrôle des factures reçues avant paiement",
        "Des bases prêtes pour l’e-reporting prévu en 2028",
      ],
    },
  },

  /* EXEMPLES DE FLUX : trois cartes, chacune avec son chemin en quatre
     étapes (la dernière en bleu). */
  flux: {
    etiquette: "Exemples de flux",
    titre: "Des flux qui *tiennent dans le temps*.",
    texte:
      "Relier deux outils prend une heure. Faire en sorte que ça fonctionne encore dans un an, avec des erreurs gérées et des doublons évités, c’est notre travail.",
    items: [
      {
        titre: "Une demande qui circule seule",
        texte:
          "Plus aucune demande oubliée dans une boîte mail\u00a0: chacune est enregistrée, attribuée et suivie jusqu’à la réponse.",
        chemin: ["Formulaire du site", "Fiche dans le CRM", "Bonne personne prévenue", "Réponse suivie"],
      },
      {
        titre: "Un nouveau client accueilli sans oubli",
        texte: "Chaque nouveau client suit le même parcours, quelle que soit la personne qui s’en occupe.",
        chemin: ["Contrat signé", "Dossier créé", "Documents demandés", "Équipe prévenue"],
      },
      {
        titre: "Des factures relancées au bon moment",
        texte: "Les relances partent seules, et votre équipe n’intervient que quand c’est vraiment nécessaire.",
        chemin: ["Facture émise", "Relance avec lien de paiement", "Paiement reçu ou alerte", "Comptabilité à jour"],
      },
    ],
  },

  /* LES OUTILS : trois rangées qui défilent (la deuxième en sens inverse). */
  outils: {
    etiquette: "Outils",
    titre: "Des outils que nous pouvons *relier*.",
    texte: "Et si le vôtre n’est pas dans la liste, même un logiciel complexe ou ancien, on construit le pont qui manque.",
    rangees: [
      [
        "Salesforce", "HubSpot", "Pipedrive", "Zoho CRM", "Microsoft Dynamics 365", "SAP", "Odoo", "Teamleader", "monday.com",
        "Sellsy", "Axonaut", "NetSuite", "Sage", "Exact Online", "Yuki", "Octopus", "WinBooks", "BOB 50", "Horus", "Clearfacts",
        "Billit", "Banqup", "Codabox", "Ponto", "Isabel", "QuickBooks", "Xero",
      ],
      [
        "Shopify", "WooCommerce", "PrestaShop", "Magento", "Lightspeed", "WordPress", "Webflow", "Wix", "Stripe", "Mollie",
        "PayPal", "Payconiq", "SumUp", "Adyen", "Mailchimp", "Brevo", "Klaviyo", "ActiveCampaign", "Meta Ads", "Google Ads",
        "LinkedIn", "Google Analytics", "Typeform", "Tally", "Calendly", "Cal.com", "Peppol",
      ],
      [
        "Google Workspace", "Microsoft 365", "Outlook", "Gmail", "Teams", "Slack", "Notion", "Airtable", "ClickUp", "Asana",
        "Trello", "Jira", "Zendesk", "Intercom", "Freshdesk", "Twilio", "WhatsApp Business", "DocuSign", "Yousign", "Dropbox",
        "SharePoint", "OneDrive", "Google Sheets", "Excel", "Zapier", "Make", "n8n", "Power Automate", "PostgreSQL", "MySQL",
        "Supabase", "Firebase", "AWS", "Azure", "Google Cloud", "OpenAI", "Claude", "Mistral AI", "Votre logiciel métier",
        "Votre site web",
      ],
    ],
  },

  /* COMMENT SE DÉROULE UNE INTÉGRATION : cinq étapes. */
  deroule: {
    etiquette: "Déroulé",
    titre: "Comment se déroule *une intégration*.",
    texte: "Avant de connecter quoi que ce soit, on comprend ce qui circule chez vous, et pourquoi.",
    etapes: [
      {
        titre: "Cadrage",
        texte: "On liste vos logiciels, ce que chacun contient et ce que votre équipe recopie à la main.",
        etiquette: "Gratuit",
      },
      { titre: "Devis signé", texte: "Le prix de l’intégration et celui de la maintenance des connexions.", etiquette: null },
      {
        titre: "Plan des flux",
        texte: "Pour chaque donnée, on définit l’outil de référence et le chemin qu’elle doit suivre.",
        etiquette: null,
      },
      {
        titre: "Connexion et tests",
        texte: "On relie vos outils et on teste chaque flux sur vos vraies données, y compris les cas qui posent problème.",
        etiquette: null,
      },
      { titre: "Mise en service", texte: "Les flux sont activés un par un, puis suivis dans la durée.", etiquette: null },
    ],
  },

  faq: [
    {
      q: "Notre logiciel de facturation est-il prêt pour Peppol\u00a0?",
      a: "Pas toujours. On vérifie ce que votre outil permet, et on le relie à Peppol ou on vous conseille la solution la plus simple.",
    },
    {
      q: "Notre activité est-elle interrompue pendant la mise en place\u00a0?",
      a: "Non. Chaque flux est testé à part, puis activé quand il est prêt. Votre équipe continue de travailler comme d’habitude.",
    },
    {
      q: "Combien de temps prend une intégration\u00a0?",
      a: "Cela dépend du nombre d’outils et de la qualité des données. Le calendrier est fixé par écrit à la fin du cadrage.",
    },
    {
      q: "Qui s’occupe des connexions dans la durée\u00a0?",
      a: "Les éditeurs font évoluer leurs outils. Un abonnement de maintenance, chiffré dès le devis, garde vos connexions à jour.",
    },
  ],

  appelFinal: {
    titre: "Quels outils voulez-vous *relier*\u00a0?",
    texte:
      "Listez vos logiciels et ce que vous recopiez aujourd’hui\u00a0: on vous dit en 30\u00a0minutes ce qui peut circuler tout seul.",
  },
} as const;
