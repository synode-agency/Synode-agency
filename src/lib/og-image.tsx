import { readFileSync } from "node:fs";
import { join } from "node:path";
import alts from "./og-alt.json";

/**
 * Les images de partage des pages, prêtes à servir.
 *
 * Partagées par TOUS les fichiers `opengraph-image.tsx` du site. Il y en a un
 * à la racine de chaque langue (l'accueil, et le repli des pages sans image
 * propre), et un dans chaque dossier dont la page déclare ses propres
 * métadonnées `openGraph` : Services et ses quatre pages, À propos,
 * Contact, les pages légales. Réalisations et les études de cas déclarent
 * leur image dans leur `page.tsx`.
 *
 * ⚠ POURQUOI AUTANT DE FICHIERS. Une page qui déclare `openGraph` REMPLACE
 * celui de son parent au lieu de le compléter, image comprise : c'est la
 * règle de fusion des métadonnées de Next. L'image posée à la racine de la
 * langue ne servait donc qu'aux pages sans `openGraph` propre (l'accueil,
 * les pages légales). Partagées sur LinkedIn ou WhatsApp, Solutions, Équipe
 * ou Contact sortaient sans aperçu. Un fichier image dans le dossier de la
 * page passe, lui, AVANT ses métadonnées : il rétablit l'image.
 *
 * LES IMAGES (20/12/2026, refonte V2, variante « A » choisie par
 * Antonino) : UNE PAR PAGE ET PAR LANGUE, le héros de la page centré sur
 * le bleu nuit, avec un titre volontairement petit. Elles sont dessinées
 * par le navigateur à partir des vraies pages
 * (`scripts/generer-images-partage.mjs`, à relancer dès qu'un titre de
 * héros change) : `public/og/<langue>-<page>.jpg`, et leur texte
 * alternatif dans `og-alt.json`.
 */

const images: Record<string, Buffer> = {};

/** Une image JPEG de `public/og/`, servie telle quelle. */
export function ogImageFichier(fichier: string) {
  /* Lue une seule fois par processus, au premier rendu. */
  const image = (images[fichier] ??= readFileSync(join(process.cwd(), "public/og", fichier)));
  return new Response(new Uint8Array(image), { headers: { "Content-Type": "image/jpeg" } });
}

/** Le nom d'une image de partage de page : `fr-accueil`, `en-service-ai-automation`… */
export type ImagePartage = keyof typeof alts;

/** Le texte alternatif d'une image de partage. */
export const ogAltDe = (nom: ImagePartage) => alts[nom];

/** L'image de partage d'une page, servie telle quelle. */
export function ogImagePage(nom: ImagePartage) {
  return ogImageFichier(`${nom}.jpg`);
}

/** L'image d'une page à adresse variable (un service, une étude de cas) ;
 *  celle de l'accueil de la langue si le nom n'existe pas. */
export function imagePartage(langue: "fr" | "en", nom: string): ImagePartage {
  const complet = `${langue}-${nom}`;
  return complet in alts ? (complet as ImagePartage) : `${langue}-accueil`;
}
