import Link from "next/link";
import { riche } from "@/components/sections/riche";
import { Shell } from "@/components/site/shell";
import { bookingHref, getContent, homePath, type Locale } from "@/content";

/**
 * LA PAGE MERCI DE LA REFONTE V2 (19/12/2026, maquette v6.12b) : le
 * message au centre du bleu nuit, « Revenir à l'accueil », puis les trois
 * étapes qui suivent, la dernière avec le téléphone et le bouton de l'appel.
 *
 * Elle n'est atteinte qu'APRÈS un enregistrement réussi : le formulaire
 * n'y mène que sur une réponse `ok` du serveur. Textes :
 * `src/content/{fr,en}/thanks.ts`.
 */
export function MerciPage({ locale }: { locale: Locale }) {
  const { thanks, site } = getContent(locale);
  const derniere = thanks.etapes.length - 1;

  return (
    <Shell locale={locale}>
      <div className="v2">
        <section className="nuit hsec ty">
          <div className="voile" aria-hidden="true" />
          <div className="wrap rel heros ty-g">
            <div className="ty-m">
              <h1 className="t-hero">{riche(thanks.titre)}</h1>
              <p className="lead">{thanks.texte}</p>
              <div className="ctas">
                <Link href={homePath(locale)} className="pill bgd">
                  <span className="pill-t">{thanks.accueil}</span>
                </Link>
              </div>
            </div>
            <ol className="ty-s">
              {thanks.etapes.map((etape, i) => {
                const [avant, apres] = etape.texte.split("{telephone}");
                return (
                  <li key={etape.titre}>
                    <span className="ty-n" aria-hidden="true">
                      {i + 1}
                    </span>
                    <div>
                      <h2>{etape.titre}</h2>
                      <p className="body">
                        {avant}
                        {apres !== undefined ? (
                          <>
                            <a href={site.telephoneLien}>{site.telephone}</a>
                            {apres}
                          </>
                        ) : null}
                      </p>
                      {i === derniere ? (
                        <Link href={bookingHref(locale)} className="pill bp">
                          <span className="pill-t">{site.cta}</span>
                        </Link>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      </div>
    </Shell>
  );
}
