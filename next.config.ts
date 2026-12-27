import type { NextConfig } from "next";
import { cartes } from "./src/lib/cartes";

/* ---- CE QUE LES PAGES ONT LE DROIT DE CHARGER (27/12/2026).

   La Content-Security-Policy, source par source : le navigateur refuse tout
   ce qui n'est pas écrit ici, même si un code étranger se glissait dans une
   page. Les scripts, styles, images et polices viennent du site ; les données
   ne partent que vers le site ; personne ne peut afficher le site dans un
   cadre. Une seule exception, Cal.com : son script et son cadre, chargés
   après « Confirmer » (`src/lib/cal-embed.ts`).

   ⚠ AJOUTER UNE RESSOURCE D'UN AUTRE SITE (une vidéo, une carte, une mesure
   d'audience…) demande d'ajouter son adresse ici. Sinon, elle ne s'affiche
   pas et la console du navigateur le dit : « Content Security Policy ».

   ⚠ LA MÊME RÈGLE SUR TOUTES LES PAGES : on passe d'une page à l'autre sans
   recharger, et la règle de la première page ouverte reste en vigueur. Une
   exception réservée à Contact bloquerait la réservation pour qui arrive par
   l'accueil.

   `'unsafe-inline'` pour les scripts : Next en écrit trois dans chaque page.
   `scripts/empreintes-csp.mjs`, à la fin de `npm run build`, resserre cette
   porte : seuls ces trois-là passent. `'unsafe-eval'` et `ws:` ne servent
   qu'à `npm run dev`. ---- */
const enDev = process.env.NODE_ENV === "development";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://app.cal.com${enDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self'${enDev ? " ws: wss:" : ""}`,
  "frame-src https://cal.com https://app.cal.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

/* Ce que le navigateur sait faire et dont le site n'a pas besoin : fermé, y
   compris pour le cadre de Cal.com. Le partage et le presse-papiers restent
   ouverts, les cartes de visite s'en servent. */
const fonctionsFermees = [
  "accelerometer", "bluetooth", "camera", "display-capture", "encrypted-media", "geolocation", "gyroscope", "hid",
  "idle-detection", "local-fonts", "magnetometer", "microphone", "midi", "payment", "publickey-credentials-get",
  "screen-wake-lock", "serial", "usb", "xr-spatial-tracking",
].map((nom) => `${nom}=()`).join(", ");

