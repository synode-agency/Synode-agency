"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { AgendaCopy } from "@/content";
import { path, ROUTES, type Locale } from "@/lib/routes";
import { bookingUrl, lienCal } from "@/lib/cal-lien";
import { agendaCal } from "@/lib/cal-embed";
import { creneauxDuMois, lireLienCal, type JoursLibres } from "@/lib/cal-creneaux";
import { CHAMP_CAL_PROJET, lireProjet } from "@/lib/projet";
import { ChevronDroite, ChevronGauche, IconeDuree, IconeLangues, IconeVisio } from "./icones";

/* Lu dans le navigateur seulement (rien côté serveur) : la page est
   construite d'avance, et la date du serveur n'est pas celle du visiteur. */
const suivreRien = () => () => {};
const rienCoteServeur = () => null;
const deux = (n: number) => String(n).padStart(2, "0");
const cleMois = (d: Date) => `${d.getFullYear()}-${deux(d.getMonth() + 1)}`;
const cleJour = (d: Date) => `${cleMois(d)}-${deux(d.getDate())}`;
const lireAujourdhui = () => cleJour(new Date());
const decaler = (mois: string, n: number) => {
  const [a, m] = mois.split("-").map(Number);
  return cleMois(new Date(a, m - 1 + n, 1));
};
const dateDe = (jour: string) => {
  const [a, m, j] = jour.split("-").map(Number);
  return new Date(a, m - 1, j);
};
const majuscule = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/** L'espace de noms de l'agenda dans le script de Cal.com (un nouveau, numéroté, à chaque chargement). */
const ESPACE = "rdv";

/* LE FORMULAIRE DE CAL.COM AUX COULEURS DE LA CARTE : blanc, les gris et
   le bleu de la maquette (#325CA4 pour le jour et l'heure choisis). */
const COULEURS = {
  "cal-brand": "#325CA4",
  "cal-brand-emphasis": "#26467D",
  "cal-brand-text": "#FFFFFF",
  "cal-bg": "#FFFFFF",
  "cal-bg-emphasis": "#EAF0FA",
  "cal-bg-subtle": "#F5F7FB",
  "cal-bg-muted": "#F5F7FB",
  "cal-text": "#3C4556",
  "cal-text-emphasis": "#0B1424",
  "cal-text-subtle": "#5A6272",
  "cal-text-muted": "#8A93A3",
  "cal-border": "#E3E7EE",
  "cal-border-subtle": "#E3E7EE",
  "cal-border-booker": "transparent",
  "cal-border-booker-width": "1px",
  radius: "12px",
};

type Choix = { debut: string; libelle: string };

/**
 * L'AGENDA DE LA PAGE CONTACT (refonte V2, 19/12/2026, maquette v6.12b) :
 * la carte blanche « Appel découverte », avec le mois à gauche, les heures
 * du jour à droite, puis « Votre rendez-vous : … » et « Confirmer ».
 *
 * RIEN N'EST DEMANDÉ À CAL.COM AVANT LE CLIC (règle du 29/11/2026) :
 * - avant, le mois s'affiche sans jour de rendez-vous, et la colonne de
 *   droite propose « Afficher l'agenda » ;
 * - au clic, les jours et les heures viennent de Cal.com (`creneauxDuMois`,
 *   sans cookie) ; le premier jour possible est choisi d'avance, l'heure
 *   jamais ;
 * - « Confirmer » charge le FORMULAIRE DE CAL.COM pour l'heure choisie
 *   (son script officiel, `agendaCal`), à la place du mois ; « Choisir une
 *   autre heure » y revient ;
 * - si les heures ne viennent pas (Cal.com injoignable, son API changée),
 *   l'agenda complet de Cal.com prend la place (vue « secours »).
 * Le lien est celui de la langue de la page (`lienCal`) ; la phrase du
 * projet, si le visiteur en a écrit une, est transmise à Cal.com.
 */
