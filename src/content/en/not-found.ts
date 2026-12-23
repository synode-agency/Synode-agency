import type { SiteContent } from "../types";

/** The 404 page in English. */
export const notFound = {
  etiquette: "Error 404",
  titre: "This page *does not exist.*",
  texte: "The link may be old, or the address may contain a typo.",
} as const satisfies SiteContent["notFound"];
