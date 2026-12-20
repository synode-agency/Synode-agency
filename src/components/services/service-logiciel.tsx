import Image from "next/image";
import Link from "next/link";
import { AppelFinal } from "@/components/sections/appel-final";
import { Fleche } from "@/components/sections/fleche";
import { riche } from "@/components/sections/riche";
import { Icone } from "@/components/services/icones";
import { AutresServices, DonneesService, FaqSplit, HerosService } from "@/components/services/pieces";
import { Shell } from "@/components/site/shell";
import { ROUTES, SERVICE_PAGES, bookingHref, path, type Locale } from "@/content";

/**
 * LA PAGE « DÉVELOPPEMENT LOGICIEL » DE LA REFONTE V2 (18/12/2026,
 * maquette v6.12b).
 *
 * Dans l'ordre : le héros ; les sept offres (centrées, comme le héros) ;
 * l'exemple Coory (bleu nuit, centré) ; le sur mesure seulement s'il le
 * faut (à gauche, après le bleu nuit) ; ce qui est compris (bleu nuit,
 * centré) ; le déroulement (à gauche) ; la FAQ ; nos autres services ;
 * l'appel final. Textes : `src/content/{fr,en}/service-pages/`.
 */
export function ServiceLogicielPage({ locale }: { locale: Locale }) {
  const page = SERVICE_PAGES[locale].software;
  const { heros, offres, exemple, conseil, compris, deroule } = page;

  return (
    <Shell locale={locale}>
      <DonneesService locale={locale} cle="software" description={page.metaDescription} />
      <div className="v2">
        <HerosService locale={locale} heros={heros} second={{ label: heros.exemple, href: `#${exemple.id}` }} />

        {/* CE QU'ON CONSTRUIT : sept offres. */}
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
              <div className="offer of-w of-x">
                <Icone nom={offres.reprise.icone} />
                <div>
                  <h3>{offres.reprise.titre}</h3>
                  <p>{offres.reprise.texte}</p>
                </div>
                <Link href={bookingHref(locale)} className="pill bp">
                  <span className="pill-t">
                    {offres.reprise.bouton}
                    <Fleche />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* UN EXEMPLE EN SERVICE : Coory. */}
        <section className="nuit sec al-c" id={exemple.id}>
          <div className="voile-d" aria-hidden="true" />
          <div className="wrap rel">
            <div className="head">
              <h2 className="t-sec">{riche(exemple.titre)}</h2>
            </div>
            <div className="feat">
              <div className="feat-ph" style={{ background: exemple.image.fond }}>
                <Image
                  className="fit"
                  src={exemple.image.src}
                  alt={exemple.image.alt}
                  width={exemple.image.largeur}
                  height={exemple.image.hauteur}
                  sizes="(max-width: 860px) 100vw, 56vw"
                />
              </div>
              <div className="feat-b">
                <p className="case-c">{exemple.categorie}</p>
                <h3 className="t-sub">{riche(exemple.nom)}</h3>
                <p className="body">{exemple.texte}</p>
                <ul className="check">
                  {exemple.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="ctas">
                  <Link href={path(locale, `${ROUTES.work}/coory`)} className="pill bgd">
                    <span className="pill-t">
                      {exemple.etude}
                      <Fleche />
                    </span>
                  </Link>
                  <Link href={path(locale, `${ROUTES.work}/nexus`)} className="lk">
                    {exemple.nexus}
                    <Fleche />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LE SUR MESURE, SEULEMENT S'IL LE FAUT. */}
        <section className="sec">
          <div className="wrap">
            <h2 className="t-sec">{riche(conseil.titre)}</h2>
            <div className="split conseil-g">
              <div>
                <p className="lead">{conseil.texte}</p>
              </div>
              <div>
                <ul className="advice">
                  {conseil.items.map((item) => (
                    <li key={item.besoin}>
                      <span>{item.besoin}</span>
                      <Fleche />
                      <b>{item.reponse}</b>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CE QUI EST COMPRIS DANS CHAQUE LOGICIEL. */}
        <section className="nuit sec">
          <div className="voile" aria-hidden="true" />
          <div className="wrap rel">
            <div className="head center">
              <h2 className="t-sec">{riche(compris.titre)}</h2>
            </div>
            <div className="g3 cpg">
              {compris.items.map((item) => (
                <div key={item.titre} className="mini">
                  <Icone nom={item.icone} />
                  <h3>{item.titre}</h3>
                  <p>{item.texte}</p>
                </div>
              ))}
            </div>
            <p className="own">{riche(compris.propriete)}</p>
          </div>
        </section>

        {/* COMMENT SE DÉROULE UN PROJET LOGICIEL. */}
        <section className="sec">
          <div className="wrap">
            <div className="head">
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
        <AutresServices locale={locale} actuel="software" />
        <AppelFinal locale={locale} titre={page.appelFinal.titre} texte={page.appelFinal.texte} />
      </div>
    </Shell>
  );
}
