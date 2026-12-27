import Image from "next/image";
import Link from "next/link";
import { AppelFinal } from "@/components/sections/appel-final";
import { Barre } from "@/components/sections/barre";
import { Heros } from "@/components/sections/heros";
import { Icone } from "@/components/sections/icone";
import { LogosClients } from "@/components/sections/logos-clients";
import { Questions } from "@/components/sections/questions";
import { riche, titreHeros } from "@/components/sections/riche";
import { TemoignagesCartes } from "@/components/sections/temoignages-cartes";
import { SousTitre, Tete } from "@/components/sections/tete";
import { VignetteEtude } from "@/components/sections/vignette-etude";
import { Shell } from "@/components/site/shell";
import { A_PROPOS, CASES, ROUTES, bookingHref, getContent, path, type Locale } from "@/content";
import { jsonLd } from "@/lib/json-ld";
import { organizationAlternateName, organizationName, sameAsField } from "@/lib/organization";
import { siteUrl } from "@/lib/site-url";
import { CartesServices } from "./cartes-services";
import { FilDuHeros } from "./fil-du-heros";
import { MotEcrit } from "./mot-ecrit";

/**
 * L'ACCUEIL : le héros, son fil animé et les logos des clients ; notre
 * méthode en trois photos ; les quatre services ; deux réalisations ; les
 * étapes ; les témoignages ; l'appel final ; les questions.
 */
