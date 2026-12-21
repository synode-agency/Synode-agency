import Image from "next/image";
import Link from "next/link";
import { AppelFinal } from "@/components/sections/appel-final";
import { LogosClients } from "@/components/sections/logos-clients";
import { riche } from "@/components/sections/riche";
import { TemoignagesCartes } from "@/components/sections/temoignages-cartes";
import { TuilesServices } from "@/components/sections/tuiles-services";
import { Shell } from "@/components/site/shell";
import { Halos, Reflet, halo } from "@/components/site/verre";
import { ROUTES, bookingHref, getContent, path, type Locale } from "@/content";
import { organizationAlternateName, organizationName, sameAsField } from "@/lib/organization";
import { siteUrl } from "@/lib/site-url";

/**
 * L'ACCUEIL DE LA REFONTE V2 (16/12/2026, maquette v6.12b, « Accueil C »).
 *
 * Dans l'ordre : le héros bleu nuit et les logos des clients ;
 * notre approche ; les quatre services ; deux réalisations (bleu nuit) ; la
 * méthode en cinq étapes ; les témoignages ; l'appel final (bleu nuit).
 * Titres centrés sur le héros, la section qui le suit et les sections bleu
 * nuit ; à gauche sur les sections blanches qui suivent une section bleu
 * nuit (règle d'Antonino, v6.11). Tous les textes viennent de
 * `src/content/{fr,en}/home.ts` et `common.ts`.
 *
 * EN VERRE LIQUIDE (maquette validée le 21/12/2026) : les cartes et les
 * boutons en verre (`.verre`, `.verre-bouton`), un halo bleu très léger sur
 * le côté de chaque section blanche, deux dans « Nos services » (voir
 * `src/components/site/verre.tsx`).
 */
