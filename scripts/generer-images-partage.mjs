/**
 * LES IMAGES DE PARTAGE DU SITE (20/12/2026, refonte V2, variante « A »
 * choisie par Antonino : le héros de la page, centré, texte seul, avec un
 * titre volontairement petit).
 *
 * Pour chaque page, en français et en anglais : le surtitre et le titre de
 * son héros, sur le bleu nuit et le halo des sections sombres, le logo en
 * haut à gauche et l'adresse du site en bas. C'est l'aperçu qui s'affiche
 * quand on colle un lien dans LinkedIn, WhatsApp, Slack ou un e-mail.
 *
 * Le script lit les vraies pages sur un serveur du site (`npm run dev` ou
 * `next start`) : mêmes textes, mêmes polices, mêmes styles. Il écrit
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

/* Le surtitre des études de cas nomme le projet (« Étude de cas » seul ne
   dirait pas lequel). */
const SURTITRE_ETUDE = { fr: (nom) => `Étude de cas\u00a0: ${nom}`, en: (nom) => `Case study: ${nom}` };

const CSS = `
html, body { margin: 0 !important; padding: 0 !important; background: #090f1f !important; overflow: hidden !important; }
.og { position: relative; width: 1200px; height: 630px; overflow: hidden; background: #090f1f; color: #fff;
  font-family: var(--font-manrope), "Helvetica Neue", Arial, sans-serif; }
.og .halo { position: absolute; inset: 0;
  background: radial-gradient(ellipse 62% 58% at 50% 6%, rgb(74 89 119 / 52%) 0%, rgb(38 50 78 / 30%) 45%, transparent 76%); }
.og .logo { position: absolute; left: 64px; top: 52px; transform-origin: left top; transform: scale(1.2); }
.og .dom { position: absolute; left: 64px; bottom: 50px; font-size: 21px; font-weight: 500; color: #a9b3c6; letter-spacing: 0.01em; }
.og .txt { position: absolute; inset: 0 90px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.og .k { margin: 0 0 16px; font-size: 19px; font-weight: 600; line-height: 1.3; color: #8fa9d6; }
.og .t { margin: 0; max-width: 820px; font-size: 46px; font-weight: 500; line-height: 1.07; letter-spacing: -0.05em; color: #fff; text-wrap: balance; }
.og .t .ac { letter-spacing: -0.005em; }
.og .t .dim { color: #8c97aa; }
/* Le point qui suit un mot en italique : collé au mot (l'italique laisse
   sinon un blanc, « intelligent . »). */
.og .t .pt { margin-left: -0.06em; }
`;

const browser = await chromium.launch();
const alts = {};
try {
  await mkdir(new URL("public/og/", RACINE), { recursive: true });
  for (const [langue, pages] of Object.entries(PAGES)) {
    const lecteur = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const dessin = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
    await dessin.goto(origine + pages.accueil, { waitUntil: "networkidle", timeout: 120000 });
    const logo = await dessin.evaluate(() => document.querySelector("header .logo-mot")?.outerHTML);
    if (!logo) throw new Error("Logo introuvable dans la barre du site.");
    await dessin.addStyleTag({ content: CSS });

    for (const [cle, chemin] of Object.entries(pages)) {
      const reponse = await lecteur.goto(origine + chemin, { waitUntil: "domcontentloaded", timeout: 120000 });
      if (!reponse?.ok()) throw new Error(`${chemin} : ${reponse?.status()}`);
      const heros = await lecteur.evaluate(() => {
        const zone = document.querySelector(".heros");
        const titre = zone?.querySelector(".t-hero");
        const copie = titre?.cloneNode(true);
        copie?.querySelectorAll("br").forEach((br) => br.replaceWith(" "));
        return {
          surtitre: zone?.querySelector(".kicker")?.textContent.trim() ?? "",
          html: titre?.innerHTML ?? "",
          texte: copie?.textContent.replace(/\s+/g, " ").trim() ?? "",
        };
      });
      if (!heros.html) throw new Error(`${chemin} : titre du héros introuvable.`);
      if (cle.startsWith("etude-")) heros.surtitre = SURTITRE_ETUDE[langue](cle === "etude-nexus" ? "Nexus" : "Coory");

      const titre = heros.html.replace(/<\/span>([.?!])/g, '</span><span class="pt">$1</span>');
      const carte = `<div class="og"><div class="halo"></div><div class="logo">${logo}</div>
        <div class="txt">${heros.surtitre ? `<p class="k">${heros.surtitre}</p>` : ""}<h1 class="t">${titre}</h1></div>
        <div class="dom">synode-agency.com</div></div>`;
      await dessin.evaluate((html) => {
        document.body.innerHTML = `<div class="v2">${html}</div>`;
        window.scrollTo(0, 0);
      }, carte);
      await dessin.evaluate(() => document.fonts.ready);
      await dessin.waitForTimeout(200);
      const png = await dessin.screenshot({ clip: { x: 0, y: 0, width: 1200, height: 630 } });
      const nom = `${langue}-${cle}`;
      await sharp(png).resize(1200, 630).jpeg({ quality: 86, mozjpeg: true }).toFile(new URL(`public/og/${nom}.jpg`, RACINE).pathname);
      alts[nom] = [heros.texte, heros.surtitre ? `${heros.surtitre}, Synode Agency.` : "Synode Agency."].join(" ");
      console.log(nom);
    }
    await lecteur.close();
    await dessin.close();
  }
} finally {
  await browser.close();
}
await writeFile(new URL("src/lib/og-alt.json", RACINE), JSON.stringify(alts, null, 2) + "\n");
