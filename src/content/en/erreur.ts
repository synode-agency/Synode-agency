import type { Widen } from "../types";
import type { erreur as erreurFr } from "../fr/erreur";

/** The error page in English (see `../fr/erreur.ts`). */
export const erreur = {
  documentTitle: "Technical problem",
  titre: "A *technical* problem has occurred.",
  texte: "The page couldn’t be displayed. Please try again in a moment. If the problem persists, email us at",
  reessayer: "Try again",
  accueil: "Back to home",
} as const satisfies Widen<typeof erreurFr>;
