import type { SiteContent } from "@/content";
import { SectionNuit } from "@/components/site/section-nuit";
import { TitreAnime } from "@/components/site/titre-anime";
import { cx } from "@/lib/cx";
import s from "./methode-scroll.module.css";

/* Le « Comment nous chiffrons » de la page Services : l'ancienne méthode de
   l'accueil, que la refonte V2 a remplacée par cinq étapes. */
type Methode = SiteContent["services"]["pricing"];

/* Un nombre reste avec son unité : « 30 min. » ne se coupe pas. */
const insecable = (texte: string) => texte.replace(/(\d+) /g, "$1\u00a0");

/**
 * « NOTRE MÉTHODE », LA SECTION « COMMENT ÇA MARCHE » DE L'ACCUEIL
 * (25/11/2026, fiche « 4a · Une seule phrase » d'Antonino).
 *
 * L'en-tête est celui des services et des réalisations (`TitreAnime`) :
 * « Construisons la suite, » et une fin qui change en boucle.
 *
 * Les trois étapes forment un seul paragraphe, une étape par ligne (à la
 * place des numéros 01, 02, 03 : choix « A » d'Antonino sur maquettes, le
 * 25/11/2026). LISIBLE TOUT DE SUITE (12/12/2026, option 1 choisie par
 * Antonino après un retour extérieur : une seule phrase forte par page
 * s'écrit au défilement, celle de « Notre approche » sur l'accueil). Plus
 * de mots qui s'éclairent un à un ni de section fixée à l'écran : le
 * paragraphe arrive une fois par la gauche (`ScrollReveal`), puis la page
 * défile normalement.
 *
 * Le fond passe du blanc des réalisations au bleu nuit, d'un bloc sur tout
 * l'écran, comme des services (`SectionNuit`, avec le bas des réalisations) ;
 * il redevient clair à l'appel final.
 */
export function MethodeScroll({
  methode,
  nuit = "#realisations, #temoignages, #appel",
  className,
}: {
  methode: Methode;
  /** Les éléments qui passent au bleu nuit avec la section (`SectionNuit`,
   *  `aussi`) ; `false` : la section ne pose pas le bleu nuit elle-même,
   *  une section au-dessus s'en charge (page Services, 27/11/2026, où il
   *  commence à « Inclus dans chaque projet »). */
  nuit?: string | false;
  className?: string;
}) {
  return (
    <section id="etapes" className={cx(s.section, className)} aria-label={methode.label}>
      {/* LE SEUL PASSAGE AU BLEU NUIT DE L'ACCUEIL (26/11/2026, demande
          d'Antonino : trop de changements de fond). Il ne s'arrête plus :
          les témoignages et l'appel final restent dans ce bleu nuit, d'un
          seul fond, et la FAQ, blanche, le coupe d'une ligne nette sous
          l'appel. Le bas des réalisations bascule avec lui (jamais d'écran
          coupé en deux couleurs) ; en remontant, tout redevient blanc. */}
      {nuit !== false ? <SectionNuit aussi={nuit} /> : null}
      <div className={s.pin}>
        <div className={cx("section-heading home-section-heading", s.entete)}>
          <TitreAnime
            prefix={methode.title.prefix}
            rotating={methode.title.rotating}
            full={methode.title.full}
            fullEnd={methode.title.fullEnd}
          />
        </div>
        {/* Le texte arrive par la gauche (`ScrollReveal`, 26/11/2026,
            demande d'Antonino) ; le titre monte (`TitreAnime`). */}
        <p className={s.texte} data-rv-bloc="left">
          {methode.etapes.map((etape) => (
            <span key={etape.cle} className={s.etape}>
              <span className={s.mot}>{insecable(etape.debut)}</span>{" "}
              <span className={cx(s.mot, s.cle)}>{insecable(etape.cle)}</span>{" "}
              <span className={cx(s.mot, s.desc)}>{insecable(etape.description)}</span>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
