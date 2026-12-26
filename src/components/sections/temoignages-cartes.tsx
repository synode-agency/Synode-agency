import { getContent, type Locale, type SiteContent } from "@/content";
import { Barre } from "./barre";
import { LogoClient } from "./logos-clients";
import { Tete } from "./tete";

type Temoin = SiteContent["pieces"]["temoignages"]["avis"][number]["key"];

/* La hauteur de chaque logo au-dessus de son témoignage. */
const HAUTEURS: Record<Temoin, number> = { betapro: 58, behybrid: 18, "batisseurs-espoir": 40 };

/**
 * LES TÉMOIGNAGES, avec leur barre numérotée : trois cartes, le logo du
 * client en noir, sa phrase, son nom et son rôle. `serif` : les mots mis en
 * valeur dans le titre passent du surligneur au serif, quand la section
 * d'avant a déjà le surligneur.
 */
export function TemoignagesCartes({ locale, num, serif = false }: { locale: Locale; num: number; serif?: boolean }) {
  const { nom, titre, avis } = getContent(locale).pieces.temoignages;

  return (
    <>
      <Barre num={num} nom={nom} />
      <section className="sy-section" id="temoignages">
        <Tete titre={serif ? titre.replaceAll("_", "*") : titre} />
        <div className="sy-avis-grille">
          {avis.map((item) => (
            <figure key={item.key} className="sy-avis sy-carte sy-souleve sy-apparait">
              <div className="sy-avis-logo sy-points">
                {/* Le nom du client est dans la légende : le logo est décoratif. */}
                <LogoClient className="sy-avis-image" client={item.key} nom="" hauteur={HAUTEURS[item.key]} />
              </div>
              <blockquote className="sy-avis-texte">{item.texte}</blockquote>
              <figcaption className="sy-avis-auteur">
                <strong className="sy-avis-nom">{item.nom}</strong>
                <span className="sy-avis-role">{item.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
