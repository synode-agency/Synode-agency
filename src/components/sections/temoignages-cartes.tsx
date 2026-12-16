import Image from "next/image";
import type { SiteContent } from "@/content";

type Avis = SiteContent["home"]["temoignages"]["items"][number];

/**
 * LES TÉMOIGNAGES DE LA REFONTE V2 : trois cartes côte à côte, la citation
 * puis le nom, le poste, l'entreprise et son logo en gris. Un avis dont
 * `valide` est faux ne s'affiche qu'en local (`npm run dev`), jamais en
 * ligne : on ne publie pas un avis sans l'accord du client.
 */
export function TemoignagesCartes({ items, className }: { items: readonly Avis[]; className?: string }) {
  const avis = items.filter((item) => item.valide || process.env.NODE_ENV === "development");
  if (avis.length === 0) return null;
  return (
    <div className={["g3", className].filter(Boolean).join(" ")}>
      {avis.map((item) => (
        <figure key={item.nom} className="quote">
          <blockquote>{item.texte}</blockquote>
          <figcaption>
            <div>
              <b>{item.nom}</b>
              <span>
                {item.poste}, {item.entreprise}
              </span>
            </div>
            <Image src={item.logo.src} alt={item.entreprise} width={item.logo.width} height={item.logo.height} sizes="120px" />
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
