/**
 * LA PAGE À PROPOS : la forme de ses textes, celle du français, que
 * l'anglais doit suivre (`src/content/{fr,en}/a-propos.ts`).
 */
import type { Widen } from "./types";
import type { aPropos } from "./fr/a-propos";

export type PageAPropos = Widen<typeof aPropos>;
