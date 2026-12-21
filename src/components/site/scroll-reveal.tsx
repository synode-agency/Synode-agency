"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * LES APPARITIONS, DITES « REVEAL ».
 *
 * Un seul utilitaire pour tout le site, monté une fois dans le shell. Aucune
 * page ne déclare rien. C'est la condition posée par le cahier des charges
 * du site, au chapitre « Les animations ».
 *
 * ── DEUX MOMENTS ────────────────────────────────────────────────────────
 * 1. LE HÉROS, à l'arrivée sur la page — toutes les pages SAUF l'accueil.
 *    Le surtitre et le titre sont là d'emblée. Puis, dans cet ordre : le
 *    paragraphe, puis les boutons. (Décidé le 17/10 ; le visuel de droite,
 *    troisième temps, a disparu avec les illustrations des héros le 20/11.)
 * 2. LES SECTIONS, au défilement. Illustrations, éléments graphiques et
 *    paragraphes apparaissent ; titres et surtitres restent fixes ; les
 *    boutons arrivent un temps après le texte, comme la colonne de droite.
 *    La FAQ ne bouge pas d'elle-même : sur l'accueil, son titre et ses
 *    questions sont des blocs marqués (`data-rv-bloc`, plus bas).
 * ────────────────────────────────────────────────────────────────────────
 *
 * ── LA DIRECTION SUIT LA POSITION ───────────────────────────────────────
 * Au bureau, un bloc arrive du côté où il se trouve : colonne de gauche par
 * la gauche, colonne de droite par la droite, pleine largeur par le bas.
 * Un seul mouvement par section, qui converge vers son centre, plutôt qu'un
 * mélange au hasard. Sous 900px, tout est sur une colonne : par le bas
 * seulement, un glissement latéral sur écran étroit se lit comme une
 * secousse.
 * ────────────────────────────────────────────────────────────────────────
 *
 * ── Les trois garde-fous de la spécification ────────────────────────────
 * 1. Visible SANS JavaScript. Rien n'est masqué par le CSS de départ. Le
 *    héros fait exception le temps d'un instant : un script de `<head>`
 *    pose `data-rv-hero` sur `<html>` AVANT le premier affichage, pour qu'on
 *    ne voie pas le héros apparaître, disparaître puis revenir. Ce script ne
 *    tourne évidemment qu'avec JavaScript, et il retire l'attribut au bout
 *    de 2,5s si cet utilitaire n'a pas pris le relais.
 * 2. `prefers-reduced-motion` SUPPRIME l'animation, héros compris.
 * 3. Rien ne bloque la lecture : chaque bloc ne s'anime qu'une fois, et ce
 *    qui est déjà passé n'est jamais masqué.
 * ────────────────────────────────────────────────────────────────────────
 *
 * ⚠ UN ATTRIBUT `data-rv`, ET JAMAIS UNE CLASSE : plusieurs composants
 * réécrivent leur `className` après le chargement, ce qui effaçait la
 * classe de la première version.
 *
 * ⚠ `useLayoutEffect` et non `useEffect` : lors d'une navigation interne,
 * le nouveau héros doit être masqué AVANT que le navigateur ne le peigne.
 */

/* ---- Les sections ---- */
const RACINES = "main > section.band:not(#top):not(#faq) > .col, main > .card-shell > .card-panel > .col";
/* L'étiquette et les traits des titres animés (`TitreAnime`) font partie
   du titre : ils restent fixes (demande d'Antonino du 25/11/2026).
   `data-rv-fixe` : un bloc qui a sa propre animation et ne doit pas
   glisser à son arrivée. (Les quatre services de la page Services l'ont
   porté du 27 au 28/11/2026 ; ils montent désormais par le bas, l'arrivée
   par une ancre étant protégée plus bas.) */
const FIXE = "h1, h2, h3, h4, .lede-kicker, .eyebrow, .studio-hero-kicker, .badge, .titre-anime-etiquette, .titre-anime-traits, [data-rv-fixe]";
const BOUTON = ".btn, .btn-row, a.go";
const ENTETE = "h1, h2, .lede-kicker, .eyebrow, .studio-hero-kicker";
/* Un GROUPE : ses enfants apparaissent un par un, en cascade, au lieu de
   partir d'un bloc. Sa valeur impose leur côté (« bottom » : les cartes de
   services) ; vide, le côté suit leur position (les deux réalisations :
   celle de gauche par la gauche, celle de droite par la droite). */
