import Image from "next/image";
import Link from "next/link";
import { AppelFinal } from "@/components/sections/appel-final";
import { Barre } from "@/components/sections/barre";
import { Etapes } from "@/components/sections/etapes";
import { Heros } from "@/components/sections/heros";
import { Icone } from "@/components/sections/icone";
import { Questions } from "@/components/sections/questions";
import { riche, titreHeros } from "@/components/sections/riche";
import { TemoignagesCartes } from "@/components/sections/temoignages-cartes";
import { SousTitre, Tete } from "@/components/sections/tete";
import { Shell } from "@/components/site/shell";
import { ROUTES, getContent, includedAnchor, path, servicePageHref, type Locale } from "@/content";
import { filAriane } from "@/lib/fil-ariane";
import { jsonLd } from "@/lib/json-ld";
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
      filAriane(locale, [{ nom: libelle, route: ROUTES.services }], `${adresse}#fil`),
    ],
  };

  return (
    <Shell locale={locale} route={ROUTES.services}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />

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
        <h1 className="sy-h1" style={{ fontSize: "clamp(40px, 5vw / var(--sy-z), 72px)" }}>
          {titreHeros(heros.titre)}
        </h1>
        <p className="sy-heros-texte">{heros.texte}</p>
      </Heros>

      <Barre num={1} nom={approche.nom} premiere />
      <section className="sy-section" style={{ padding: "92px 32px 96px" }}>
        <h2 className="sy-titre sy-apparait" style={{ fontSize: "clamp(36px, 4.1vw / var(--sy-z), 60px)" }}>
          {riche(approche.titre)}
        </h2>
        <SousTitre texte={approche.texte} largeur={760} />
      </section>

      <Barre num={2} nom={liste.nom} />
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

      <Barre num={3} nom={inclus.nom} id={includedAnchor(locale)} />
      <section className="sy-section">
        <Tete titre={inclus.titre} texte={inclus.texte} />
        <div className="sy-grille sy-grille-haut sy-grille-inclus">
          {INCLUS.map(({ cle, photo }) => (
            <CarteIncluse key={cle} photo={photo} voir={inclus.voir} {...inclus[cle]} />
          ))}
        </div>
        <p className="sy-note-centree sy-apparait">{inclus.suite}</p>
      </section>

      <Barre num={4} nom={chiffrage.nom} />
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

/**
 * UNE CHOSE INCLUSE : sa photo, son nom et une phrase. Au survol, ou au
 * toucher, le bleu nuit de la photo couvre la carte et porte l'explication
 * (reprise de l'ancien site, demande d'Antonino, 27/12/2026).
 *
 * Sans script, comme les questions : un `<details>` dont le bouton couvre
 * toute la carte ; `name` n'en laisse ouverte qu'une à la fois.
 */
function CarteIncluse({ photo, voir, titre, texte, detail }: { photo: string; voir: string; titre: string; texte: string; detail: string }) {
  return (
    <div className="sy-inclus sy-centre sy-apparait">
      <div className="sy-inclus-face">
        <Image className="sy-inclus-photo" src={photo} alt="" width={1200} height={900} sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 340px" />
        <h3 className="sy-inclus-titre">{titre}</h3>
        <p className="sy-gris-texte">{texte}</p>
      </div>
      <details className="sy-inclus-bascule" name="inclus">
        <summary>
          <span className="sy-invisible">
            {voir} ({titre})
          </span>
          <span className="sy-plus" aria-hidden="true">
            <Icone trace="M12 5v14M5 12h14" taille={18} epaisseur={1.6} />
          </span>
        </summary>
      </details>
      <div className="sy-inclus-detail sy-nuit">
        <p className="sy-inclus-titre" aria-hidden="true">
          {titre}
        </p>
        <p>{detail}</p>
      </div>
    </div>
  );
}