export function AccueilPage({ locale }: { locale: Locale }) {
  const { site, home, about } = getContent(locale);
  const { heros, approche, services, realisations, methode, temoignages, appelFinal } = home;
  const fr = locale === "fr";

  /* LES DONNÉES STRUCTURÉES (brief, section 10) : le site, et l'agence en
     `ProfessionalService`, avec sa ville et son pays mais sans adresse de
     rue (Synode n'en a pas de publique), son e-mail, ses langues et sa page
     LinkedIn. Les deux langues ont les leurs. */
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
        knowsAbout: services.items.map((item) => item.titre),
        founder: about.founders.people.map((p) => ({ "@type": "Person", name: `${p.first} ${p.last}` })),
      },
    ],
  };

  return (
    <Shell locale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <div className="v2">
        {/* LE HÉROS : le surtitre est le H1 (audit SEO du 04/12/2026), le
            slogan en dessous ; en bas, les logos des clients qui défilent.
            (21/12/2026, demande d'Antonino) Sans illustration : le bleu
            nuit prend toute la hauteur de l'écran, comme le héros de la
            page Services, et le texte se centre dedans. */}
        <section className="nuit hsec hsec-mq ah">
          <div className="voile" aria-hidden="true" />
          <div className="wrap rel heros center ah-t">
            <h1 className="kicker">{heros.surtitre}</h1>
            <p className="t-hero">{riche(heros.titre, "dim")}</p>
            <p className="lead">{heros.texte}</p>
            <div className="ctas">
              <Link href={bookingHref(locale)} className="pill bp verre-bouton">
                <span className="pill-t">{site.rendezVous}</span>
              </Link>
              <Link href={path(locale, ROUTES.work)} className="pill bgd verre-bouton">
                <span className="pill-t">{heros.realisations}</span>
              </Link>
            </div>
            <p className="note">{heros.note}</p>
          </div>
          <div className="rel logos-heros">
            <p className="logos-t">{home.proof.logosLabel}</p>
            <LogosClients logos={home.proof.logos} />
          </div>
        </section>

        {/* NOTRE APPROCHE (piste 1) : centrée, comme le héros. */}
        <section className="sec ap1 a-halos">
          <Halos taches={[halo.gauche(18)]} />
          <div className="wrap">
            <div className="head center">
              <h2 className="t-sec">{riche(approche.titre, "ap1-g")}</h2>
              <p className="lead">{riche(approche.texte)}</p>
            </div>
            {/* Les trois photos se dévoilent l'une après l'autre, de gauche à
                droite (`data-rv-groupe`, voir `ScrollReveal`). */}
            <div className="ap1-ph" data-rv-groupe="photo" data-rv-pas="220">
              {approche.photos.map((photo, i) => (
                <Image
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.largeur}
                  height={photo.hauteur}
                  sizes={i === 0 ? "(max-width: 860px) 100vw, 46vw" : "(max-width: 860px) 100vw, 24vw"}
                />
              ))}
            </div>
          </div>
        </section>

        {/* LES QUATRE SERVICES : collés à l'approche, sur le même blanc. */}
        <section className="sec suite a-halos" id="services">
          <Halos taches={[halo.droite(8, 46), halo.gauche(50, 44)]} />
          <div className="wrap">
            <div className="hrow hrow-s">
              <div className="head">
                <p className="kicker">{services.etiquette}</p>
                <h2 className="t-sec">{riche(services.titre, "dim-l")}</h2>
              </div>
              <p className="lead">{riche(services.texte)}</p>
            </div>
            <TuilesServices locale={locale} services={services} />
          </div>
        </section>

        {/* DEUX RÉALISATIONS, en bleu nuit, titre centré. */}
        <section className="nuit sec al-c" id="realisations">
          <div className="voile-d" aria-hidden="true" />
          <div className="wrap rel">
            <div className="hrow">
              <div className="head">
                <p className="kicker">{realisations.etiquette}</p>
                <h2 className="t-sec">{riche(realisations.titre, "dim")}</h2>
              </div>
            </div>
            {/* Les deux réalisations montent l'une après l'autre (« carte »,
                voir `ScrollReveal`). */}
            <div className="g2 cas-g" data-rv-groupe="carte" data-rv-pas="350">
              {realisations.cas.map((cas) => (
                <Link key={cas.slug} href={path(locale, `${ROUTES.work}/${cas.slug}`)} className="card cas verre">
                  <Reflet />
                  <div className={cas.ajuste ? "ph ph-fit" : "ph"} style={{ background: cas.fond }}>
                    <Image
                      src={cas.image.src}
                      alt={cas.alt}
                      width={cas.image.largeur}
                      height={cas.image.hauteur}
                      sizes="(max-width: 860px) 100vw, 46vw"
                    />
                  </div>
                  <div className="case-b">
                    <p className="case-c">{cas.categorie}</p>
                    <h3 className="t-card">{riche(cas.titre)}</h3>
                    <p className="body">{cas.texte}</p>
                    <div className="tags">
                      {cas.tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="lk">
                      {realisations.lien}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
            <div className="more verre">
              <Reflet />
              <p>{realisations.aussi}</p>
              <Link href={path(locale, ROUTES.work)} className="pill bw">
                <span className="pill-t">
                  {realisations.toutes}
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* NOTRE MÉTHODE : blanc après le bleu nuit, titre à gauche. */}
        <section className="sec al-l a-halos" id="methode">
          <Halos taches={[halo.droite(26)]} />
          <div className="wrap">
            <div className="head center">
              <p className="kicker">{methode.etiquette}</p>
              <h2 className="t-sec">{riche(methode.titre, "dim-l")}</h2>
            </div>
            <ol className="etapes light cartes">
              {methode.etapes.map((etape) => (
                <li key={etape.titre} className="etape verre">
                  <Reflet />
                  <h3>{etape.titre}</h3>
                  <p>{etape.texte}</p>
                  <p className="etape-g">{etape.garantie}</p>
                </li>
              ))}
            </ol>
            <p className="method-n">
              {methode.equipe}
              <Link href={path(locale, ROUTES.about)} className="lk">
                {methode.equipeLien}
              </Link>
            </p>
          </div>
        </section>

        {/* LES TÉMOIGNAGES : sur le même blanc, sous un filet. */}
        <section className="sec suite al-l a-halos" id="temoignages">
          <Halos taches={[halo.gauche(22)]} />
          <div className="wrap">
            <div className="head center filet">
              <p className="kicker">{temoignages.etiquette}</p>
              <h2 className="t-sec">{riche(temoignages.titre)}</h2>
            </div>
            <TemoignagesCartes items={temoignages.items} className="avis" />
          </div>
        </section>

        <AppelFinal locale={locale} titre={appelFinal.titre} texte={appelFinal.texte} />
      </div>
    </Shell>
  );
}