const GROUPE = "[data-rv-groupe]";
/* Un BLOC marqué, hors des sections habituelles, qui apparaît depuis le
   côté donné (« left », « right » ou « bottom ») : le texte de « Notre
   approche » et celui de « Notre méthode », par la gauche ; le titre des
   témoignages, par le bas ; le titre et les questions de la FAQ, par la
   gauche ; les blocs du pied de page, par le bas. Même un titre : marqué,
   il apparaît. */
const BLOC = "[data-rv-bloc]";
/* Un bloc « À VOIR » (`data-rv-vue`, posé sur lui ou sur son groupe) :
   il n'apparaît que lorsque son haut a dépassé les 80 % de la hauteur de
   l'écran, et non dès qu'il en touche le bas, pour qu'on le VOIE arriver
   (page Services, 28/11/2026, demande d'Antonino : le texte de « Notre
   approche », « Nos services », les cartes « Inclus »). Partout ailleurs,
   rien ne change. */
const VUE = "[data-rv-vue]";
const MARGE_VUE = "0px 0px -20% 0px";

/* ---- Le héros ---- */
const HEROS = "main > section#top:not(.home-page-hero)";
const HEROS_TEXTE = ".studio-hero-copy > p, .lede > .lede-text, .work-status";
const HEROS_BOUTONS = ".studio-hero-copy > .btn-row, .studio-hero-copy > .hero-reassurance";
/** Les deux temps du héros. Lents exprès : on doit les voir arriver. */
const TEMPS_HEROS = { texte: 250, boutons: 750 };

/* ---- LES PAGES DE LA REFONTE V2 (20/12/2026, demande d'Antonino : « des
   animations reveal un peu partout, sur toutes les pages ») ----
   Elles n'ont plus les sections ci-dessus (`main > .v2 > section`) : leurs
   propres règles, ici.
   - LE HÉROS (la première section) : le surtitre et le titre sont là
     d'emblée, comme sur les anciennes pages ; puis le paragraphe (et les
     promesses de Contact) ; puis les boutons et leur note ; puis ce qui
     suit (la vitrine de l'accueil, l'illustration d'une étude de cas, les
     logos).
   - LES SECTIONS : les en-têtes (surtitre, titre, paragraphe) arrivent
     l'un après l'autre, les titres en sortant d'un léger flou (« titre ») ;
     les grilles de cartes, en cascade ; un groupe marqué (`data-rv-groupe`)
     impose sa variante à ses enfants (les photos de « Notre approche » :
     « photo », de gauche à droite). Tout le reste monte par le bas. Elles
     apparaissent quand leur haut passe 88 % de la hauteur de l'écran, pour
     qu'on les voie arriver. */
const V2_HEROS = "main > .v2 > section:first-child";
const V2_HEROS_TEMPS: Array<[string, number]> = [
  [":scope > .heros > .lead, :scope > .heros > .facts", 250],
  [":scope > .heros > .ctas, :scope > .heros > .note", 600],
  [":scope > .wrap > .show, :scope > .wrap > .legende, :scope > .logos-heros, :scope > .cs-ill-w, :scope > .rl-mq", 850],
];
const V2_SECTIONS = "main > .v2 > section:not(:first-child)";
const V2_ENTETE = ".head, .hrow, .cat, .cs-telt, .faq-hd, .nope-hd, .cs-ctx, .cs-bref, .ct2-hd";
const V2_TITRE = "h1, h2, .t-sec, .t-sub, .t-hero";
const V2_GRILLE = ".g2, .g3, .g4, .svc3-g, .work, .cs-two, .cs-tels, .etapes, .fondateurs, .ofg, .next, .rf, .lvl, .vs, .feat, .casp, .cs-obj, .nope, .prin, .price, .split";
/* Ce qui ne bouge pas : le texte des pages légales et leur sommaire collant. */
const V2_FIXE = ".lg-a, .lg-nav, .voile, .voile-d, .halos, script, [data-rv-non]";
const V2_MARGE = "0px 0px -12% 0px";