const nextConfig: NextConfig = {
  /* Ne pas annoncer la technologie du site dans chaque réponse HTTP. */
  poweredByHeader: false,
  // Next blocks cross-origin requests to dev-only assets by default, so the
  // dev server reached from a phone over the LAN serves the HTML but refuses
  // the JS chunks: the calendar, the form and the filters stay dead. Allowing
  // the local network origins fixes it.
  // Development only — this has no effect on a production build.
  allowedDevOrigins: ["192.168.129.14", "192.168.*.*", "10.*.*.*"],

  // Hides the floating Next badge while we review the design on real devices.
  // Compile and runtime errors are still surfaced.
  devIndicators: false,

  /* La 404 des adresses qui ne correspondent à aucune route. Avec deux
     layouts racine, `(fr)` et `(en)`, Next n'a pas de layout où la
     composer et sert sa page brute : voir `src/app/global-not-found.tsx`. */
  experimental: {
    globalNotFound: true,
  },

  /* ---- LES EN-TÊTES DE SÉCURITÉ.

     Le site est statique et ne pose aucun cookie, donc l'exposition est
     faible — mais il porte un formulaire, et ces en-têtes coûtent zéro à
     servir.

     `Content-Security-Policy` et `Permissions-Policy` : voir en haut de ce
     fichier. `X-Frame-Options` empêche qu'on affiche le site dans une iframe
     pour en détourner les clics (la CSP le dit aussi, pour les navigateurs
     récents). `X-Content-Type-Options` interdit au navigateur de deviner un
     type de fichier autre que celui annoncé. `Referrer-Policy` ne laisse
     fuiter que le domaine vers les sites tiers, pas l'adresse complète de la
     page d'où l'on vient. `Cross-Origin-Opener-Policy` coupe le lien avec la
     page d'un autre site qui aurait ouvert la nôtre. Le HTTPS obligatoire
     (`Strict-Transport-Security`) est posé par Netlify.

     ⚠ Ces en-têtes ne couvrent que les PAGES. Chez Netlify, les images de
     `public/` et les fichiers de `/_next/static` partent du CDN sans
     passer par Next : leurs en-têtes sont dans `netlify.toml`. ---- */
  async headers() {
    /* LES APERÇUS NE SONT PAS INDEXÉS (24/11/2026). Netlify indique le
       contexte du build dans `CONTEXT` : « production » pour le site en
       ligne, « branch-deploy » ou « deploy-preview » pour un aperçu
       (refonte-simple--synode-agency.netlify.app…). Un aperçu ne doit pas
       entrer dans Google à côté du vrai site. En local, `CONTEXT` n'existe
       pas : rien ne change. */
    const preview = Boolean(process.env.CONTEXT) && process.env.CONTEXT !== "production";
    return [{
      source: "/:path*",
      headers: [
        ...(preview ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
        { key: "Content-Security-Policy", value: csp },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: fonctionsFermees },
        { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
      ],
    }];
  },

  /* ---- LES REDIRECTIONS PERMANENTES (refonte du 24/11/2026, brief 4.4).

     Le site est passé de 17 pages par langue à 5. Chaque ancienne adresse,
     indexée ou citée ailleurs, mène à la page qui a repris son contenu, et
     les six anciennes offres à l'ancre de leur service. Les adresses
     anglaises ont été traduites (`/en/work`, `/en/about`…) : les anciennes
     y mènent aussi. Depuis le 28/11/2026, les anciennes offres mènent à la
     page de leur service (`/services/ia-automatisation`…), et non plus à
     son bloc de la page Services.

     L'ordre compte : une adresse précise avant le motif qui la couvrirait
     (`/en/realisations/synode-prospect` avant `/en/realisations/:slug`).

     À garder même quand plus personne ne se souvient de ces adresses : un
     lien externe, lui, s'en souviendra. ---- */
  async redirects() {
    const FR: [string, string][] = [
      ["/solutions", "/services"],
      ["/solutions/integrations-systemes-connectes", "/services/integration-systemes-connectes"],
      ["/solutions/automatisations-intelligentes", "/services/ia-automatisation"],
      ["/solutions/agents-ia", "/services/ia-automatisation"],
      ["/solutions/assistants-agents-ia", "/services/ia-automatisation"],
      ["/solutions/logiciels-applications-ia", "/services/developpement-logiciel"],
      ["/solutions/data-intelligence", "/services/developpement-logiciel"],
      ["/solutions/formation-adoption-ia", "/services#inclus"],
      ["/solutions/:slug", "/services"],
      ["/cas-usage", "/services"],
      /* Sauf l'image d'aperçu de la page (`opengraph-image-…`), servie
         sous cette adresse : redirigée, la page Services sortait sans
         aperçu une fois partagée (constaté le 27/11/2026). Et sauf les
         pages des quatre services (28/11/2026), avec ce qu'elles servent
         sous leur adresse (leur image d'aperçu). */
      ["/services/:slug((?!opengraph-image)(?!(?:developpement-logiciel|ia-automatisation|integration-systemes-connectes|site-web-application-mobile)(?:/|$)).*)", "/services"],
      ["/expertise", "/services"],
      ["/expertise/:slug", "/services"],
      ["/faq", "/services"],
      ["/equipe", "/a-propos"],
      ["/methode", "/a-propos"],
      ["/realisations/synode-prospect", "/realisations/nexus"],
      ["/legal/mentions-legales", "/mentions-legales"],
      ["/legal/confidentialite", "/confidentialite"],
      ["/legal/:slug", "/mentions-legales"],
    ];
    const EN: [string, string][] = [
      ["/en/solutions", "/en/services"],
      ["/en/solutions/integrations-systemes-connectes", "/en/services/integration-connected-systems"],
      ["/en/solutions/automatisations-intelligentes", "/en/services/ai-automation"],
      ["/en/solutions/agents-ia", "/en/services/ai-automation"],
      ["/en/solutions/assistants-agents-ia", "/en/services/ai-automation"],
      ["/en/solutions/logiciels-applications-ia", "/en/services/software-development"],
      ["/en/solutions/data-intelligence", "/en/services/software-development"],
      ["/en/solutions/formation-adoption-ia", "/en/services#included"],
      ["/en/solutions/:slug", "/en/services"],
      ["/en/cas-usage", "/en/services"],
      ["/en/services/:slug((?!opengraph-image)(?!(?:software-development|ai-automation|integration-connected-systems|website-mobile-app)(?:/|$)).*)", "/en/services"],
      ["/en/expertise", "/en/services"],
      ["/en/expertise/:slug", "/en/services"],
      ["/en/faq", "/en/services"],
      ["/en/realisations", "/en/work"],
      ["/en/realisations/synode-prospect", "/en/work/nexus"],
      ["/en/realisations/:slug", "/en/work/:slug"],
      ["/en/equipe", "/en/about"],
      ["/en/a-propos", "/en/about"],
      ["/en/methode", "/en/about"],
      ["/en/mentions-legales", "/en/legal-notice"],
      ["/en/confidentialite", "/en/privacy"],
      ["/en/merci", "/en/thanks"],
      ["/en/legal/mentions-legales", "/en/legal-notice"],
      ["/en/legal/confidentialite", "/en/privacy"],
      ["/en/legal/:slug", "/en/legal-notice"],
    ];
    return [...FR, ...EN].map(([source, destination]) => ({ source, destination, permanent: true }));
  },

  /* ---- LES CARTES DE VISITE ÉCRITES EN MAJUSCULES (12/12/2026) :
     `/Antonino`, `/KILLIAN`… mènent à l'adresse en minuscules (308).

     ⚠ PAS UNE REDIRECTION. Next compare les adresses des redirections sans
     tenir compte de la casse : une règle sur `/antonino` attraperait aussi
     la bonne adresse et la renverrait vers elle-même. Une réécriture de
     REPLI ne joue qu'une fois toutes les pages essayées, donc jamais sur
     `/antonino`, qui existe. Elle confie l'adresse à
     `app/(carte)/redirection-carte/[slug]/route.ts`, qui répond la 308. ---- */
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: [{ source: `/:carte(${Object.keys(cartes).join("|")})`, destination: "/redirection-carte/:carte" }],
    };
  },
};

export default nextConfig;
