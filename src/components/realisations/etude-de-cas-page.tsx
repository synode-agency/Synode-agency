import Image from "next/image";
import Link from "next/link";
import { APERCUS } from "@/components/sections/apercus";
import { AppelFinal } from "@/components/sections/appel-final";
import { Barre } from "@/components/sections/barre";
import { FilAriane } from "@/components/sections/fil-ariane";
import { FlecheRonde } from "@/components/sections/fleche-ronde";
import { Heros } from "@/components/sections/heros";
import { riche, titreHeros } from "@/components/sections/riche";
import { SousTitre, Tete } from "@/components/sections/tete";
import { Shell } from "@/components/site/shell";
import { REALISATIONS, ROUTES, getContent, path, type EtudeDeCas, type Locale } from "@/content";
import { COORY_DEMO } from "@/lib/coory-demo";
import { cx } from "@/lib/cx";
import { filAriane } from "@/lib/fil-ariane";
import { jsonLd } from "@/lib/json-ld";
import { Construit } from "./construit";
import { Ecrans } from "./ecrans";
import { CooryVisuel } from "./visuels/coory-visuel";
import { NexusVisuel } from "./visuels/nexus-visuel";

/**
 * UNE ÉTUDE DE CAS, Nexus ou Coory : le héros et l'illustration animée du
 * projet, à cheval sur le bleu nuit et le blanc ; le contexte, « En bref » ; ce qu'on a construit ; les écrans ; la démo ; la
 * place de l'IA ; les objectifs ; l'appel final ; l'autre étude, dans une
 * petite carte.
 */
export function EtudeDeCasPage({ locale, etude }: { locale: Locale; etude: EtudeDeCas }) {
  const { site, pieces } = getContent(locale);
  const { heros, contexte, construit, ecrans, demo, ia, objectifs, appel, autre } = etude;
  const route = `${ROUTES.work}/${etude.key}`;

  /* Le fil d'Ariane, pour Google : Synode, Réalisations, l'étude. */
  const structuredData = {
    "@context": "https://schema.org",
    ...filAriane(locale, [
      { nom: site.nav.find(({ href }) => href === ROUTES.work)!.label, route: ROUTES.work },
      { nom: etude.nom, route },
    ]),
  };

  return (
    <Shell locale={locale} route={route}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />

      <Heros
        nom={pieces.presentation}
        className={`sy-cheval-${etude.key}`}
        cheval={etude.key === "nexus" ? <NexusVisuel label={heros.image} /> : <CooryVisuel label={heros.image} />}
      >
        <FilAriane locale={locale} parent={ROUTES.work} page={etude.nom} />
        <h1 className="sy-h1">{titreHeros(heros.titre)}</h1>
        <p className="sy-heros-texte" style={{ maxWidth: 720 }}>
          {heros.texte}
        </p>
      </Heros>

      <Barre num={1} nom={contexte.nom} />
      <section className="sy-section" style={{ padding: "92px 32px 92px" }}>
        <p className="sy-etude-intro sy-apparait">{riche(contexte.texte)}</p>
        <h2 className="sy-bref-titre sy-apparait">{contexte.bref}</h2>
        <dl className="sy-bref sy-cascade">
          {contexte.lignes.map(({ nom, valeur }) => (
            <div key={nom} className="sy-bref-case sy-carte">
              <dt className="sy-label">{nom}</dt>
              <dd className="sy-bref-valeur">{valeur}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Barre num={2} nom={construit.nom} />
      <section className="sy-gris">
        <div className="sy-section">
          <Tete titre={construit.titre} />
          <Construit etude={etude} />
        </div>
      </section>

      <Barre num={3} nom={ecrans.nom} />
      <Ecrans etude={etude} />

      <Barre num={4} nom={demo.nom} />
      <section className="sy-section" style={{ padding: "72px 32px" }}>
        <Demo etude={etude} nouvelOnglet={site.nouvelOnglet} />
      </section>

      <div className="sy-nuit">
        <Barre num={5} nom={ia.nom} nuit />
        <section className="sy-section sy-section-84">
          <h2 className="sy-titre sy-apparait">{riche(ia.titre)}</h2>
          <SousTitre texte={ia.texte} largeur={740} />
          <p className="sy-citation sy-apparait">{ia.citation}</p>
        </section>
      </div>

      <Barre num={6} nom={objectifs.nom} />
      <section className="sy-section">
        <Tete titre={objectifs.titre} texte={objectifs.texte} largeurTexte={760} />
        <ul className="sy-liste-grille sy-g3">
          {objectifs.points.map((point) => (
            <li key={point} className="sy-objectif sy-carte sy-apparait">
              {point}
            </li>
          ))}
        </ul>
      </section>

      <AppelFinal locale={locale} titre={appel.titre} texte={appel.texte} />

      <section className="sy-autre-section sy-filet-haut">
        <Link
          className={cx("sy-autre sy-carte sy-souleve sy-vignette sy-apparait", autre.precedent && "est-precedent")}
          href={path(locale, `${ROUTES.work}/${autre.key}`)}
        >
          <span className="sy-autre-image">
            <Image className="sy-zoom" {...APERCUS[autre.key]} alt="" sizes="(max-width: 640px) 86vw, 280px" />
          </span>
          <span className="sy-autre-texte">
            <span className="sy-label">{autre.etiquette}</span>
            <span className="sy-autre-nom">{autre.nom}</span>
            <span className="sy-autre-accroche">{REALISATIONS[locale].projets[autre.key].accroche}</span>
          </span>
          <FlecheRonde />
        </Link>
      </section>
    </Shell>
  );
}

const DEMO_NEXUS = "https://demo.nexus.synode-agency.tech/";

/**
 * LA DÉMO, dans un bloc bleu pâle. Celle de Coory demande un compte : son
 * adresse et ses identifiants viennent des variables d'environnement, jamais
 * du code (`COORY_DEMO`). Sans adresse, ni bouton ni identifiants.
 */
function Demo({ etude, nouvelOnglet }: { etude: EtudeDeCas; nouvelOnglet: string }) {
  const { titre, texte, bouton } = etude.demo;
  const adresse = etude.key === "coory" ? COORY_DEMO.url : DEMO_NEXUS;

  return (
    <div className="sy-demo sy-apparait">
      <h2 className="sy-demo-titre">{riche(titre)}</h2>
      <p className="sy-demo-texte">{texte}</p>
      {etude.key === "coory" && adresse && COORY_DEMO.email && COORY_DEMO.password && (
        <p className="sy-demo-acces">
          {etude.demo.adresse} <span>{COORY_DEMO.email}</span>
          <br />
          {etude.demo.motDePasse} <span>{COORY_DEMO.password}</span>
        </p>
      )}
      {adresse && (
        <div className="sy-demo-action">
          <a className="sy-bouton sy-souleve" href={adresse} target="_blank" rel="noopener">
            {bouton}
            <span className="sy-invisible"> {nouvelOnglet}</span>
          </a>
        </div>
      )}
    </div>
  );
}
