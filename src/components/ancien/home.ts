import type { Locale } from "@/lib/routes";
import type { Widen } from "@/content/types";
import { home as fr } from "./home-fr";
import { home as en } from "./home-en";

/** Les anciens textes de l'accueil, le temps de refaire À propos et Réalisations. */
export type AncienHome = Widen<typeof fr>;
export const ancienHome: Record<Locale, AncienHome> = { fr, en };
