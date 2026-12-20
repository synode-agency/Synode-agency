import Image from "next/image";
import Link from "next/link";
import { AppelFinal } from "@/components/sections/appel-final";
import { Fleche } from "@/components/sections/fleche";
import { LogosClients } from "@/components/sections/logos-clients";
import { riche } from "@/components/sections/riche";
import { TemoignagesCartes } from "@/components/sections/temoignages-cartes";
import { Shell } from "@/components/site/shell";
import { REALISATIONS, ROUTES, getContent, homePath, path, type Locale } from "@/content";
import { organizationName } from "@/lib/organization";
import { siteUrl } from "@/lib/site-url";

/** Ce qu'on a fait, puis le statut s'il y en a un : deux lignes sous un filet. */
function Fait({ libelles, fait, statut }: { libelles: { fait: string; statut: string }; fait: string; statut?: string }) {
  return (
    <dl className="wk-dl">
      <div>
        <dt>
          <b>{libelles.fait}</b>
        </dt>{" "}
        <dd>{fait}</dd>
      </div>
      {statut ? (
        <div>
          <dt>
            <b>{libelles.statut}</b>
          </dt>{" "}
          <dd>{statut}</dd>
        </div>
      ) : null}
    </dl>
  );
}

/**
 * LA PAGE RÉALISATIONS DE LA REFONTE V2 (18/12/2026, maquette v6.12b).
 *
 * Dans l'ordre : le héros (bleu nuit, toute la hauteur de la fenêtre) et
 * le bandeau des logos des clients ; nos projets par catégorie (centrés,
 * comme le héros), les deux logiciels en grandes cartes qui mènent à leur
 * étude de cas, puis les quatre sites clients qui s'ouvrent dans un nouvel
 * onglet ; la déclaration (bleu nuit, une phrase centrée) ; les
 * témoignages de l'accueil (à gauche, après le bleu nuit) ; l'appel final.
 * Textes : `src/content/{fr,en}/realisations.ts`.
 */
