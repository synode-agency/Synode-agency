import type { ReactNode } from "react";
import Link from "next/link";
import { AppelFinal } from "@/components/sections/appel-final";
import { Barre } from "@/components/sections/barre";
import { Etapes } from "@/components/sections/etapes";
import { Icone } from "@/components/sections/icone";
import { ImageSite, SITES_CLIENTS } from "@/components/sections/image-site";
import { Questions } from "@/components/sections/questions";
import { riche } from "@/components/sections/riche";
import { Etiquette, MiniLigne, MiniTitre, Scene } from "@/components/sections/scene";
import { SousTitre, Tete } from "@/components/sections/tete";
import { Shell } from "@/components/site/shell";
import { ROUTES, SERVICE_PAGES, getContent, path, servicePageRoute, type Locale, type PageWeb } from "@/content";
import { cx } from "@/lib/cx";
import { DonneesService } from "./donnees-service";
import { HerosService } from "./heros-service";

/* Le pictogramme de chaque effet : une bulle, un document coché, un repère, une étoile. */
const BULLE = "M3 5h18v12H10l-5 4v-4H3zM12 8v6M9 11h6";
const DOCUMENT = "M6 3h9l4 4v14H6zM15 3v4h4M9.5 14l2 2 4-4";
const REPERE = "M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z";
const ETOILE = "M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5l-5.4 3 1.2-6-4.5-4.2 6.1-.7z";

/**
 * LA PAGE « SITES WEB & APPLICATIONS MOBILES » : le héros ; six formats dans
 * une fenêtre de navigateur ; quatre sites en exemple ; une grande phrase ;
 * ce que ça change ; la refonte ; la méthode ; l'appel final ; les questions.
 */
export function ServiceWebPage({ locale }: { locale: Locale }) {
  const { pieces } = getContent(locale);
  const page = SERVICE_PAGES[locale].web;
  const { heros, formats, exemples, phrase, effets, refonte, methode, appel, questions } = page;

  return (
    <Shell locale={locale} route={servicePageRoute("web")}>
      <DonneesService locale={locale} service="web" description={page.metaDescription} />
      <HerosService locale={locale} service="web" heros={heros} />

      <Barre num={1} nom={formats.nom} note={formats.note} premiere />
      <section className="sy-section" style={{ padding: "92px 32px 0px" }}>
        <div className="sy-tete">
          <h2 className="sy-titre sy-titre-ecrit sy-apparait" style={{ maxWidth: 1060 }}>
            {riche(formats.titre)}
          </h2>
        </div>
        <Formats formats={formats} />
      </section>

      <div className="sy-section">
        <h3 className="sy-sous-section sy-apparait">{pieces.exemples}</h3>
        <div className="sy-grille" style={{ "--min": "260px", alignItems: "start" }}>
          {SITES_CLIENTS.map((site) => (
            <Link key={site} className="sy-site-vignette sy-vignette sy-apparait" href={path(locale, ROUTES.work)} aria-label={pieces.sites[site].nom}>
              <ImageSite locale={locale} site={site} sizes="(max-width: 616px) 120vw, (max-width: 1184px) 60vw, 380px" />
            </Link>
          ))}
        </div>
        <p className="sy-note-exemples sy-apparait">{riche(exemples)}</p>
        <p className="sy-suite">
          <Link className="sy-lien-fort" href={path(locale, ROUTES.work)}>
            {pieces.realisations}
          </Link>
        </p>
      </div>

      <div className="sy-filet-haut">
        <section className="sy-phrase-bloc">
          <p className="sy-phrase sy-apparait">{riche(phrase)}</p>
        </section>
      </div>

      <Barre num={2} nom={effets.nom} note={effets.note} />
      <section className="sy-gris">
        <div className="sy-section">
          <Tete titre={effets.titre} />
          <div className="sy-g4">
            <Effet {...effets.demandes} icone={BULLE} />
            <Effet {...effets.administratif} icone={DOCUMENT} />
            <Effet {...effets.informations} icone={REPERE} />
            <Effet {...effets.image} icone={ETOILE} />
          </div>
        </div>
      </section>

      <div className="sy-nuit">
        <Barre num={3} nom={refonte.nom} note={refonte.note} nuit />
        <section className="sy-section">
          <h2 className="sy-titre sy-apparait">{riche(refonte.titre)}</h2>
          <SousTitre texte={refonte.texte} />
          <div className="sy-refonte">
            <Colonne {...refonte.garde} />
            <Colonne {...refonte.change} accentuee />
          </div>
        </section>
      </div>

      <Barre num={4} nom={methode.nom} note={methode.note} />
      <section className="sy-section">
        <Tete titre={methode.titre} texte={methode.texte} />
        <Etapes etapes={methode.etapes} mot={pieces.etape} min={210} />
      </section>

      <AppelFinal locale={locale} titre={appel.titre} texte={appel.texte} />
      <Questions locale={locale} num={5} questions={questions} />
    </Shell>
  );
}

