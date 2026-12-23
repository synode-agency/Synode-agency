import Link from "next/link";
import { Heros } from "@/components/sections/heros";
import { titreHeros } from "@/components/sections/riche";
import { Shell } from "@/components/site/shell";
import { getContent, homePath, type Locale } from "@/content";

/**
 * LA PAGE 404 : un seul écran, bleu nuit, avec un retour vers l'accueil.
 *
 * La 404 globale (`global-not-found.tsx`) sert TOUTES les adresses
 * inconnues, celles sous /en comprises, et ne sait pas laquelle a été
 * demandée : elle reste en français, la langue par défaut.
 */
export function PageIntrouvable({ locale }: { locale: Locale }) {
  const { notFound, pieces } = getContent(locale);

  return (
    <Shell locale={locale}>
      <Heros nom={notFound.etiquette} fond={<div className="sy-404-points" aria-hidden="true" />} marges="170px 32px 100px">
        <p className="sy-404-surtitre">{notFound.etiquette}</p>
        <h1 className="sy-h1 sy-h1-404">{titreHeros(notFound.titre)}</h1>
        <p className="sy-404-texte">{notFound.texte}</p>
        <Link className="sy-bouton sy-souleve" href={homePath(locale)}>
          {pieces.accueil}
        </Link>
      </Heros>
    </Shell>
  );
}
