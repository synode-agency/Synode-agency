import type { Widen } from "./types";
import type { logiciel } from "./fr/service-pages/logiciel";
import type { ia } from "./fr/service-pages/ia";
import type { integration } from "./fr/service-pages/integration";
import type { web } from "./fr/service-pages/web";

/**
 * LES PAGES DES SERVICES DE LA REFONTE V2 (18/12/2026, maquette v6.12b) :
 * chacune a sa forme, celle de sa version française. L'anglais la
 * respecte (`satisfies`) : une clé oubliée d'un côté casse la compilation.
 */
export type PageLogiciel = Widen<typeof logiciel>;
export type PageIa = Widen<typeof ia>;
export type PageIntegration = Widen<typeof integration>;
export type PageWeb = Widen<typeof web>;