export function RealisationsPage({ locale }: { locale: Locale }) {
  const page = REALISATIONS[locale];
  const { home, site } = getContent(locale);
  const { heros, projets, logiciels, sites } = page;

  /* LES DONNÉES STRUCTURÉES (04/12/2026, audit SEO) : la page, une
     collection (`CollectionPage`) de nos réalisations dans l'ordre de la
     page (les deux études de cas, puis les sites clients, à leur
     adresse), rattachée au site et à l'agence de l'accueil (mêmes `@id`) ;
     et le fil d'Ariane, Synode puis Réalisations. */
  const adresse = `${siteUrl}${path(locale, ROUTES.work)}`;
  const libelle = site.nav.find((n) => n.href === ROUTES.work)?.label ?? heros.etiquette;
  const donnees = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${adresse}#page`,
        url: adresse,
        name: page.meta.title,
        description: page.meta.description,
        inLanguage: locale === "fr" ? "fr-BE" : "en",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        breadcrumb: { "@id": `${adresse}#fil` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: [
            ...logiciels.items.map((projet) => ({ name: projet.nom, url: `${siteUrl}${path(locale, `${ROUTES.work}/${projet.slug}`)}` })),
            ...sites.items.map((client) => ({ name: client.nom, url: client.url })),
          ].map((element, i) => ({ "@type": "ListItem", position: i + 1, ...element })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${adresse}#fil`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: organizationName, item: `${siteUrl}${homePath(locale)}` },
          { "@type": "ListItem", position: 2, name: libelle, item: adresse },
        ],
      },
    ],
  };

  return (
    <Shell locale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees) }} />
      <div className="v2">
        {/* LE HÉROS, puis les logos des clients qui défilent en bas. */}
        <section className="nuit hsec hsec-mq">
          <div className="voile" aria-hidden="true" />
          <div className="wrap rel heros center rl-hd">
            <p className="kicker">{heros.etiquette}</p>
            <h1 className="t-hero l-1100">{riche(heros.titre)}</h1>
            <p className="lead">{heros.texte}</p>
          </div>
          <div className="rel rl-mq" role="group" aria-label={heros.logos}>
            <LogosClients logos={home.proof.logos} />
          </div>
        </section>

        {/* NOS PROJETS, PAR CATÉGORIE. */}
        <section className="sec al-c">
          <div className="wrap">
            <div className="hrow hrow-s">
              <div className="head">
                <h2 className="t-sec">{riche(projets.titre)}</h2>
              </div>
              <p className="lead">{projets.texte}</p>
            </div>

            <div className="cat">
              <h3>{logiciels.titre}</h3>
              <span>{logiciels.texte}</span>
            </div>
            {/* Nexus puis Coory montent l'un après l'autre (« carte », voir
                `ScrollReveal`). */}
            <div className="work" data-rv-groupe="carte" data-rv-pas="350">
              {logiciels.items.map((projet) => (
                <article key={projet.slug} className="wk w">
                  <div className="wk-ph" style={{ background: projet.fond }}>
                    <Image
                      src={projet.image.src}
                      alt={projet.image.alt}
                      width={projet.image.largeur}
                      height={projet.image.hauteur}
                      sizes="(max-width: 860px) 100vw, 58vw"
                    />
                  </div>
                  <div className="wk-b">
                    <p className="wk-c">{projet.categorie}</p>
                    <h3>{riche(projet.titre)}</h3>
                    <p className="body">{projet.texte}</p>
                    <div className="tags">
                      {projet.tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Fait libelles={projets} fait={projet.fait} statut={projet.statut} />
                    {projet.note ? <p className="wk-note">{projet.note}</p> : null}
                    <Link href={path(locale, `${ROUTES.work}/${projet.slug}`)} className="lk">
                      {projet.lien} <Fleche />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="cat">
              <h3>{sites.titre}</h3>
              <span>{sites.texte}</span>
            </div>
            <div className="work">
              {sites.items.map((client) => (
                <article key={client.nom} className="wk">
                  <div className="wk-ph">
                    <Image
                      src={client.image.src}
                      alt={client.image.alt}
                      width={client.image.largeur}
                      height={client.image.hauteur}
                      sizes="(max-width: 860px) 100vw, 620px"
                    />
                  </div>
                  <div className="wk-b">
                    <p className="wk-c">{client.categorie}</p>
                    <h3>{client.nom}</h3>
                    {client.texte ? <p className="body">{client.texte}</p> : null}
                    <div className="tags">
                      <span className="tag">{sites.tag}</span>
                    </div>
                    {client.fait ? <Fait libelles={projets} fait={client.fait} /> : null}
                    <a href={client.url} target="_blank" rel="noopener" className="lk">
                      {sites.ouvrir}
                      <span className="sr-only">
                        {" "}
                        {client.nom} {sites.nouvelOnglet}
                      </span>{" "}
                      <Fleche />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* LA DÉCLARATION : une phrase, centrée, sur le bleu nuit. */}
        <section className="nuit sec">
          <div className="voile" aria-hidden="true" />
          <div className="wrap rel center">
            <p className="t-sub role">{riche(page.declaration)}</p>
          </div>
        </section>

        {/* LES TÉMOIGNAGES DE L'ACCUEIL : à gauche, après le bleu nuit. */}
        <section className="sec al-l">
          <div className="wrap">
            <div className="head center">
              <p className="kicker">{home.temoignages.etiquette}</p>
              <h2 className="t-sec">{riche(home.temoignages.titre)}</h2>
            </div>
            <TemoignagesCartes items={home.temoignages.items} className="avis" />
          </div>
        </section>

        <AppelFinal locale={locale} titre={page.appelFinal.titre} texte={page.appelFinal.texte} />
      </div>
    </Shell>
  );
}
