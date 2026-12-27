"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { AgendaCopy } from "@/content";
import { creneauxDuMois, jourDans, type JoursLibres } from "@/lib/cal-creneaux";
import { agendaCal } from "@/lib/cal-embed";
import { bookingUrl, cheminCal, lienCal } from "@/lib/cal-lien";
import { cx } from "@/lib/cx";
import { CHAMP_CAL_PROJET, lireProjet } from "@/lib/projet";
import { ROUTES, path, type Locale } from "@/lib/routes";
import { Cellules } from "./cellules";

/* Lu dans le navigateur seulement (rien côté serveur) : la page est
   construite d'avance, et ni la date ni le fuseau du serveur ne sont ceux
   du visiteur. */
const suivreRien = () => () => {};
const rienCoteServeur = () => null;
const deux = (n: number) => String(n).padStart(2, "0");
const cleMois = (d: Date) => `${d.getFullYear()}-${deux(d.getMonth() + 1)}`;
const cleJour = (d: Date) => `${cleMois(d)}-${deux(d.getDate())}`;
const lireAujourdhui = () => cleJour(new Date());
const lireFuseau = () => Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Brussels";
const decaler = (mois: string, n: number) => {
  const [a, m] = mois.split("-").map(Number);
  return cleMois(new Date(a, m - 1 + n, 1));
};
const dateDe = (jour: string) => {
  const [a, m, j] = jour.split("-").map(Number);
  return new Date(a, m - 1, j);
};
const majuscule = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/** Les cases d'un mois, lundi d'abord : des vides, les jours, et des vides encore pour cinq semaines au moins. */
function casesDuMois(mois: string | null): (number | null)[] {
  const vides = (n: number) => Array<null>(Math.max(0, n)).fill(null);
  if (!mois) return vides(35);
  const [annee, m] = mois.split("-").map(Number);
  const decalage = (new Date(annee, m - 1, 1).getDay() + 6) % 7;
  const jours = new Date(annee, m, 0).getDate();
  return [...vides(decalage), ...Array.from({ length: jours }, (_, i) => i + 1), ...vides(35 - decalage - jours)];
}

const PHOTOS = ["/equipe/antonino-lo-bianco.webp", "/equipe/killian-schoebben.webp"];
const PICTOS_INFOS = ["duree", "visio", "langues"] as const;

/** L'espace de noms de l'agenda dans le script de Cal.com (un nouveau, numéroté, à chaque chargement). */
const ESPACE = "rdv";

/* LE FORMULAIRE DE CAL.COM AUX COULEURS DU SITE (celles de `synode.css`). */
const COULEURS = {
  "cal-brand": "#3A64AE",
  "cal-brand-emphasis": "#26467D",
  "cal-brand-text": "#FFFFFF",
  "cal-bg": "#FFFFFF",
  "cal-bg-emphasis": "#E4EDFB",
  "cal-bg-subtle": "#F4F6FA",
  "cal-bg-muted": "#F4F6FA",
  "cal-text": "#3F4A5E",
  "cal-text-emphasis": "#0B1424",
  "cal-text-subtle": "#5A6272",
  "cal-text-muted": "#5A6272",
  "cal-border": "#DFE4EC",
  "cal-border-subtle": "#DFE4EC",
  "cal-border-booker": "transparent",
  "cal-border-booker-width": "1px",
  radius: "12px",
};

type Choix = { debut: string; libelle: string };

/**
 * LA CARTE DU RENDEZ-VOUS, à cheval sur le bas du héros de la page Contact :
 * les deux fondateurs, les trois conditions, puis l'agenda, affiché tout de
 * suite (demande d'Antonino, 26/12/2026).
 *
 * LE NAVIGATEUR NE DEMANDE RIEN À CAL.COM AVANT UN CLIC (règle du
 * 29/11/2026) :
 * - les heures du mois viennent de notre serveur, qui les lit chez Cal.com
 *   (`creneauxDuMois`) ; le premier jour possible est choisi d'avance,
 *   l'heure jamais ;
 * - « Confirmer » charge le FORMULAIRE DE CAL.COM pour l'heure choisie (son
 *   script officiel, `agendaCal`), à la place du mois ; « Choisir une autre
 *   heure » y revient ;
 * - si les heures ne viennent pas, un lien ouvre l'agenda chez Cal.com.
 * Le lien est celui de la langue de la page (`lienCal`). Si le visiteur a
 * écrit une phrase dans l'appel final d'une autre page, la carte la reprend
 * et la transmet à Cal.com, dans ses notes.
 */
