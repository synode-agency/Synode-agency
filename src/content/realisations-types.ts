/**
 * LES PAGES RÉALISATIONS (refonte V2, maquette v6.12b) : la forme de leurs
 * textes, celle du français, que l'anglais doit suivre
 * (`src/content/{fr,en}/realisations.ts`).
 *
 * Convention des textes : un passage entre astérisques est en couleur
 * (`riche`).
 */
import type { Widen } from "./types";
import type { nexus, pageRealisations } from "./fr/realisations";

/** La page Réalisations de la refonte V2 : la forme du texte français. */
export type PageRealisations = Widen<typeof pageRealisations>;

/** Une étude de cas (Nexus ou Coory) : un seul gabarit, deux contenus ;
 *  la forme de l'étude française de Nexus. */
export type EtudeDeCas = Widen<typeof nexus>;
