import Link from "next/link";
import { AppelFinal } from "@/components/sections/appel-final";
import { Fleche } from "@/components/sections/fleche";
import { riche } from "@/components/sections/riche";
import { Icone } from "@/components/services/icones";
import { AutresServices, DonneesService, FaqSplit, HerosService } from "@/components/services/pieces";
import { Shell } from "@/components/site/shell";
import { SERVICE_PAGES, bookingHref, type Locale } from "@/content";

/**
 * LA PAGE « INTÉGRATION & SYSTÈMES CONNECTÉS » DE LA REFONTE V2
 * (18/12/2026, maquette v6.12b).
 *
 * Dans l'ordre : le héros ; ce qu'on relie (centré, comme le héros) ; la
 * phrase du rôle de Synode ; Peppol (bleu nuit, centré) ; les exemples de
 * flux (à gauche, après le bleu nuit) ; les outils qui défilent (bleu
 * nuit, centré) ; le déroulé ; la FAQ ; nos autres services ; l'appel
 * final. Textes : `src/content/{fr,en}/service-pages/`.
 */
export function ServiceIntegrationPage({ locale }: { locale: Locale }) {
  const page = SERVICE_PAGES[locale].connect;
  const { heros, offres, peppol, flux, outils, deroule } = page;

  return (
    <Shell locale={locale}>
      <DonneesService locale={locale} cle="connect" description={page.metaDescription} />
      <div className="v2">
        <HerosService locale={locale} heros={heros} second={{ label: heros.peppol, href: `#${peppol.id}` }} />

        {/* CE QU'ON RELIE : cinq offres et la carte d'appel. */}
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
                <div key={offre.titre} className="offer">
                  <Icone nom={offre.icone} />
                  <h3>{offre.titre}</h3>
                  <p>{offre.texte}</p>
                  <ul className="of-t">
                    {offre.outils.map((outil) => (
                      <li key={outil}>{outil}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="offer of-d of-cta">
                <h3>{riche(offres.appel.titre)}</h3>
                <Link href={bookingHref(locale)} className="pill bp">
                  <span className="pill-t">
                    {offres.appel.bouton}
                    <Fleche />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* LE RÔLE DE SYNODE, en une phrase. */}
        <section className="sec suite">
          <div className="wrap center">
            <p className="t-sub role">{riche(page.role)}</p>
          </div>
        </section>

        {/* PEPPOL. */}
        <section className="nuit sec al-c" id={peppol.id}>
          <div className="voile-d" aria-hidden="true" />
          <div className="wrap rel">
            <div className="head">
              <p className="kicker">{peppol.etiquette}</p>
              <h2 className="t-sec">{riche(peppol.titre)}</h2>
              <p className="lead">{peppol.texte}</p>
              <div className="ctas pp-b">
                <Link href={bookingHref(locale)} className="pill bp">
                  <span className="pill-t">{peppol.bouton}</span>
                </Link>
              </div>
            </div>
            <div className="mini pp-c">
              <h3>{peppol.liste.titre}</h3>
              <ul className="check">
                {peppol.liste.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* EXEMPLES DE FLUX. */}
        <section className="sec">
          <div className="wrap">
            <div className="hrow hrow-s">
              <div className="head">
                <p className="kicker">{flux.etiquette}</p>
                <h2 className="t-sec">{riche(flux.titre)}</h2>
              </div>
              <p className="lead">{flux.texte}</p>
            </div>
            <div className="g3 flows">
              {flux.items.map((item) => (
                <div key={item.titre} className="flowc">
                  <h3>{item.titre}</h3>
                  <p>{item.texte}</p>
                  <ol className="fl">
                    {item.chemin.map((etape, i) => (
                      <li key={etape} className={i === item.chemin.length - 1 ? "end" : undefined}>
                        <i>{i + 1}</i>
                        <span>{etape}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LES OUTILS, en trois rangées qui défilent. */}
        <section className="nuit sec">
          <div className="voile" aria-hidden="true" />
          <div className="wrap rel center">
            <div className="head center">
              <p className="kicker">{outils.etiquette}</p>
              <h2 className="t-sec">{riche(outils.titre)}</h2>
            </div>
            <p className="lead tools-l">{outils.texte}</p>
          </div>
          <div className="tools">
            {outils.rangees.map((rangee, i) => (
              <div key={rangee[0]} className={i === 1 ? "mq mq-tools rev" : "mq mq-tools"}>
                <div className="mq-t">
                  <div className="mq-s">
                    {rangee.map((outil) => (
                      <span key={outil}>{outil}</span>
                    ))}
                  </div>
                  <div className="mq-s" aria-hidden="true">
                    {rangee.map((outil) => (
                      <span key={outil}>{outil}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* COMMENT SE DÉROULE UNE INTÉGRATION. */}
        <section className="sec">
          <div className="wrap">
            <div className="head">
              <p className="kicker">{deroule.etiquette}</p>
              <h2 className="t-sec">{riche(deroule.titre)}</h2>
              <p className="lead">{deroule.texte}</p>
            </div>
            <ol className="etapes light">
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
        <AutresServices locale={locale} actuel="connect" />
        <AppelFinal locale={locale} titre={page.appelFinal.titre} texte={page.appelFinal.texte} />
      </div>
    </Shell>
  );
}
