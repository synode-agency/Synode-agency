import Link from "next/link";
import { AppelFinal } from "@/components/sections/appel-final";
import { Barre } from "@/components/sections/barre";
import { Etapes } from "@/components/sections/etapes";
import { Questions } from "@/components/sections/questions";
import { riche } from "@/components/sections/riche";
import { MiniLigne, MiniTitre, Scene } from "@/components/sections/scene";
import { Tete } from "@/components/sections/tete";
import { VignetteEtude } from "@/components/sections/vignette-etude";
import { Shell } from "@/components/site/shell";
import { ROUTES, SERVICE_PAGES, getContent, path, servicePageRoute, type Locale, type PageLogiciel } from "@/content";
import { cx } from "@/lib/cx";
import { DonneesService } from "./donnees-service";
import { HerosService } from "./heros-service";

/**
 * LA PAGE « DÉVELOPPEMENT LOGICIEL » : le héros ; sept types de logiciels ;
 * deux exemples ; notre conseil ; ce qui est compris ; le déroulement ;
 * l'appel final ; les questions.
 */
export function ServiceLogicielPage({ locale }: { locale: Locale }) {
  const { pieces } = getContent(locale);
  const page = SERVICE_PAGES[locale].software;
  const { heros, offres, exemples, conseil, compris, deroulement, appel, questions } = page;

  return (
    <Shell locale={locale} route={servicePageRoute("software")}>
      <DonneesService locale={locale} service="software" description={page.metaDescription} />
      <HerosService locale={locale} service="software" heros={heros} />

      <Barre num={1} nom={offres.nom} note={offres.note} premiere />
      <section className="sy-section" style={{ padding: "92px 32px 0px" }}>
        <Tete titre={offres.titre} large />
        <Offres offres={offres} />
      </section>

      <div className="sy-section sy-section-84">
        <h3 className="sy-sous-section sy-apparait">{pieces.exemples}</h3>
        <div className="sy-grille" style={{ "--min": "420px", gap: "44px 28px" }}>
          <VignetteEtude locale={locale} slug="coory" nom="Coory" image="Coory" {...exemples.coory} />
          <VignetteEtude locale={locale} slug="nexus" nom="Nexus" image="Nexus" {...exemples.nexus} />
        </div>
        <p className="sy-suite">
          <Link className="sy-lien-fort" href={path(locale, ROUTES.work)}>
            {pieces.realisations}
          </Link>
        </p>
      </div>

      <Barre num={2} nom={conseil.nom} note={conseil.note} />
      <section className="sy-section sy-section-84">
        <p className="sy-conseil-texte sy-apparait">
          {riche(conseil.texte)} <span className="sy-bleu">{conseil.promesse}</span>
        </p>
        <ul className="sy-conseils sy-carte">
          {conseil.besoins.map(({ besoin, reponse }) => (
            <li key={besoin} className="sy-conseil sy-apparait">
              <span className="sy-conseil-besoin">{riche(besoin)}</span>
              <strong className="sy-conseil-reponse">{reponse}</strong>
            </li>
          ))}
        </ul>
      </section>

      <div className="sy-nuit">
        <Barre num={3} nom={compris.nom} note={compris.note} nuit />
        <section className="sy-section sy-section-84">
          <Tete titre={compris.titre} />
          <div className="sy-grille">
            {compris.cartes.map(({ titre, texte }) => (
              <div key={titre} className="sy-carte-nuit sy-apparait">
                <h3 className="sy-carte-nuit-titre">{titre}</h3>
                <p className="sy-carte-nuit-texte">{texte}</p>
              </div>
            ))}
          </div>
          <p className="sy-note-forte sy-apparait">{compris.suite}</p>
        </section>
      </div>

      <Barre num={4} nom={deroulement.nom} note={deroulement.note} />
      <section className="sy-section sy-section-84">
        <Tete titre={deroulement.titre} texte={deroulement.texte} />
        <Etapes etapes={deroulement.etapes} mot={pieces.etape} min={210} />
      </section>

      <AppelFinal locale={locale} titre={appel.titre} texte={appel.texte} />
      <Questions locale={locale} num={5} questions={questions} serree />
    </Shell>
  );
}

