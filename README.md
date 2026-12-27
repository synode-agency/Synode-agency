# Synode

Site de **Synode**, agence de développement logiciel & IA à Bruxelles : des
logiciels, de l'intelligence artificielle, des outils reliés entre eux, des
sites web et des applications mobiles, des indépendants aux grandes
entreprises.

En ligne sur **[synode-agency.com](https://synode-agency.com)**, en français à
la racine et en anglais sous `/en`.

---

## Sommaire

1. [Les pages](#les-pages)
2. [Ce que fait le site](#ce-que-fait-le-site)
3. [Stack technique](#stack-technique)
4. [Structure du projet](#structure-du-projet)
5. [Le design](#le-design)
6. [Installation](#installation)
7. [Variables d'environnement](#variables-denvironnement)
8. [Qualité du code](#qualité-du-code)
9. [Sécurité](#sécurité)
10. [Images de partage](#images-de-partage)
11. [Déploiement](#déploiement)
12. [Versions précédentes](#versions-précédentes)
13. [Principes à respecter](#principes-à-respecter)

---

## Les pages

Les mêmes pages en français et en anglais, avec des adresses traduites.

| Page | Adresse (FR) | Adresse (EN) |
| --- | --- | --- |
| Accueil | `/` | `/en` |
| Services | `/services` | `/en/services` |
| Développement logiciel | `/services/developpement-logiciel` | `/en/services/software-development` |
| Intelligence artificielle & automatisation | `/services/ia-automatisation` | `/en/services/ai-automation` |
| Intégration & systèmes connectés | `/services/integration-systemes-connectes` | `/en/services/integration-connected-systems` |
| Sites web & applications mobiles | `/services/site-web-application-mobile` | `/en/services/website-mobile-app` |
| Réalisations | `/realisations` | `/en/work` |
| Études de cas | `/realisations/nexus`, `/realisations/coory` | `/en/work/nexus`, `/en/work/coory` |
| À propos | `/a-propos` | `/en/about` |
| Contact (rendez-vous et formulaire) | `/contact` | `/en/contact` |
| Confirmation d'envoi | `/merci` | `/en/thanks` |
| Mentions légales, confidentialité | `/mentions-legales`, `/confidentialite` | `/en/legal-notice`, `/en/privacy` |

S'y ajoutent :

- les cartes de visite virtuelles des fondateurs, `/antonino` et `/killian`,
  avec leur propre mise en page (`src/app/(carte)`) ;
- la page 404 (`src/app/global-not-found.tsx`), en français pour toutes les
  adresses inconnues, et une page d'erreur par langue (`error.tsx`).

Les anciennes adresses (`/solutions` et ses pages, `/equipe`, `/faq`,
`/cas-usage`, les anciennes adresses anglaises…) redirigent en permanence vers
les nouvelles (`next.config.ts`).

---

## Ce que fait le site

- **Prise de rendez-vous** (page Contact) : l'agenda s'affiche dès l'arrivée,
  dans le dessin du site. Les heures viennent de **notre serveur**, qui les lit
  chez Cal.com (`src/app/api/rendez-vous/`) : le navigateur du visiteur ne
  demande rien à Cal.com avant un clic. « Confirmer » charge le formulaire de
  Cal.com pour l'heure choisie. Si les heures ne viennent pas, un bouton ouvre
  l'agenda chez Cal.com.
- **La phrase du projet** : le champ « Votre projet en une phrase », en bas des
  pages, garde ce qu'on y écrit dans le navigateur (stockage de session) et le
  transmet au rendez-vous (`src/lib/projet.ts`).
- **Formulaire de contact** : nom, e-mail et message, vérifiés des deux côtés,
  champ piège contre les robots, nombre d'envois limité par adresse IP. Chaque
  demande est enregistrée dans une liste Brevo, qui prévient l'équipe
  (`src/lib/contact-store.ts`). L'accusé de réception du visiteur part de notre
  propre boîte e-mail, sans mesure d'ouverture ni de clics
  (`src/lib/ack-email.ts`, `src/lib/envoi-smtp.ts`). Sans configuration, le
  formulaire le dit au lieu d'afficher un faux succès.
- **Ni cookie, ni mesure d'audience** : le site n'a donc pas besoin de bandeau
  de consentement. Les polices sont servies par le site lui-même.
- **Référencement** : `sitemap.xml`, `robots.txt`, adresses canoniques et
  `hreflang` sur chaque page indexée, données structurées, image de partage
  propre à chaque page.
- **Animations en CSS**, au défilement et au survol, coupées pour qui préfère
  les animations réduites. Le site se lit en entier sans JavaScript.

---

## Stack technique

| Domaine | Choix |
| --- | --- |
| Framework | Next.js 16 (App Router, pages générées à la construction) |
| Interface | React 19, TypeScript 5 |
| Styles | Une feuille écrite à la main, `src/styles/synode.css` ; Tailwind CSS 4 pour la remise à zéro des styles du navigateur |
| Polices | Manrope, Geist Mono et Instrument Serif, par `next/font` |
| Dessins | SVG écrits dans les composants ; lucide-react pour les cartes de visite |
| Formulaire | Route API Next.js, API Brevo, et la boîte e-mail (SMTP) pour l'accusé de réception |
| Rendez-vous | Cal.com |
| Hébergement | Netlify |

---

## Structure du projet

```text
src/
├── app/
│   ├── (fr)/               Pages françaises, à la racine du site
│   ├── (en)/en/            Pages anglaises, sous /en
│   ├── (carte)/            Cartes de visite virtuelles
│   ├── api/contact/        Réception du formulaire
│   ├── api/rendez-vous/    Heures de rendez-vous d'un mois, lues chez Cal.com
│   ├── site-shell.tsx      <html>, polices et feuilles de style des deux langues
│   ├── sitemap.ts, robots.ts, global-not-found.tsx, global-error.tsx
│   └── globals.css         Tailwind, et rien d'autre
├── styles/synode.css       Tout le dessin du site
├── components/
│   ├── site/               L'enveloppe des pages : en-tête, pied de page, langue
│   ├── sections/           Les pièces partagées : héros, barre numérotée,
│   │                       étapes, questions, témoignages, appel final…
│   ├── accueil/, services/, realisations/, a-propos/, contact/,
│   │   merci/, legal/, erreurs/     Un dossier par page
│   └── carte/              Les cartes de visite
├── content/
│   ├── fr/, en/            Tous les textes, un fichier par page
│   │                       common.ts (en-tête, pied), pieces.ts (textes partagés),
│   │                       service-pages/, cases/, legal.ts
│   ├── types.ts            La forme commune : l'anglais suit le français
│   ├── coordonnees.ts      E-mail et téléphones, à un seul endroit
│   └── index.ts            getContent(locale) et le reste de l'accès aux textes
└── lib/
    ├── routes.ts           Langues, adresses (et leur traduction), ancres
    ├── seo.ts, organization.ts, og-image.tsx, site-url.ts     Référencement
    ├── cal-*.ts, projet.ts                                    Rendez-vous
    ├── contact-store.ts, ack-email.ts, envoi-smtp.ts,         Formulaire
    │   form-rules.ts
    └── coory-demo.ts, cartes.ts, vcard.ts, signature-email.ts
public/                     Images, logos, portraits, images de partage (og/)
scripts/                    Images de partage, QR codes, empreintes de sécurité
netlify/edge-functions/     La limite d'envoi du formulaire, tenue par Netlify
```

**Les textes** vivent dans `src/content/`, un dossier par langue avec les mêmes
fichiers. Le français fait foi : si un fichier anglais oublie ou ajoute une
clé, la compilation échoue. Dans un texte, `*mot*` passe en serif bleu,
`_mot_` est surligné et `\n` va à la ligne (`riche()`, dans
`src/components/sections/riche.tsx`).

**Les composants interactifs** n'importent de `@/content` que des types : une
valeur y ferait partir tous les textes du site dans le navigateur. Ils
reçoivent les leurs en propriétés.

---

## Le design

Un site clair, aéré et centré, où alternent le bleu nuit (héros, blocs sombres,
appels finaux), le blanc et un gris-bleu très pâle.

- Les couleurs sont des variables en tête de `synode.css` (`--sy-bleu`,
  `--sy-nuit`, `--sy-encre`…).
- Toutes les classes commencent par `sy-`. L'ordre des règles compte : on ajoute
  à la fin du fichier, on ne déplace rien, et on n'enferme rien dans un
  `@layer` (les styles de base de Tailwind passeraient devant).
- **Manrope** pour tout le texte, **Geist Mono** pour les repères (barre
  numérotée, étiquettes), **Instrument Serif** italique pour les mots mis en
  valeur.
- Sur ordinateur, l'en-tête se replie dès que la page défile : il ne reste que
  le N du logo et le bouton ☰. Sous 820 px de large, il est toujours ainsi.
- Sous 760 px, tout passe sur une colonne et les textes des cartes se centrent.
  Restent à gauche les questions, les listes à coches, les champs du
  formulaire, les pages légales et le pied de page.

---

## Installation

Prérequis : **Node.js 22** ou plus récent, et npm.

```bash
git clone https://github.com/Synode-agency/Synode-agency.git
cd Synode-agency
npm install
cp .env.example .env.local   # facultatif, voir plus bas
npm run dev                  # http://localhost:3000
```

Le site se consulte en entier sans aucune variable d'environnement : le
formulaire indique alors qu'il n'est pas configuré, et la carte du rendez-vous
que ses heures ne s'affichent pas pour le moment.

Pour le voir depuis un téléphone sur le même réseau : `http://<ip-de-l-ordinateur>:3000`.

---

## Variables d'environnement

Elles sont toutes décrites dans [`.env.example`](.env.example). En local, elles
vont dans `.env.local` (jamais commité) ; en production, dans les réglages de
Netlify, et un changement ne s'applique qu'au déploiement suivant.

| Variable | Rôle |
| --- | --- |
| `SYNODE_STORE` | Où vont les demandes : `brevo` en production, `file` pour un dépôt local dans `.data/` |
| `SYNODE_STORE_DIR` | Dossier du dépôt local (facultatif) |
| `BREVO_API_KEY` | Clé d'API Brevo, **secrète**, à accès restreint |
| `BREVO_LIST_ID` | Liste Brevo qui reçoit les demandes |
| `CONTACT_FROM`, `CONTACT_TO` | Expéditeur des e-mails, destinataire des notifications |
| `SMTP_PASSWORD` | Mot de passe d'application de la boîte `CONTACT_FROM`, **secret** : l'accusé de réception en part |
| `SMTP_HOST` | Serveur d'envoi de cette boîte (facultatif, Hostinger par défaut) |
| `NEXT_PUBLIC_CAL_LINK`, `NEXT_PUBLIC_CAL_LINK_EN` | Le rendez-vous Cal.com, en français et en anglais |
| `NEXT_PUBLIC_SITE_URL` | Domaine canonique (plan du site, balises canoniques) |
| `NEXT_PUBLIC_COORY_DEMO_*` | Accès de démonstration affichés sur la page Coory |

Les variables `NEXT_PUBLIC_*` sont lues à la construction du site et visibles
dans le navigateur : n'y mettre que des valeurs publiques.

---

## Qualité du code

Avant chaque mise en ligne, les trois commandes doivent passer sans aucun
avertissement :

```bash
npm run build        # construction de production
npx tsc --noEmit     # vérification des types
npm run lint         # ESLint
```

---

## Sécurité

- **Ce que les pages peuvent charger** est écrit en tête de `next.config.ts`
  (Content-Security-Policy) : tout vient du site, sauf le formulaire de
  Cal.com. Une ressource d'un autre site (vidéo, carte, mesure d'audience…) ne
  s'affiche que si son adresse y est ajoutée.
- **Les scripts écrits dans les pages** reçoivent une empreinte à la fin de
  `npm run build` (`scripts/empreintes-csp.mjs`) : un script ajouté après coup
  ne s'exécute pas. Rien à lancer à la main.
- **Le formulaire** n'accepte que les envois du site, limités par adresse IP :
  par Netlify d'abord (`netlify/edge-functions/limite-contact.ts`), puis par la
  route. Les fichiers qui lisent la clé de Brevo et le mot de passe de la boîte
  (`src/lib/contact-store.ts`, `src/lib/envoi-smtp.ts`) ne peuvent pas être
  chargés dans le navigateur.
- **Les paquets** n'exécutent rien pendant leur installation (`.npmrc`).
  `npm audit` dit lesquels mettre à jour.
- **Un nouveau dossier de `public/`** s'ajoute aux en-têtes de `netlify.toml`.

---

## Images de partage

L'aperçu qui s'affiche quand on colle un lien du site (LinkedIn, WhatsApp…) est
une image par page et par langue, dessinée à partir du titre de la page. À
refaire dès qu'un titre change, le site étant démarré :

```bash
npm i --no-save playwright
node scripts/generer-images-partage.mjs http://localhost:3000
```

---

## Déploiement

Le site est hébergé sur **Netlify** (offre gratuite), branché sur ce dépôt.

- Chaque `git push` sur `main` construit et met en ligne le site.
- Un commit qui ne modifie que des fichiers Markdown ne déclenche pas de
  construction (règle `ignore` de `netlify.toml`).
- L'offre gratuite fonctionne par crédits mensuels, et chaque mise en
  production en consomme : mieux vaut grouper les modifications avant de
  pousser.
- `synode-agency.be` et `www.synode-agency.be` redirigent vers
  `synode-agency.com` (`netlify.toml`).

---

## Versions précédentes

Les grandes versions du design sont retrouvables par tag :

| Tag | Version |
| --- | --- |
| `refonte-v2-verre-liquide` | Refonte V2, cartes en verre et halos bleus (décembre 2026) |
| `v3-architecture` | Architecture Services, FAQ et Équipe |
| `v2-clair-desktop` | Refonte claire, version ordinateur |
| `v2-dark-archivo` | Étape intermédiaire, typographie Archivo |
| `v1-fastonweb` | Première version publiée |
| `v0-dark` | Design sombre d'origine |

```bash
git checkout <tag>   # revoir une version
git checkout main    # revenir à la version en cours
```

---

## Principes à respecter

- **Rien d'inventé** : ni chiffre, ni logo, ni témoignage, ni promesse. Les
  témoignages affichés sont ceux que les clients ont approuvés.
- **Aucune donnée réelle dans les démonstrations** : les écrans et les comptes
  de démonstration de Nexus et de Coory ne doivent montrer que des entreprises
  et des personnes inventées.
- **Aucun secret dans le dépôt** : clés et identifiants vont dans `.env.local`
  ou chez Netlify.
- **Rien n'est demandé à un autre site avant un clic**, et aucun cookie n'est
  posé. C'est écrit dans la politique de confidentialité.
- **Les pages légales suivent les services réellement branchés** : si un
  prestataire est ajouté ou retiré (formulaire, rendez-vous, hébergement), la
  politique de confidentialité change avec lui, et sa date aussi.
- **L'accusé de réception ne reprend jamais** ce que le visiteur a écrit.
- **Un seul bouton de rendez-vous** : « Réserver un appel de 30 min » (« Book a
  30-min call »), le même partout sauf dans le héros de l'accueil. Il mène à la
  carte du rendez-vous de la page Contact.
- **Les deux langues avancent ensemble** : un texte changé en français change
  en anglais dans le même commit.
