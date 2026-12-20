import Image from "next/image";
import Link from "next/link";
import { AppelFinal } from "@/components/sections/appel-final";
import { Fleche, FlecheExterne } from "@/components/sections/fleche";
import { riche } from "@/components/sections/riche";
import { CooryVisuel } from "@/components/site/realisations/coory-visuel";
import { NexusShowcase } from "@/components/site/realisations/nexus-showcase";
import { Shell } from "@/components/site/shell";
import { REALISATIONS, ROUTES, bookingHref, getContent, homePath, path, type EtudeDeCas, type Locale } from "@/content";
import { COORY_DEMO } from "@/lib/coory-demo";
import { organizationName } from "@/lib/organization";
import { siteUrl } from "@/lib/site-url";

type Ecran = EtudeDeCas["ecrans"][number];

/** Une capture dans sa fenêtre (la barre et ses trois points), puis sa légende. */
function Capture({ ecran, sizes, premiere = false }: { ecran: Ecran; sizes: string; premiere?: boolean }) {
  return (
    <figure className={premiere ? "cs-f cs-f1" : "cs-f"}>
      <div className="cs-w">
        <div className="cs-wb" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <Image src={ecran.image.src} alt={ecran.image.alt} width={ecran.image.largeur} height={ecran.image.hauteur} sizes={sizes} />
      </div>
      <figcaption>
        <b>{ecran.titre}</b> {ecran.texte}
      </figcaption>
    </figure>
  );
}

/**
 * LE GABARIT DES ÉTUDES DE CAS DE LA REFONTE V2 (18/12/2026, maquette
 * v6.12b) : Nexus et Coory, la même structure, deux contenus.
 *
 * Dans l'ordre : le héros (bleu nuit sur la hauteur de la fenêtre, le
 * titre, les boutons, puis l'illustration animée du site, qui déborde sur
 * le blanc) ; le contexte, « En bref » et ce qu'on a construit ; les
 * écrans, sur fond gris ; le téléphone (bleu nuit) ; la démo ; l'IA (bleu
 * nuit) ; les objectifs et l'autre étude de cas ; l'appel final.
 *
 * La démo de Coory : son adresse et ses identifiants viennent des
 * variables Netlify, jamais du code (`COORY_DEMO`). Sans adresse, pas de
 * bouton. Textes : `src/content/{fr,en}/realisations.ts`.
 */
