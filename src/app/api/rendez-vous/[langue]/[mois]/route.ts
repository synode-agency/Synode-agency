import { NextResponse } from "next/server";
import { bookingUrl, cheminCal, lienCal } from "@/lib/cal-lien";
import type { Locale } from "@/lib/routes";

/**
 * LES HEURES DE RENDEZ-VOUS D'UN MOIS, demandées à Cal.com par NOTRE serveur
 * (26/12/2026). La page Contact montre ainsi son agenda dès l'arrivée, alors
 * que le navigateur du visiteur ne demande rien à un autre site avant un
 * clic : Cal.com ne reçoit que le nom de l'agenda et le mois, jamais
 * l'adresse IP ni le fuseau horaire du visiteur.
 *
 * `/api/rendez-vous/fr/2027-01` → `{ "debuts": ["2027-01-04T07:00:00.000Z", …] }`
 *
 * Le mois est lu avec un jour de plus de chaque côté : la page range ensuite
 * ces heures par jour, dans le fuseau du visiteur (`lib/cal-creneaux.ts`).
 *
 * La langue et le mois sont dans le chemin, et non après un « ? » : le cache
 * de l'hébergeur garde une réponse par adresse. Il la garde une minute, pour
 * ne pas interroger Cal.com à chaque visite.
 *
 * Derrière ce cache, la route garde elle aussi sa dernière réponse
 * (27/12/2026). Tous les visiteurs passent par notre serveur, donc par la
 * même limite chez Cal.com : quelqu'un qui appellerait l'adresse en boucle
 * n'obtient ainsi que deux appels par minute et par mois affiché, et si
 * Cal.com ne répond plus, l'agenda montre dix minutes encore les dernières
 * heures connues.
 */

/* L'API publique de Cal.com : sans clé, ouverte à tous. */
const API = "https://api.cal.com/v2/slots";
const VERSION = "2024-09-04";

/* Deux langues et quinze mois au plus : la table ne grossit pas. */
const memoire = new Map<string, { debuts: string[]; lu: number }>();
const FRAIS_MS = 30_000;
const SECOURS_MS = 10 * 60_000;

const reponseOk = (debuts: string[]) => NextResponse.json({ debuts }, { headers: { "Cache-Control": "public, max-age=0, s-maxage=60" } });
const refus = (status: number) => NextResponse.json({ error: "indisponible" }, { status, headers: { "Cache-Control": "no-store" } });
const jour = (annee: number, mois: number, numero: number) => new Date(Date.UTC(annee, mois - 1, numero)).toISOString().slice(0, 10);

export async function GET(_requete: Request, { params }: { params: Promise<{ langue: string; mois: string }> }) {
  const { langue, mois } = await params;
  const parties = /^(20\d{2})-(0[1-9]|1[0-2])$/.exec(mois);
  if (!parties || (langue !== "fr" && langue !== "en")) return refus(404);

  /* Du mois dernier à l'an prochain, pas plus loin. */
  const [annee, m] = [Number(parties[1]), Number(parties[2])];
  const maintenant = new Date();
  const ecart = (annee - maintenant.getUTCFullYear()) * 12 + (m - 1 - maintenant.getUTCMonth());
  if (ecart < -1 || ecart > 13) return refus(404);

  const url = bookingUrl(lienCal(langue satisfies Locale));
  const [compte, evenement, reste] = url ? cheminCal(url).split("/") : [];
  if (!compte || !evenement || reste) return refus(503);

  const cle = `${langue}/${mois}`;
  const garde = memoire.get(cle);
  const age = garde ? Date.now() - garde.lu : Infinity;
  if (garde && age < FRAIS_MS) return reponseOk(garde.debuts);

  const demande = new URLSearchParams({
    username: compte,
    eventTypeSlug: evenement,
    start: jour(annee, m, 0),
    end: jour(annee, m + 1, 1),
    timeZone: "UTC",
  });

  try {
    const reponse = await fetch(`${API}?${demande}`, {
      headers: { "cal-api-version": VERSION },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!reponse.ok) throw new Error(`réponse ${reponse.status}`);
    const jours = ((await reponse.json()) as { data?: unknown } | null)?.data;
    if (!jours || typeof jours !== "object" || Array.isArray(jours)) throw new Error("réponse inattendue");

    const debuts = Object.values(jours as Record<string, unknown>)
      .flatMap((liste) => (Array.isArray(liste) ? liste : []))
      .map((creneau) => (creneau as { start?: unknown } | null)?.start)
      .filter((debut): debut is string => typeof debut === "string" && !Number.isNaN(Date.parse(debut)))
      .sort();
    memoire.set(cle, { debuts, lu: Date.now() });
    return reponseOk(debuts);
  } catch (erreur) {
    console.error("[rendez-vous] Cal.com n'a pas répondu :", erreur instanceof Error ? erreur.message : erreur);
    return garde && age < SECOURS_MS ? reponseOk(garde.debuts) : refus(502);
  }
}
