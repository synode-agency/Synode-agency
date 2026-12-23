import Image from "next/image";
import Link from "next/link";
import { riche } from "@/components/ancien/riche";
import { ROUTES, bookingHref, getContent, homePath, path, servicePageRoute, type Locale, type ServiceKey } from "@/content";
import { organizationName } from "@/lib/organization";
import { siteUrl } from "@/lib/site-url";

/* LES PIÈCES COMMUNES DES PAGES DE SERVICE DE LA REFONTE V2 (18/12/2026,
   maquette v6.12b) : le héros, la FAQ, « Nos autres services » et les
   données structurées. */

type Heros = { etiquette: string; titre: string; texte: string; image: string; alt: string; focus: string };

/**
 * LE HÉROS D'UNE PAGE DE SERVICE : toute la hauteur de la fenêtre, la
 * photo du service en fond (estompée vers le haut), le nom du service, le
 * titre, le texte et deux boutons, « Réserver un appel » et `second`.
 */
export function HerosService({ locale, heros, second }: { locale: Locale; heros: Heros; second: { label: string; href: string } }) {
  const { site } = getContent(locale);
  return (
    <section className="nuit hsec">
      <div className="hbg">
        <Image src={heros.image} alt={heros.alt} fill sizes="100vw" fetchPriority="high" style={{ objectPosition: heros.focus }} />
      </div>
      <div className="voile" aria-hidden="true" />
      <div className="wrap rel heros center">
        <p className="kicker">{heros.etiquette}</p>
        <h1 className="t-hero l-1100">{riche(heros.titre)}</h1>
        <p className="lead">{heros.texte}</p>
        <div className="ctas">
          <Link href={bookingHref(locale)} className="pill bp">
            <span className="pill-t">{site.rendezVous}</span>
          </Link>
          <Link href={second.href} className="pill bgd">
            <span className="pill-t">{second.label}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/**
 * LES DONNÉES STRUCTURÉES D'UNE PAGE DE SERVICE (30/11/2026, audit SEO) :
 * le service, rattaché à l'agence décrite sur l'accueil (même `@id`), et
 * le fil d'Ariane Synode, Services, le service.
 */
export function DonneesService({ locale, cle, description }: { locale: Locale; cle: ServiceKey; description: string }) {
  const { site } = getContent(locale);
  const fr = locale === "fr";
  const nom = site.services.find(({ key }) => key === cle)?.nom ?? "";
  const adresse = `${siteUrl}${path(locale, servicePageRoute(cle))}`;
  const libelle = site.nav.find((n) => n.href === ROUTES.services)?.label ?? "Services";
  const donnees = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${adresse}#service`,
        name: nom,
        serviceType: nom,
        description,
        url: adresse,
        inLanguage: fr ? "fr-BE" : "en",
        provider: { "@type": "ProfessionalService", "@id": `${siteUrl}/#organization`, name: organizationName, url: `${siteUrl}/` },
        areaServed: [
          { "@type": "City", name: fr ? "Bruxelles" : "Brussels" },
          { "@type": "Country", name: fr ? "Belgique" : "Belgium" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: organizationName, item: `${siteUrl}${homePath(locale)}` },
          { "@type": "ListItem", position: 2, name: libelle, item: `${siteUrl}${path(locale, ROUTES.services)}` },
          { "@type": "ListItem", position: 3, name: nom, item: adresse },
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees) }} />;
}
