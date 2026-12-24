import Image from "next/image";
import { riche } from "@/components/sections/riche";
import type { EtudeDeCas } from "@/content";

type Capture = { src: string; width: number; height: number };

/* Les captures de chaque étude de cas, dans l'ordre de leurs légendes. */
const CAPTURES: Record<EtudeDeCas["key"], { grand: Capture; telephone: readonly Capture[]; deux: readonly Capture[] }> = {
  nexus: {
    grand: { src: "/images/realisations/nexus-desk-discovery.png", width: 2000, height: 1032 },
    telephone: [
      { src: "/images/realisations/nexus-phone-leads.png", width: 1260, height: 2512 },
      { src: "/images/realisations/nexus-phone-menu.png", width: 1260, height: 2512 },
    ],
    deux: [
      { src: "/images/realisations/nexus-desk-leads.png", width: 2000, height: 1036 },
      { src: "/images/realisations/nexus-desk-appels.png", width: 2000, height: 1031 },
    ],
  },
  coory: {
    grand: { src: "/images/realisations/coory-dashboard.png", width: 2560, height: 1328 },
    telephone: [
      { src: "/images/realisations/coory-phone-agenda.png", width: 1260, height: 2512 },
      { src: "/images/realisations/coory-phone-compta.png", width: 1260, height: 2512 },
    ],
    deux: [
      { src: "/images/realisations/coory-programme.png", width: 2560, height: 1328 },
      { src: "/images/realisations/coory-assistant.png", width: 2560, height: 1328 },
    ],
  },
};

/** LES ÉCRANS D'UNE ÉTUDE DE CAS : une grande capture ; deux de téléphone, sur bleu nuit, qui dérivent pendant qu'on défile ; puis deux côte à côte. */
export function Ecrans({ etude: { key, ecrans } }: { etude: EtudeDeCas }) {
  const { grand, telephone, deux } = ecrans;
  const captures = CAPTURES[key];

  return (
    <section className="sy-ecrans">
      <Figure capture={captures.grand} {...grand} sizes="(max-width: 1360px) 90vw, 1210px" />

      <div className="sy-telephone sy-nuit">
        <div className="sy-telephone-texte sy-apparait">
          <p className="sy-telephone-label">{telephone.etiquette}</p>
          <h3 className="sy-telephone-titre">{telephone.titre}</h3>
          <p className="sy-telephone-phrase">{riche(telephone.texte)}</p>
          {telephone.captures.map(({ titre, texte }) => (
            <p key={titre} className="sy-telephone-ligne">
              <strong className="sy-blanc">{titre}</strong> {texte}
            </p>
          ))}
        </div>
        <div className="sy-telephone-images sy-cascade">
          {telephone.captures.map(({ image }, i) => (
            <Image
              key={image}
              className="sy-telephone-image sy-derive"
              {...captures.telephone[i]}
              alt={image}
              sizes="(max-width: 640px) 40vw, 250px"
              style={i === 0 ? { "--d": 22 } : { "--d": -22, marginTop: 54 }}
            />
          ))}
        </div>
      </div>

      <div className="sy-grille" style={{ "--min": "480px", gap: "40px 28px" }}>
        {deux.map((ecran, i) => (
          <Figure key={ecran.titre} capture={captures.deux[i]} {...ecran} sizes="(max-width: 1051px) 90vw, 550px" />
        ))}
      </div>
    </section>
  );
}

/** Une capture sur un cadre à points, et sa légende. */
function Figure({ capture, image, titre, texte, sizes }: { capture: Capture; image: string; titre: string; texte: string; sizes: string }) {
  return (
    <figure className="sy-figure sy-apparait">
      <div className="sy-cadre">
        <Image className="sy-capture" {...capture} alt={image} sizes={sizes} />
      </div>
      <figcaption className="sy-legende">
        <strong className="sy-legende-titre">{titre}</strong> {texte}
      </figcaption>
    </figure>
  );
}
