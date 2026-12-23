import Link from "next/link";
import { bookingHref, getContent, type Locale } from "@/content";
import { cx } from "@/lib/cx";
import { Barre } from "./barre";
import { riche } from "./riche";
import { Tete } from "./tete";

type Question = { question: string; reponse: string };

/**
 * LES QUESTIONS FRÉQUENTES, avec leur barre numérotée : des `<details>`, qui
 * s'ouvrent sans script. La première est ouverte au départ. `serree` : des
 * marges un peu plus petites, comme le reste de la page.
 */
export function Questions({ locale, num, questions, serree = false }: { locale: Locale; num: number; questions: readonly Question[]; serree?: boolean }) {
  const { pieces } = getContent(locale);
  const { nom, reponses, titre, relance } = pieces.questions;

  return (
    <>
      <Barre num={num} nom={nom} note={`${questions.length} ${reponses}`} />
      <section className={cx("sy-section", serree && "sy-section-84")} id="faq">
        <Tete titre={titre} marge={44} />
        <div className="sy-faq sy-carte">
          {questions.map(({ question, reponse }, i) => (
            <details key={question} className="sy-faq-item" open={i === 0}>
              <summary className="sy-faq-question">
                <span className="sy-faq-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="sy-faq-intitule">{riche(question)}</span>
                <span className="sy-plus" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="sy-faq-reponse">{riche(reponse)}</p>
            </details>
          ))}
        </div>
        <div className="sy-faq-suite">
          <p className="sy-faq-relance">{relance}</p>
          <Link className="sy-bouton sy-souleve" href={bookingHref(locale)}>
            {pieces.reserver}
          </Link>
        </div>
      </section>
    </>
  );
}
