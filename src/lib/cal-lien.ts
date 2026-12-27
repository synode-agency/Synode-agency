import type { Locale } from "@/lib/routes";

/**
 * LE RENDEZ-VOUS CAL.COM DANS LA LANGUE DE LA PAGE (30/11/2026, demande
 * d'Antonino). Cal.com affiche son formulaire dans la langue du NAVIGATEUR
 * du visiteur, et aucun paramètre d'adresse ne la change (vérifié : `lng`,
 * `locale`, `lang`). Il y a donc deux rendez-vous Cal.com, chacun réglé sur
 * une langue fixe (« Interface language ») : « Rendez-vous de 30 min » en
 * français (`NEXT_PUBLIC_CAL_LINK`) et « 30-minute call » en anglais
 * (`NEXT_PUBLIC_CAL_LINK_EN`), sur le même agenda. Sans le second, la page
 * anglaise reprend le premier.
 */
export function lienCal(locale: Locale) {
  const fr = process.env.NEXT_PUBLIC_CAL_LINK;
  return locale === "en" ? process.env.NEXT_PUBLIC_CAL_LINK_EN || fr : fr;
}

/** Accept a Cal.com event path or a full public booking URL. */
export function bookingUrl(value: string | undefined) {
  if (!value?.trim()) return null;
  try {
    const url = new URL(value.startsWith("https://") ? value : `https://cal.com/${value.replace(/^\/+/, "")}`);
    if (url.protocol !== "https:" || !["cal.com", "app.cal.com", "cal.eu", "app.cal.eu"].includes(url.hostname)) return null;
    if (url.pathname === "/") return null;
    return url;
  } catch {
    return null;
  }
}

/** Le chemin du rendez-vous, sans `/embed` : « synode-agency/30min ». */
export const cheminCal = (url: URL) => url.pathname.replace(/^\/+|\/+$/g, "").replace(/\/embed$/, "");
