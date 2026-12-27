/**
 * LES IMAGES DE PARTAGE DU SITE : l'aperçu qui s'affiche quand on colle un
 * lien dans LinkedIn, WhatsApp, Slack ou un e-mail.
 *
 * Pour chaque page, en français et en anglais : la petite ligne et le titre
 * de son héros, centrés sur le bleu nuit du site, le logo en haut à gauche
 * et l'adresse du site en bas. Texte seul, titre volontairement petit
 * (variante « A », choisie par Antonino le 20/12/2026).
 *
 * Le script lit les vraies pages sur un serveur du site (`npm run dev` ou
 * `npm start`) : mêmes textes, mêmes polices, même feuille de style. Il écrit
 *   - `public/og/<langue>-<page>.jpg` (1200 × 630, JPEG léger : WhatsApp
 *     n'affiche pas l'aperçu d'une image trop lourde) ;
 *   - `src/lib/og-alt.json`, le texte alternatif de chaque image.
 * Les routes `opengraph-image.tsx` les servent telles quelles
 * (`src/lib/og-image.tsx`).
 *
 * À relancer dès qu'un titre de héros change :
 *   node scripts/generer-images-partage.mjs http://localhost:3000
 * Playwright n'est pas une dépendance du site : l'installer à part
 * (`npm i --no-save playwright`), ou donner le chemin de son `index.mjs`
 * dans la variable PLAYWRIGHT.
 */
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const { chromium } = await import(process.env.PLAYWRIGHT ?? "playwright");

const origine = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const RACINE = new URL("..", import.meta.url);

/* Les pages et le nom de leur image. Les adresses des services et des
   études de cas doivent rester celles de `src/content` (ROUTES, slugs). */
const PAGES = {
  fr: {
    accueil: "/",
    services: "/services",
    "service-developpement-logiciel": "/services/developpement-logiciel",
    "service-ia-automatisation": "/services/ia-automatisation",
    "service-integration-systemes-connectes": "/services/integration-systemes-connectes",
    "service-site-web-application-mobile": "/services/site-web-application-mobile",
    realisations: "/realisations",
    "etude-nexus": "/realisations/nexus",
    "etude-coory": "/realisations/coory",
    "a-propos": "/a-propos",
    contact: "/contact",
    "mentions-legales": "/mentions-legales",
    confidentialite: "/confidentialite",
  },
  en: {
    accueil: "/en",
    services: "/en/services",
    "service-software-development": "/en/services/software-development",
    "service-ai-automation": "/en/services/ai-automation",
    "service-integration-connected-systems": "/en/services/integration-connected-systems",
    "service-website-mobile-app": "/en/services/website-mobile-app",
    realisations: "/en/work",
    "etude-nexus": "/en/work/nexus",
    "etude-coory": "/en/work/coory",
    "a-propos": "/en/about",
    contact: "/en/contact",
    "mentions-legales": "/en/legal-notice",
    confidentialite: "/en/privacy",
  },
};

/* Le décor et les textes viennent de `synode.css` (`sy-nuit`, `sy-heros`,
   `sy-h1`…) : ici, seulement la taille de la carte et la place de chacun. */
const CSS = `
html, body { overflow: hidden; }
.sy-heros.og { width: 1200px; height: 630px; margin: 0; }
.og .sy-heros-contenu { max-width: none; height: 100%; padding: 0 90px; }
.og .sy-surtitre { margin-bottom: 18px; font-size: 19px; }
.og a { text-decoration: none; }
.og .sy-h1 { max-width: 820px; font-size: 46px; line-height: 1.07; }
.og-logo { position: absolute; left: 64px; top: 46px; transform: scale(1.25); transform-origin: left top; }
.og-adresse { position: absolute; left: 64px; bottom: 50px; margin: 0; font: 500 19px/1.4 var(--font-geist-mono), monospace; color: var(--sy-gris-nuit); }
`;

const browser = await chromium.launch();
/* « Animations réduites » : les mots des titres sont en place d'emblée. */
const page = (options) => browser.newPage({ reducedMotion: "reduce", ...options });

/** Dessine les images d'une langue, et rend leurs textes alternatifs. */
async function dessiner(langue, pages) {
  const alts = {};
  const lecteur = await page({ viewport: { width: 1440, height: 900 } });
  const dessin = await page({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
  await dessin.goto(origine + pages.accueil, { waitUntil: "load", timeout: 120000 });
  const logo = await dessin.evaluate(() => document.querySelector(".sy-logo")?.outerHTML);
  if (!logo) throw new Error("Logo introuvable dans l'en-tête du site.");
  await dessin.addStyleTag({ content: CSS });

  for (const [cle, chemin] of Object.entries(pages)) {
    const reponse = await lecteur.goto(origine + chemin, { waitUntil: "domcontentloaded", timeout: 120000 });
    if (!reponse?.ok()) throw new Error(`${chemin} : ${reponse?.status()}`);
    const heros = await lecteur.evaluate(() => {
      const texte = (e) => e?.textContent.replace(/\s+/g, " ").trim() ?? "";
      const zone = document.querySelector(".sy-heros");
      const titre = zone?.querySelector(".sy-h1");
      const ligne = zone?.querySelector(".sy-surtitre");
      return {
        titre: titre?.innerHTML,
        ligne: ligne?.innerHTML,
        texte: texte(titre),
        /* « Services / Développement logiciel » : le nom de la page suffit. */
        page: texte(ligne?.querySelector(".sy-surtitre-page") ?? ligne),
      };
    });
    if (!heros.titre) throw new Error(`${chemin} : titre du héros introuvable.`);

    const carte = `<div class="sy-page"><div class="sy-heros sy-nuit og">
      <div class="sy-heros-points"></div>
      <div class="og-logo">${logo}</div>
      <div class="sy-heros-contenu">
        ${heros.ligne ? `<p class="sy-surtitre">${heros.ligne}</p>` : ""}
        <p class="sy-h1">${heros.titre}</p>
      </div>
      <p class="og-adresse">synode-agency.com</p>
    </div></div>`;
    await dessin.evaluate((html) => {
      document.body.innerHTML = html;
      window.scrollTo(0, 0);
    }, carte);
    await dessin.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth));
    await dessin.evaluate(() => document.fonts.ready);
    await dessin.waitForTimeout(200);
    const png = await dessin.screenshot({ clip: { x: 0, y: 0, width: 1200, height: 630 } });
    const nom = `${langue}-${cle}`;
    await sharp(png).resize(1200, 630).jpeg({ quality: 86, mozjpeg: true }).toFile(new URL(`public/og/${nom}.jpg`, RACINE).pathname);
    alts[nom] = `${heros.texte} ${heros.page ? `${heros.page}, ` : ""}Synode Agency.`;
    console.log(nom);
  }
  return alts;
}

try {
  await mkdir(new URL("public/og/", RACINE), { recursive: true });
  const alts = Object.assign({}, ...(await Promise.all(Object.entries(PAGES).map(([langue, pages]) => dessiner(langue, pages)))));
  await writeFile(new URL("src/lib/og-alt.json", RACINE), JSON.stringify(alts, null, 2) + "\n");
} finally {
  await browser.close();
}
