import Image from "next/image";
import Link from "next/link";
import { AppelFinal } from "@/components/ancien/appel-final";
import { LogosClients } from "@/components/ancien/logos-clients";
import { riche } from "@/components/ancien/riche";
import { ancienHome } from "@/components/ancien/home";
import { Shell } from "@/components/site/shell";
import { Halos, Reflet, halo } from "@/components/site/verre";
import { A_PROPOS, ROUTES, bookingHref, getContent, homePath, path, servicePageHref, type Locale } from "@/content";
import { cartes } from "@/lib/cartes";
import { organizationAlternateName, organizationName, sameAsField } from "@/lib/organization";
import { siteUrl } from "@/lib/site-url";

function IconeLinkedin() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
      <path d="M3.6 5.9h-2v8.2h2zM2.6 1.9a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3zM14.4 9.3c0-2.2-1.2-3.6-3.1-3.6-1 0-1.7.5-2 1.1V5.9H7.4v8.2h2V9.8c0-1.1.5-1.9 1.4-1.9.9 0 1.6.6 1.6 2v4.2h2z" />
    </svg>
  );
}

/**
 * LA PAGE À PROPOS DE LA REFONTE V2 (19/12/2026, maquette v6.12b).
 *
 * Dans l'ordre : le héros (bleu nuit, toute la hauteur de la fenêtre) ;
 * l'équipe, les deux fondateurs avec leur photo, leur LinkedIn et leur
 * adresse (centrée, après le héros) ; notre histoire (bleu nuit, centrée) ;
 * nos principes (à gauche, après le bleu nuit) ; les quatre services en
 * tuiles photo (bleu nuit) ; « plutôt oui si / plutôt non si » ;
 * l'engagement et les logos des clients ; l'appel final.
 * Textes : `src/content/{fr,en}/a-propos.ts`.
 *
 * EN VERRE LIQUIDE (maquette validée le 21/12/2026, « 3C ») : les deux
 * fondateurs en grand, la photo ronde glissée dans le nom et leur carte en
 * verre à côté, Killian d'abord ; les principes, « plutôt oui si / plutôt
 * non si », les tuiles des services, l'appel final et les boutons en verre ;
 * un halo bleu très léger sur le côté des sections blanches.
 */
/* Les spécialités d'un fondateur en pastilles : « Logiciels, agents IA,
   automatisation & data » en donne quatre, chacune avec sa majuscule. */
function pastilles(texte: string) {
  return texte
    .split(/\s*(?:,|&)\s*/)
    .filter(Boolean)
    .map((morceau) => morceau.charAt(0).toUpperCase() + morceau.slice(1));
}

