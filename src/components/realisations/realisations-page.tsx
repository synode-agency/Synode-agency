import Image from "next/image";
import Link from "next/link";
import { APERCUS } from "@/components/sections/apercus";
import { AppelFinal } from "@/components/sections/appel-final";
import { Barre } from "@/components/sections/barre";
import { GrandePhrase } from "@/components/sections/grande-phrase";
import { Heros } from "@/components/sections/heros";
import { riche, titreHeros } from "@/components/sections/riche";
import { ImageSite, SITES_CLIENTS } from "@/components/sections/sites-clients";
import { Shell } from "@/components/site/shell";
import { ETUDES, REALISATIONS, ROUTES, getContent, path, type Locale } from "@/content";
import { cx } from "@/lib/cx";
import { filAriane } from "@/lib/fil-ariane";
import { siteUrl } from "@/lib/site-url";

/**
 * LA PAGE RÉALISATIONS : le héros ; nos deux projets, Nexus et Coory, en
 * grandes fiches alternées, dont l'image mène à l'étude de cas ; les sites
 * clients, dont le bleu nuit s'arrête à la moitié de la première image ; une
 * grande phrase ; l'appel final.
 */
export function RealisationsPage({ locale }: { locale: Locale }) {
  const { site, pieces } = getContent(locale);
  const { meta, heros, projets, sites, phrase, appel } = REALISATIONS[locale];
  const etudes = ETUDES[locale].map(({ key, nom }) => ({ key, nom, href: path(locale, `${ROUTES.work}/${key}`) }));

  /* LES DONNÉES STRUCTURÉES : la page est une collection de nos réalisations,
     dans l'ordre de la page (les études de cas, puis les sites clients, à
     leur adresse), rattachée au site et à l'agence de l'accueil (mêmes
     `@id`) ; puis le fil d'Ariane, Synode puis Réalisations. */
  const adresse = `${siteUrl}${path(locale, ROUTES.work)}`;
  const libelle = site.nav.find(({ href }) => href === ROUTES.work)!.label;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${adresse}#page`,
        url: adresse,
        name: meta.title,
        description: meta.description,
        inLanguage: locale === "fr" ? "fr-BE" : "en",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        breadcrumb: { "@id": `${adresse}#fil` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: [
            ...etudes.map(({ nom, href }) => ({ name: nom, url: `${siteUrl}${href}` })),
            ...SITES_CLIENTS.map(({ key, url }) => ({ name: pieces.sites[key].nom, url })),
          ].map((element, i) => ({ "@type": "ListItem", position: i + 1, ...element })),
        },
      },
      filAriane(locale, [{ nom: libelle, route: ROUTES.work }], `${adresse}#fil`),
    ],
  };

  return (
    <Shell locale={locale} route={ROUTES.work}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <Heros nom={pieces.presentation}>
        <h1 className="sy-h1">{titreHeros(heros.titre)}</h1>
        <p className="sy-heros-texte">{heros.texte}</p>
      </Heros>

      <Barre num={1} nom={projets.nom} premiere />
      <section className="sy-projets">
        {etudes.map(({ key, nom, href }, i) => {
          const projet = projets[key];

          return (
            <div key={key} className={cx("sy-projet sy-cascade", i % 2 === 1 && "est-inverse")}>
              <Link className="sy-projet-image sy-vignette sy-rideau" href={href} aria-label={nom}>
                <Image className="sy-zoom" {...APERCUS[key]} alt={projet.image} sizes="(max-width: 1108px) 92vw, 600px" style={{ display: "block", width: "100%" }} />
                <span className="sy-projet-ouvrir" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </Link>
              <div className="sy-projet-texte">
                <p className="sy-label sy-label-bas">{projet.etiquette}</p>
                <h2 className="sy-projet-nom">{nom}</h2>
                <p className="sy-projet-accroche">{projet.accroche}</p>
                <p className="sy-projet-description">{projet.texte}</p>
                <Fait className="sy-projet-fait" nom={projets.fait} texte={projet.fait} />
                <Fait className="sy-projet-fait" nom={projets.statut} texte={projet.statut} />
                {projet.note && <p className="sy-projet-fait">{projet.note}</p>}
                <div className="sy-projet-action">
                  <Link className="sy-bouton sy-souleve" href={href}>
                    {pieces.etudeDeCas}
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <div className="sy-nuit">
        <Barre num={2} nom={sites.nom} nuit />
        <div className="sy-sites-tete">
          <h2 className="sy-titre sy-titre-ecrit sy-apparait" style={{ maxWidth: 1060 }}>
            {riche(sites.titre)}
          </h2>
        </div>
      </div>
      <section className="sy-sites-grille">
        {SITES_CLIENTS.map((client) => {
          const { categorie, texte, fait } = sites.liste[client.key];

          return (
            <div key={client.key} className="sy-apparait">
              <a className="sy-site-cadre sy-vignette" href={client.url} target="_blank" rel="noopener">
                <ImageSite locale={locale} site={client} sizes="(max-width: 874px) 100vw, 580px" />
                <span className="sy-voile sy-voile-site">{new URL(client.url).hostname.replace("www.", "")} ↗</span>
                <span className="sy-invisible"> {site.nouvelOnglet}</span>
              </a>
              <p className="sy-site-categorie">{categorie}</p>
              <h3 className="sy-site-nom">{pieces.sites[client.key].nom}</h3>
              <p className="sy-site-texte">{texte}</p>
              <Fait className="sy-site-fait" nom={projets.fait} texte={fait} />
            </div>
          );
        })}
      </section>

      <GrandePhrase texte={phrase} />
      <AppelFinal locale={locale} titre={appel.titre} texte={appel.texte} />
    </Shell>
  );
}

/** Une ligne sous un filet, son nom en gras : « Statut : en production chez Synode ». */
function Fait({ className, nom, texte }: { className: string; nom: string; texte: string }) {
  return (
    <p className={className}>
      <strong>{nom}</strong> {texte}
    </p>
  );
}
