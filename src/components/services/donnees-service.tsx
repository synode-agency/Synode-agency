import { ROUTES, getContent, homePath, path, servicePageRoute, type Locale, type ServiceKey } from "@/content";
import { organizationName } from "@/lib/organization";
import { siteUrl } from "@/lib/site-url";

/**
 * LES DONNÉES STRUCTURÉES D'UNE PAGE DE SERVICE : le service, rattaché à
 * l'agence décrite sur l'accueil (même `@id`), et le fil d'Ariane Synode,
 * Services, le service.
 */
export function DonneesService({ locale, service, description }: { locale: Locale; service: ServiceKey; description: string }) {
  const { site } = getContent(locale);
  const fr = locale === "fr";
  const nom = site.services.find(({ key }) => key === service)!.nom;
  const adresse = `${siteUrl}${path(locale, servicePageRoute(service))}`;
  const libelle = site.nav.find(({ href }) => href === ROUTES.services)?.label ?? "Services";
  const structuredData = {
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

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />;
}
