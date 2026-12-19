import type { SiteContent } from "../types";

/** The 404 page (V2 redesign, 19/12/2026). */
export const notFound = {
  etiquette: "Error 404",
  titre: "This page does not *exist*.",
  texte: "The link may be old, or the address may contain a typo.",
  accueil: "Back to home",
} as const satisfies SiteContent["notFound"];