/** SEPT TYPES DE LOGICIELS, chacun avec son mini-écran. La première carte et la dernière prennent deux colonnes. */
function Offres({ offres: { saas, metier, bureau, interne, portail, mvp, reprise } }: { offres: PageLogiciel["offres"] }) {
  return (
    <div className="sy-scenes sy-g3 sy-apparait">
      <Scene carte={saas} className="sy-large">
        <div className="sy-mini" style={{ alignSelf: "flex-end", maxWidth: 720, borderRadius: "14px 14px 0 0", borderBottom: 0, display: "flex", height: 196 }}>
          <div className="sy-cache-tel" style={{ flex: "0 0 190px", padding: "18px 14px", borderRight: "1px solid #dfe4ec", boxSizing: "border-box" }}>
            {saas.ecran.menu.map((entree, i) => (
              <span key={entree} className={cx("sy-mini-menu", i === 0 && "est-actif")}>
                {entree}
              </span>
            ))}
          </div>
          <div style={{ flex: 1, minWidth: 0, padding: "14px 24px" }}>
            <strong style={{ fontSize: 18, letterSpacing: "-0.02em" }}>{saas.ecran.titre}</strong>
            <div style={{ marginTop: 6 }}>
              {saas.ecran.lignes.map((ligne, i) => (
                <MiniLigne key={ligne.nom} {...ligne} pleine={i < 2} />
              ))}
            </div>
          </div>
        </div>
      </Scene>

      <Scene carte={metier}>
        <div className="sy-mini-liste sy-mini">
          {metier.ecran.remplaces.map(({ nom, etat }) => (
            <MiniLigne key={nom} nom={<s style={{ color: "#5a6272" }}>{riche(nom)}</s>} etat={etat} />
          ))}
          <MiniLigne nom={<strong>{metier.ecran.application.nom}</strong>} etat={metier.ecran.application.etat} pleine />
        </div>
      </Scene>

      <Scene carte={bureau}>
        <div className="sy-mini">
          <div className="sy-mini-barre">
            <span className="sy-mini-point" />
            <span className="sy-mini-point" />
            <span className="sy-mini-point" />
          </div>
          <div style={{ padding: "5px 18px 8px" }}>
            <MiniLigne {...bureau.ecran.connexion} />
            <MiniLigne nom={<strong>{bureau.ecran.logiciel.nom}</strong>} etat={bureau.ecran.logiciel.etat} pleine />
          </div>
        </div>
      </Scene>

      <Scene carte={interne}>
        <div className="sy-mini" style={{ padding: 14, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {interne.ecran.outils.map((outil, i) => (
            <span key={outil} className={cx("sy-mini-tuile", i === 0 && "est-plein")}>
              {outil}
            </span>
          ))}
          <span className="sy-mono" style={{ gridColumn: "1 / -1", padding: "5px 2px 0" }}>
            {interne.ecran.acces}
          </span>
        </div>
      </Scene>

      <Scene carte={portail}>
        <div className="sy-mini-liste sy-mini">
          <MiniTitre texte={portail.ecran.titre} />
          {portail.ecran.lignes.map((ligne, i) => (
            <MiniLigne key={ligne.nom} {...ligne} pleine={i === 0} />
          ))}
        </div>
      </Scene>

      <Scene carte={mvp}>
        <div className="sy-mini" style={{ padding: "24px 20px 20px" }}>
          <div className="sy-mini-frise">
            <div className="sy-mini-frise-etape">
              <span className="sy-mini-frise-fait" />
              <span className="sy-mini-frise-point" />
              <span className="sy-mini-frise-nom">{mvp.ecran.idee}</span>
            </div>
            <div className="sy-mini-frise-etape">
              <span className="sy-mini-frise-reste" />
              <span className="sy-mini-frise-point" />
              <span className="sy-mini-frise-nom est-actif">{mvp.ecran.version}</span>
            </div>
            <div className="sy-mini-frise-etape">
              <span className="sy-mini-frise-point est-vide" />
              <span className="sy-mini-frise-nom">{mvp.ecran.suite}</span>
            </div>
          </div>
        </div>
      </Scene>

      <Scene carte={reprise} className="sy-large sy-large-souple">
        <div className="sy-reprise">
          {reprise.ecran.map(({ quoi, action }, i) => (
            <TempsDeReprise key={quoi} quoi={quoi} action={action} premier={i === 0} dernier={i === reprise.ecran.length - 1} />
          ))}
        </div>
      </Scene>
    </div>
  );
}

/** Un temps de la reprise d'un logiciel, relié au précédent par un pointillé qui avance ; le dernier est bleu. */
function TempsDeReprise({ quoi, action, premier, dernier }: { quoi: string; action: string; premier: boolean; dernier: boolean }) {
  return (
    <>
      {!premier && (
        <svg width="44" height="4" style={{ flex: "none" }}>
          <path className="sy-courant" d="M0 2H44" stroke="#3a64ae" strokeWidth="2" strokeDasharray="6 5" />
        </svg>
      )}
      <div className="sy-reprise-etape sy-mini" style={dernier ? { background: "#3a64ae", color: "#fff", borderColor: "#3a64ae" } : undefined}>
        <span className="sy-mono" style={dernier ? { color: "#dbe6fa" } : undefined}>
          {quoi}
        </span>
        <strong className="sy-reprise-nom">{action}</strong>
      </div>
    </>
  );
}