export function AgendaContact({ locale, copy, id }: { locale: Locale; copy: AgendaCopy; id: string }) {
  const fr = locale === "fr";
  const langue = fr ? "fr-BE" : "en-GB";
  const url = bookingUrl(lienCal(locale));
  const projet = useSyncExternalStore(suivreRien, lireProjet, rienCoteServeur);
  if (url && projet) url.searchParams.set(CHAMP_CAL_PROJET, projet);
  /* Le chemin de l'événement (« synode/30min »), sans `/embed`. */
  const lien = url ? url.pathname.replace(/^\/+|\/+$/g, "").replace(/\/embed$/, "") : "";
  const compteCal = lien ? lireLienCal(lien) : null;
  const compte = compteCal?.compte;
  const evenement = compteCal?.evenement;

  const aujourdhui = useSyncExternalStore(suivreRien, lireAujourdhui, rienCoteServeur);
  const [vue, setVue] = useState<"ferme" | "calendrier" | "formulaire" | "secours">("ferme");
  const [moisChoisi, setMoisChoisi] = useState<string | null>(null);
  const mois = moisChoisi ?? (aujourdhui ? aujourdhui.slice(0, 7) : null);
  const [fuseau, setFuseau] = useState<{ id: string; nom: string } | null>(null);
  const [donnees, setDonnees] = useState<Record<string, JoursLibres>>({});
  const [jourChoisi, setJourChoisi] = useState<string | null>(null);
  const [choix, setChoix] = useState<Choix | null>(null);
  const [calPret, setCalPret] = useState(false);
  /* À l'ouverture, un mois sans rendez-vous passe au suivant (deux fois au
     plus) ; plus après un choix du visiteur. */
  const avance = useRef(0);
  const titreMois = useRef<HTMLElement>(null);
  const titreJour = useRef<HTMLParagraphElement>(null);
  const conteneur = useRef<HTMLDivElement>(null);
  /* Ce que le cadre de Cal.com montre déjà (l'heure, ou « secours ») : rien
     n'est rechargé deux fois. */
  const charge = useRef<string | null>(null);
  const numero = useRef(0);

  const formats = useMemo(
    () => ({
      mois: new Intl.DateTimeFormat(langue, { month: "long", year: "numeric" }),
      jour: new Intl.DateTimeFormat(langue, { weekday: "long", day: "numeric", month: "long" }),
      heure: new Intl.DateTimeFormat(langue, { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: fuseau?.id }),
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

  const secours = useCallback(() => {
    setCalPret(false);
    setVue("secours");
  }, []);

  const ouvrir = () => {
    if (!compte) {
      secours();
      return;
    }
    const id = Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Brussels";
    const nom = new Intl.DateTimeFormat(langue, { timeZoneName: "longGeneric", timeZone: id })
      .formatToParts(new Date())
      .find((p) => p.type === "timeZoneName")?.value;
    setFuseau({ id, nom: nom || id });
    avance.current = 2;
    setVue("calendrier");
    /* Le bouton cliqué disparaît : le focus va au mois. */
    requestAnimationFrame(() => titreMois.current?.focus({ preventScroll: true }));
  };

  /* Les jours et les heures du mois, lus chez Cal.com après le clic. */
  useEffect(() => {
    if (vue !== "calendrier" || !compte || !evenement || !fuseau || !mois || donnees[mois]) return;
    const arret = new AbortController();
    creneauxDuMois({ compte, evenement }, mois, fuseau.id, arret.signal).then(
      (jours) => {
        setDonnees((d) => ({ ...d, [mois]: jours }));
        if (avance.current > 0 && Object.keys(jours).length === 0) {
          avance.current -= 1;
          setMoisChoisi(decaler(mois, 1));
        }
      },
      () => {
        if (!arret.signal.aborted) secours();
      },
    );
    return () => arret.abort();
  }, [vue, compte, evenement, fuseau, mois, donnees, secours]);

  /* Le formulaire de Cal.com (ou son agenda complet, en secours). */
  useEffect(() => {
    const el = conteneur.current;
    if ((vue !== "formulaire" && vue !== "secours") || !el || !lien) return;
    const cle = vue === "formulaire" ? (choix?.debut ?? "") : "secours";
    if (charge.current !== cle) {
      charge.current = cle;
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
      const heure =
        vue === "formulaire" && choix
          ? (() => {
              const d = new Date(choix.debut);
              const jour = fuseau ? new Intl.DateTimeFormat("en-CA", { timeZone: fuseau.id }).format(d) : choix.debut.slice(0, 10);
              return { date: jour, month: jour.slice(0, 7), slot: d.toISOString() };
            })()
          : {};
      cal("inline", {
        elementOrSelector: el,
        calLink: lien,
        config: { layout: "month_view", theme: "light", ...heure, ...(projet ? { [CHAMP_CAL_PROJET]: projet } : {}) },
      });
      cal("ui", { theme: "light", hideEventTypeDetails: true, layout: "month_view", cssVarsPerTheme: { light: COULEURS } });
    }
    /* Filet : si Cal.com ne prévient pas, son cadre s'affiche quand même. */
    const filet = window.setTimeout(() => setCalPret(true), 10000);
    return () => window.clearTimeout(filet);
  }, [vue, choix, lien, projet, fuseau]);

  const ouvert = vue === "calendrier";
  const jours = mois ? donnees[mois] : undefined;
  const premier = jours ? (Object.keys(jours).sort()[0] ?? null) : null;
  const jourActif = jourChoisi && jours?.[jourChoisi] ? jourChoisi : premier;
  const libelleJour = (jour: string) => formats.jour.format(dateDe(jour));

  /* Les cases du mois, lundi d'abord, complétées jusqu'au dimanche. Avant
     la lecture de la date (le HTML servi), cinq semaines vides. */
  let cases: (number | null)[] = Array<null>(35).fill(null);
  let titre = "\u00a0";
  if (mois) {
    const [annee, numeroMois] = mois.split("-").map(Number);
    const decalage = (new Date(annee, numeroMois - 1, 1).getDay() + 6) % 7;
    const nbJours = new Date(annee, numeroMois, 0).getDate();
    cases = [...Array<null>(decalage).fill(null), ...Array.from({ length: nbJours }, (_, i) => i + 1)];
    while (cases.length % 7) cases.push(null);
    titre = majuscule(formats.mois.format(new Date(annee, numeroMois - 1, 1)));
  }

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
  };
  const changer = () => {
    charge.current = null;
    setVue("calendrier");
    requestAnimationFrame(() => titreJour.current?.focus({ preventScroll: true }));
  };

  const cal = vue === "formulaire" || vue === "secours";
  const heures = jourActif && jours ? jours[jourActif] : [];

  return (
    <div className="cal" id={id}>
      <div className="cal-h">
        <p className="cal-o">{copy.origine}</p>
        <h2 className="cal-t">{copy.titre}</h2>
        <p className="cal-m">
          <span>
            <IconeDuree />
            {copy.duree}
          </span>
          <span>
            <IconeVisio />
            {copy.visio}
          </span>
          <span>
            <IconeLangues />
            {copy.langues}
          </span>
        </p>
      </div>

      {cal ? (
        <div className="cal-emb">
          {!calPret ? (
            <p className="cal-st cal-charge" role="status">
              {vue === "formulaire" ? copy.chargementFormulaire : copy.chargement}
            </p>
          ) : null}
          <div ref={conteneur} className="cal-emb-c" data-pret={calPret ? "" : undefined} />
        </div>
      ) : (
        <div className="cal-b">
          <div>
            <div className="cal-mh">
              <b ref={titreMois} id={`${id}-mois`} tabIndex={-1} aria-live="polite">
                {titre}
              </b>
              <span className="cal-nav">
                <button
                  type="button"
                  aria-label={copy.moisPrecedent}
                  disabled={!ouvert || !mois || !aujourdhui || mois <= aujourdhui.slice(0, 7)}
                  onClick={() => aller(-1)}
                >
                  <ChevronGauche />
                </button>
                <button type="button" aria-label={copy.moisSuivant} disabled={!ouvert} onClick={() => aller(1)}>
                  <ChevronDroite />
                </button>
              </span>
            </div>
            <div className="cal-wd" aria-hidden="true">
              {copy.semaine.map((j) => (
                <span key={j}>{j}</span>
              ))}
            </div>
            <div className="cal-g" role="group" aria-labelledby={`${id}-mois`} aria-busy={ouvert && !jours}>
              {cases.map((n, i) => {
                if (n === null || !mois) return <span key={`vide-${i}`} className="cd pad" />;
                const cle = `${mois}-${deux(n)}`;
                const libre = ouvert && !!jours?.[cle];
                const actif = libre && cle === jourActif;
                const classes = ["cd", libre ? "av" : "off", actif ? "on" : "", cle === aujourdhui ? "today" : ""].filter(Boolean).join(" ");
                return (
                  <button
                    key={cle}
                    type="button"
                    className={classes}
                    disabled={!libre}
                    aria-pressed={libre ? actif : undefined}
                    aria-label={majuscule(libelleJour(cle))}
                    onClick={() => choisirJour(cle)}
                  >
                    {n}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="cal-s">
            {vue === "ferme" ? (
              <>
                <p className="cal-sd">{copy.fermeTitre}</p>
                <p className="cal-st">{copy.fermeTexte}</p>
                {lien ? (
                  <button type="button" className="pill bp cal-ouvrir" onClick={ouvrir}>
                    <span className="pill-t">{copy.afficher}</span>
                  </button>
                ) : null}
              </>
            ) : !jours ? (
              <p className="cal-st" role="status">
                {copy.chargementCreneaux}
              </p>
            ) : jourActif ? (
              <>
                <p ref={titreJour} id={`${id}-jour`} className="cal-sd" tabIndex={-1}>
                  {majuscule(libelleJour(jourActif))}
                </p>
                <div className={heures.length > 6 ? "cal-sl deux" : "cal-sl"} role="group" aria-label={copy.heures}>
                  {heures.map((debut) => {
                    const actif = choix?.debut === debut;
                    return (
                      <button
                        key={debut}
                        type="button"
                        className={actif ? "slotb on" : "slotb"}
                        aria-pressed={actif}
                        onClick={() => setChoix({ debut, libelle: `${libelleJour(jourActif)} ${copy.a} ${heureDe(debut)}` })}
                      >
                        {heureDe(debut)}
                      </button>
                    );
                  })}
                </div>
                {fuseau ? (
                  <p className="cal-tz">
                    {copy.fuseau}
                    {fr ? "\u00a0: " : ": "}
                    {fuseau.nom}
                  </p>
                ) : null}
              </>
            ) : (
              <>
                <p ref={titreJour} className="cal-sd" tabIndex={-1}>
                  {copy.aucunJour}
                </p>
                <button type="button" className="slotb cal-suiv" onClick={() => aller(1)}>
                  {copy.voirMoisSuivant}
                  <ChevronDroite />
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {vue !== "secours" ? (
        <div className="cal-f">
          <p>
            {copy.votreRdv}
            {fr ? "\u00a0: " : ": "}
            {choix ? <b>{choix.libelle}</b> : <span className="cal-vide">{copy.aucunChoix}</span>}
          </p>
          {vue === "formulaire" ? (
            <button type="button" className="pill bgl" onClick={changer}>
              <span className="pill-t">{copy.changer}</span>
            </button>
          ) : (
            <button type="button" className="pill bp" disabled={!choix} onClick={confirmer}>
              <span className="pill-t">{copy.confirmer}</span>
            </button>
          )}
        </div>
      ) : null}

      <p className="cal-n">
        {copy.note} <Link href={path(locale, ROUTES.privacy)}>{copy.noteLien}</Link>
        {url ? (
          <>
            {" · "}
            <a href={url.toString()} target="_blank" rel="noopener">
              {copy.direct}
              <span aria-hidden="true"> ↗</span>
            </a>
          </>
        ) : null}
      </p>
    </div>
  );
}
