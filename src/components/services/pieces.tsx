import Image from "next/image";
import Link from "next/link";
import { Fleche } from "@/components/sections/fleche";
import { riche } from "@/components/sections/riche";
import { ANCHORS, ROUTES, bookingHref, getContent, homePath, path, servicePageHref, servicePageRoute, type Locale, type ServiceKey } from "@/content";
import { organizationName } from "@/lib/organization";
import { siteUrl } from "@/lib/site-url";

/* LES PIÈCES COMMUNES DES PAGES DE SERVICE DE LA REFONTE V2 (18/12/2026,
   maquette v6.12b) : le héros, la FAQ, « Nos autres services » et les
   données structurées. */

type Heros = { etiquette: string; titre: string; texte: string; image: string; alt: string; focus: string };

/**
 * LE HÉROS D'UNE PAGE DE SERVICE : toute la hauteur de la fenêtre, la
 * photo du service en fond (estompée vers le haut), le nom du service, le
 * titre, le texte et deux boutons, « Prendre rendez-vous » et `second`.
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
 * LA FAQ : le titre, le texte et « Nous écrire » à gauche (communs,
 * `services.faq`), les questions à droite, la première ouverte. `suite` :
 * collée à la section précédente, sur le même blanc.
 */
export function FaqSplit({ locale, items, suite = false }: { locale: Locale; items: readonly { q: string; a: string }[]; suite?: boolean }) {
  const { faq } = getContent(locale).services;
  return (
    <section className={suite ? "sec suite" : "sec"}>
      <div className="wrap split">
        <div className="faq-hd">
          <h2 className="t-sec">{riche(faq.titre)}</h2>
          <p className="lead">{faq.texte}</p>
          <Link href={`${path(locale, ROUTES.contact)}#${ANCHORS.form}`} className="pill bgl">
            <span className="pill-t">
              {faq.ecrire}
              <Fleche />
            </span>
          </Link>
        </div>
        <div className="faq">
          {items.map((item, i) => (
            <details key={item.q} open={i === 0}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** « NOS AUTRES SERVICES » : les trois autres pages de service. */
export function AutresServices({ locale, actuel }: { locale: Locale; actuel: ServiceKey }) {
  const { autres } = getContent(locale).services;
  return (
    <section className="sec-s suite">
      <div className="wrap">
        <h2 className="t-sub">{riche(autres.titre)}</h2>
        <div className="next">
          {autres.items
            .filter((item) => item.key !== actuel)
            .map((item) => (
              <Link key={item.key} href={servicePageHref(locale, item.key)}>
                <b>{item.nom}</b>
                <span>{item.ligne}</span>
                <svg className="arw" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            ))}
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
  const { services, site } = getContent(locale);
  const fr = locale === "fr";
  const nom = services.autres.items.find((item) => item.key === cle)?.nom ?? "";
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
