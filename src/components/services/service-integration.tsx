import { Fragment } from "react";
import Image from "next/image";
import { AppelFinal } from "@/components/sections/appel-final";
import { Barre } from "@/components/sections/barre";
import { Etapes } from "@/components/sections/etapes";
import { Coche } from "@/components/sections/icone";
import { Questions } from "@/components/sections/questions";
import { riche } from "@/components/sections/riche";
import { MiniLigne } from "@/components/sections/scene";
import { SousTitre, Tete } from "@/components/sections/tete";
import { Shell } from "@/components/site/shell";
import { SERVICE_PAGES, getContent, servicePageRoute, type Locale, type PageIntegration } from "@/content";
import { cx } from "@/lib/cx";
import { DonneesService } from "./donnees-service";
import { HerosService } from "./heros-service";

/**
 * LA PAGE « INTÉGRATION & SYSTÈMES CONNECTÉS » : le héros ; cinq familles
 * d'outils reliées à un même nœud ; une grande phrase ; Peppol ; trois
 * exemples de flux ; les outils qu'on peut relier ; la démarche ; l'appel
 * final ; les questions.
 */
export function ServiceIntegrationPage({ locale }: { locale: Locale }) {
  const { pieces } = getContent(locale);
  const page = SERVICE_PAGES[locale].connect;
  const { heros, outils, phrase, peppol, flux, noms, demarche, appel, questions } = page;

  return (
    <Shell locale={locale} route={servicePageRoute("connect")}>
      <DonneesService locale={locale} service="connect" description={page.metaDescription} />
      <HerosService locale={locale} service="connect" heros={heros} />

      <Barre num={1} nom={outils.nom} note={outils.note} premiere />
      <section className="sy-section">
        <Tete titre={outils.titre} />
        <OutilsRelies outils={outils} />
      </section>

      <div className="sy-filet-haut">
        <section className="sy-phrase-bloc">
          <p className="sy-phrase sy-apparait">{riche(phrase)}</p>
        </section>
      </div>

      <Barre num={2} nom={peppol.nom} note={peppol.note} />
      <section className="sy-section" style={{ padding: "72px 32px" }}>
        <div className="sy-peppol sy-nuit sy-apparait">
          <p className="sy-peppol-label">{peppol.obligatoire}</p>
          <h2 className="sy-titre sy-apparait">{riche(peppol.titre)}</h2>
          <SousTitre texte={peppol.texte} largeur={760} />
          <p className="sy-peppol-sous-titre">{peppol.sousTitre}</p>
          <ul className="sy-peppol-liste sy-g2">
            {peppol.points.map((point) => (
              <li key={point} className="sy-peppol-point">
                <Coche />
                <span>{riche(point)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Barre num={3} nom={flux.nom} note={flux.note} />
      <section className="sy-gris">
        <div className="sy-section">
          <h2 className="sy-titre sy-apparait">{riche(flux.titre)}</h2>
          <SousTitre texte={flux.texte} />
          <div className="sy-grille sy-grille-52">
            {flux.exemples.map((exemple) => (
              <Flux key={exemple.titre} {...exemple} />
            ))}
          </div>
        </div>
      </section>

      <div className="sy-nuit">
        <Barre num={4} nom={noms.nom} note={noms.note} nuit />
        <section className="sy-section">
          <Tete titre={noms.titre} />
          <ul className="sy-noms-outils">
            {noms.liste.map((nom) => (
              <li key={nom} className="sy-nom-outil sy-apparait">
                {nom}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <Barre num={5} nom={demarche.nom} note={demarche.note} />
      <section className="sy-section">
        <Tete titre={demarche.titre} texte={demarche.texte} />
        <Etapes etapes={demarche.etapes} mot={pieces.etape} min={250} />
      </section>

      <AppelFinal locale={locale} titre={appel.titre} texte={appel.texte} />
      <Questions locale={locale} num={6} questions={questions} />
    </Shell>
  );
}

/* Le milieu de chaque fiche, sur une largeur de 1000 : là d'où part son fil. */
const DEPARTS = [100, 300, 500, 700, 900];

/**
 * LE SCHÉMA : cinq fiches d'outils côte à côte ; de chacune part un fil
 * pointillé qui avance et rejoint le nœud bleu nuit. Sous 1260 px, un seul
 * trait vertical (`sy-si-etroit`) remplace les fils.
 */
function OutilsRelies({ outils: { exemple, relie, pont, familles, sansConnexion, noeud } }: { outils: PageIntegration["outils"] }) {
  return (
    <div className="sy-cadre-large sy-points">
      <div className="sy-g5">
        {familles.map((famille) => (
          <Outil key={famille.titre} {...famille} exemple={exemple} etat={relie} pleine />
        ))}
        <Outil {...sansConnexion} exemple={exemple} etat={pont} />
      </div>
      <svg className="sy-si-large" aria-hidden="true" viewBox="0 0 1000 120" preserveAspectRatio="none">
        {DEPARTS.map((x) => (
          <path
            key={x}
            className="sy-courant"
            d={`M${x} 0 C${x} 74 500 44 500 120`}
            fill="none"
            stroke="#3a64ae"
            strokeWidth="2"
            strokeDasharray="6 5"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <span className="sy-si-etroit" />
      <div className="sy-noeud sy-nuit">
        <Image className="sy-symbole" src="/logo/symbole-blanc.png" alt="" width={290} height={217} sizes="52px" style={{ width: 52, height: 39 }} />
        <strong className="sy-noeud-texte">{noeud}</strong>
      </div>
    </div>
  );
}

/** Une famille d'outils : ce qu'on relie, et quelques noms avec leur état. */
function Outil({ titre, texte, noms, exemple, etat, pleine }: { titre: string; texte: string; noms: readonly string[]; exemple: string; etat: string; pleine?: boolean }) {
  return (
    <div className="sy-outil sy-mini sy-apparait">
      <h3 className="sy-outil-titre">{riche(titre)}</h3>
      <p className="sy-outil-texte">{riche(texte)}</p>
      <div className="sy-outil-exemples">
        <span className="sy-outil-mention sy-mono">{exemple}</span>
        {noms.map((nom) => (
          <MiniLigne key={nom} className="sy-outil-ligne" nom={nom} etat={etat} pleine={pleine} />
        ))}
      </div>
    </div>
  );
}

/** Un flux : ses étapes reliées l'une à l'autre, la dernière en bleu. */
function Flux({ titre, etapes, texte }: PageIntegration["flux"]["exemples"][number]) {
  return (
    <div className="sy-flux sy-souleve sy-apparait">
      <h3 className="sy-flux-titre">{titre}</h3>
      <div className="sy-flux-schema">
        {etapes.map((etape, i) => (
          <Fragment key={etape}>
            {i > 0 && <span className="sy-flux-lien" aria-hidden="true" />}
            <span className={cx("sy-flux-etape", i === etapes.length - 1 && "est-plein")}>{etape}</span>
          </Fragment>
        ))}
      </div>
      <p className="sy-gris-texte">{riche(texte)}</p>
    </div>
  );
}
