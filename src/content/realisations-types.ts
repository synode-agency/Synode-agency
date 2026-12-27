/**
 * LES PAGES RÉALISATIONS : la forme de leurs textes, celle du français, que
 * l'anglais doit suivre (`src/content/{fr,en}/realisations.ts`).
 */
import type { Widen } from "./types";
import type { coory, nexus, pageRealisations } from "./fr/realisations";

export type PageRealisations = Widen<typeof pageRealisations>;
export type EtudeNexus = Widen<typeof nexus>;
export type EtudeCoory = Widen<typeof coory>;

/** Une étude de cas : la même page pour les deux ; seuls leurs mini-écrans et leur démo diffèrent (`key`). */
export type EtudeDeCas = EtudeNexus | EtudeCoory;