export function EtudeDeCasPage({ locale, etude }: { locale: Locale; etude: EtudeDeCas }) {
  const { site } = getContent(locale);
  const { heros, demo, telephone, suivant } = etude;
  const nexus = etude.slug === "nexus";
  const [principal, ...deux] = etude.ecrans;
  const autre = REALISATIONS[locale].logiciels.items.find((item) => item.slug === suivant.slug);

  const coory = demo.lien === "coory";
  const lienDemo = coory ? COORY_DEMO.url : demo.lien;
  const identifiants =
    coory && COORY_DEMO.email && COORY_DEMO.password
      ? [
          { libelle: demo.adresse, valeur: COORY_DEMO.email },
          { libelle: demo.motDePasse, valeur: COORY_DEMO.password },
        ]
      : [];
  const boutonDemo = lienDemo ? (
    <a href={lienDemo} target="_blank" rel="noopener" className="pill bp">
      <span className="pill-t">
        {demo.bouton}
        <span className="sr-only"> {demo.nouvelOnglet}</span>
        <FlecheExterne />
      </span>
    </a>
  ) : null;

  /* Le fil d'Ariane, pour Google : Synode, Réalisations, l'étude. */
  const realisations = path(locale, ROUTES.work);
  const fil = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: organizationName, item: `${siteUrl}${homePath(locale)}` },
      { "@type": "ListItem", position: 2, name: REALISATIONS[locale].heros.etiquette, item: `${siteUrl}${realisations}` },
      { "@type": "ListItem", position: 3, name: etude.nom, item: `${siteUrl}${path(locale, `${ROUTES.work}/${etude.slug}`)}` },
    ],
  };

  return (
    <Shell locale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(fil) }} />
      <div className="v2">
        {/* LE HÉROS : le bleu nuit sur la hauteur de la fenêtre, du blanc
            dessous ; l'illustration à cheval sur les deux. */}
        <section className="nuit cs-hero" data-ill={etude.slug}>
          <div className="voile" aria-hidden="true" />
          <div className="cs-blanc" aria-hidden="true" />
          <div className="wrap rel heros center">
            <p className="kicker">{heros.etiquette}</p>
            <h1 className="t-hero l-1100">{riche(heros.titre)}</h1>
            <p className="lead">{heros.texte}</p>
            <div className="ctas">
              {boutonDemo}
              <Link href={bookingHref(locale)} className="pill bgd">
                <span className="pill-t">{site.rendezVous}</span>
              </Link>
            </div>
          </div>
          <div className="wrap cs-ill-w">
            {/* `data-teinte` (Nexus seulement) : son illustration, sombre,
                ignore la souris ; elle le dit donc à la barre, dont le logo et
                le ☰ passent en blanc au-dessus (voir `SiteHeader`). Celle de
                Coory a des zones vides sur le haut sombre : sans marque, la
                barre lit le fond réel. */}
            <div className={nexus ? "cs-ill cs-ill-nexus" : "cs-ill cs-ill-coory"} data-teinte={nexus ? "sombre" : undefined}>
              {nexus ? <NexusShowcase label={heros.illustration} /> : <CooryVisuel label={heros.illustration} adaptable />}
            </div>
          </div>
        </section>

        {/* LE CONTEXTE, « EN BREF » ET CE QU'ON A CONSTRUIT. */}
        <section className="sec">
          <div className="wrap">
            <div className="cs-ctx">
              <p className="kicker">{etude.contexte.etiquette}</p>
              <p className="cs-big">{riche(etude.contexte.texte)}</p>
            </div>
            <div className="cs-bref">
              <p className="kicker">{etude.enBref.etiquette}</p>
              <dl>
                {etude.enBref.lignes.map((ligne) => (
                  <div key={ligne.libelle}>
                    <dt>{ligne.libelle}</dt>
                    <dd>{ligne.valeur}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="cs-cons">
              <div className="head">
                <h2 className="t-sec">{riche(etude.construit.titre)}</h2>
              </div>
              <div className="cs-g4">
                {etude.construit.items.map((item) => (
                  <div key={item.titre} className="cs-it">
                    <h3>{item.titre}</h3>
                    <p className="body">{item.texte}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* LES ÉCRANS : une grande capture, puis deux côte à côte. */}
        <section className="sec cs-scr">
          <div className="wrap">
            <Capture ecran={principal} sizes="(max-width: 1920px) 92vw, 1760px" premiere />
            <div className="cs-two">
              {deux.map((ecran) => (
                <Capture key={ecran.titre} ecran={ecran} sizes="(max-width: 860px) 92vw, 46vw" />
              ))}
            </div>
          </div>
        </section>

        {/* SUR TÉLÉPHONE : bleu nuit, centré. */}
        <section className="nuit sec">
          <div className="voile" aria-hidden="true" />
          <div className="wrap rel cs-tel">
            <div className="cs-telt">
              <p className="kicker">{telephone.etiquette}</p>
              <h2 className="t-sec">{riche(telephone.titre)}</h2>
              <p className="lead">{telephone.texte}</p>
            </div>
            <div className="cs-tels">
              {telephone.items.map((item) => (
                <figure key={item.titre}>
                  <Image src={item.image.src} alt={item.image.alt} width={item.image.largeur} height={item.image.hauteur} sizes="250px" />
                  <figcaption>
                    <b>{item.titre}</b> {item.texte}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* LA DÉMO : le texte à gauche ; à droite, l'adresse (Nexus) ou les
            identifiants (Coory), et le bouton. */}
        <section className="sec">
          <div className="wrap">
            <div className="cs-demo">
              <div>
                <p className="kicker">{demo.etiquette}</p>
                <h2 className="t-sec">{riche(demo.titre)}</h2>
                <p className="body cs-dt">{demo.texte}</p>
              </div>
              {lienDemo || identifiants.length > 0 ? (
                <div className="cs-dp">
                  {identifiants.length > 0 ? (
                    <dl className="cs-ids">
                      {identifiants.map((id) => (
                        <div key={id.libelle}>
                          <dt>{id.libelle}</dt>
                          <dd>
                            <code>{id.valeur}</code>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : lienDemo ? (
                    <p className="cs-url">{lienDemo.replace(/^https?:\/\//, "").replace(/\/$/, "")}</p>
                  ) : null}
                  {boutonDemo}
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {/* L'IA : bleu nuit, centré, la phrase qui rassure en dernier. */}
        <section className="nuit sec">
          <div className="voile" aria-hidden="true" />
          <div className="wrap rel cs-ia">
            <h2 className="t-sec">{riche(etude.ia.titre)}</h2>
            <p className="lead">{etude.ia.texte}</p>
            <p className="cs-cit">{etude.ia.citation}</p>
          </div>
        </section>

        {/* LES OBJECTIFS, puis l'autre étude de cas. */}
        <section className="sec">
          <div className="wrap">
            <div className="head">
              <h2 className="t-sec">{riche(etude.objectifs.titre)}</h2>
            </div>
            <ul className="cs-obj">
              {etude.objectifs.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="small cs-on">{etude.objectifs.note}</p>
            <Link href={path(locale, `${ROUTES.work}/${suivant.slug}`)} className="cs-next">
              <div className="cs-nt">
                <p className="kicker">{suivant.etiquette}</p>
                <h2 className="t-sec">{suivant.nom}</h2>
                <p className="lead">{riche(suivant.phrase)}</p>
                <span className="lk">
                  {suivant.lien} <Fleche />
                </span>
              </div>
              {autre ? (
                <div className="cs-nph" style={{ background: autre.fond }}>
                  <Image src={autre.image.src} alt="" width={autre.image.largeur} height={autre.image.hauteur} sizes="(max-width: 860px) 92vw, 700px" />
                </div>
              ) : null}
            </Link>
          </div>
        </section>

        <AppelFinal locale={locale} titre={etude.appelFinal.titre} texte={etude.appelFinal.texte} />
      </div>
    </Shell>
  );
}
