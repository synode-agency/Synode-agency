import type { Locale } from "./routes";

/**
 * LES HEURES DE RENDEZ-VOUS, CÔTÉ PAGE : la page Contact dessine son propre
 * agenda et demande les heures d'un mois à notre serveur
 * (`/api/rendez-vous/…`), qui les lit chez Cal.com. Elles arrivent en temps
 * universel ; elles sont rangées ici par jour, dans le fuseau du visiteur.
 *
 * Si elles n'arrivent pas, la fonction échoue : la page propose alors
 * d'ouvrir l'agenda chez Cal.com.
 */

/** Les heures libres d'un mois : pour chaque jour (« 2026-12-01 »), le début de chaque rendez-vous possible (ISO). */
export type JoursLibres = Record<string, string[]>;

/** Le jour d'une date dans un fuseau horaire : « 2026-12-01 ». */
export function jourDans(fuseau: string) {
  const format = new Intl.DateTimeFormat("en-GB", { timeZone: fuseau, year: "numeric", month: "2-digit", day: "2-digit" });
  return (date: Date) => {
    const parties = Object.fromEntries(format.formatToParts(date).map(({ type, value }) => [type, value]));
    return `${parties.year}-${parties.month}-${parties.day}`;
  };
}

/** « 2026-12 » → les heures libres de décembre 2026, par jour, dans le fuseau donné. */
export async function creneauxDuMois(locale: Locale, mois: string, fuseau: string, signal?: AbortSignal): Promise<JoursLibres> {
  const reponse = await fetch(`/api/rendez-vous/${locale}/${mois}`, { signal });
  if (!reponse.ok) throw new Error(`Rendez-vous : ${reponse.status}`);
  const { debuts } = (await reponse.json()) as { debuts: string[] };
  const jourDe = jourDans(fuseau);
  const jours: JoursLibres = {};
  for (const debut of debuts) {
    const jour = jourDe(new Date(debut));
    if (jour.startsWith(mois)) (jours[jour] ??= []).push(debut);
  }
  return jours;
}