export function AProposPage({ locale }: { locale: Locale }) {
  const page = A_PROPOS[locale];
  const { site } = getContent(locale);
  const home = ancienHome[locale];
  const { heros, equipe, histoire, principes, metiers, ensemble } = page;
  const photoDe = (key: string) => home.services.items.find((item) => item.key === key);
  /* Killian d'abord, puis Antonino (choix d'Antonino, 21/12/2026). */
  const fondateurs = [...equipe.personnes].sort((a, b) => Number(b.key === "killian") - Number(a.key === "killian"));

  /* LES DONNÉES STRUCTURÉES : la page (`AboutPage`) et l'agence
     (`Organization`, la même que celle de l'accueil), avec sa date de
     création, ses deux fondateurs et sa ville. */
  const adresse = `${siteUrl}${path(locale, ROUTES.about)}`;
  const donnees = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${adresse}#page`,
        url: adresse,
        name: page.meta.title,
        description: page.meta.description,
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
        founder: equipe.personnes.map((personne) => ({
          "@type": "Person",
          name: personne.nom,
          jobTitle: personne.role,
          image: `${siteUrl}${personne.photo.src}`,
        })),
        address: { "@type": "PostalAddress", addressLocality: locale === "fr" ? "Bruxelles" : "Brussels", addressCountry: "BE" },
        ...sameAsField,
      },
    ],
  };

  return (
    <Shell locale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees) }} />
      <div className="v2">
        {/* LE HÉROS. */}
        <section className="nuit hsec">
          <div className="voile" aria-hidden="true" />
          <div className="wrap rel heros center">
            <p className="kicker">{heros.etiquette}</p>
            <h1 className="t-hero l-1100">{riche(heros.titre)}</h1>
            <p className="lead">{heros.texte}</p>
            <div className="ctas">
              <Link href={bookingHref(locale)} className="pill bp verre-bouton">
                <span className="pill-t">{site.rendezVous}</span>
              </Link>
              <a href={`#${equipe.ancre}`} className="pill bgd verre-bouton">
                <span className="pill-t">{heros.equipe}</span>
              </a>
            </div>
          </div>
        </section>

        {/* L'ÉQUIPE : les deux fondateurs. */}
        <section className="sec al-c a-halos" id={equipe.ancre}>
          <Halos taches={[halo.gauche(8, 46), halo.droite(46, 46)]} />
          <div className="wrap">
            <div className="hrow hrow-s">
              <div className="head">
                <p className="kicker">{equipe.etiquette}</p>
                <h2 className="t-sec">{riche(equipe.titre)}</h2>
              </div>
              <p className="lead">{equipe.texte}</p>
            </div>
            {/* LES NOMS EN GRAND (3C) : le prénom, la photo ronde glissée
                dans le nom, le nom de famille en gris (bleu au survol) ; à
                côté, la carte en verre : le rôle, le texte, les spécialités
                en pastilles, le lieu, les coordonnées et le profil LinkedIn.
                La photo est décorative ici : le nom est juste à côté. */}
            <div className="fondateurs">
              {fondateurs.map((personne) => {
                const carte = cartes[personne.key];
                const [prenom, ...famille] = personne.nom.split(" ");
                return (
                  <article key={personne.key} className="fd">
                    <h3 className="fd-nom">
                      <span>{prenom}</span>
                      <span className="fd-ph" aria-hidden="true">
                        <Image src={personne.photo.src} alt="" fill sizes="92px" />
                      </span>
                      <span className="fd-fam">{famille.join(" ")}</span>
                    </h3>
                    <div className="fd-carte verre">
                      <Reflet />
                      <p className="fd-role">
                        {personne.role} @ {equipe.entreprise}
                      </p>
                      <p className="fd-bio">{personne.texte}</p>
                      <ul className="fd-sp" aria-label={personne.specialites}>
                        {pastilles(personne.specialites).map((specialite) => (
                          <li key={specialite}>{specialite}</li>
                        ))}
                      </ul>
                      <div className="fd-liens">
                        <p>
                          {equipe.lieu} · <a href={`mailto:${carte.email}`}>{equipe.coordonnees}</a>
                        </p>
                        <a className="fd-in" href={carte.linkedin} target="_blank" rel="noopener">
                          <IconeLinkedin />
                          {equipe.profil}
                          <span className="sr-only">
                            {" "}
                            {personne.nom} {equipe.nouvelOnglet}
                          </span>
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* NOTRE HISTOIRE : la date, puis le récit. */}
        <section className="nuit sec al-c">
          <div className="voile-d" aria-hidden="true" />
          <div className="wrap rel st-s">
            <div>
              <p className="kicker">{histoire.etiquette}</p>
              <p className="date">
                {histoire.date}
                <br />
                <span className="dim">{histoire.lieu}</span>
              </p>
            </div>
            <p className="lead ap-hist">{riche(histoire.texte)}</p>
          </div>
        </section>

        {/* NOS PRINCIPES : quatre cartes. */}
        <section className="sec a-halos">
          <Halos taches={[halo.droite(24)]} />
          <div className="wrap">
            <div className="hrow hrow-s">
              <div className="head">
                <p className="kicker">{principes.etiquette}</p>
                <h2 className="t-sec">{riche(principes.titre)}</h2>
              </div>
              <p className="lead">{principes.texte}</p>
            </div>
            <ul className="prin">
              {principes.items.map((principe) => (
                <li key={principe.titre} className="verre">
                  <Reflet />
                  <h3>{principe.titre}</h3>
                  <p className="st">{principe.sousTitre}</p>
                  <p className="body">{principe.texte}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CE QUE NOUS FAISONS : les quatre services en tuiles photo, qui
            mènent à leur page. */}
        <section className="nuit sec">
          <div className="voile" aria-hidden="true" />
          <div className="wrap rel">
            <div className="head center">
              <p className="kicker">{metiers.etiquette}</p>
              <h2 className="t-sec">{riche(metiers.titre)}</h2>
            </div>
            <div className="svc3-g">
              {metiers.items.map((metier) => {
                const photo = photoDe(metier.key);
                return (
                  <Link key={metier.key} href={servicePageHref(locale, metier.key)} className="svc3">
                    {photo ? (
                      <Image src={photo.image} alt={photo.alt} fill sizes="(max-width: 860px) 100vw, 46vw" style={{ objectPosition: photo.focus }} />
                    ) : null}
                    <span className="verre-photo" aria-hidden="true" />
                    <div className="svc3-b">
                      <span>{metier.ligne}</span>
                      <h3>{metier.titre}</h3>
                      <p>{metier.texte}</p>
                      <em>
                        {metiers.decouvrir}
                      </em>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* AVANT DE SE LANCER : quand nous sommes le bon choix, et quand non. */}
        <section className="sec a-halos">
          <Halos taches={[halo.gauche(20)]} />
          <div className="wrap">
            <div className="hrow hrow-s">
              <div className="head">
                <p className="kicker">{ensemble.etiquette}</p>
                <h2 className="t-sec">{riche(ensemble.titre)}</h2>
              </div>
              <p className="lead">{ensemble.texte}</p>
            </div>
            <div className="vs">
              <div className="verre">
                <Reflet />
                <h3>{ensemble.oui.titre}</h3>
                <ul className="check">
                  {ensemble.oui.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="verre">
                <Reflet />
                <h3>{ensemble.non.titre}</h3>
                <ul className="check">
                  {ensemble.non.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* L'ENGAGEMENT, puis les logos des clients qui défilent. */}
        <section className="sec ap-eng a-halos">
          <Halos taches={[halo.droite(14, 74)]} />
          <div className="wrap center">
            <p className="t-sub ap-eng-t">{riche(page.engagement)}</p>
          </div>
          <p className="logos-t ap-logos-t">{page.confiance}</p>
          <LogosClients logos={home.proof.logos} clair label={page.confiance} />
        </section>

        <AppelFinal locale={locale} titre={page.appelFinal.titre} texte={page.appelFinal.texte} />
      </div>
    </Shell>
  );
}