/** Un effet concret : un pictogramme devant un disque, un titre, une phrase. */
function Effet({ titre, texte, icone }: { titre: string; texte: string; icone: string }) {
  return (
    <div className="sy-effet sy-carte sy-souleve sy-apparait">
      <span className="sy-effet-icone">
        <span className="sy-effet-pastille" aria-hidden="true" />
        <Icone trace={icone} taille={60} epaisseur={1.15} />
      </span>
      <h3 className="sy-effet-titre">{titre}</h3>
      <p className="sy-gris-texte">{riche(texte)}</p>
    </div>
  );
}

/** Une colonne de la refonte : ce qu'on garde (bordée) ou ce qu'on change (sur bleu). */
function Colonne({ titre, points, accentuee }: { titre: string; points: readonly string[]; accentuee?: boolean }) {
  return (
    <div className={cx("sy-refonte-colonne", accentuee && "est-accentuee")}>
      <p className="sy-label sy-label-bas">{titre}</p>
      {points.map((point) => (
        <p key={point} className="sy-refonte-ligne sy-apparait">
          {point}
        </p>
      ))}
    </div>
  );
}

/** SIX FORMATS, dans une fenêtre de navigateur : quatre petits sites et deux téléphones, coupés par le bas. */
function Formats({ formats: { adresse, vitrine, boutique, reservation, espace, clients, equipes, inclus } }: { formats: PageWeb["formats"] }) {
  return (
    <div className="sy-cadre-large sy-points" style={{ padding: "clamp(14px, 2.8vw, 38px)" }}>
      <div className="sy-navigateur sy-apparait">
        <div className="sy-navigateur-barre" aria-hidden="true">
          <span className="sy-navigateur-point" />
          <span className="sy-navigateur-point" />
          <span className="sy-navigateur-point" />
          <span className="sy-navigateur-adresse sy-mono">{adresse}</span>
        </div>

        <div className="sy-scenes sy-g3" style={{ padding: "clamp(14px, 1.8vw, 24px)" }}>
          <Scene carte={vitrine} plate>
            <div className="sy-mini-site sy-mini">
              <HautDeSite />
              <Trait largeur="82%" couleur="#0b1424" hauteur={13} />
              <Espace hauteur={8} />
              <Trait largeur="56%" couleur="#0b1424" hauteur={13} />
              <Espace hauteur={14} />
              <Trait largeur="70%" />
              <span className="sy-mini-bouton est-plein" style={{ marginTop: 16 }}>
                {vitrine.ecran.contact}
              </span>
            </div>
          </Scene>

          <Scene carte={boutique} plate>
            <div className="sy-mini-site sy-mini">
              <HautDeSite panier={boutique.ecran.panier} />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                <Produit couleur="#c5d5f0" />
                <Produit couleur="#e4edfb" />
                <Produit couleur="#c5d5f0" />
              </div>
            </div>
          </Scene>

          <Scene carte={reservation} plate>
            <div className="sy-mini-site sy-mini">
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2 }}>
                {JOURS.map((jour) => (
                  <span key={jour} className={cx("sy-mini-jour", jour === 17 && "est-plein")}>
                    {jour}
                  </span>
                ))}
              </div>
              <div className="sy-mini-ligne" style={{ marginTop: 10, borderTop: "1px solid #e8ecf3" }}>
                <span className="sy-fort">{reservation.ecran.creneau}</span>
                <span className="sy-mini-bouton est-plein" style={{ padding: "5px 12px" }}>
                  {reservation.ecran.payer}
                </span>
              </div>
            </div>
          </Scene>

          <Scene carte={espace} plate>
            <div className="sy-mini-site sy-mini" style={{ padding: "8px 18px" }}>
              <MiniTitre texte={espace.ecran.titre} />
              <MiniLigne {...espace.ecran.commande} pleine />
              <MiniLigne {...espace.ecran.documents} />
            </div>
          </Scene>

          <Scene carte={clients} plate>
            <Telephone titre={clients.ecran.titre}>
              <div style={{ margin: "10px 0", padding: "11px 12px", borderRadius: 10, background: "#e4edfb" }}>
                <span className="sy-mono" style={{ color: "#26467d" }}>
                  {clients.ecran.fidelite}
                </span>
                <span style={{ display: "flex", gap: 5, marginTop: 7 }}>
                  {[1, 2, 3, 4, 5, 6].map((tampon) => (
                    <span key={tampon} className={cx("sy-mini-fidelite", tampon > 4 && "est-vide")} />
                  ))}
                </span>
              </div>
              <span className="sy-mini-bouton est-plein" style={{ display: "block", textAlign: "center" }}>
                {clients.ecran.commander}
              </span>
            </Telephone>
          </Scene>

          <Scene carte={equipes} plate>
            <Telephone titre={equipes.ecran.titre}>
              <div className="sy-mini-signature">
                <svg viewBox="0 0 130 60" style={{ display: "block", width: "100%", height: "100%" }}>
                  <path d="M18 40c10-26 20-26 16-4s10 8 16-6 8 14 16 4 10-16 14-4 14 6 30-6" fill="none" stroke="#3a64ae" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
              </div>
              <Etiquette texte={equipes.ecran.signee} pleine />
            </Telephone>
          </Scene>
        </div>

        <p className="sy-toujours-inclus">
          <strong className="sy-fort">{inclus.debut}</strong> {riche(inclus.suite)}
        </p>
      </div>
    </div>
  );
}

