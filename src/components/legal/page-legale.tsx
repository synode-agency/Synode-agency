import { Fragment } from "react";
import Link from "next/link";
import { riche } from "@/components/sections/riche";
import { Shell } from "@/components/site/shell";
import { LEGAL, ROUTES, getContent, path, type Locale } from "@/content";

/**
 * LES PAGES LÉGALES DE LA REFONTE V2 (19/12/2026, maquette v6.12b) :
 * mentions légales et politique de confidentialité.
 *
 * - Le héros : bleu nuit, centré, le titre et la date de mise à jour.
 * - Le texte, sur blanc : à gauche, le sommaire, qui reste à l'écran sur
 *   ordinateur ; à droite, les sections numérotées, séparées d'un filet.
 *
 * Le dessin vient de la maquette, le TEXTE de `src/content/{fr,en}/legal.ts`
 * (celui de la maquette parle encore de la Smart : jamais repris). Le
 * numéro de chaque titre (« 1. Éditeur… ») est détaché pour être mis en
 * couleur, et retiré du sommaire.
 */
export function PageLegale({ locale, kind }: { locale: Locale; kind: "notice" | "privacy" }) {
  const { legal, site } = getContent(locale);
  const textes = LEGAL[locale];
  const notice = kind === "notice";
  const sections = (notice ? textes.notice : textes.privacy).map((section, i) => {
    const m = /^(\d+)\.\s+(.*)$/.exec(section.title);
    return { ...section, numero: m ? m[1] : String(i + 1), titre: m ? m[2] : section.title, ancre: `s${i + 1}` };
  });

  return (
    <Shell locale={locale}>
      <div className="v2">
        <section className="nuit lg-hd">
          <div className="voile" aria-hidden="true" />
          <div className="wrap rel heros center">
            <h1 className="t-hero">{riche(notice ? legal.noticeTitre : legal.privacyTitre)}</h1>
            <p className="lg-up">
              {legal.updated}
              {locale === "fr" ? "\u00a0: " : ": "}
              {textes.updated}
            </p>
          </div>
        </section>

        <section className="sec lg">
          <div className="wrap lg-g">
            <nav className="lg-nav" aria-label={legal.sommaire}>
              <p className="kicker">{legal.sommaire}</p>
              <ol>
                {sections.map((section) => (
                  <li key={section.ancre}>
                    <a href={`#${section.ancre}`}>{section.titre}</a>
                  </li>
                ))}
              </ol>
            </nav>
            <article className="lg-a">
              {sections.map((section) => (
                <section key={section.ancre} id={section.ancre} className="lg-s">
                  <h2>
                    <span>{section.numero}.</span> {section.titre}
                  </h2>
                  {section.blocks.map((bloc, j) =>
                    typeof bloc === "string" ? (
                      <p key={j}>
                        <TexteLegal texte={bloc} locale={locale} email={site.email} />
                      </p>
                    ) : (
                      <ul key={j}>
                        {bloc.list.map((item) => (
                          <li key={item}>
                            <TexteLegal texte={item} locale={locale} email={site.email} />
                          </li>
                        ))}
                      </ul>
                    ),
                  )}
                </section>
              ))}
            </article>
          </div>
        </section>
      </div>
    </Shell>
  );
}

/* Les marques d'écriture de `src/content/{fr,en}/legal.ts` (voir
   `legal-shared.ts`) : gras, adresse e-mail, lien externe ou vers l'autre
   page légale. Un retour à la ligne devient un saut de ligne (les adresses). */
const MARQUE = /(\*\*[^*]+\*\*|\{email\}|<<[^|>]+\|[^>]+>>)/g;

function TexteLegal({ texte, locale, email }: { texte: string; locale: Locale; email: string }) {
  return (
    <>
      {texte.split(MARQUE).map((morceau, i) => {
        if (!morceau) return null;
        if (morceau.startsWith("**") && morceau.endsWith("**")) return <strong key={i}>{morceau.slice(2, -2)}</strong>;
        if (morceau === "{email}")
          return (
            <a key={i} href={`mailto:${email}`}>
              {email}
            </a>
          );
        if (morceau.startsWith("<<") && morceau.endsWith(">>")) {
          const [libelle, href] = morceau.slice(2, -2).split("|");
          if (href === "@privacy")
            return (
              <Link key={i} href={path(locale, ROUTES.privacy)}>
                {libelle}
              </Link>
            );
          if (href === "@notice")
            return (
              <Link key={i} href={path(locale, ROUTES.legalNotice)}>
                {libelle}
              </Link>
            );
          return (
            <a key={i} href={href} rel="noopener noreferrer">
              {libelle}
            </a>
          );
        }
        return morceau.split("\n").map((ligne, j) => (
          <Fragment key={`${i}-${j}`}>
            {j > 0 ? <br /> : null}
            {ligne}
          </Fragment>
        ));
      })}
    </>
  );
}
