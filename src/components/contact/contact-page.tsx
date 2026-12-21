import { riche } from "@/components/sections/riche";
import { Shell } from "@/components/site/shell";
import { Halos, Reflet, halo } from "@/components/site/verre";
import { ANCHORS, ROUTES, bookingAnchor, getContent, homePath, path, type Locale } from "@/content";
import { cartes } from "@/lib/cartes";
import { organizationAlternateName, organizationName, sameAsField } from "@/lib/organization";
import { siteUrl } from "@/lib/site-url";
import { AgendaContact } from "./agenda";
import { FormulaireContact } from "./formulaire";
import { IconeEmail, IconeLieu, IconeTelephone } from "./icones";

/**
 * LA PAGE CONTACT DE LA REFONTE V2 (19/12/2026, maquette v6.12b).
 *
 * Dans l'ordre : le héros (bleu nuit, centré) ; l'agenda dans sa carte
 * blanche, qui monte sur le bas du héros (`#reserver`, l'ancre des boutons
 * de rendez-vous de tout le site) ; « Vous préférez écrire ? », les
 * coordonnées et le formulaire (`#formulaire`) ; « Et ensuite ? » en quatre
 * étapes (bleu nuit, centré) ; la FAQ, venue de l'accueil (à gauche, après
 * le bleu nuit). Textes : `src/content/{fr,en}/contact.ts`.
 *
 * Le verre liquide (21/12/2026, demande d'Antonino : « effet glass sur le
 * Cal.com et le formulaire ») : l'agenda en verre dépoli, parce qu'il
 * chevauche le héros bleu nuit ; le formulaire en verre clair ; des halos
 * très légers sur les côtés des sections blanches qui suivent (voir
 * `src/styles/verre.css`).
 */
export function ContactPage({ locale }: { locale: Locale }) {
  const { contact, site } = getContent(locale);
  const { heros, ecrire, ensuite, faq } = contact;
  const fr = locale === "fr";
  const deuxPoints = fr ? "\u00a0: " : ": ";
  const ancre = bookingAnchor(locale);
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
        inLanguage: fr ? "fr-BE" : "en",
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
        address: { "@type": "PostalAddress", addressLocality: fr ? "Bruxelles" : "Brussels", addressCountry: "BE" },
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
    <Shell locale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees) }} />
      <div className="v2">
        {/* LE HÉROS : la carte de l'agenda monte sur son bas (`hpeek`). */}
        <section className="nuit hsec hpeek">
          <div className="voile" aria-hidden="true" />
          <div className="wrap rel heros center ct-heros">
            <p className="kicker">{heros.etiquette}</p>
            <h1 className="t-hero">{riche(heros.titre)}</h1>
            <p className="lead">{heros.texte}</p>
            <div className="facts">
              {heros.faits.map((fait) => (
                <span key={fait}>{fait}</span>
              ))}
            </div>
          </div>
        </section>

        {/* L'AGENDA. */}
        <section className="sec ct-up">
          <div className="wrap ct ct1">
            <AgendaContact locale={locale} copy={contact.agenda} id={ancre} />
          </div>
        </section>

        {/* VOUS PRÉFÉREZ ÉCRIRE ? */}
        <section className="sec ct2-s a-halos" id={ANCHORS.form}>
          <Halos taches={[halo.gauche(14, 46), halo.droite(52, 46)]} />
          <div className="wrap ct ct1">
            <div className="head center ct2-hd">
              <h2 className="t-sec">{riche(ecrire.titre)}</h2>
              <p className="lead">{ecrire.texte}</p>
            </div>
            <div className="cal ct2-card verre">
              <Reflet />
              <div className="cal-h">
                <p className="cal-o">{ecrire.origine}</p>
                <p className="cal-m ct2-m">
                  <span>
                    <IconeEmail />
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </span>
                  {[cartes.antonino, cartes.killian].map((carte) => (
                    <span key={carte.slug}>
                      <IconeTelephone />
                      <span>
                        {carte.prenom}
                        {deuxPoints}
                        <a href={`tel:${carte.telephoneE164}`}>{carte.telephone}</a>
                      </span>
                    </span>
                  ))}
                  <span>
                    <IconeLieu />
                    {ecrire.lieu}
                  </span>
                </p>
              </div>
              <div className="ct2-b">
                <FormulaireContact locale={locale} form={contact.form} />
              </div>
            </div>
          </div>
        </section>

        {/* ET ENSUITE ? */}
        <section className="nuit sec">
          <div className="voile" aria-hidden="true" />
          <div className="wrap rel">
            <div className="head center">
              <p className="kicker">{ensuite.etiquette}</p>
              <h2 className="t-sec">{riche(ensuite.titre, "dim")}</h2>
            </div>
            <ol className="etapes s4">
              {ensuite.etapes.map((etape) => (
                <li key={etape.titre} className="etape">
                  <h3>{etape.titre}</h3>
                  <p>{etape.texte}</p>
                  {"tag" in etape ? <span className="tag">{etape.tag}</span> : null}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* LA FAQ. */}
        <section className="sec a-halos">
          <Halos taches={[halo.droite(20)]} />
          <div className="wrap split">
            <div className="faq-hd">
              <h2 className="t-sec">{riche(faq.titre)}</h2>
              <p className="lead">{faq.texte}</p>
              <a href={`#${ancre}`} className="pill bgl">
                <span className="pill-t">
                  {faq.rdv}
                </span>
              </a>
            </div>
            <div className="faq">
              {faq.items.map((item, i) => (
                <details key={item.q} open={i === 0}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Shell>
  );
}
