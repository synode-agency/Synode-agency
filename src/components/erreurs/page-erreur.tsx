"use client";

import Link from "next/link";
import { Heros } from "@/components/sections/heros";
import { titreHeros } from "@/components/sections/riche";
import { Enveloppe } from "@/components/site/enveloppe";
import { site as siteEn } from "@/content/en/common";
import { erreur as erreurEn } from "@/content/en/erreur";
import { site as siteFr } from "@/content/fr/common";
import { erreur as erreurFr } from "@/content/fr/erreur";
import { homePath, type Locale } from "@/lib/routes";

/**
 * LA PAGE D'ERREUR, affichée par `error.tsx` quand une page plante : le
 * même dessin que la 404. La page entière est remplacée, d'où l'enveloppe
 * refaite ici.
 *
 * Un composant client (les pages d'erreur de Next le sont) : il ne lit que
 * `common.ts` et `erreur.ts` de chaque langue, jamais l'index des contenus,
 * qui tirerait tout le texte du site dans le JavaScript de chaque page.
 *
 * « Réessayer » appelle `retry` (Next 16) : la page est redemandée au
 * serveur et réaffichée si elle passe.
 */
export function PageErreur({ locale, retry }: { locale: Locale; retry: () => void }) {
  const site = locale === "fr" ? siteFr : siteEn;
  const erreur = locale === "fr" ? erreurFr : erreurEn;

  return (
    <Enveloppe locale={locale} site={site}>
      <title>{`${erreur.documentTitle} · Synode Agency`}</title>
      <Heros nom={erreur.documentTitle} fond={<div className="sy-404-points" aria-hidden="true" />} marges="170px 32px 100px">
        <h1 className="sy-h1 sy-h1-404">{titreHeros(erreur.titre)}</h1>
        <p className="sy-404-texte">
          {erreur.texte}{" "}
          <a className="sy-lien-herite" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
        <div className="sy-ha-boutons" style={{ marginTop: 0 }}>
          <button className="sy-bouton sy-souleve" type="button" onClick={() => retry()}>
            {erreur.reessayer}
          </button>
          <Link className="sy-bouton-clair sy-souleve" href={homePath(locale)}>
            {erreur.accueil}
          </Link>
        </div>
      </Heros>
    </Enveloppe>
  );
}
