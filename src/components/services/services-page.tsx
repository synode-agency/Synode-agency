import Image from "next/image";
import Link from "next/link";
import { AppelFinal } from "@/components/sections/appel-final";
import { Barre } from "@/components/sections/barre";
import { Etapes } from "@/components/sections/etapes";
import { Heros } from "@/components/sections/heros";
import { Questions } from "@/components/sections/questions";
import { riche, titreHeros } from "@/components/sections/riche";
import { TemoignagesCartes } from "@/components/sections/temoignages-cartes";
import { SousTitre, Tete } from "@/components/sections/tete";
import { Shell } from "@/components/site/shell";
import { ROUTES, getContent, homePath, includedAnchor, path, servicePageHref, type Locale } from "@/content";
import { organizationName } from "@/lib/organization";
import { siteUrl } from "@/lib/site-url";
import { DossierService } from "./dossier-service";

/* Les quatre photos de ce qui est inclus dans chaque projet. */
const INCLUS = [
  { cle: "installation", photo: "/images/services/inclus-installation.webp" },
  { cle: "formation", photo: "/images/services/inclus-formation.webp" },
  { cle: "documentation", photo: "/images/services/inclus-documentation.webp" },
  { cle: "accompagnement", photo: "/images/services/inclus-accompagnement.webp" },
] as const;

/**
 * LA PAGE SERVICES : le héros et ses quatre liens ; notre approche ; les
 * quatre services en dossiers ; ce qui est inclus dans chaque projet ; le
 * chiffrage en trois étapes ; les témoignages ; l'appel final ; les
 * questions.
 */
export function ServicesPage({ locale }: { locale: Locale }) {
  const { site, pieces, services } = getContent(locale);
  const { heros, approche, liste, inclus, chiffrage, appel, questions } = services;

  /* LES DONNÉES STRUCTURÉES : la page est une collection des quatre
     services, rattachée au site et à l'agence de l'accueil (mêmes `@id`) ;
     puis le fil d'Ariane, Synode puis Services. */
  const adresse = `${siteUrl}${path(locale, ROUTES.services)}`;
  const libelle = site.nav.find(({ href }) => href === ROUTES.services)?.label ?? "Services";
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${adresse}#page`,
        url: adresse,
        name: services.metaTitle,
        description: services.metaDescription,
        inLanguage: locale === "fr" ? "fr-BE" : "en",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        breadcrumb: { "@id": `${adresse}#fil` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: site.services.map(({ key, nom }, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: nom,
            url: `${siteUrl}${servicePageHref(locale, key)}`,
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
    <Shell locale={locale} route={ROUTES.services}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <Heros
        nom={pieces.presentation}
        marges="170px 32px 80px"
        bas={
          <div className="sy-heros-liens sy-g4">
            {site.services.map(({ key, nom, note }) => (
              <Link key={key} className="sy-heros-lien" href={servicePageHref(locale, key)}>
                <strong className="sy-heros-lien-titre">{nom}</strong>
                <span className="sy-heros-lien-note">{note}</span>
              </Link>
            ))}
          </div>
        }
      >
        <h1 className="sy-h1" style={{ fontSize: "clamp(40px, 5vw, 72px)" }}>
          {titreHeros(heros.titre)}
        </h1>
        <p className="sy-heros-texte">{heros.texte}</p>
      </Heros>

      <Barre num={1} nom={approche.nom} note={approche.note} premiere />
      <section className="sy-section" style={{ padding: "92px 32px 96px" }}>
        <h2 className="sy-titre sy-apparait" style={{ fontSize: "clamp(36px, 4.1vw, 60px)" }}>
          {riche(approche.titre)}
        </h2>
        <SousTitre texte={approche.texte} largeur={760} />
      </section>

      <Barre num={2} nom={liste.nom} note={liste.note} />
      <section className="sy-gris">
        <div className="sy-section">
          <Tete titre={liste.titre} marge={60} />
          <div className="sy-g2" style={{ gap: "64px 28px" }}>
            {site.services.map(({ key, nom }) => (
              <DossierService key={key} locale={locale} service={key} nom={nom} />
            ))}
          </div>
        </div>
      </section>

      <Barre num={3} nom={inclus.nom} note={inclus.note} id={includedAnchor(locale)} />
      <section className="sy-section">
        <Tete titre={inclus.titre} texte={inclus.texte} />
        <div className="sy-grille sy-grille-haut">
          {INCLUS.map(({ cle, photo }) => (
            <div key={cle} className="sy-centre sy-apparait">
              <Image
                className="sy-inclus-photo"
                src={photo}
                alt=""
                width={1200}
                height={900}
                sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 340px"
              />
              <h3 className="sy-inclus-titre">{inclus[cle].titre}</h3>
              <p className="sy-gris-texte">{inclus[cle].texte}</p>
            </div>
          ))}
        </div>
        <p className="sy-note-centree sy-apparait">{inclus.suite}</p>
      </section>

      <Barre num={4} nom={chiffrage.nom} note={chiffrage.note} />
      <section className="sy-section">
        <Tete titre={chiffrage.titre} />
        <Etapes etapes={chiffrage.etapes} mot={pieces.etape} />
      </section>

      <TemoignagesCartes locale={locale} num={5} />
      <AppelFinal locale={locale} titre={appel.titre} texte={appel.texte} />
      <Questions locale={locale} num={6} questions={questions} />
    </Shell>
  );
}
