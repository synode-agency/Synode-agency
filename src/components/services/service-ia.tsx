import Image from "next/image";
import Link from "next/link";
import { AppelFinal } from "@/components/sections/appel-final";
import { Fleche } from "@/components/sections/fleche";
import { riche } from "@/components/sections/riche";
import { Icone } from "@/components/services/icones";
import { CasUsage, NiveauxControle } from "@/components/services/ia-interactif";
import { AutresServices, DonneesService, FaqSplit, HerosService } from "@/components/services/pieces";
import { Shell } from "@/components/site/shell";
import { ROUTES, SERVICE_PAGES, path, type Locale } from "@/content";

/** La classe d'une offre selon sa forme : deux colonnes et titre plus grand, deux colonnes, ou une. */
const FORMES: Record<string, string> = { grande: "offer of-w of-big", large: "offer of-w", normale: "offer" };

/**
 * LA PAGE « IA & AUTOMATISATION » DE LA REFONTE V2 (18/12/2026, maquette
 * v6.12b).
 *
 * Dans l'ordre : le héros ; les quatre offres (centrées, comme le héros) ;
 * les cas d'usage en onglets ; le contrôle humain et le chemin d'une
 * tâche ; l'exemple Nexus (bleu nuit, centré) ; le démarrage d'un projet
 * (à gauche, après le bleu nuit) ; ce qu'on ne fera pas (bleu nuit,
 * centré) ; la FAQ ; nos autres services ; l'appel final. Textes :
 * `src/content/{fr,en}/service-pages/`.
 */
export function ServiceIaPage({ locale }: { locale: Locale }) {
  const page = SERVICE_PAGES[locale].ai;
  const { heros, offres, cas, controle, exemple, demarrage, refus } = page;

  return (
    <Shell locale={locale}>
      <DonneesService locale={locale} cle="ai" description={page.metaDescription} />
      <div className="v2">
        <HerosService locale={locale} heros={heros} second={{ label: heros.cas, href: `#${cas.id}` }} />

        {/* CE QU'ON MET EN PLACE : quatre offres. */}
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
                <div key={offre.titre} className={FORMES[offre.forme] ?? "offer"}>
                  <Icone nom={offre.icone} />
                  <h3>{offre.titre}</h3>
                  <p>{offre.texte}</p>
                  <p className="for">
                    <b>{offres.pour}</b> {offre.pour}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LES CAS D'USAGE, en onglets. */}
        <section className="sec suite" id={cas.id}>
          <div className="wrap">
            <div className="head">
              <p className="kicker">{cas.etiquette}</p>
              <h2 className="t-sec">{riche(cas.titre)}</h2>
              <p className="lead">{cas.texte}</p>
            </div>
            <CasUsage libelle={cas.libelle} savoir={cas.savoir} exemple={cas.exemple} items={cas.items} />
          </div>
        </section>

        {/* LE CONTRÔLE HUMAIN : le réglage, puis le chemin d'une tâche. */}
        <section className="sec suite">
          <div className="wrap">
            <div className="hrow hrow-s">
              <div className="head">
                <p className="kicker">{controle.etiquette}</p>
                <h2 className="t-sec">{riche(controle.titre)}</h2>
              </div>
              <p className="lead">{controle.texte}</p>
            </div>
            <NiveauxControle libelle={controle.libelle} depart={controle.depart} niveaux={controle.niveaux} />
            <h3 className="t-sub flow-t">{riche(controle.chemin.titre)}</h3>
            <ol className="etapes light flow">
              {controle.chemin.etapes.map((etape) => (
                <li key={etape.titre} className={etape.vous ? "etape me" : "etape"}>
                  <h3>{etape.titre}</h3>
                  <p>{etape.texte}</p>
                </li>
              ))}
            </ol>
            <p className="flow-n">{riche(controle.chemin.phrase)}</p>
          </div>
        </section>

        {/* UN EXEMPLE : Nexus. */}
        <section className="nuit sec al-c">
          <div className="voile-d" aria-hidden="true" />
          <div className="wrap rel">
            <div className="head">
              <h2 className="t-sec">{riche(exemple.titre)}</h2>
            </div>
            <div className="feat">
              <div className="feat-ph">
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
                  <Link href={path(locale, `${ROUTES.work}/nexus`)} className="pill bgd">
                    <span className="pill-t">
                      {exemple.etude}
                      <Fleche />
                    </span>
                  </Link>
                  <Link href={path(locale, `${ROUTES.work}/coory`)} className="lk">
                    {exemple.coory}
                    <Fleche />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COMMENT DÉMARRE UN PROJET IA. */}
        <section className="sec">
          <div className="wrap">
            <div className="head">
              <h2 className="t-sec">{riche(demarrage.titre)}</h2>
              <p className="lead">{demarrage.texte}</p>
            </div>
            <ol className="etapes light">
              {demarrage.etapes.map((etape) => (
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
            <p className="body etapes-n">{demarrage.note}</p>
          </div>
        </section>

        {/* CE QU'ON NE FERA PAS. */}
        <section className="nuit sec al-c">
          <div className="voile" aria-hidden="true" />
          <div className="wrap rel split">
            <div className="nope-hd">
              <h2 className="t-sec">{riche(refus.titre)}</h2>
              <p className="lead">{refus.texte}</p>
            </div>
            <ul className="nope">
              {refus.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <FaqSplit locale={locale} items={page.faq} />
        <AutresServices locale={locale} actuel="ai" />
        <AppelFinal locale={locale} titre={page.appelFinal.titre} texte={page.appelFinal.texte} />
      </div>
    </Shell>
  );
}
