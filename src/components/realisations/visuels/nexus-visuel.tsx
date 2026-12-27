"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { APERCUS } from "@/components/sections/apercus";
import { cx } from "@/lib/cx";
import { interFont } from "@/lib/polices";
import "./nexus-visuel.css";

/* Le moteur, tel qu'il s'expose (`window.NexusShowcase`). */
type Moteur = { mount: (hote: HTMLElement, options: { logo: string }) => { destroy(): void } };
const moteur = () => (window as unknown as { NexusShowcase?: Moteur }).NexusShowcase;

const SCRIPT = "/nexus/nexus-showcase.js";
const LOGO = "/nexus/assets/nexus-logo-silver.png";

/* Le moteur, chargé une seule fois, même si on revient sur la page. */
let chargement: Promise<void> | null = null;
function chargerMoteur() {
  if (moteur()) return Promise.resolve();
  chargement ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      chargement = null;
      reject(new Error("Illustration de Nexus"));
    };
    document.body.appendChild(script);
  });
  return chargement;
}

/**
 * L'ILLUSTRATION ANIMÉE DE NEXUS, dans le héros de son étude de cas : toute
 * l'interface refaite en HTML, CSS et SVG (aucune capture), l'ordinateur et
 * le téléphone qui jouent en même temps. Son moteur, livré prêt
 * (`public/nexus/nexus-showcase.js`, ses styles isolés sous `.nxs`), se monte
 * après l'affichage, se met en pause hors de l'écran et reste fixe si le
 * visiteur demande moins de mouvement. Sa place est réservée d'avance.
 *
 * Elle se regarde comme une vidéo : inerte, elle ne prend ni la souris, ni la
 * molette, ni le clavier. Seul son nom (`label`) est lu. Sans JavaScript, ou
 * si le moteur ne se charge pas, une image fixe la remplace.
 */
export function NexusVisuel({ label }: { label: string }) {
  const hote = useRef<HTMLDivElement>(null);
  const [secours, setSecours] = useState(false);

  useEffect(() => {
    let instance: { destroy(): void } | undefined;
    let quitte = false;
    chargerMoteur()
      .then(() => {
        if (!quitte && hote.current) instance = moteur()?.mount(hote.current, { logo: LOGO });
      })
      .catch(() => setSecours(true));
    return () => {
      quitte = true;
      instance?.destroy();
    };
  }, []);

  const image = <Image {...APERCUS.nexus} alt="" sizes="(max-width: 1360px) 94vw, 1300px" style={{ display: "block", width: "100%", height: "auto" }} />;

  return (
    <div className={cx("sy-visuel-nexus", interFont.variable)} role="img" aria-label={label}>
      <div ref={hote} aria-hidden="true" inert />
      {secours ? image : <noscript>{image}</noscript>}
    </div>
  );
}
