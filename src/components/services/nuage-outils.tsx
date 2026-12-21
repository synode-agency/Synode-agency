"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { LOGOS_OUTILS } from "@/components/services/logos-outils";

/**
 * LES OUTILS EN BULLES, FAÇON CADRAN DE MONTRE (21/12/2026) : les logos
 * posés en nid d'abeille, qui dérivent doucement vers la gauche. Plus une
 * bulle s'éloigne du centre, plus elle rétrécit et s'efface, comme les
 * applications d'une montre. On peut faire glisser le nuage (souris ou
 * doigt, avec de l'élan) ; il ralentit sous la souris pour qu'on lise le
 * nom au survol. Rien ne tourne hors de l'écran ; en mouvement réduit, le
 * nuage reste immobile (il se fait encore glisser à la main).
 *
 * Les positions sont écrites directement dans le style de chaque bulle à
 * chaque image : React ne rend la liste qu'une fois.
 */

const RANGS = 5;
const CROISIERE = 16; // px par seconde
const VOUS = /^(Votre|Your) /;

export function NuageOutils({ libelle, noms }: { libelle: string; noms: readonly string[] }) {
  const cadre = useRef<HTMLDivElement>(null);
  const liste = useRef<HTMLUListElement>(null);

  // Les bulles « Votre logiciel métier » et « Votre site web » au milieu :
  // elles partent du centre du nuage.
  const autres = noms.filter((nom) => !VOUS.test(nom));
  const vous = noms.filter((nom) => VOUS.test(nom));
  const milieu = Math.floor(autres.length / 2);
  const ordre = [...autres.slice(0, milieu - 3), ...vous.slice(0, 1), ...autres.slice(milieu - 3, milieu + 4), ...vous.slice(1), ...autres.slice(milieu + 4)];

  useEffect(() => {
    const boite = cadre.current;
    const ul = liste.current;
    if (!boite || !ul) return;
    const bulles = Array.from(ul.children) as HTMLElement[];
    const n = bulles.length;
    const colonnes = Math.ceil(n / RANGS);
    const calme = window.matchMedia("(prefers-reduced-motion: reduce)");

    let L = 0;
    let H = 0;
    let D = 0;
    let pas = 0;
    let haut = 0;
    let tour = 0;
    const mesurer = () => {
      L = boite.clientWidth;
      H = boite.clientHeight;
      D = parseFloat(getComputedStyle(boite).getPropertyValue("--d")) || 80;
      pas = D * 1.16;
      haut = pas * 0.88;
      tour = colonnes * pas;
    };

    let decalage = 0;
    let vitesse = calme.matches ? 0 : CROISIERE;
    let elan = 0;
    let survol = false;
    let glisse = false;
    let dernierX = 0;
    let dernierT = 0;

    const dessiner = () => {
      const y0 = (H - (RANGS - 1) * haut - D) / 2;
      for (let i = 0; i < n; i++) {
        const rang = i % RANGS;
        const base = Math.floor(i / RANGS) * pas + (rang % 2 ? pas / 2 : 0);
        const x = ((((base + decalage) % tour) + tour) % tour) - (tour - L) / 2;
        const y = y0 + rang * haut;
        const dx = (x + D / 2 - L / 2) / (L / 2);
        const dy = (y + D / 2 - H / 2) / (H / 2);
        const s = Math.max(0.3, Math.min(1, 1.08 - 0.75 * dx * dx - 0.4 * dy * dy));
        bulles[i].style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
        bulles[i].style.opacity = Math.min(1, (s - 0.3) * 4).toFixed(3);
      }
    };

    let raf = 0;
    let avant = 0;
    let visible = false;
    const image = (t: number) => {
      const dt = avant ? Math.min(0.05, (t - avant) / 1000) : 0;
      avant = t;
      if (!glisse) {
        if (elan) {
          decalage += elan * dt;
          elan *= Math.pow(0.03, dt);
          if (Math.abs(elan) < 5) elan = 0;
        }
        const cible = calme.matches || survol ? 0 : CROISIERE;
        vitesse += (cible - vitesse) * Math.min(1, dt * 3);
        decalage -= vitesse * dt;
      }
      dessiner();
      const immobile = !glisse && !elan && Math.abs(vitesse) < 0.05 && (calme.matches || survol);
      if (immobile || !visible) {
        raf = 0;
        avant = 0;
        return;
      }
      raf = requestAnimationFrame(image);
    };
    const relancer = () => {
      if (!raf && visible) raf = requestAnimationFrame(image);
    };

    const appui = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      glisse = true;
      elan = 0;
      dernierX = e.clientX;
      dernierT = e.timeStamp;
      boite.setPointerCapture(e.pointerId);
      relancer();
    };
    const deplace = (e: PointerEvent) => {
      if (!glisse) return;
      const ecart = e.clientX - dernierX;
      const duree = (e.timeStamp - dernierT) / 1000;
      decalage += ecart;
      if (duree > 0) elan = ecart / duree;
      dernierX = e.clientX;
      dernierT = e.timeStamp;
    };
    const lache = () => {
      if (!glisse) return;
      glisse = false;
      elan = Math.max(-1400, Math.min(1400, elan));
      relancer();
    };
    const entre = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      survol = true;
    };
    const sort = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      survol = false;
      relancer();
    };

    mesurer();
    dessiner();
    ul.setAttribute("data-pret", "");

    const redimension = new ResizeObserver(() => {
      mesurer();
      dessiner();
    });
    redimension.observe(boite);
    const observateur = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) relancer();
    });
    observateur.observe(boite);
    boite.addEventListener("pointerdown", appui);
    boite.addEventListener("pointermove", deplace);
    boite.addEventListener("pointerup", lache);
    boite.addEventListener("pointercancel", lache);
    boite.addEventListener("pointerenter", entre);
    boite.addEventListener("pointerleave", sort);
    return () => {
      cancelAnimationFrame(raf);
      redimension.disconnect();
      observateur.disconnect();
      boite.removeEventListener("pointerdown", appui);
      boite.removeEventListener("pointermove", deplace);
      boite.removeEventListener("pointerup", lache);
      boite.removeEventListener("pointercancel", lache);
      boite.removeEventListener("pointerenter", entre);
      boite.removeEventListener("pointerleave", sort);
    };
  }, []);

  return (
    <div ref={cadre} className="nuage">
      <ul ref={liste} aria-label={libelle}>
        {ordre.map((nom) => {
          const logo = LOGOS_OUTILS[nom];
          return (
            <li key={nom}>
              {logo ? (
                <span className="bulle">
                  <Image src={`/images/outils/${logo}`} alt="" width={48} height={48} unoptimized draggable={false} />
                </span>
              ) : (
                <span className={VOUS.test(nom) ? "bulle txt vous" : "bulle txt"} aria-hidden="true">
                  {nom}
                </span>
              )}
              <span className={logo ? "nom" : "sr-only"}>{nom}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
