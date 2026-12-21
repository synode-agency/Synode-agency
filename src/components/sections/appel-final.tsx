import Link from "next/link";
import { riche } from "@/components/sections/riche";
import { Reflet } from "@/components/site/verre";
import { ANCHORS, ROUTES, bookingHref, getContent, path, type Locale } from "@/content";

/**
 * L'APPEL FINAL DE LA REFONTE V2 (maquette v6.12b), en bas de chaque page :
 * le titre et le texte de la page, puis les mêmes boutons partout,
 * « Réserver un appel » (le calendrier de la page Contact) et « Écrire un
 * message » (son formulaire), et la même note. Sur fond bleu nuit, centré,
 * dans un bloc et avec des boutons en verre liquide (21/12/2026).
 */
export function AppelFinal({ locale, titre, texte }: { locale: Locale; titre: string; texte: string }) {
  const { site } = getContent(locale);
  return (
    <section className="nuit cta">
      <div className="voile" aria-hidden="true" />
      <div className="wrap rel">
        <div className="cta-box verre">
          <Reflet />
          <h2 className="t-sec">{riche(titre)}</h2>
          <p className="lead">{texte}</p>
          <div className="ctas">
            <Link href={bookingHref(locale)} className="pill bp verre-bouton">
              <span className="pill-t">{site.rendezVous}</span>
            </Link>
            <Link href={`${path(locale, ROUTES.contact)}#${ANCHORS.form}`} className="pill bgd verre-bouton">
              <span className="pill-t">{site.ecrire}</span>
            </Link>
          </div>
          <p className="note">{site.appelNote}</p>
        </div>
      </div>
    </section>
  );
}
