"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import type { ContactFormCopy } from "@/content";
import { ROUTES, path, type Locale } from "@/lib/routes";
import { isValidEmail } from "@/lib/form-rules";
import { Fleche } from "@/components/sections/fleche";

type Champ = "name" | "email" | "need";

/* Vrai une fois la page prise en main par React, faux dans le HTML servi :
   le bouton d'envoi reste désactivé tant que l'envoi par script n'est pas
   prêt. */
const suivreRien = () => () => {};

/**
 * LE FORMULAIRE DE LA PAGE CONTACT (refonte V2, 19/12/2026, maquette
 * v6.12b) : nom et e-mail côte à côte, l'entreprise (facultative), le
 * sujet en pastilles (facultatif, un seul, aucun d'avance), le message.
 * La logique d'envoi est celle du formulaire précédent :
 *
 *  1. jamais de succès sans preuve : le serveur ne répond `ok` qu'après
 *     avoir ENREGISTRÉ la demande, puis la page Merci s'ouvre ;
 *  2. jamais le texte du visiteur effacé : en cas d'erreur, tout reste ;
 *  3. jamais deux envois : le bouton se verrouille pendant l'envoi.
 */
export function FormulaireContact({ locale, form }: { locale: Locale; form: ContactFormCopy }) {
  const f = form;
  const pret = useSyncExternalStore(suivreRien, () => true, () => false);
  const router = useRouter();
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);

  const [envoi, setEnvoi] = useState(false);
  const [erreurs, setErreurs] = useState<Champ[]>([]);
  /* Vide ou mal écrite : deux messages différents pour le même champ. */
  const [emailVide, setEmailVide] = useState(false);
  const [erreurForm, setErreurForm] = useState<string | null>(null);
  /* `null` tant qu'on ne sait pas : l'avertissement n'apparaît qu'une fois
     la réponse reçue, sinon il clignote au chargement. */
  const [configure, setConfigure] = useState<boolean | null>(null);
  const [sujet, setSujet] = useState<string | null>(null);

  useEffect(() => {
    let vivant = true;
    fetch("/api/contact")
      .then((r) => r.json())
      .then((d: { configured?: boolean }) => vivant && setConfigure(Boolean(d.configured)))
      .catch(() => vivant && setConfigure(false));
    return () => {
      vivant = false;
    };
  }, []);

  const err = (champ: Champ) => erreurs.includes(champ);

  async function envoyer(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (envoi) return;

    const data = new FormData(event.currentTarget);
    const lire = (k: string) => String(data.get(k) ?? "").trim();

    /* Validation dans le navigateur, pour le confort ; le serveur refait
       la même, c'est lui qui décide. */
    const locales: Champ[] = [];
    if (!lire("name")) locales.push("name");
    const email = lire("email");
    setEmailVide(!email);
    if (!email || !isValidEmail(email)) locales.push("email");
    if (lire("need").length < 10) locales.push("need");
    if (locales.length) {
      setErreurs(locales);
      setErreurForm(null);
      /* Le focus va au premier champ fautif, qui annonce son message. */
      formRef.current?.querySelector<HTMLElement>(`[name="${locales[0]}"]`)?.focus();
      return;
    }

    setErreurs([]);
    setErreurForm(null);
    setEnvoi(true);
    let reussi = false;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: lire("name"),
          email,
          company: lire("company"),
          topic: sujet ?? "",
          need: lire("need"),
          hp_ref: lire("hp_ref"),
          locale,
        }),
      });

      if (res.ok) {
        /* Le bouton reste verrouillé pendant le chargement de la page
           Merci : un second clic créerait une deuxième demande. */
        reussi = true;
        router.push(path(locale, ROUTES.thanks));
        return;
      }

      const reponse = (await res.json().catch(() => ({}))) as { error?: string; fields?: string[] };
      const champs = (reponse.fields ?? []).filter((c): c is Champ => c === "name" || c === "email" || c === "need");
      if (reponse.error === "invalid" && champs.length) {
        setErreurs(champs);
        requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(`[name="${champs[0]}"]`)?.focus());
      } else if (reponse.error === "rate_limited") {
        setErreurForm(f.errors.rateLimited);
      } else if (reponse.error === "not_configured") {
        setErreurForm(f.errors.notConfigured);
      } else {
        setErreurForm(f.errors.server);
      }
    } catch {
      setErreurForm(f.errors.server);
    } finally {
      if (!reussi) setEnvoi(false);
    }
  }

  const id = (nom: string) => `${uid}-${nom}`;
  const decrit = (...ids: (string | false)[]) => ids.filter(Boolean).join(" ") || undefined;

  return (
    /* `method="post"` et le bouton désactivé tant que React n'a pas pris la
       main : sans ça, un clic trop tôt envoyait le formulaire en GET, avec
       les données dans l'adresse. */
    <form ref={formRef} onSubmit={envoyer} noValidate className="form2 form3" method="post">
      <noscript>
        <p className="f2-note">
          {locale === "fr"
            ? "Ce formulaire a besoin de JavaScript. Écrivez-nous à contact@synode-agency.com."
            : "This form needs JavaScript. Write to us at contact@synode-agency.com."}
        </p>
      </noscript>
      {configure === false ? (
        <p role="status" className="f2-note">
          {f.errors.notConfigured}
        </p>
      ) : null}

      <div className="f2-r">
        <div className="f2">
          <label htmlFor={id("name")}>{f.fields.name.label}</label>
          <input
            id={id("name")}
            name="name"
            type="text"
            autoComplete="name"
            maxLength={120}
            required
            placeholder={f.fields.name.placeholder}
            aria-invalid={err("name") || undefined}
            aria-describedby={decrit(err("name") && id("name-err"))}
          />
          {err("name") ? (
            <p id={id("name-err")} className="f2-err">
              {f.errors.name}
            </p>
          ) : null}
        </div>
        <div className="f2">
          <label htmlFor={id("email")}>{f.fields.email.label}</label>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={200}
            required
            placeholder={f.fields.email.placeholder}
            aria-invalid={err("email") || undefined}
            aria-describedby={decrit(err("email") && id("email-err"))}
          />
          {err("email") ? (
            <p id={id("email-err")} className="f2-err">
              {emailVide ? f.errors.email : f.errors.emailInvalid}
            </p>
          ) : null}
        </div>
      </div>

      <div className="f2">
        <label htmlFor={id("company")}>
          {f.fields.company.label} <span>{f.fields.company.optional}</span>
        </label>
        <input
          id={id("company")}
          name="company"
          type="text"
          autoComplete="organization"
          maxLength={160}
          placeholder={f.fields.company.placeholder}
        />
      </div>

      <div className="f2">
        <p className="f2-l" id={id("topic")}>
          {f.fields.topic.label}
        </p>
        <div className="chips" role="group" aria-labelledby={id("topic")}>
          {f.fields.topic.options.map((option) => (
            <button
              key={option}
              type="button"
              className={sujet === option ? "chip on" : "chip"}
              aria-pressed={sujet === option}
              onClick={() => setSujet((s) => (s === option ? null : option))}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="f2">
        <label htmlFor={id("need")}>{f.fields.need.label}</label>
        <textarea
          id={id("need")}
          name="need"
          maxLength={4000}
          required
          placeholder={f.fields.need.placeholder}
          aria-invalid={err("need") || undefined}
          aria-describedby={decrit(id("need-hint"), err("need") && id("need-err"))}
        />
        <p id={id("need-hint")} className="f2-h">
          {f.fields.need.hint}
        </p>
        {err("need") ? (
          <p id={id("need-err")} className="f2-err">
            {f.errors.need}
          </p>
        ) : null}
      </div>

      {/* Le pot de miel : masqué à l'œil et au lecteur d'écran, hors du
          flux de tabulation ; seul un robot le remplit. */}
      <div aria-hidden="true" className="f2-trap">
        <label htmlFor={id("hp-ref")}>{locale === "fr" ? "Laisser vide" : "Leave empty"}</label>
        <input id={id("hp-ref")} name="hp_ref" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {/* `aria-live` : l'erreur est annoncée sans que le focus bouge. */}
      <div aria-live="polite" className="f2-live">
        {erreurForm ? <p className="f2-note f2-note-err">{erreurForm}</p> : null}
      </div>

      <button type="submit" className="pill bp f2-btn" disabled={envoi || !pret}>
        <span className="pill-t">
          {envoi ? f.sending : f.submit}
          {!envoi ? <Fleche /> : null}
        </span>
      </button>
      <p className="f2-rgpd">
        {f.privacyNote} <Link href={path(locale, ROUTES.privacy)}>{f.privacyLink}</Link>
      </p>
    </form>
  );
}
