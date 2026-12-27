import { ROUTES, path, type Locale } from "@/lib/routes";
import { organizationName } from "@/lib/organization";
import { siteUrl } from "@/lib/site-url";

/**
 * LE FIL D'ARIANE D'UNE PAGE, pour Google (`BreadcrumbList`) : Synode, puis
 * les pages traversées jusqu'à celle-ci. `id` : son identifiant, quand la
 * page y renvoie.
 */
export function filAriane(locale: Locale, pages: readonly { nom: string; route: string }[], id?: string) {
  return {
    "@type": "BreadcrumbList",
    "@id": id,
    itemListElement: [{ nom: organizationName, route: ROUTES.home }, ...pages].map(({ nom, route }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: nom,
      item: `${siteUrl}${path(locale, route)}`,
    })),
  };
}