/* Deux semaines d'un agenda, du 8 au 21 ; le 17 est choisi. */
const JOURS = Array.from({ length: 14 }, (_, i) => i + 8);

/** Le haut d'un petit site : son logo, puis son menu ou, dans la boutique, son panier. */
function HautDeSite({ panier }: { panier?: string }) {
  return (
    <div className="sy-mini-haut">
      <Trait largeur={34} couleur="#3a64ae" />
      {panier && <span className="sy-mono">{panier}</span>}
      <span style={{ display: panier ? "none" : "flex", gap: 8 }}>
        <Trait largeur={22} />
        <Trait largeur={22} />
        <Trait largeur={22} />
      </span>
    </div>
  );
}

/** Un trait à la place d'un texte, dans un mini-écran. */
function Trait({ largeur, couleur, hauteur }: { largeur: number | string; couleur?: string; hauteur?: number }) {
  return <span className="sy-mini-trait" style={{ width: largeur, background: couleur, height: hauteur }} />;
}

/** L'espace entre deux traits. */
function Espace({ hauteur }: { hauteur: number }) {
  return <span style={{ display: "block", height: hauteur }} />;
}

/** Un produit de la petite boutique : sa photo, son nom, son prix. */
function Produit({ couleur }: { couleur: string }) {
  return (
    <span>
      <span style={{ display: "block", height: 62, borderRadius: 8, background: couleur }} />
      <Espace hauteur={9} />
      <Trait largeur="80%" />
      <Espace hauteur={6} />
      <Trait largeur="46%" couleur="#3a64ae" />
    </span>
  );
}

/** Un petit téléphone, coupé par le bas. */
function Telephone({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <div className="sy-mini-telephone sy-mini">
      <span className="sy-mini-encoche" />
      <strong style={{ fontSize: 16 }}>{titre}</strong>
      {children}
    </div>
  );
}
