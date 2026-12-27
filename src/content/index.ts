/**
 * Le contenu du site, en français et en anglais.
 *
 * Un dossier par langue (`fr/`, `en/`), un fichier par page, plus
 * `common.ts` pour ce que toutes les pages partagent. Les deux langues ont la
 * même forme, vérifiée à la compilation (`types.ts`).
 *
 * L'anglais n'est PAS une traduction mot à mot : c'est la même substance
 * écrite dans le registre d'un lecteur anglophone. Le positionnement, l'offre
 * et les cibles sont identiques, parce qu'inventer une stratégie anglophone
 * dont personne n'a décidé serait du contenu fabriqué.
 *
 * Règle de fond, tenue partout dans ces fichiers : aucun client, témoignage,
 * chiffre de performance, certification, délai garanti, adresse ni numéro
 * légal n'est inventé. Ce qui manque est marqué par un emplacement réservé
 * visible, ou n'est pas affiché.
 *
 * ⚠ Les composants interactifs (menu, formulaire, calendrier…) n'importent
 * de ce dossier que des TYPES : une valeur importée ici ferait partir tous
 * les textes des deux langues dans le navigateur, sur chaque page (constat
 * K9 de l'audit). Les langues et les adresses vivent dans `@/lib/routes`.
 */

import type { Locale } from "@/lib/routes";
import type { CaseCard, SiteContent } from "./types";
import type { LegalTexts } from "./legal-shared";
import { fr } from "./fr";
import { en } from "./en";
import { legalTexts as legalFr } from "./fr/legal";
import { legalTexts as legalEn } from "./en/legal";
import { nexus as nexusFr } from "./fr/cases/nexus";
import { coory as cooryFr } from "./fr/cases/coory";
import { nexus as nexusEn } from "./en/cases/nexus";
import { coory as cooryEn } from "./en/cases/coory";
import type { PageIa, PageIntegration, PageLogiciel, PageWeb } from "./service-page-types";
import { logiciel as logicielFr } from "./fr/service-pages/logiciel";
import { ia as iaFr } from "./fr/service-pages/ia";
import { integration as integrationFr } from "./fr/service-pages/integration";
import { web as webFr } from "./fr/service-pages/web";
import { software as softwareEn } from "./en/service-pages/software";
import { ai as aiEn } from "./en/service-pages/ai";
import { integration as integrationEn } from "./en/service-pages/integration";
import { web as webEn } from "./en/service-pages/web";
import { serviceSlug, type ServiceKey } from "@/lib/routes";
import type { EtudeDeCas, PageRealisations } from "./realisations-types";
import { pageRealisations as realisationsFr, etudes as etudesFr } from "./fr/realisations";
import { pageRealisations as realisationsEn, etudes as etudesEn } from "./en/realisations";
import type { PageAPropos } from "./a-propos-types";
import { aPropos as aProposFr } from "./fr/a-propos";
import { aPropos as aProposEn } from "./en/a-propos";
import { lierLesFins } from "./fins-de-ligne";

export { ANCHORS, ROUTES, bookingAnchor, bookingHref, homePath, includedAnchor, localePrefix, locales, path, serviceAnchor, serviceHref, servicePageHref, servicePageRoute, serviceSlug, switchLocalePath, translateHash } from "@/lib/routes";
export type { Locale, ServiceKey } from "@/lib/routes";
export type { CaseCard, SiteContent } from "./types";
export type { LegalBlock, LegalSection, LegalTexts } from "./legal-shared";
export type { PageIa, PageIntegration, PageLogiciel, PageWeb } from "./service-page-types";
export type { EtudeCoory, EtudeDeCas, EtudeNexus, PageRealisations } from "./realisations-types";
export type { PageAPropos } from "./a-propos-types";

/* `lierLesFins`, ici et plus bas : jamais un mot seul à la dernière ligne. */
export const content: Record<Locale, SiteContent> = lierLesFins({ fr, en });

export function getContent(locale: Locale): SiteContent {
  return content[locale];
}

/** Le texte des pages légales, par langue. */
export const LEGAL: Record<Locale, LegalTexts> = lierLesFins({ fr: legalFr, en: legalEn });

/**
 * Les réalisations, dans l'ordre de leurs cartes. Le premier cas client
 * avec un résultat chiffré viendra ici, quand il existera (brief, 6.1).
 */
export const CASES: Record<Locale, readonly CaseCard[]> = lierLesFins({
  fr: [nexusFr, cooryFr],
  en: [nexusEn, cooryEn],
});

/**
 * LES PAGES RÉALISATIONS : la page `/realisations` et les deux études de
 * cas, Nexus puis Coory. (`CASES` reste la source des vignettes de l'accueil
 * et du plan du site.)
 */
export const REALISATIONS: Record<Locale, PageRealisations> = lierLesFins({ fr: realisationsFr, en: realisationsEn });
export const ETUDES: Record<Locale, readonly EtudeDeCas[]> = lierLesFins({ fr: etudesFr, en: etudesEn });

/** LA PAGE À PROPOS. */
export const A_PROPOS: Record<Locale, PageAPropos> = lierLesFins({ fr: aProposFr, en: aProposEn });

/** Une étude de cas par son adresse, ou rien. */
export function findEtude(locale: Locale, slug: string) {
  return ETUDES[locale].find(({ key }) => key === slug);
}

/**
 * LES PAGES DES QUATRE SERVICES (28/11/2026), dans l'ordre de la page
 * Services. Leur adresse vient de `@/lib/routes` (`serviceSlug`).
 */
type PagesServices = { software: PageLogiciel; ai: PageIa; connect: PageIntegration; web: PageWeb };
export const SERVICE_PAGES: Record<Locale, PagesServices> = lierLesFins({
  fr: { software: logicielFr, ai: iaFr, connect: integrationFr, web: webFr },
  en: { software: softwareEn, ai: aiEn, connect: integrationEn, web: webEn },
});

/** Les clés des quatre services, dans l'ordre de la page Services. */
export const SERVICE_KEYS: readonly ServiceKey[] = ["software", "ai", "connect", "web"];

/** Le service d'une page par le dernier segment de son adresse (`developpement-logiciel`, `software-development`…), ou rien. */
export function findServiceKey(locale: Locale, slug: string) {
  return SERVICE_KEYS.find((k) => serviceSlug(locale, k) === slug);
}

/* Les textes que les composants client de la page Contact reçoivent en props. */
export type AgendaCopy = SiteContent["contact"]["agenda"];
export type ContactFormCopy = SiteContent["contact"]["form"];
