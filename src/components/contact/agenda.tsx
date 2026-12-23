"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { AgendaCopy } from "@/content";
import { agendaCal } from "@/lib/cal-embed";
import { creneauxDuMois, lireLienCal, type JoursLibres } from "@/lib/cal-creneaux";
import { bookingUrl, lienCal } from "@/lib/cal-lien";
import { cx } from "@/lib/cx";
import { CHAMP_CAL_PROJET, lireProjet } from "@/lib/projet";
import { ANCHORS, ROUTES, path, type Locale } from "@/lib/routes";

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

/** Les cases d'un mois, lundi d'abord : des vides, puis les jours. */
function casesDuMois(mois: string): (number | null)[] {
  const [annee, m] = mois.split("-").map(Number);
  const decalage = (new Date(annee, m - 1, 1).getDay() + 6) % 7;
  const jours = new Date(annee, m, 0).getDate();
  return [...Array<null>(decalage).fill(null), ...Array.from({ length: jours }, (_, i) => i + 1)];
}

const PHOTOS = ["/equipe/antonino-lo-bianco.webp", "/equipe/killian-schoebben.webp"];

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
 * LA CARTE DU RENDEZ-VOUS, en bas du héros de la page Contact.
 *
 * RIEN N'EST DEMANDÉ À CAL.COM AVANT LE CLIC (règle du 29/11/2026) :
 * - fermée, elle montre les deux fondateurs, un texte et le bouton
 *   « Prendre rendez-vous » ; si le visiteur a écrit une phrase dans
 *   l'appel final d'une autre page, elle la reprend ;
 * - au clic, les jours et les heures viennent de Cal.com (`creneauxDuMois`,
 *   sans cookie) ; le premier jour possible est choisi d'avance, l'heure
 *   jamais ;
 * - « Confirmer » charge le FORMULAIRE DE CAL.COM pour l'heure choisie
 *   (son script officiel, `agendaCal`), à la place du mois ; « Choisir une
 *   autre heure » y revient ;
 * - si les heures ne viennent pas (Cal.com injoignable, son API changée),
 *   l'agenda complet de Cal.com prend la place (vue « secours »).
 * Le lien est celui de la langue de la page (`lienCal`) ; la phrase du
 * projet est transmise à Cal.com, dans ses notes.
 */
