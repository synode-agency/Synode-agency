import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { AppelFinal } from "@/components/sections/appel-final";
import { Fleche } from "@/components/sections/fleche";
import { riche } from "@/components/sections/riche";
import { Icone } from "@/components/services/icones";
import { AutresServices, DonneesService, FaqSplit, HerosService } from "@/components/services/pieces";
import { Shell } from "@/components/site/shell";
import { ROUTES, SERVICE_PAGES, path, type Locale } from "@/content";

/** Les deux pictogrammes des listes de la refonte : une coche (ce qu'on garde), une flèche (ce qu'on change). */
const COCHE = <path d="M20 6.5L9.5 17 4 11.5" />;
const FLECHE_HAUT = <path d="M7 17L17 7M8 7h9v9" />;

function ListeRefonte({ titre, items, trace, neuf = false }: { titre: string; items: readonly string[]; trace: ReactNode; neuf?: boolean }) {
  return (
    <div className={neuf ? "rf-c rf-n" : "rf-c"}>
      <p className="rf-l">{titre}</p>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <span>
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {trace}
              </svg>
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * LA PAGE « SITES WEB & APPLICATIONS MOBILES » DE LA REFONTE V2
 * (18/12/2026, maquette v6.12b).
 *
 * Dans l'ordre : le héros ; ce qu'on crée (centré, comme le héros) ; nos
 * sites clients ; la première impression (bleu nuit, une phrase
 * centrée) ; ce que ça change (à gauche, après le bleu nuit) ; la refonte
 * (bleu nuit, centrée) ; le déroulé ; la FAQ ; nos autres services ;
 * l'appel final. Textes : `src/content/{fr,en}/service-pages/`.
 */
export function ServiceWebPage({ locale }: { locale: Locale }) {
  const page = SERVICE_PAGES[locale].web;
  const { heros, offres, sites, gains, refonte, deroule } = page;
  const realisations = path(locale, ROUTES.work);

  return (
    <Shell locale={locale}>
      <DonneesService locale={locale} cle="web" description={page.metaDescription} />
      <div className="v2">
        <HerosService locale={locale} heros={heros} second={{ label: heros.sites, href: `#${sites.id}` }} />

        {/* CE QU'ON CRÉE : six offres et ce qui est toujours inclus. */}
        <section className="sec al-c">
          <div className="wrap">
            <div className="hrow hrow-s">
              <div className="head">
                <p className="kicker">{offres.etiquette}</p>
                <h2 className="t-sec">{riche(offres.titre)}</h2>
              </div>
              <p className="lead">{offres.texte}</p>
            </div>
            <div className="ofg">
              {offres.items.map((offre) => (
                <div key={offre.titre} className={offre.forme === "grande" ? "offer of-w of-big" : "offer"}>
                  <Icone nom={offre.icone} />
                  <h3>{offre.titre}</h3>
                  <p>{offre.texte}</p>
                  <p className="for">
                    <b>{offres.pour}</b> {offre.pour}
                  </p>
                </div>
              ))}
              <div className="offer of-w of-inc">
                <Icone nom={offres.inclus.icone} />
                <h3>{offres.inclus.titre}</h3>
                <ul className="of-t">
                  {offres.inclus.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p>{offres.inclus.note}</p>
              </div>
            </div>
          </div>
        </section>

        {/* NOS SITES CLIENTS. */}
        <section className="sec" id={sites.id}>
          <div className="wrap">
            <div className="hrow">
              <div className="head">
                <p className="kicker">{sites.etiquette}</p>
                <h2 className="t-sec">{riche(sites.titre)}</h2>
              </div>
              <Link href={realisations} className="pill bgl">
                <span className="pill-t">
                  {sites.tout}
                  <Fleche />
                </span>
              </Link>
            </div>
            <div className="work wk-g">
              {sites.items.map((site) => (
                <Link key={site.nom} href={realisations} className="wk wk-a">
                  <div className="wk-ph">
                    <Image src={site.image} alt={site.alt} width={1425} height={891} sizes="(max-width: 860px) 100vw, 620px" />
                  </div>
                  <div className="wk-b">
                    <p className="wk-c">{site.categorie}</p>
                    <h3>{site.nom}</h3>
                    {site.texte ? <p className="body">{site.texte}</p> : null}
                    <span className="lk">
                      {sites.voir}
                      <Fleche />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* LA PREMIÈRE IMPRESSION, en une phrase. */}
        <section className="nuit sec">
          <div className="voile" aria-hidden="true" />
          <div className="wrap rel center">
            <p className="t-sub role">{riche(page.impression)}</p>
          </div>
        </section>

        {/* CE QUE ÇA CHANGE. */}
        <section className="sec">
          <div className="wrap">
            <div className="head">
              <p className="kicker">{gains.etiquette}</p>
              <h2 className="t-sec">{riche(gains.titre)}</h2>
            </div>
            <div className="g4 gains">
              {gains.items.map((gain) => (
                <div key={gain.texte} className="offer">
                  <h3>{riche(gain.titre)}</h3>
                  <p>{gain.texte}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LA REFONTE : ce qu'on garde → ce qu'on change. */}
        <section className="nuit sec al-c">
          <div className="voile-d" aria-hidden="true" />
          <div className="wrap rel">
            <p className="kicker">{refonte.etiquette}</p>
            <div className="hrow hrow-s rf-hd">
              <div className="head">
                <h2 className="t-sec">{riche(refonte.titre)}</h2>
              </div>
              <p className="lead">{refonte.texte}</p>
            </div>
            <div className="rf">
              <ListeRefonte titre={refonte.garde.titre} items={refonte.garde.items} trace={COCHE} />
              <div className="rf-ar" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </div>
              <ListeRefonte titre={refonte.change.titre} items={refonte.change.items} trace={FLECHE_HAUT} neuf />
            </div>
          </div>
        </section>

        {/* DE L'IDÉE À LA MISE EN LIGNE. */}
        <section className="sec">
          <div className="wrap">
            <div className="head">
              <p className="kicker">{deroule.etiquette}</p>
              <h2 className="t-sec">{riche(deroule.titre)}</h2>
              <p className="lead">{deroule.texte}</p>
            </div>
            <ol className="etapes s6 light">
              {deroule.etapes.map((etape) => (
                <li key={etape.titre} className="etape">
                  {/* L'étiquette (« Gratuit ») à côté du titre, en petit (`.etape-l`). */}
                  <div className="etape-t">
                    <h3>{etape.titre}</h3>
                    {etape.etiquette && <span className="etape-l">{etape.etiquette}</span>}
                  </div>
                  <p>{etape.texte}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <FaqSplit locale={locale} items={page.faq} suite />
        <AutresServices locale={locale} actuel="web" />
        <AppelFinal locale={locale} titre={page.appelFinal.titre} texte={page.appelFinal.texte} />
      </div>
    </Shell>
  );
}