export function AgendaContact({ locale, copy, id, nouvelOnglet }: { locale: Locale; copy: AgendaCopy; id: string; nouvelOnglet: string }) {
  const fr = locale === "fr";
  const langue = fr ? "fr-BE" : "en-GB";
  const url = bookingUrl(lienCal(locale));
  const projet = useSyncExternalStore(suivreRien, lireProjet, rienCoteServeur);
  if (url && projet) url.searchParams.set(CHAMP_CAL_PROJET, projet);
  /* Le chemin du rendez-vous (« synode/30min »). */
  const lien = url ? cheminCal(url) : "";

  const aujourdhui = useSyncExternalStore(suivreRien, lireAujourdhui, rienCoteServeur);
  const fuseau = useSyncExternalStore(suivreRien, lireFuseau, rienCoteServeur);
  const [vue, setVue] = useState<"calendrier" | "formulaire" | "panne">(lien ? "calendrier" : "panne");
  const [moisChoisi, setMoisChoisi] = useState<string | null>(null);
  const mois = moisChoisi ?? (aujourdhui ? aujourdhui.slice(0, 7) : null);
  const [donnees, setDonnees] = useState<Record<string, JoursLibres>>({});
  const [jourChoisi, setJourChoisi] = useState<string | null>(null);
  const [choix, setChoix] = useState<Choix | null>(null);
  const [calPret, setCalPret] = useState(false);
  /* À l'arrivée, un mois sans rendez-vous passe au suivant (deux fois au
     plus) ; plus après un choix du visiteur. */
  const avance = useRef(2);
  const boite = useRef<HTMLDivElement>(null);
  const titreJour = useRef<HTMLParagraphElement>(null);
  const conteneur = useRef<HTMLDivElement>(null);
  /* L'heure que le cadre de Cal.com montre déjà : rien n'est rechargé deux fois. */
  const charge = useRef<string | null>(null);
  const numero = useRef(0);

  const formats = useMemo(
    () => ({
      mois: new Intl.DateTimeFormat(langue, { month: "long", year: "numeric" }),
      jour: new Intl.DateTimeFormat(langue, { weekday: "long", day: "numeric", month: "long" }),
      heure: new Intl.DateTimeFormat(langue, { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: fuseau ?? undefined }),
      fuseau: new Intl.DateTimeFormat(langue, { timeZoneName: "longGeneric", timeZone: fuseau ?? undefined }),
    }),
    [langue, fuseau],
  );
  /* « 9 h 30 » en français, « 09:30 » en anglais. */
  const heureDe = (debut: string) => {
    const parts = formats.heure.formatToParts(new Date(debut));
    const h = parts.find((p) => p.type === "hour")?.value ?? "";
    const m = parts.find((p) => p.type === "minute")?.value ?? "";
    return fr ? `${Number(h)}\u00a0h\u00a0${m}` : `${h}:${m}`;
  };
  const libelleJour = (jour: string) => formats.jour.format(dateDe(jour));
  const nomDuFuseau = () => formats.fuseau.formatToParts(new Date()).find((p) => p.type === "timeZoneName")?.value ?? fuseau;

  /* Les jours et les heures du mois affiché. */
  useEffect(() => {
    if (vue !== "calendrier" || !fuseau || !mois || donnees[mois]) return;
    const arret = new AbortController();
    creneauxDuMois(locale, mois, fuseau, arret.signal).then(
      (jours) => {
        setDonnees((d) => ({ ...d, [mois]: jours }));
        if (avance.current > 0 && Object.keys(jours).length === 0) {
          avance.current -= 1;
          setMoisChoisi(decaler(mois, 1));
        }
      },
      () => {
        if (!arret.signal.aborted) setVue("panne");
      },
    );
    return () => arret.abort();
  }, [vue, locale, fuseau, mois, donnees]);

  /* Le formulaire de Cal.com, pour l'heure confirmée. */
  useEffect(() => {
    const el = conteneur.current;
    if (vue !== "formulaire" || !el || !choix || !fuseau) return;
    if (charge.current !== choix.debut) {
      charge.current = choix.debut;
      numero.current += 1;
      el.replaceChildren();
      const cal = agendaCal(`${ESPACE}${numero.current}`);
      cal("on", {
        action: "linkReady",
        callback: () => {
          setCalPret(true);
          el.querySelector("iframe")?.focus();
        },
      });
      const debut = new Date(choix.debut);
      const jour = jourDans(fuseau)(debut);
      cal("inline", {
        elementOrSelector: el,
        calLink: lien,
        config: {
          layout: "month_view",
          theme: "light",
          date: jour,
          month: jour.slice(0, 7),
          slot: debut.toISOString(),
          ...(projet ? { [CHAMP_CAL_PROJET]: projet } : {}),
        },
      });
      cal("ui", { theme: "light", hideEventTypeDetails: true, layout: "month_view", cssVarsPerTheme: { light: COULEURS } });
    }
    /* Filet : si Cal.com ne prévient pas, son cadre s'affiche quand même. */
    const filet = window.setTimeout(() => setCalPret(true), 10000);
    return () => window.clearTimeout(filet);
  }, [vue, choix, lien, projet, fuseau]);

  const jours = mois ? donnees[mois] : undefined;
  const premier = jours ? (Object.keys(jours).sort()[0] ?? null) : null;
  const jourActif = jourChoisi && jours?.[jourChoisi] ? jourChoisi : premier;
  const heures = jourActif && jours ? jours[jourActif] : [];

  const aller = (n: number) => {
    if (!mois) return;
    avance.current = 0;
    setJourChoisi(null);
    setChoix(null);
    setMoisChoisi(decaler(mois, n));
  };
  const choisirJour = (jour: string) => {
    avance.current = 0;
    setJourChoisi(jour);
    setChoix(null);
  };
  const confirmer = () => {
    if (!choix) return;
    setCalPret(false);
    setVue("formulaire");
    /* La carte change de hauteur : elle reste à l'écran. */
    requestAnimationFrame(() => boite.current?.scrollIntoView({ block: "start" }));
  };
  const changer = () => {
    charge.current = null;
    setVue("calendrier");
    requestAnimationFrame(() => titreJour.current?.focus({ preventScroll: true }));
  };

  const surCal = (classe?: string) =>
    url && (
      <a className={classe} href={url.toString()} target="_blank" rel="noopener">
        {copy.direct} ↗<span className="sy-invisible"> {nouvelOnglet}</span>
      </a>
    );

  /* Une `key` pour le calendrier, une pour le cadre : Cal.com écrit dans le
     cadre, qui ne doit pas resservir de colonne au calendrier. */
  const calendrier = (
    <div key="calendrier" className="sy-ag">
      <div>
        <div className="sy-ag-mois">
          <b id={`${id}-mois`} aria-live="polite">
            {mois ? majuscule(formats.mois.format(dateDe(`${mois}-01`))) : "\u00a0"}
          </b>
          <span className="sy-ag-fleches">
            <button
              className="sy-ag-fleche"
              type="button"
              aria-label={copy.moisPrecedent}
              disabled={!mois || !aujourdhui || mois <= aujourdhui.slice(0, 7)}
              onClick={() => aller(-1)}
            >
              <Chevron trace="M8 2L4 6l4 4" />
            </button>
            <button className="sy-ag-fleche" type="button" aria-label={copy.moisSuivant} disabled={!mois} onClick={() => aller(1)}>
              <Chevron trace="M4 2l4 4-4 4" />
            </button>
          </span>
        </div>
        <div className="sy-ag-semaine" aria-hidden="true">
          {copy.semaine.map((j) => (
            <span key={j}>{j}</span>
          ))}
        </div>
        <div className="sy-ag-jours" role="group" aria-labelledby={`${id}-mois`} aria-busy={!jours}>
          {casesDuMois(mois).map((n, i) => {
            if (n === null) return <span key={`vide-${i}`} className="sy-ag-jour est-vide" />;
            const cle = `${mois}-${deux(n)}`;
            const libre = !!jours?.[cle];
            return (
              <button
                key={cle}
                className={cx("sy-ag-jour", libre && "est-libre", cle === aujourdhui && "est-aujourdhui")}
                type="button"
                disabled={!libre}
                aria-pressed={libre ? cle === jourActif : undefined}
                aria-label={majuscule(libelleJour(cle))}
                onClick={() => choisirJour(cle)}
              >
                {n}
              </button>
            );
          })}
        </div>
      </div>

      <div className="sy-ag-cote">
        {!jours && (
          /* La place des heures, le temps qu'elles arrivent. */
          <>
            <p className="sy-ag-titre" role="status">
              {mois ? copy.chargementHeures : "\u00a0"}
            </p>
            <noscript>
              <p className="sy-ag-fuseau">{copy.sansJavascript}</p>
            </noscript>
            <div className="sy-ag-heures est-attente" aria-hidden="true">
              {Array.from({ length: 21 }, (_, i) => (
                <span key={i} className="sy-ag-heure" />
              ))}
            </div>
          </>
        )}
        {jours && jourActif && (
          <>
            <p ref={titreJour} className="sy-ag-titre" tabIndex={-1}>
              {majuscule(libelleJour(jourActif))}
            </p>
            <div className="sy-ag-heures" role="group" aria-label={copy.heures}>
              {heures.map((debut) => (
                <button
                  key={debut}
                  className="sy-ag-heure"
                  type="button"
                  aria-pressed={choix?.debut === debut}
                  onClick={() => setChoix({ debut, libelle: `${libelleJour(jourActif)} ${copy.a} ${heureDe(debut)}` })}
                >
                  {heureDe(debut)}
                </button>
              ))}
            </div>
            <p className="sy-ag-fuseau">
              {copy.fuseau} {nomDuFuseau()}
            </p>
          </>
        )}
        {jours && !jourActif && (
          <>
            <p className="sy-ag-titre">{copy.aucunJour}</p>
            <button className="sy-ag-heure" type="button" style={{ padding: "0 22px" }} onClick={() => aller(1)}>
              {copy.voirMoisSuivant}
            </button>
          </>
        )}
      </div>
    </div>
  );

  const cadre = (
    <div key="cadre" className="sy-ag-cadre">
      {!calPret && (
        <p className="sy-ag-etat" role="status">
          {copy.chargementFormulaire}
        </p>
      )}
      <div ref={conteneur} className="sy-ag-cadre-cal" data-pret={calPret ? "" : undefined} />
    </div>
  );

  return (
    /* L'ancre est sur cette boîte, pas sur la carte : la carte glisse vers sa
       place en arrivant, et la page se serait arrêtée trop bas. */
    <div ref={boite} id={id} className="sy-rdv-boite">
      <div className="sy-rdv sy-entre">
        <div className="sy-rdv-photos">
          {PHOTOS.map((photo, i) => (
            <Image key={photo} className="sy-rdv-photo" src={photo} alt={copy.fondateurs[i]} width={1100} height={1100} sizes="90px" />
          ))}
        </div>
        <h2 className="sy-rdv-titre">{copy.titre}</h2>
        <p className="sy-rdv-texte">{copy.texte}</p>
        <Cellules cellules={PICTOS_INFOS.map((picto, i) => ({ cle: picto, picto, contenu: copy.infos[i] }))} />

        <div className="sy-rdv-corps">
          {projet && (
            <p className="sy-rdv-projet">
              <span>{copy.votreProjet}</span> {copy.guillemets[0]}
              {projet}
              {copy.guillemets[1]}
            </p>
          )}
          {vue === "calendrier" && calendrier}
          {vue === "formulaire" && cadre}
          {vue === "panne" ? (
            <div className="sy-ag-panne" role="status">
              <p>{copy.panne}</p>
              {surCal("sy-bouton")}
            </div>
          ) : (
            <>
              <div className="sy-ag-pied">
                <p>
                  {copy.votreRdv} {choix ? <b>{choix.libelle}</b> : <span>{copy.aucunChoix}</span>}
                </p>
                {vue === "formulaire" ? (
                  <button className="sy-bouton-contour" type="button" onClick={changer}>
                    {copy.changer}
                  </button>
                ) : (
                  <button className="sy-bouton" type="button" disabled={!choix} onClick={confirmer}>
                    {copy.confirmer}
                  </button>
                )}
              </div>
              <p className="sy-ag-note">
                {copy.note} <Link href={path(locale, ROUTES.privacy)}>{copy.enSavoirPlus}</Link> · {surCal()}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Chevron({ trace }: { trace: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d={trace} />
    </svg>
  );
}
