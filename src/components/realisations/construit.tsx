import { MiniFrise, MiniLigne, MiniTitre, Scene } from "@/components/sections/scene";
import type { EtudeCoory, EtudeDeCas, EtudeNexus } from "@/content";

/** CE QU'ON A CONSTRUIT : quatre cartes, avec les mini-écrans propres à chaque étude de cas. */
export function Construit({ etude }: { etude: EtudeDeCas }) {
  return (
    <div className="sy-scenes-auto sy-scenes sy-g4 sy-apparait">
      {etude.key === "nexus" ? <Nexus {...etude.construit} /> : <Coory {...etude.construit} />}
    </div>
  );
}

function Nexus({ veille, qualification, contact, suivi }: EtudeNexus["construit"]) {
  return (
    <>
      <Scene carte={veille}>
        <div className="sy-mini-liste sy-mini">
          <MiniLigne {...veille.ecran.entreprise} mono pleine />
          <MiniLigne {...veille.ecran.source} />
          <MiniLigne {...veille.ecran.activite} />
        </div>
      </Scene>

      <Scene carte={qualification}>
        <div className="sy-mini-liste sy-mini">
          <MiniTitre texte={qualification.ecran.titre} />
          <span style={{ display: "block", height: 10, borderRadius: 5, background: "#dbe3f0", margin: "4px 0 12px" }}>
            <span className="sy-jauge sy-trait" style={{ width: "82%", borderRadius: 5 }} />
          </span>
          <MiniLigne {...qualification.ecran.activite} pleine />
          <MiniLigne {...qualification.ecran.informations} />
        </div>
      </Scene>

      <Scene carte={contact}>
        <div className="sy-mini-liste sy-mini">
          <MiniLigne {...contact.ecran.message} mono />
          <div style={{ padding: "13px 0", borderTop: "1px solid #e8ecf3", display: "flex", flexDirection: "column", gap: 9 }}>
            {["92%", "78%", "54%"].map((largeur) => (
              <span key={largeur} className="sy-mini-trait" style={{ width: largeur }} />
            ))}
          </div>
          <div className="sy-mini-actions">
            <span className="sy-mini-bouton">{contact.ecran.modifier}</span>
            <span className="sy-mini-bouton est-plein">{contact.ecran.valider}</span>
          </div>
        </div>
      </Scene>

      <Scene carte={suivi}>
        <MiniFrise fait={suivi.ecran.reperee} enCours={suivi.ecran.qualifiee} aVenir={suivi.ecran.contact} />
      </Scene>
    </>
  );
}

/* Les quatre bleus des mini-écrans de Coory. */
const PALE = "#e4edfb";
const DOUX = "#b1c5e7";
const BLEU = "#3a64ae";
const NUIT = "#101a33";

/* Un programme de douze semaines : la charge de chacune, en pour cent, et la couleur de sa phase. */
const SEMAINES = [
  ...[38, 46, 54, 40].map((charge) => ({ charge, couleur: DOUX })),
  ...[62, 74, 84, 60].map((charge) => ({ charge, couleur: BLEU })),
  ...[92, 100, 66, 40].map((charge) => ({ charge, couleur: NUIT })),
];

/* Trois créneaux par jour, du lundi au vendredi. */
const CRENEAUX = [BLEU, PALE, DOUX, PALE, BLEU, PALE, NUIT, BLEU, DOUX, PALE, DOUX, BLEU, PALE, NUIT, DOUX];

function Coory({ fiches, programmes, agenda, paiements }: EtudeCoory["construit"]) {
  return (
    <>
      <Scene carte={fiches}>
        <div className="sy-mini-liste sy-mini">
          <MiniTitre texte={fiches.ecran.titre} />
          <MiniLigne {...fiches.ecran.objectifs} pleine />
          <MiniLigne {...fiches.ecran.disponibilites} />
          <MiniLigne {...fiches.ecran.historique} />
        </div>
      </Scene>

      <Scene carte={programmes}>
        <div className="sy-mini" style={{ padding: "18px 18px 14px" }}>
          <span className="sy-mono">{programmes.ecran.titre}</span>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 78, margin: "12px 0 10px" }}>
            {SEMAINES.map(({ charge, couleur }, i) => (
              <span key={i} style={{ flex: 1, height: `${charge}%`, borderRadius: 4, background: couleur }} />
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, color: "#5a6272" }}>
            {programmes.ecran.phases.map((phase) => (
              <span key={phase}>{phase}</span>
            ))}
          </div>
        </div>
      </Scene>

      <Scene carte={agenda}>
        <div className="sy-mini" style={{ padding: "14px 16px 16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6, textAlign: "center", fontSize: 13.5, color: "#5a6272" }}>
            {agenda.ecran.jours.map((jour) => (
              <span key={jour}>{jour}</span>
            ))}
            {CRENEAUX.map((couleur, i) => (
              <span key={i} className="sy-mini-case" style={{ background: couleur }} />
            ))}
          </div>
        </div>
      </Scene>

      <Scene carte={paiements}>
        <div className="sy-mini-liste sy-mini">
          <MiniTitre texte={paiements.ecran.titre} />
          <MiniLigne {...paiements.ecran.recus} pleine />
          <MiniLigne {...paiements.ecran.attendus} />
          <MiniLigne {...paiements.ecran.depenses} />
        </div>
      </Scene>
    </>
  );
}
