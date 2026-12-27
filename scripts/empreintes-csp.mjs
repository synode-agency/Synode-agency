/* LES EMPREINTES DES SCRIPTS ÉCRITS DANS LES PAGES (27/12/2026).

   Next écrit trois petits scripts dans le HTML de chaque page. Pour eux, la
   politique de sécurité (`next.config.ts`) doit accepter les scripts « en
   ligne », donc aussi celui qu'un attaquant arriverait à glisser dans une
   page. Ce programme ferme cette porte. Lancé à la fin de `npm run build`, il
   calcule l'empreinte (SHA-256) de chaque script de chaque page construite et
   l'écrit en tête de la page, dans une seconde politique. Le navigateur
   applique les deux : un script sans empreinte ne s'exécute pas.

   Rien à tenir à jour : l'empreinte et le script sont dans le même fichier,
   recalculés à chaque construction. Si une page n'a pas la forme attendue, la
   construction s'arrête plutôt que de mettre en ligne une page mal protégée. */
import { createHash } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const DOSSIER = path.resolve(import.meta.dirname, "../.next/server");
/* Comme dans `next.config.ts` : les fichiers du site, et le script de Cal.com. */
const ADRESSES = "'self' https://app.cal.com";
const MARQUE = '<meta http-equiv="Content-Security-Policy"';

const pages = (await readdir(DOSSIER, { recursive: true })).filter((nom) => nom.endsWith(".html"));
if (!pages.length) throw new Error(`Aucune page construite dans ${DOSSIER}`);

await Promise.all(
  pages.map(async (nom) => {
    const fichier = path.join(DOSSIER, nom);
    const html = await readFile(fichier, "utf8");
    if (html.includes(MARQUE)) return;

    const empreintes = new Set();
    for (const [, attributs, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
      /* Un fichier passe par son adresse ; les données pour Google ne s'exécutent pas. */
      if (/\ssrc=/.test(attributs) || attributs.includes("application/ld+json")) continue;
      empreintes.add(`'sha256-${createHash("sha256").update(code).digest("base64")}'`);
    }

    /* Avant le premier script : une politique ne vaut que pour ce qui la suit. */
    const tete = html.indexOf("<head>");
    if (tete < 0 || html.slice(0, tete).includes("<script") || !empreintes.size) throw new Error(`Page inattendue : ${nom}`);
    const debut = tete + "<head>".length;
    const politique = `${MARQUE} content="script-src ${ADRESSES} ${[...empreintes].join(" ")}"/>`;
    await writeFile(fichier, html.slice(0, debut) + politique + html.slice(debut));
  }),
);
console.log(`Politique de sécurité : empreintes écrites dans ${pages.length} pages.`);
