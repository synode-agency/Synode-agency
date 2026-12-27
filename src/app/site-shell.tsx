import type { ReactNode } from "react";
import { Geist_Mono, Manrope } from "next/font/google";
import "./globals.css";
/* La feuille du site, après Tailwind et hors de tout `@layer` : ses règles
   passent devant les styles de base. */
import "@/styles/synode.css";
import "@/styles/badge-netlify.css";
import { accentFont } from "@/lib/polices";

/* `siteUrl` a déménagé dans `@/lib/site-url` : voir le commentaire là-bas. */
export { siteUrl } from "@/lib/site-url";

/* LES POLICES DU SITE : Manrope pour tout le texte, Geist Mono pour les
   repères (barre numérotée, étiquettes), Instrument Serif italique pour les
   mots mis en valeur (`accentFont`). `next/font` les sert depuis le site
   lui-même : aucun appel à Google côté visiteur. Licences libres (OFL). */
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
/* Pas de police de secours fabriquée par Next (Arial agrandi) : la flèche
   « → », absente de Geist Mono, y serait deux fois trop large. Le
   `monospace` du système a la même chasse. */
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap", fallback: ["monospace"], adjustFontFallback: false });

/**
 * Le document, partagé par les deux layouts racine.
 *
 * Il y en a deux, un par langue, parce que `<html lang>` doit se trouver
 * dans le HTML servi : un moteur de recherche ou un lecteur d'écran le lit
 * avant qu'aucun script ne tourne. Changer de langue recharge donc la page
 * entière, ce qui est normal pour un changement de langue.
 *
 * ⚠ Pas de `history.scrollRestoration = "manual"` ici : le bouton
 * « Précédent » ramènerait le visiteur en haut de la page d'où il vient, au
 * lieu de l'endroit où il était.
 */
export function SiteShell({ lang, children }: { lang: string; children: ReactNode }) {
  return (
    <html lang={lang} data-scroll-behavior="smooth" className={`${manrope.variable} ${geistMono.variable} ${accentFont.variable}`}>
      <body>
        {children}
        {/* Arrête le script du badge de Netlify : voir `styles/badge-netlify.css`. */}
        <span id="nl-badge-frame" hidden />
      </body>
    </html>
  );
}