export function AgendaContact({ locale, copy, id, nouvelOnglet }: { locale: Locale; copy: AgendaCopy; id: string; nouvelOnglet: string }) {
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
  const boite = useRef<HTMLDivElement>(null);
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
  const libelleJour = (jour: string) => formats.jour.format(dateDe(jour));

  const secours = useCallback(() => {
    setCalPret(false);
    setVue("secours");
  }, []);

  /* La carte change de hauteur d'une vue à l'autre : elle reste à l'écran. */
  const montrerCarte = (block: ScrollLogicalPosition) => boite.current?.scrollIntoView({ block });

  const ouvrir = () => {
    if (!compte) {
      secours();
      return;
    }
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Brussels";
    const nom = new Intl.DateTimeFormat(langue, { timeZoneName: "longGeneric", timeZone: zone })
      .formatToParts(new Date())
      .find((p) => p.type === "timeZoneName")?.value;
    setFuseau({ id: zone, nom: nom || zone });
    avance.current = 2;
    setVue("calendrier");
    /* Le bouton cliqué disparaît : le focus va au mois. */
    requestAnimationFrame(() => {
      montrerCarte("nearest");
      titreMois.current?.focus({ preventScroll: true });
    });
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
    requestAnimationFrame(() => montrerCarte("start"));
  };
  const changer = () => {
    charge.current = null;
    setVue("calendrier");
    requestAnimationFrame(() => titreJour.current?.focus({ preventScroll: true }));
  };

  /* « · Ouvrir sur Cal.com ↗ », sous la carte fermée comme sous l'agenda. */
  const ailleurs = url && (
    <>
      {" · "}
      <a href={url.toString()} target="_blank" rel="noopener">
        {copy.direct} ↗<span className="sy-invisible"> {nouvelOnglet}</span>
      </a>
    </>
  );

  const fermee = (
    <>
      <div className="sy-rdv-photos">
        {PHOTOS.map((photo, i) => (
          <Image
            key={photo}
            className="sy-rdv-photo"
            src={photo}
            alt={copy.fondateurs[i]}
            width={1100}
            height={1100}
            sizes="70px"
            style={i > 0 ? { marginLeft: -14 } : undefined}
          />
        ))}
      </div>
      <h2 className="sy-rdv-titre">{copy.titre}</h2>
      <p className="sy-rdv-texte" style={projet ? { marginBottom: 12 } : undefined}>
        {copy.texte}
      </p>
      {projet && (
        <p className="sy-rdv-projet">
          <span>{copy.votreProjet}</span> {copy.guillemets[0]}
          {projet}
          {copy.guillemets[1]}
        </p>
      )}
      {lien && (
        <button className="sy-rdv-bouton" type="button" onClick={ouvrir}>
          {copy.bouton}
        </button>
      )}
      <p className="sy-rdv-liens">
        <a href={`#${ANCHORS.next}`}>{copy.enSavoirPlus}</a>
        {ailleurs}
      </p>
    </>
  );

  /* Une `key` pour le calendrier, une pour le cadre : Cal.com écrit dans le
     cadre, qui ne doit pas resservir de colonne au calendrier. */
  const calendrier = vue === "calendrier" && mois && (
    <div key="calendrier" className="sy-ag">
      <div>
        <div className="sy-ag-mois">
          <b ref={titreMois} id={`${id}-mois`} tabIndex={-1} aria-live="polite">
            {majuscule(formats.mois.format(dateDe(`${mois}-01`)))}
          </b>
          <span className="sy-ag-fleches">
            <button
              className="sy-ag-fleche"
              type="button"
              aria-label={copy.moisPrecedent}
              disabled={!aujourdhui || mois <= aujourdhui.slice(0, 7)}
              onClick={() => aller(-1)}
            >
              <Chevron trace="M8 2L4 6l4 4" />
            </button>
            <button className="sy-ag-fleche" type="button" aria-label={copy.moisSuivant} onClick={() => aller(1)}>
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
          <p className="sy-ag-etat" role="status">
            {copy.chargementHeures}
          </p>
        )}
        {jours && jourActif && (
          <>
            <p ref={titreJour} className="sy-ag-titre" tabIndex={-1}>
              {majuscule(libelleJour(jourActif))}
            </p>
            <div className={cx("sy-ag-heures", heures.length > 6 && "est-double")} role="group" aria-label={copy.heures}>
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
              {copy.fuseau} {fuseau?.nom}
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

  const cadre = (vue === "formulaire" || vue === "secours") && (
    <div key="cadre" className="sy-ag-cadre">
      {!calPret && (
        <p className="sy-ag-etat" role="status">
          {vue === "formulaire" ? copy.chargementFormulaire : copy.chargement}
        </p>
      )}
      <div ref={conteneur} className="sy-ag-cadre-cal" data-pret={calPret ? "" : undefined} />
    </div>
  );

  const ouverte = (
    <>
      <h2 className="sy-rdv-titre">{copy.titre}</h2>
      <p className="sy-ag-infos">
        {copy.infos.map((info) => (
          <span key={info}>{info}</span>
        ))}
      </p>
      {calendrier || cadre}
      {vue !== "secours" && (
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
      )}
      <p className="sy-ag-note">
        {copy.note} <Link href={path(locale, ROUTES.privacy)}>{copy.enSavoirPlus}</Link>
        {ailleurs}
      </p>
    </>
  );

  return (
    /* L'ancre est sur cette boîte, pas sur la carte : la carte glisse vers sa
       place en arrivant, et la page se serait arrêtée trop bas. */
    <div ref={boite} id={id} style={{ width: "100%", maxWidth: 860 }}>
      <div className="sy-rdv sy-entre">{vue === "ferme" ? fermee : ouverte}</div>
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
