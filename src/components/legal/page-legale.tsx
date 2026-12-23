import type { ReactNode } from "react";
import Link from "next/link";
import { Heros } from "@/components/sections/heros";
import { souder, titreHeros } from "@/components/sections/riche";
import { Shell } from "@/components/site/shell";
import { LEGAL, ROUTES, getContent, path, type LegalTexts, type Locale } from "@/content";

/**
 * LES DEUX PAGES LÉGALES, les mentions légales et la politique de
 * confidentialité : le titre, puis le sommaire à gauche, qui reste à l'écran
 * pendant la lecture, et les sections à droite.
 *
 * Le texte est dans `src/content/{fr,en}/legal.ts`. Les ancres `s1`, `s2`…
 * suivent l'ordre des sections.
 */
export function PageLegale({ locale, kind }: { locale: Locale; kind: keyof LegalTexts["updated"] }) {
  const { legal, pieces, site } = getContent(locale);
  const { updated, [kind]: sections } = LEGAL[locale];
  const notice = kind === "notice";
  const texte = (ligne: string) => texteLegal(ligne, locale, site.email);

  return (
    <Shell locale={locale} route={notice ? ROUTES.legalNotice : ROUTES.privacy}>
      <Heros nom={pieces.presentation} marges="170px 32px 80px">
        <h1 className="sy-h1">{titreHeros(notice ? legal.noticeTitre : legal.privacyTitre)}</h1>
      </Heros>
      <div className="sy-legal">
        <nav className="sy-sommaire" aria-label={legal.sommaire}>
          <p className="sy-label sy-label-bas">{legal.sommaire}</p>
          <ol className="sy-sommaire-liste">
            {sections.map(({ title }, i) => (
              <li key={title} className="sy-filet-haut">
                <a className="sy-sommaire-lien" href={`#s${i + 1}`}>
                  {title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="sy-legal-texte">
          {sections.map(({ title, blocks }, i) => (
            <section key={title} className="sy-legal-section" id={`s${i + 1}`}>
              <h2 className="sy-legal-titre sy-apparait">{title}</h2>
              {blocks.map((bloc, j) =>
                typeof bloc === "string" ? (
                  <p key={j} className="sy-legal-p">
                    {texte(bloc)}
                  </p>
                ) : (
                  <ul key={j} className="sy-legal-liste">
                    {bloc.list.map((ligne) => (
                      <li key={ligne}>{texte(ligne)}</li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}
          <p className="sy-legal-date">
            {legal.updated} {updated[kind]}
          </p>
        </div>
      </div>
    </Shell>
  );
}

/* Les marques d'écriture de `legal-shared.ts` : gras, adresse e-mail, lien,
   retour à la ligne. */
const MARQUES = /(\*\*[^*]+\*\*|\{email\}|<<[^|>]+\|[^>]+>>|\n)/;

/* Les liens d'une page légale vers l'autre. */
const PAGES: Record<string, string | undefined> = { "@privacy": ROUTES.privacy, "@notice": ROUTES.legalNotice };

/**
 * Le texte d'un paragraphe ou d'une ligne de liste, ses marques posées. Pas
 * `riche()` : le nom d'un cookie (« __cf_bm ») y serait pris pour un mot
 * surligné.
 */
function texteLegal(texte: string, locale: Locale, email: string): ReactNode {
  return souder(texte)
    .split(MARQUES)
    .map((morceau, i) => {
      if (i % 2 === 0) return morceau;
      if (morceau === "\n") return <br key={i} />;
      if (morceau.startsWith("**")) return <strong key={i}>{morceau.slice(2, -2)}</strong>;
      if (morceau === "{email}") {
        return (
          <a key={i} href={`mailto:${email}`}>
            {email}
          </a>
        );
      }
      const [libelle, adresse] = morceau.slice(2, -2).split("|");
      const page = PAGES[adresse];
      return page ? (
        <Link key={i} href={path(locale, page)}>
          {libelle}
        </Link>
      ) : (
        <a key={i} href={adresse}>
          {libelle}
        </a>
      );
    });
}
