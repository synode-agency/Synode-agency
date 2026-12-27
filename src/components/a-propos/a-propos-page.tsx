import Image from "next/image";
import Link from "next/link";
import { AppelFinal } from "@/components/sections/appel-final";
import { Barre } from "@/components/sections/barre";
import { GrandePhrase } from "@/components/sections/grande-phrase";
import { Heros } from "@/components/sections/heros";
import { LogosClients } from "@/components/sections/logos-clients";
import { riche, titreHeros } from "@/components/sections/riche";
import { Etiquette } from "@/components/sections/scene";
import { TemoignagesCartes } from "@/components/sections/temoignages-cartes";
import { Tete } from "@/components/sections/tete";
import { Shell } from "@/components/site/shell";
import { A_PROPOS, ROUTES, getContent, homePath, path, servicePageHref, type Locale } from "@/content";
import { jsonLd } from "@/lib/json-ld";
import { organizationAlternateName, organizationName, sameAsField } from "@/lib/organization";
import { siteUrl } from "@/lib/site-url";
import { NeuronesDuHeros } from "./neurones";

const PHOTOS = { antonino: "/equipe/antonino-lo-bianco.webp", killian: "/equipe/killian-schoebben.webp" };

/**
 * LA PAGE À PROPOS : le héros ; notre histoire ; les deux fondateurs ; nos
 * principes ; nos métiers et les logos de nos clients ; une grande phrase ;
 * les témoignages ; l'appel final.
 */
export function AProposPage({ locale }: { locale: Locale }) {
  const { site, pieces } = getContent(locale);
  const { meta, heros, histoire, fondateurs, principes, metiers, phrase, clients, appel } = A_PROPOS[locale];

  /* LES DONNÉES STRUCTURÉES : la page (`AboutPage`) et l'agence
     (`Organization`, la même que celle de l'accueil), avec sa date de
     création, ses deux fondateurs et sa ville. */
  const adresse = `${siteUrl}${path(locale, ROUTES.about)}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${adresse}#page`,
        url: adresse,
        name: meta.title,
        description: meta.description,
        inLanguage: locale === "fr" ? "fr-BE" : "en",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: organizationName,
        alternateName: organizationAlternateName,
        url: `${siteUrl}${homePath(locale)}`,
        logo: `${siteUrl}/logo/synode.png`,
        foundingDate: "2026",
        founder: (["antonino", "killian"] as const).map((qui) => ({
          "@type": "Person",
          name: fondateurs[qui].nom,
          jobTitle: fondateurs.role,
          image: `${siteUrl}${PHOTOS[qui]}`,
        })),
        address: { "@type": "PostalAddress", addressLocality: locale === "fr" ? "Bruxelles" : "Brussels", addressCountry: "BE" },
        ...sameAsField,
      },
    ],
  };

  return (
    <Shell locale={locale} route={ROUTES.about}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />

      <Heros nom={pieces.presentation} fond={<NeuronesDuHeros />}>
        <h1 className="sy-h1">{titreHeros(heros.titre)}</h1>
        <p className="sy-heros-texte" style={{ maxWidth: 760 }}>
          {heros.texte}
        </p>
      </Heros>

      <Barre num={1} nom={histoire.nom} premiere />
      <section className="sy-section">
        <p className="sy-histoire sy-apparait">{riche(histoire.texte)}</p>
        {/* `flex` suit les proportions de chaque photo : côte à côte, elles ont la même hauteur. */}
        <div className="sy-photos-larges">
          <Image
            className="sy-photo-libre sy-rideau sy-apparait"
            src="/images/approche-tableau-projet.jpg"
            alt={histoire.photos.tableau}
            width={798}
            height={608}
            sizes="(max-width: 600px) 100vw, 420px"
            style={{ flex: "1.3125 1 262px" }}
          />
          <Image
            className="sy-photo-libre sy-rideau sy-apparait"
            src="/images/approche-equipe-debout.jpg"
            alt={histoire.photos.debout}
            width={796}
            height={672}
            sizes="(max-width: 600px) 100vw, 380px"
            style={{ flex: "1.1845 1 237px" }}
          />
        </div>
        <p className="sy-label sy-histoire-date sy-apparait">{histoire.date}</p>
      </section>

      <Barre num={2} nom={fondateurs.nom} />
      <section className="sy-section">
        <Tete titre={fondateurs.titre} texte={fondateurs.texte} />
        <div className="sy-fondateurs sy-g2">
          <Fondateur {...fondateurs.antonino} photo={PHOTOS.antonino} role={fondateurs.role} />
          <Fondateur {...fondateurs.killian} photo={PHOTOS.killian} role={fondateurs.role} />
        </div>
      </section>

      <Barre num={3} nom={principes.nom} />
      <section className="sy-gris">
        <div className="sy-section">
          <Tete titre={principes.titre} texte={principes.texte} />
          <div className="sy-g2">
            {principes.liste.map(({ titre, resume, texte }, i) => (
              <div key={titre} className="sy-principe sy-carte sy-souleve sy-apparait">
                <span className="sy-principe-num" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className="sy-principe-titre">{titre}</h3>
                  <p className="sy-principe-resume">{resume}</p>
                  <p className="sy-gris-texte">{texte}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Barre num={4} nom={metiers.nom} />
      <section className="sy-section sy-metiers">
        <Tete titre={metiers.titre} />
        <div className="sy-g2">
          {site.services.map(({ key, nom }) => (
            <div key={key} className="sy-metier sy-carte sy-souleve sy-apparait">
              <h3 className="sy-metier-titre">{nom}</h3>
              <p className="sy-gris-texte">{metiers.textes[key]}</p>
              <p className="sy-metier-lien">
                <Link className="sy-lien-fort" href={servicePageHref(locale, key)}>
                  {pieces.service}
                </Link>
              </p>
            </div>
          ))}
        </div>
      </section>
      <div className="sy-confiance">
        <p className="sy-label sy-apparait">{clients.nom}</p>
        <LogosClients textes={pieces.clients} />
      </div>

      <GrandePhrase texte={phrase} />

      <TemoignagesCartes locale={locale} num={5} serif />
      <AppelFinal locale={locale} titre={appel.titre} texte={appel.texte} />
    </Shell>
  );
}

/** Un fondateur : son portrait, son nom, son rôle, ses métiers en étiquettes, et ce qu'il fait. */
function Fondateur({ photo, nom, role, metiers, texte }: { photo: string; nom: string; role: string; metiers: readonly string[]; texte: string }) {
  return (
    <article className="sy-fondateur sy-carte sy-apparait">
      <Image className="sy-fondateur-photo" src={photo} alt={nom} width={1100} height={1100} sizes="(max-width: 820px) 190px, 240px" />
      <h3 className="sy-fondateur-nom">{nom}</h3>
      <p className="sy-label sy-label-18">{role}</p>
      <div className="sy-fondateur-metiers">
        {metiers.map((metier) => (
          <Etiquette key={metier} texte={metier} />
        ))}
      </div>
      <p className="sy-fondateur-texte">{texte}</p>
    </article>
  );
}
