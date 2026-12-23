import type { ReactNode } from "react";
import { getContent, type Locale } from "@/content";
import { Enveloppe } from "./enveloppe";

/**
 * L'enveloppe de toutes les pages, avec les textes de leur langue. `route`
 * est l'adresse française de la page (`ROUTES`) ; la 404 n'en a pas.
 */
export function Shell({ locale, route, children }: { locale: Locale; route?: string; children: ReactNode }) {
  return (
    <Enveloppe locale={locale} site={getContent(locale).site} route={route}>
      {children}
    </Enveloppe>
  );
}
