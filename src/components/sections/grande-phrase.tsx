import { riche } from "./riche";

/** UNE GRANDE PHRASE, seule et centrée, entre deux filets. */
export function GrandePhrase({ texte }: { texte: string }) {
  return (
    <div className="sy-filet-haut">
      <section className="sy-phrase-bloc">
        <p className="sy-phrase sy-apparait">{riche(texte)}</p>
      </section>
    </div>
  );
}