/* Les blocs d'une section V2, chacun avec sa variante. */
function unitesV2(bloc: Element, out: Array<[HTMLElement, string]>) {
  for (const enfant of Array.from(bloc.children)) {
    if (!(enfant instanceof HTMLElement) || enfant.matches(V2_FIXE)) continue;
    if (enfant.matches(GROUPE)) {
      const sens = enfant.dataset.rvGroupe || "bottom";
      for (const membre of Array.from(enfant.children)) if (membre instanceof HTMLElement) out.push([membre, sens]);
      continue;
    }
    if (enfant.matches(V2_ENTETE)) {
      unitesV2(enfant, out);
      continue;
    }
    if (enfant.matches(V2_GRILLE)) {
      for (const membre of Array.from(enfant.children)) if (membre instanceof HTMLElement) out.push([membre, "bottom"]);
      continue;
    }
    out.push([enfant, enfant.matches(V2_TITRE) ? "titre" : "bottom"]);
  }
}

/** Le décalage entre deux blocs qui arrivent ensemble, et son plafond. */
const PAS = 120;
const PLAFOND = 360;
/** Le supplément des boutons et de la colonne de droite. */
const RETARD = 350;

let premierPassage = true;

function unites(racine: Element, out: HTMLElement[]) {
  for (const enfant of Array.from(racine.children)) {
    if (!(enfant instanceof HTMLElement)) continue;
    /* Un bloc marqué part entier, titre compris : on n'y entre pas. */
    if (enfant.matches(BLOC)) { out.push(enfant); continue; }
    if (enfant.matches(FIXE)) continue;
    if (enfant.matches(BOUTON)) { enfant.dataset.rvLate = ""; out.push(enfant); continue; }
    if (enfant.matches(GROUPE)) {
      for (const membre of Array.from(enfant.children)) if (membre instanceof HTMLElement) out.push(membre);
      continue;
    }
    /* On ouvre un bloc s'il contient un titre ou un surtitre, un groupe, ou
       s'il porte des boutons au premier niveau. Un bouton enfoui dans un
       visuel — le calendrier, un outil — ne l'ouvre pas : le visuel part
       entier. */
    if (enfant.querySelector(ENTETE) || enfant.querySelector(GROUPE) || Array.from(enfant.children).some(c => c.matches(".btn, .btn-row"))) {
      unites(enfant, out); continue;
    }
    out.push(enfant);
  }
}

const visible = (el: HTMLElement) => el.getBoundingClientRect().height > 0;

function sensDe(el: HTMLElement, etroit: boolean): string {
  if (etroit || el.hasAttribute("data-rv-late")) return "bottom";
  /* Un côté imposé, par le bloc lui-même ou par son groupe. */
  const impose = el.dataset.rvBloc || el.parentElement?.closest<HTMLElement>(GROUPE)?.dataset.rvGroupe;
  if (impose) return impose;
  const col = el.closest(".col");
  if (!col) return "bottom";
  const c = col.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  if (r.width >= c.width * 0.66) return "bottom";
  return r.left + r.width / 2 < c.left + c.width / 2 ? "left" : "right";
}

/* La cible d'une ancre (`#ia`), ou rien. */
function cibleDe(hash: string): HTMLElement | null {
  if (!hash || hash === "#") return null;
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return null;
  }
}

function nettoyer(el: HTMLElement) {
  delete el.dataset.rv;
  delete el.dataset.rvFrom;
  delete el.dataset.rvLate;
  el.style.transitionDelay = "";
}

function lancer(el: HTMLElement, delai: number) {
  el.style.transitionDelay = `${delai}ms`;
  el.dataset.rv = "in";
  /* `transitionend` remonte depuis les enfants : on n'écoute que la fin du
     bloc lui-même, sinon un visuel animé à l'intérieur ferait tomber
     l'attribut en pleine apparition. */
  const fin = (ev: TransitionEvent) => {
    /* La transformation est la plus longue des transitions (les titres
       finissent leur flou avant, les photos leur fondu) : on attend la
       sienne, pour ne rien couper en route. */
    if (ev.target !== el || ev.propertyName !== "transform") return;
    el.removeEventListener("transitionend", fin);
    nettoyer(el);
  };
  el.addEventListener("transitionend", fin);
}

