import Image from "next/image";
import Link from "next/link";
import { AppelFinal } from "@/components/sections/appel-final";
import { riche } from "@/components/sections/riche";
import { FaqSplit } from "@/components/services/pieces";
import { Shell } from "@/components/site/shell";
import { Halos, Reflet, halo } from "@/components/site/verre";
import {
  ROUTES,
  bookingHref,
  getContent,
  homePath,
  includedAnchor,
  path,
  serviceAnchor,
  servicePageHref,
  type Locale,
} from "@/content";
import { organizationName } from "@/lib/organization";
import { siteUrl } from "@/lib/site-url";

/**
 * LA PAGE SERVICES DE LA REFONTE V2 (18/12/2026, maquette v6.12b,
 * « Services C »).
 *
 * Dans l'ordre : le héros bleu nuit ; ce qu'on nous demande souvent et
 * notre approche (centrés, comme le héros) ; les quatre services, photo et
 * texte en alternance ; inclus dans chaque projet ; comment nous chiffrons
 * (bleu nuit, centré) ; la FAQ (à gauche, après le bleu nuit) ; l'appel
 * final. Tous les textes viennent de `src/content/{fr,en}/services.ts`.
 *
 * EN VERRE LIQUIDE (maquette validée le 21/12/2026, « 2C ») : les quatre
 * services deviennent des cartes en verre qui s'empilent au défilement, la
 * photo et son nom à gauche, le texte à droite ; les cartes d'Inclus et des
 * tarifs, l'appel final et les boutons en verre ; un halo bleu très léger sur
 * le côté des sections blanches, deux le long des services.
 */
export function ServicesPage({ locale }: { locale: Locale }) {
  const { services: s, site } = getContent(locale);
  const { heros, approche, inclus, tarifs, faq, appelFinal } = s;

  /* LES DONNÉES STRUCTURÉES (04/12/2026, audit SEO) : la page, une
     collection (`CollectionPage`) des quatre services dans l'ordre de la
     page, chacun vers sa page, rattachée au site et à l'agence de l'accueil
     (mêmes `@id`) ; et le fil d'Ariane, Synode puis Services. */
  const adresse = `${siteUrl}${path(locale, ROUTES.services)}`;
  const libelle = site.nav.find((n) => n.href === ROUTES.services)?.label ?? "Services";
  const donnees = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${adresse}#page`,
        url: adresse,
        name: s.metaTitle,
        description: s.metaDescription,
        inLanguage: locale === "fr" ? "fr-BE" : "en",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        breadcrumb: { "@id": `${adresse}#fil` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: s.items.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.nom.replace(/\n/g, " "),
            url: `${siteUrl}${servicePageHref(locale, item.key)}`,
          })),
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
        {/* LE HÉROS, toute la hauteur de la fenêtre. */}
        <section className="nuit hsec">
          <div className="voile" aria-hidden="true" />
          <div className="wrap rel heros center">
            <p className="kicker">{heros.etiquette}</p>
            <h1 className="t-hero l-1100">{riche(heros.titre)}</h1>
            <p className="lead">{heros.texte}</p>
            <div className="ctas">
              <Link href={bookingHref(locale)} className="pill bp verre-bouton">
                <span className="pill-t">{site.rendezVous}</span>
              </Link>
              <Link href={path(locale, ROUTES.work)} className="pill bgd verre-bouton">
                <span className="pill-t">{heros.realisations}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* NOTRE APPROCHE, puis LES QUATRE SERVICES, sur le même blanc.
            (21/12/2026, demande d'Antonino) Plus de « Ce qu'on nous demande
            souvent » ni de ses pastilles au-dessus. */}
        <section className="sec a-halos">
          <Halos taches={[halo.gauche(8, 24), halo.droite(56, 24)]} />
          <div className="wrap">
            <div className="head center">
              <h2 className="t-sec">{riche(approche.titre, "dim-l")}</h2>
              <p className="lead">{approche.texte}</p>
            </div>

            {/* Chaque carte s'arrête un peu plus bas que la précédente
                (`top`) : elles s'empilent en laissant voir le haut de celles
                d'avant. Verre plus dépoli (`verre-givre`) : la carte du
                dessous reste floue, le texte lisible. Sous 900px, elles se
                suivent simplement. */}
            <div className="pile-g">
              {s.items.map((item, i) => (
                <article
                  key={item.key}
                  id={serviceAnchor(locale, item.key)}
                  className="pile verre verre-givre"
                  style={{ top: 104 + i * 26 }}
                >
                  <Reflet />
                  <div className="pile-ph">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 900px) 100vw, 40vw"
                      style={{ objectPosition: item.focus }}
                    />
                    <span className="verre-photo" aria-hidden="true" />
                    <p className="alt-name">{riche(item.nom)}</p>
                  </div>
                  <div className="pile-t">
                    <h2 className="t-sub">{riche(item.titre)}</h2>
                    <p className="lead">{item.texte}</p>
                    <ul className="check">
                      {item.livrables.map((livrable) => (
                        <li key={livrable}>{livrable}</li>
                      ))}
                    </ul>
                    <p className="ideal">
                      <b>{s.idealSi}</b> {item.ideal}
                    </p>
                    <div className="ctas">
                      <Link href={servicePageHref(locale, item.key)} className="pill bgl">
                        <span className="pill-t">
                          {s.decouvrir}
                        </span>
                      </Link>
                      {item.exemple && (
                        <Link href={path(locale, item.exemple.route)} className="lk">
                          {item.exemple.label}
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* INCLUS DANS CHAQUE PROJET : sur le même blanc. */}
        <section className="sec suite a-halos" id={includedAnchor(locale)}>
          <Halos taches={[halo.gauche(20)]} />
          <div className="wrap">
            <div className="hrow hrow-s">
              <div className="head">
                <p className="kicker">{inclus.etiquette}</p>
                <h2 className="t-sec">{riche(inclus.titre)}</h2>
              </div>
              <p className="lead">{inclus.texte}</p>
            </div>
            <div className="g4 inc-g">
              {inclus.items.map((carte) => (
                <div key={carte.titre} className="card inc verre">
                  <Reflet />
                  <div className="ph">
                    <Image src={carte.image} alt={carte.alt} width={1200} height={900} sizes="(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 25vw" />
                  </div>
                  <div className="inc-b">
                    <h3>{carte.titre}</h3>
                    <p>{carte.texte}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="body inc-n">{riche(inclus.abonnement)}</p>
          </div>
        </section>

        {/* COMMENT NOUS CHIFFRONS, en bleu nuit, centré. */}
        <section className="nuit sec">
          <div className="voile" aria-hidden="true" />
          <div className="wrap rel">
            <div className="head center">
              <p className="kicker">{tarifs.etiquette}</p>
              <h2 className="t-sec">{riche(tarifs.titre)}</h2>
              <p className="lead">{tarifs.texte}</p>
            </div>
            <ol className="price">
              {tarifs.etapes.map((etape) => (
                <li key={etape.titre} className="verre">
                  <Reflet />
                  <h3>{riche(etape.titre)}</h3>
                  <p>{etape.texte}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* LA FAQ : blanc après le bleu nuit, titre à gauche. */}
        <FaqSplit locale={locale} items={faq.items} halos={[halo.gauche(20)]} />

        <AppelFinal locale={locale} titre={appelFinal.titre} texte={appelFinal.texte} />
      </div>
    </Shell>
  );
}
