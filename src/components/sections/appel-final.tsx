import { bookingHref, getContent, type Locale } from "@/content";
import { ChampProjet } from "./champ-projet";
import { riche } from "./riche";

/**
 * L'APPEL FINAL, en bas des pages : une grande carte bleu nuit sur un fond
 * à points, avec le titre et la phrase de la page, puis « Votre projet en
 * une phrase », qui mène à l'agenda de la page Contact.
 */
export function AppelFinal({ locale, titre, texte }: { locale: Locale; titre: string; texte: string }) {
  const { appel } = getContent(locale).pieces;

  return (
    <section className="sy-appel sy-points" id="appel">
      <div className="sy-appel-carte sy-nuit sy-apparait">
        <h2 className="sy-appel-titre">{riche(titre)}</h2>
        <p className="sy-appel-texte">{riche(texte)}</p>
        <ChampProjet adresse={bookingHref(locale)} champ={appel.champ} bouton={appel.bouton} />
      </div>
    </section>
  );
}
