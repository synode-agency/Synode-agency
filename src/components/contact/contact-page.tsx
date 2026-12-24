import Link from "next/link";
import { Barre } from "@/components/sections/barre";
import { Etapes } from "@/components/sections/etapes";
import { Heros } from "@/components/sections/heros";
import { riche, titreHeros } from "@/components/sections/riche";
import { Tete } from "@/components/sections/tete";
import { Shell } from "@/components/site/shell";
import { ANCHORS, ROUTES, bookingAnchor, getContent, homePath, path, type Locale } from "@/content";
import { organizationAlternateName, organizationName, sameAsField } from "@/lib/organization";
import { siteUrl } from "@/lib/site-url";
import { AgendaContact } from "./agenda";
import { FormulaireContact } from "./formulaire";

/**
 * LA PAGE CONTACT : le héros, avec trois promesses et la carte du
 * rendez-vous (l'ancre des boutons de réservation de tout le site) ;
 * « Écrire », les coordonnées et le formulaire ; « La suite », en trois
 * étapes.
 */
export function ContactPage({ locale }: { locale: Locale }) {
  const { site, pieces, contact } = getContent(locale);
  const { heros, agenda, ecrire, form, ensuite } = contact;
  const adresse = `${siteUrl}${path(locale, ROUTES.contact)}`;

  /* LES DONNÉES STRUCTURÉES : la page (`ContactPage`) et l'agence
     (`Organization`, la même que celle de l'accueil), son e-mail, son
     téléphone et sa ville. */
  const donnees = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${adresse}#page`,
        url: adresse,
        name: contact.metaTitle,
        description: contact.metaDescription,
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
        email: site.email,
        telephone: site.telephone,
        address: { "@type": "PostalAddress", addressLocality: locale === "fr" ? "Bruxelles" : "Brussels", addressCountry: "BE" },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: site.email,
          telephone: site.telephone,
          availableLanguage: ["fr", "en"],
        },
        ...sameAsField,
      },
    ],
  };

  return (
    <Shell locale={locale} route={ROUTES.contact}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees) }} />

      <Heros nom={pieces.presentation} marges="170px 32px 90px">
        <h1 className="sy-h1" style={{ fontSize: "clamp(42px, 5vw / var(--sy-z), 72px)" }}>
          {titreHeros(heros.titre)}
        </h1>
        <p className="sy-heros-texte" style={{ maxWidth: 560 }}>
          {heros.texte}
        </p>
        <ul className="sy-promesses">
          {heros.promesses.map(({ titre, texte }) => (
            <li key={titre} className="sy-promesse">
              <strong className="sy-avis-nom">{titre}</strong>
              <span className="sy-promesse-note">{texte}</span>
            </li>
          ))}
        </ul>
        <AgendaContact locale={locale} copy={agenda} id={bookingAnchor(locale)} nouvelOnglet={site.nouvelOnglet} />
      </Heros>

      <Barre num={1} nom={ecrire.nom} note={ecrire.note} premiere />
      <section className="sy-section" id={ANCHORS.form}>
        <Tete titre={ecrire.titre} texte={ecrire.texte} marge={26} />
        <p className="sy-coordonnees sy-apparait">
          <a className="sy-coordonnee" href={`mailto:${site.email}`}>
            {site.email} <span className="sy-bleu">→</span>
          </a>{" "}
          <a className="sy-coordonnee" href={site.telephoneLien}>
            {site.telephone} <span className="sy-bleu">→</span>
          </a>
        </p>
        <FormulaireContact locale={locale} copy={form} />
        <p className="sy-rgpd">
          {riche(form.rgpd)} <Link href={path(locale, ROUTES.privacy)}>{form.rgpdLien}</Link>
        </p>
      </section>

      <div id={ANCHORS.next}>
        <Barre num={2} nom={ensuite.nom} note={ensuite.note} />
        <section className="sy-section">
          <Tete titre={ensuite.titre} texte={ensuite.texte} />
          <Etapes etapes={ensuite.etapes} mot={pieces.etape} />
        </section>
      </div>
    </Shell>
  );
}
