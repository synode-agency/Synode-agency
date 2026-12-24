import Link from "next/link";
import { Heros } from "@/components/sections/heros";
import { riche, titreHeros } from "@/components/sections/riche";
import { Shell } from "@/components/site/shell";
import { ROUTES, bookingHref, getContent, homePath, type Locale } from "@/content";

/**
 * LA PAGE MERCI : le message, les trois étapes qui suivent, et deux
 * boutons. Elle n'est atteinte qu'APRÈS un enregistrement réussi : le
 * formulaire n'y mène que sur une réponse `ok` du serveur.
 */
export function MerciPage({ locale }: { locale: Locale }) {
  const { thanks, site, pieces } = getContent(locale);

  /* `{telephone}` devient le numéro de Synode, en lien. */
  const avecTelephone = (texte: string) => {
    const [avant, apres] = texte.split("{telephone}");
    if (apres === undefined) return riche(avant);
    return (
      <>
        {avant}
        <a href={site.telephoneLien}>{site.telephone}</a>
        {apres}
      </>
    );
  };

  return (
    <Shell locale={locale} route={ROUTES.thanks}>
      <Heros nom={pieces.presentation}>
        <h1 className="sy-h1">{titreHeros(thanks.titre)}</h1>
        <p className="sy-heros-texte">{riche(thanks.texte)}</p>
      </Heros>
      <section className="sy-section">
        <div className="sy-etapes-ligne sy-trait" />
        <ol className="sy-etapes" style={{ gap: "36px 48px" }}>
          {thanks.etapes.map(({ titre, texte }, i) => (
            <li key={titre} className="sy-etape sy-apparait" style={{ paddingTop: 28 }}>
              <span className="sy-label">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="sy-merci-titre">{titre}</h2>
              <p className="sy-gris-texte">{avecTelephone(texte)}</p>
            </li>
          ))}
        </ol>
        <div className="sy-merci-boutons sy-apparait">
          <Link className="sy-bouton sy-souleve" href={bookingHref(locale)}>
            {pieces.reserver}
          </Link>
          <Link className="sy-bouton-contour sy-souleve" href={homePath(locale)}>
            {pieces.accueil}
          </Link>
        </div>
      </section>
    </Shell>
  );
}
