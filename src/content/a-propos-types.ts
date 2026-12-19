/**
 * LA PAGE À PROPOS (refonte V2, maquette v6.12b) : la forme de ses textes,
 * celle du français, que l'anglais doit suivre
 * (`src/content/{fr,en}/a-propos.ts`).
 *
 * Convention des textes : un passage entre astérisques est en couleur
 * (`riche`).
 */
import type { Widen } from "./types";
import type { aPropos } from "./fr/a-propos";

export type PageAPropos = Widen<typeof aPropos>;
