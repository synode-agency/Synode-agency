"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { riche } from "@/components/sections/riche";
import type { ContactFormCopy } from "@/content";
import { isValidEmail } from "@/lib/form-rules";
import { ROUTES, path, type Locale } from "@/lib/routes";

/* Les trois champs, au nom que l'API attend, et leur identifiant dans la page. */
const CHAMPS = { name: "nom", email: "email", need: "message" } as const;
type Champ = keyof typeof CHAMPS;
type Erreurs = Partial<Record<Champ, string>>;
const NOMS = Object.keys(CHAMPS) as Champ[];

/* Vrai une fois la page prise en main par React, faux dans le HTML servi :
   le bouton d'envoi reste désactivé tant que l'envoi par script n'est pas
   prêt. */
const suivreRien = () => () => {};

/**
 * LE FORMULAIRE DE LA PAGE CONTACT : le nom et l'e-mail côte à côte, le
 * message sur toute la largeur. Trois règles d'envoi :
 *
 *  1. jamais de succès sans preuve : le serveur ne répond `ok` qu'après
 *     avoir ENREGISTRÉ la demande, puis la page Merci s'ouvre ;
 *  2. jamais le texte du visiteur effacé : en cas d'erreur, tout reste ;
 *  3. jamais deux envois : le bouton se verrouille pendant l'envoi.
 */
export function FormulaireContact({ locale, copy }: { locale: Locale; copy: ContactFormCopy }) {
  const { champs, erreurs: textes } = copy;
  const pret = useSyncExternalStore(suivreRien, () => true, () => false);
  const router = useRouter();
  const formulaire = useRef<HTMLFormElement>(null);
  const annonce = useRef<HTMLParagraphElement>(null);

  const [envoi, setEnvoi] = useState(false);
  const [erreurs, setErreurs] = useState<Erreurs>({});
  const [message, setMessage] = useState<string | null>(null);
  /* `null` tant qu'on ne sait pas : l'avertissement n'apparaît qu'une fois
     la réponse reçue, sinon il clignote au chargement. */
  const [configure, setConfigure] = useState<boolean | null>(null);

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

  /* Le message du site est en haut du formulaire, le bouton en bas. */
  useEffect(() => {
    if (message) annonce.current?.scrollIntoView({ block: "center" });
  }, [message]);

  /* Le focus va au premier champ fautif, qui annonce son message. */
  function signaler(trouvees: Erreurs) {
    setErreurs(trouvees);
    const premier = NOMS.find((nom) => trouvees[nom]);
    requestAnimationFrame(() => formulaire.current?.querySelector<HTMLElement>(`[name="${premier}"]`)?.focus());
  }

  async function envoyer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (envoi) return;

    const data = new FormData(event.currentTarget);
    const lire = (nom: string) => String(data.get(nom) ?? "").trim();
    const email = lire("email");
    setMessage(null);

    /* Validation dans le navigateur, pour le confort ; le serveur refait
       la même, c'est lui qui décide. */
    const trouvees: Erreurs = {
      name: lire("name") ? undefined : textes.name,
      email: !email ? textes.email : isValidEmail(email) ? undefined : textes.emailInvalide,
      need: lire("need").length < 10 ? textes.need : undefined,
    };
    if (NOMS.some((nom) => trouvees[nom])) return signaler(trouvees);

    setErreurs({});
    setEnvoi(true);
    let reussi = false;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: lire("name"), email, need: lire("need"), hp_ref: lire("hp_ref"), locale }),
      });

      if (res.ok) {
        /* Le bouton reste verrouillé pendant le chargement de la page
           Merci : un second clic créerait une deuxième demande. */
        reussi = true;
        router.push(path(locale, ROUTES.thanks));
        return;
      }

      const reponse = (await res.json().catch(() => ({}))) as { error?: string; fields?: string[] };
      const refuses = NOMS.filter((nom) => reponse.fields?.includes(nom));
      if (reponse.error === "invalid" && refuses.length) {
        const motifs = { name: textes.name, email: textes.emailInvalide, need: textes.need };
        signaler(Object.fromEntries(refuses.map((nom) => [nom, motifs[nom]])));
      } else if (res.status === 429) {
        /* La limite de la route, ou celle de Netlify, qui répond sans détail. */
        setMessage(textes.tropDEnvois);
      } else if (reponse.error === "not_configured") {
        setMessage(textes.nonConfigure);
      } else {
        setMessage(textes.serveur);
      }
    } catch {
      setMessage(textes.serveur);
    } finally {
      if (!reussi) setEnvoi(false);
    }
  }

  /* Ce que chaque champ a en commun : son identifiant, son nom, son état. */
  const attributs = (nom: Champ) => ({
    id: CHAMPS[nom],
    name: nom,
    required: true,
    placeholder: champs[nom].exemple,
    "aria-invalid": erreurs[nom] ? true : undefined,
    "aria-describedby": erreurs[nom] ? `${CHAMPS[nom]}-erreur` : undefined,
  });

  return (
    /* `method="post"` et le bouton désactivé tant que React n'a pas pris la
       main : sans ça, un clic trop tôt envoyait le formulaire en GET, avec
       les données dans l'adresse. */
    <form ref={formulaire} className="sy-formulaire sy-g2" method="post" noValidate onSubmit={envoyer}>
      <noscript>
        <p className="sy-message">{textes.sansJavascript}</p>
      </noscript>
      {message ? (
        <p ref={annonce} className="sy-message est-erreur" role="alert">
          {message}
        </p>
      ) : (
        configure === false && (
          <p className="sy-message" role="status">
            {textes.nonConfigure}
          </p>
        )
      )}

      <Bloc id={CHAMPS.name} label={champs.name.label} erreur={erreurs.name}>
        <input className="sy-champ" type="text" autoComplete="name" maxLength={120} {...attributs("name")} />
      </Bloc>
      <Bloc id={CHAMPS.email} label={champs.email.label} erreur={erreurs.email}>
        <input className="sy-champ" type="email" autoComplete="email" maxLength={200} {...attributs("email")} />
      </Bloc>
      <Bloc id={CHAMPS.need} label={champs.need.label} erreur={erreurs.need} large>
        <textarea className="sy-champ sy-champ-long" rows={6} maxLength={4000} {...attributs("need")} />
      </Bloc>

      {/* Le pot de miel : masqué à l'œil et au lecteur d'écran, hors du
          flux de tabulation ; seul un robot le remplit. */}
      <div className="sy-invisible" aria-hidden="true">
        <label htmlFor="piege">{copy.piege}</label>
        <input id="piege" name="hp_ref" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sy-formulaire-pied">
        <span className="sy-formulaire-note">{riche(copy.note)}</span>
        <button className="sy-bouton sy-souleve" type="submit" disabled={envoi || !pret}>
          {envoi ? copy.envoiEnCours : copy.envoyer}
        </button>
      </div>
    </form>
  );
}

/** Un champ, son nom au-dessus et son erreur dessous. */
function Bloc({ id, label, erreur, large = false, children }: { id: string; label: string; erreur?: string; large?: boolean; children: ReactNode }) {
  return (
    <div className={large ? "sy-champ-bloc sy-champ-large" : "sy-champ-bloc"}>
      <label htmlFor={id}>
        {riche(label)}
        <span className="sy-bleu" aria-hidden="true">
          {" "}
          *
        </span>
      </label>
      {children}
      {erreur && (
        <p className="sy-erreur" id={`${id}-erreur`}>
          {riche(erreur)}
        </p>
      )}
    </div>
  );
}
