import { ROUTES, getContent, path, servicePageRoute, type Locale, type ServiceKey } from "@/content";
import { filAriane } from "@/lib/fil-ariane";
import { jsonLd } from "@/lib/json-ld";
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
      filAriane(locale, [
        { nom: libelle, route: ROUTES.services },
        { nom, route: servicePageRoute(service) },
      ]),
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />;
}
