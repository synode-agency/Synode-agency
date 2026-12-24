import Link from "next/link";
import { AppelFinal } from "@/components/sections/appel-final";
import { Barre } from "@/components/sections/barre";
import { Etapes } from "@/components/sections/etapes";
import { Questions } from "@/components/sections/questions";
import { riche } from "@/components/sections/riche";
import { Etiquette, MiniLigne, MiniTitre, Scene } from "@/components/sections/scene";
import { SousTitre, Tete } from "@/components/sections/tete";
import { VignetteEtude } from "@/components/sections/vignette-etude";
import { Shell } from "@/components/site/shell";
import { ROUTES, SERVICE_PAGES, getContent, path, servicePageRoute, type Locale, type PageIa } from "@/content";
import { ChoixDeCas } from "./choix-de-cas";
import { DonneesService } from "./donnees-service";
import { HerosService } from "./heros-service";
import { NiveauxDeControle } from "./niveaux-de-controle";

/**
 * LA PAGE « INTELLIGENCE ARTIFICIELLE & AUTOMATISATION » : le héros ; quatre
 * solutions ; deux exemples ; quatre cas concrets à choisir ; le contrôle ;
 * le démarrage d'un projet ; nos limites ; l'appel final ; les questions.
 */
export function ServiceIaPage({ locale }: { locale: Locale }) {
  const { pieces } = getContent(locale);
  const page = SERVICE_PAGES[locale].ai;
  const { heros, solutions, exemples, cas, controle, demarrage, limites, appel, questions } = page;

  return (
    <Shell locale={locale} route={servicePageRoute("ai")}>
      <DonneesService locale={locale} service="ai" description={page.metaDescription} />
      <HerosService locale={locale} service="ai" heros={heros} />

      <Barre num={1} nom={solutions.nom} premiere />
      <section className="sy-section" style={{ padding: "92px 32px 0px" }}>
        <Tete titre={solutions.titre} large />
        <Solutions solutions={solutions} />
      </section>

      <div className="sy-section sy-section-84">
        <h3 className="sy-sous-section sy-apparait">{pieces.exemples}</h3>
        <div className="sy-grille" style={{ "--min": "420px", gap: "44px 28px" }}>
          <VignetteEtude locale={locale} slug="nexus" nom="Nexus" image="Nexus" {...exemples.nexus} />
          <VignetteEtude locale={locale} slug="coory" nom="Coory" image="Coory" {...exemples.coory} />
        </div>
        <p className="sy-suite sy-apparait">
          <Link className="sy-lien-fort" href={path(locale, ROUTES.work)}>
            {pieces.realisations}
          </Link>
        </p>
      </div>

      <Barre num={2} nom={cas.nom} />
      <section className="sy-section">
        <h2 className="sy-titre sy-titre-large sy-apparait">{riche(cas.titre)}</h2>
        <SousTitre texte={cas.texte} />
        <div className="sy-choix-bloc sy-apparait">
          <div className="sy-cadre">
            <ChoixDeCas nom={cas.choisir} cas={cas.liste.map((un) => ({ titre: un.titre, contenu: <CasConcret cas={un} savoir={cas.savoir} exemple={cas.exemple} /> }))} />
          </div>
        </div>
      </section>

      <Barre num={3} nom={controle.nom} />
      <section className="sy-gris">
        <div className="sy-section">
          <Tete titre={controle.titre} texte={controle.texte} />
          <NiveauxDeControle autonomie={controle.autonomie} niveaux={controle.niveaux} />
        </div>
      </section>

      <Barre num={4} nom={demarrage.nom} />
      <section className="sy-section">
        <Tete titre={demarrage.titre} texte={demarrage.texte} />
        <Etapes etapes={demarrage.etapes} mot={pieces.etape} min={250} />
        <p className="sy-note-suite sy-apparait">{riche(demarrage.suite)}</p>
      </section>

      <div className="sy-nuit">
        <Barre num={5} nom={limites.nom} nuit />
        <section className="sy-section">
          <Tete titre={limites.titre} texte={limites.texte} />
          <ul className="sy-liste-grille sy-g3">
            {limites.points.map((limite) => (
              <li key={limite} className="sy-limite sy-apparait">
                <svg className="sy-limite-icone" aria-hidden="true" width="34" height="34" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="11" fill="none" stroke="#7ea2e6" strokeWidth="1.5" />
                  <path d="M8 8l8 8M16 8l-8 8" stroke="#7ea2e6" strokeWidth="1.8" />
                </svg>
                {limite}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <AppelFinal locale={locale} titre={appel.titre} texte={appel.texte} />
      <Questions locale={locale} num={6} questions={questions} />
    </Shell>
  );
}

/* Les six barres du rapport ; la dernière est la plus haute, en bleu. */
const BARRES = ["42%", "58%", "50%", "72%", "64%", "96%"];

/** QUATRE SOLUTIONS, chacune avec son mini-écran : un devis à valider, un tri de demandes, un rapport, une conversation. */
function Solutions({ solutions: { agents, automatisations, rapports, formation } }: { solutions: PageIa["solutions"] }) {
  return (
    <div className="sy-scenes sy-g4 sy-cascade">
      <Scene carte={agents}>
        <div className="sy-mini-liste sy-mini">
          <MiniTitre texte={agents.ecran.titre} />
          <div style={{ padding: "11px 0 12px", borderTop: "1px solid #e8ecf3" }}>
            <span style={{ display: "block", fontWeight: 600 }}>{agents.ecran.demande}</span>
            <Etiquette texte={agents.ecran.etat} style={{ display: "inline-block", marginTop: 7 }} />
          </div>
          <div className="sy-mini-actions">
            <span className="sy-mini-bouton">{agents.ecran.modifier}</span>
            <span className="sy-mini-bouton est-plein">{agents.ecran.valider}</span>
          </div>
        </div>
      </Scene>

      <Scene carte={automatisations}>
        <div className="sy-mini-liste sy-mini">
          <MiniTitre texte={automatisations.ecran.titre} />
          <MiniLigne {...automatisations.ecran.simple} pleine />
          <MiniLigne {...automatisations.ecran.delicat} />
        </div>
      </Scene>

      <Scene carte={rapports}>
        <div className="sy-mini-liste sy-mini">
          <MiniTitre texte={rapports.ecran.titre} />
          <div className="sy-mini-barres">
            {BARRES.map((hauteur, i) => (
              <span key={hauteur} style={{ flex: 1, height: hauteur, borderRadius: "4px 4px 0 0", background: i === BARRES.length - 1 ? "#3a64ae" : "#c5d5f0" }} />
            ))}
          </div>
          <MiniLigne nom={rapports.ecran.nom} etat={rapports.ecran.etat} />
        </div>
      </Scene>

      <Scene carte={formation}>
        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
          <div className="sy-mini" style={{ padding: "13px 16px", width: "88%", borderRadius: "12px 12px 12px 3px" }}>
            {formation.ecran.question}
          </div>
          <div
            className="sy-mini"
            style={{ padding: "13px 16px", width: "88%", alignSelf: "flex-end", borderRadius: "12px 12px 3px 12px", background: "#3a64ae", borderColor: "#3a64ae", color: "#fff" }}
          >
            {formation.ecran.reponse}
          </div>
        </div>
      </Scene>
    </div>
  );
}

/** Un cas concret : ce que fait l'agent, ce qui demande un vrai savoir-faire, et un exemple. */
function CasConcret({ cas: { titre, texte, savoir: savoirFaire, exemple: resultat }, savoir, exemple }: { cas: PageIa["cas"]["liste"][number]; savoir: string; exemple: string }) {
  return (
    <>
      <h3 className="sy-choix-titre">{titre}</h3>
      <p className="sy-choix-texte">{riche(texte)}</p>
      <div className="sy-choix-details">
        <div>
          <p className="sy-label sy-label-8">{savoir}</p>
          <p className="sy-choix-savoir">{savoirFaire}</p>
        </div>
        <div>
          <p className="sy-label sy-label-8">{exemple}</p>
          <p className="sy-choix-exemple">{resultat}</p>
        </div>
      </div>
    </>
  );
}