export function ScrollReveal() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const html = document.documentElement;
    const premier = premierPassage;
    premierPassage = false;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      delete html.dataset.rvHero;
      return;
    }
    const etroit = window.matchMedia("(max-width: 900px)").matches;
    const pli = window.innerHeight;
    const tous: HTMLElement[] = [];
    const surveilles: HTMLElement[] = [];

    /* ---- 1 · Le héros ----
       Au premier chargement, on ne l'anime que si le script de `<head>` l'a
       bien gardé masqué : s'il a déjà rendu la main (téléphone lent), le
       héros est affiché et on ne le cache pas après coup. */
    const heros = document.querySelector<HTMLElement>(HEROS);
    const herosPermis = heros && (!premier || "rvHero" in html.dataset);
    const sequence: Array<[HTMLElement, number]> = [];
    if (heros && herosPermis) {
      const groupes: Array<[string, number, string]> = [
        /* Un texte centré monte par le bas ; Contact, le seul héros resté
           en deux colonnes, garde son glissement depuis la gauche. */
        [HEROS_TEXTE, TEMPS_HEROS.texte, heros.matches(".page-hero--centre, .work-detail-hero--centre") ? "bottom" : "left"],
        [HEROS_BOUTONS, TEMPS_HEROS.boutons, "bottom"],
      ];
      for (const [sel, delai, sens] of groupes) {
        heros.querySelectorAll<HTMLElement>(sel).forEach(el => {
          if (!visible(el)) return;
          el.dataset.rvFrom = etroit ? "bottom" : sens;
          el.dataset.rv = "pending";
          tous.push(el);
          /* Une partie du héros sous l'écran attend d'être atteinte,
             comme une section. */
          if (el.getBoundingClientRect().top < pli) sequence.push([el, delai]);
          else surveilles.push(el);
        });
      }
    }
    /* Le héros d'une page V2, même règle. */
    const herosV2 = document.querySelector<HTMLElement>(V2_HEROS);
    if (herosV2 && (!premier || "rvHero" in html.dataset)) {
      for (const [sel, delai] of V2_HEROS_TEMPS) {
        herosV2.querySelectorAll<HTMLElement>(sel).forEach(el => {
          if (!visible(el)) return;
          el.dataset.rvFrom = "bottom";
          el.dataset.rv = "pending";
          tous.push(el);
          if (el.getBoundingClientRect().top < pli) sequence.push([el, delai]);
          else surveilles.push(el);
        });
      }
    }
    /* Les blocs du héros tiennent maintenant leur propre état masqué : la
       garde de `<html>` peut tomber sans rien laisser paraître. */
    delete html.dataset.rvHero;

    /* ---- 2 · Les sections, seulement ce qui est sous l'écran ---- */
    /* L'ARRIVÉE PAR UNE ANCRE (`/services#ia`) : le bloc qui contient la
       cible n'est pas masqué. Glissé de 28px au moment où le navigateur s'y
       place, il remontait ensuite et l'ancre tombait à côté. */
    const cibleInitiale = cibleDe(window.location.hash);
    const unitesSections: HTMLElement[] = [];
    document.querySelectorAll(RACINES).forEach(r => unites(r, unitesSections));
    document.querySelectorAll<HTMLElement>(BLOC).forEach(el => {
      if (!unitesSections.includes(el)) unitesSections.push(el);
    });
    for (const el of unitesSections) {
      if (!visible(el) || el.getBoundingClientRect().top <= pli || (cibleInitiale && el.contains(cibleInitiale))) {
        delete el.dataset.rvLate;
        continue;
      }
      el.dataset.rvFrom = sensDe(el, etroit);
      el.dataset.rv = "pending";
      tous.push(el);
      surveilles.push(el);
    }

    /* ---- 3 · Les sections des pages V2, même principe ---- */
    const surveillesV2: HTMLElement[] = [];
    const unitesSectionsV2: Array<[HTMLElement, string]> = [];
    document.querySelectorAll(V2_SECTIONS).forEach(section => {
      section.querySelectorAll(":scope > .wrap").forEach(w => unitesV2(w, unitesSectionsV2));
    });
    for (const [el, sens] of unitesSectionsV2) {
      if (!visible(el) || el.getBoundingClientRect().top <= pli || (cibleInitiale && el.contains(cibleInitiale))) continue;
      el.dataset.rvFrom = sens;
      el.dataset.rv = "pending";
      tous.push(el);
      surveillesV2.push(el);
    }

    /* Le héros part deux images plus tard : il faut que l'état masqué ait
       été peint une fois, sinon la transition n'aurait pas de départ. */
    const image = requestAnimationFrame(() => requestAnimationFrame(() => {
      sequence.forEach(([el, delai]) => lancer(el, delai));
    }));

    /* Les blocs qui arrivent ensemble se suivent de `PAS` ; un groupe peut
       imposer le sien (`data-rv-pas`, en millisecondes : les cartes
       « Inclus », une par une mais vite). */
    /* (20/12/2026) Chaque conteneur a sa propre cascade : les éléments d'un
       même parent se suivent de `PAS` (ou du pas de leur groupe), et les
       conteneurs qui arrivent ensemble se suivent de `PAS`. Avant, le rang
       comptait tous les arrivants : les cartes d'un groupe lent (350ms)
       attendaient derrière l'en-tête de la section, jusqu'à une seconde. */
    const arrivee = (entries: IntersectionObserverEntry[], observateur: IntersectionObserver) => {
      const arrivants = entries.filter(e => e.isIntersecting).map(e => e.target as HTMLElement);
      const conteneurs: Array<Element | null> = [];
      const rangs = new Map<Element | null, number>();
      arrivants.forEach(el => {
        observateur.unobserve(el);
        const parent = el.parentElement;
        if (!conteneurs.includes(parent)) conteneurs.push(parent);
        const rang = rangs.get(parent) ?? 0;
        rangs.set(parent, rang + 1);
        const tard = el.hasAttribute("data-rv-late") || el.dataset.rvFrom === "right" ? RETARD : 0;
        const pas = Number(parent?.closest<HTMLElement>(GROUPE)?.dataset.rvPas) || PAS;
        const depart = Math.min(conteneurs.indexOf(parent) * PAS, PLAFOND);
        lancer(el, depart + Math.min(rang * pas, Math.max(PLAFOND, 3 * pas)) + tard);
      });
    };
    const io = new IntersectionObserver(arrivee, { threshold: 0 });
    const ioVue = new IntersectionObserver(arrivee, { threshold: 0, rootMargin: MARGE_VUE });
    surveilles.forEach(el => (el.closest(VUE) ? ioVue : io).observe(el));
    const ioV2 = new IntersectionObserver(arrivee, { threshold: 0, rootMargin: V2_MARGE });
    surveillesV2.forEach(el => ioV2.observe(el));

    /* Un clic sur une ancre de la page (la barre des services du hero) :
       le bloc masqué qui contient la cible apparaît sur-le-champ, AVANT que
       le navigateur ne s'y place (écoute en capture). */
    const devoiler = (cible: HTMLElement | null) => {
      if (!cible) return;
      for (const el of tous) {
        if (el.dataset.rv !== "pending" || !el.contains(cible)) continue;
        io.unobserve(el);
        ioVue.unobserve(el);
        ioV2.unobserve(el);
        nettoyer(el);
      }
    };
    const surClic = (ev: MouseEvent) => {
      const lien = (ev.target as Element | null)?.closest?.("a[href*='#']");
      if (!(lien instanceof HTMLAnchorElement)) return;
      const url = new URL(lien.href, window.location.href);
      if (url.pathname === window.location.pathname) devoiler(cibleDe(url.hash));
    };
    const surHash = () => devoiler(cibleDe(window.location.hash));
    document.addEventListener("click", surClic, true);
    window.addEventListener("hashchange", surHash);

    /* Filet : à l'impression et en quittant la page, tout redevient visible. */
    const toutMontrer = () => tous.forEach(nettoyer);
    window.addEventListener("beforeprint", toutMontrer);
    return () => {
      cancelAnimationFrame(image);
      io.disconnect();
      ioVue.disconnect();
      ioV2.disconnect();
      document.removeEventListener("click", surClic, true);
      window.removeEventListener("hashchange", surHash);
      window.removeEventListener("beforeprint", toutMontrer);
      toutMontrer();
    };
  }, [pathname]);

  return null;
}