export function AccueilPage({ locale }: { locale: Locale }) {
  const { site, pieces, home } = getContent(locale);
  const { antonino, killian } = A_PROPOS[locale].fondateurs;
  const { heros, methode, services, realisations, etapes, appel, questions } = home;
  const fr = locale === "fr";

  /* LES DONNÉES STRUCTURÉES : le site, et l'agence en `ProfessionalService`,
     avec sa ville et son pays mais sans adresse de rue (Synode n'en a pas de
     publique), son e-mail, ses langues et sa page LinkedIn. */
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: organizationName,
        alternateName: organizationAlternateName,
        inLanguage: ["fr-BE", "en"],
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#organization`,
        name: organizationName,
        alternateName: organizationAlternateName,
        url: `${siteUrl}/`,
        logo: `${siteUrl}/logo/synode.png`,
        image: `${siteUrl}/logo/synode.png`,
        email: site.email,
        telephone: site.telephone,
        ...sameAsField,
        description: home.metaDescription,
        address: {
          "@type": "PostalAddress",
          addressLocality: fr ? "Bruxelles" : "Brussels",
          addressCountry: "BE",
        },
        areaServed: [
          { "@type": "City", name: fr ? "Bruxelles" : "Brussels" },
          { "@type": "Country", name: fr ? "Belgique" : "Belgium" },
        ],
        availableLanguage: ["fr", "en"],
        knowsAbout: site.services.map(({ nom }) => nom),
        founder: [antonino, killian].map(({ nom }) => ({ "@type": "Person", name: nom })),
      },
    ],
  };

  return (
    <Shell locale={locale} route={ROUTES.home}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />

      <Heros
        nom={pieces.presentation}
        accueil
        marges="120px 32px 60px"
        bas={
          <div className="sy-heros-bas">
            <LogosClients textes={pieces.clients} />
          </div>
        }
      >
        <FilDuHeros />
        <h1 className="sy-surtitre sy-ha-surtitre">{heros.titre}</h1>
        <p className="sy-h1" style={{ maxWidth: 1080, fontSize: "clamp(34px, 3.9vw / var(--sy-z), 56px)" }}>
          {titreHeros(heros.slogan)}
        </p>
        <p className="sy-ha-texte">{heros.texte}</p>
        <div className="sy-ha-boutons">
          <Link className="sy-bouton sy-souleve" href={bookingHref(locale)}>
            {heros.rendezVous}
          </Link>
          <Link className="sy-bouton-clair sy-souleve" href={path(locale, ROUTES.work)}>
            {heros.realisations}
          </Link>
        </div>
      </Heros>

      <Barre num={1} nom={methode.nom} premiere />
      <section className="sy-section" id="approche">
        <Tete titre={methode.titre} texte={methode.texte} marge={64} largeurTexte={780} />
        {/* `--d` : de combien chaque photo dérive pendant qu'on défile. Sur téléphone, elles sont entières et se chevauchent. */}
        <div className="sy-trio sy-cascade">
          <Image
            className="sy-trio-photo sy-derive sy-rideau"
            src="/images/approche-tableau-projet.jpg"
            alt={methode.photos.tableau}
            width={798}
            height={608}
            sizes="(max-width: 760px) 75vw, 420px"
            style={{ "--d": 26 }}
          />
          <Image
            className="sy-trio-photo sy-derive sy-rideau"
            src="/images/approche-equipe-bureau.jpg"
            alt={methode.photos.bureau}
            width={1600}
            height={809}
            sizes="(max-width: 760px) 92vw, 850px"
            style={{ "--d": 0, height: 430 }}
          />
          <Image
            className="sy-trio-photo sy-derive sy-rideau"
            src="/images/approche-equipe-debout.jpg"
            alt={methode.photos.debout}
            width={796}
            height={672}
            sizes="(max-width: 760px) 75vw, 420px"
            style={{ "--d": -26 }}
          />
        </div>
      </section>

      <Barre num={2} nom={services.nom} />
      <section className="sy-section" id="services">
        <div className="sy-tete">
          <h2 className="sy-titre sy-titre-ecrit sy-apparait" aria-label={services.titre}>
            <span className="sy-titre-mots" aria-hidden="true">
              {services.debut} <MotEcrit mots={services.mots} />
            </span>
          </h2>
          <SousTitre texte={services.texte} largeur={780} />
        </div>
        <CartesServices locale={locale} />
        <div className="sy-suite sy-suite-bloc sy-apparait">
          <Link className="sy-bouton sy-souleve" href={path(locale, ROUTES.services)}>
            {services.tous}
          </Link>
        </div>
      </section>

      <section id="realisations">
        <div className="sy-nuit">
          <Barre num={3} nom={realisations.nom} nuit />
          <div className="sy-realisations-tete">
            <h2 className="sy-titre sy-titre-fort sy-apparait">{riche(realisations.titre)}</h2>
          </div>
        </div>
        <div className="sy-realisations-grille">
          {CASES[locale].map(({ slug, name, image, summary }) => (
            <VignetteEtude key={slug} locale={locale} slug={slug} nom={name} image={image} texte={summary} />
          ))}
        </div>
        <div className="sy-realisations-suite sy-apparait">
          <Link className="sy-bouton-contour sy-souleve" href={path(locale, ROUTES.work)}>
            {pieces.voirRealisations}
          </Link>
        </div>
      </section>

      <Barre num={4} nom={etapes.nom} />
      <section className="sy-section" id="etapes">
        <Tete titre={etapes.titre} />
        <div className="sy-etapes-ligne sy-trait" />
        <ol className="sy-etapes" style={{ "--min": "280px", gap: "40px 48px" }}>
          <Etape {...etapes.appel} icone="M3 6h13v11H3zM16 10l5-3v9l-5-3M7 11.5h5" />
          <Etape {...etapes.cadrage} icone="M6 3h9l4 4v14H6zM15 3v4h4M9 11h7M9 14h7M9 17h4" />
          <Etape {...etapes.livraison} icone="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4M9.5 12l2 2 3.5-4" />
        </ol>
      </section>

      <TemoignagesCartes locale={locale} num={5} />
      <AppelFinal locale={locale} titre={appel.titre} texte={appel.texte} />
      <Questions locale={locale} num={6} questions={questions} />
    </Shell>
  );
}

/** Une étape, avec son pictogramme posé devant un disque pâle. */
function Etape({ icone, titre, texte }: { icone: string; titre: string; texte: string }) {
  return (
    <li className="sy-etape sy-apparait" style={{ paddingTop: 30 }}>
      <span className="sy-etape-icone">
        <span className="sy-pastille" aria-hidden="true" />
        <Icone trace={icone} taille={74} epaisseur={1.1} />
      </span>
      <h3 className="sy-methode-titre">{titre}</h3>
      <p className="sy-gris-texte" style={{ fontSize: 18 }}>
        {texte}
      </p>
    </li>
  );
}
