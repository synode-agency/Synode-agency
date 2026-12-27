import Image from "next/image";
import { Icone } from "@/components/sections/icone";

/**
 * LES LOGOS DE « VOS OUTILS » (page Intégration) : le nom de l'outil tel
 * qu'il est écrit dans les textes → son fichier de `public/images/outils/`
 * et la part du carré blanc qu'il occupe, en pour cent, pour que tous aient
 * la même taille à l'œil (100 : une icône à bords perdus, ou un dessin qui a
 * déjà ses marges).
 *
 * D'où ils viennent : Simple Icons (licence CC0), svgl.app, Wikimedia
 * Commons (Microsoft 365) et, pour les autres, l'icône officielle du site de
 * l'outil. Ce sont des marques déposées de leurs propriétaires : on les
 * montre pour dire qu'on sait les relier, sans prétendre à un partenariat.
 */
const LOGOS: Readonly<Record<string, readonly [fichier: string, part: number]>> = {
  "HubSpot": ["hubspot.svg", 56],
  "Pipedrive": ["pipedrive.webp", 100],
  "Teamleader": ["teamleader.webp", 100],
  "Odoo": ["odoo.svg", 78],
  "Exact Online": ["exact-online.webp", 82],
  "Yuki": ["yuki.webp", 62],
  "Stripe": ["stripe.svg", 54],
  "Mollie": ["mollie.webp", 100],
  "Shopify": ["shopify.svg", 57],
  "WooCommerce": ["woocommerce.svg", 86],
  "Google Workspace": ["google-workspace.svg", 54],
  "Microsoft 365": ["microsoft-365.svg", 58],
  "Outlook": ["outlook.svg", 60],
  "Gmail": ["gmail.svg", 64],
  "Notion": ["notion.svg", 58],
  "Airtable": ["airtable.svg", 60],
  "Slack": ["slack.svg", 52],
  "Calendly": ["calendly.svg", 100],
  "Excel": ["excel.svg", 57],
};

/** Une fenêtre de navigateur, pour l'outil qui n'est pas une marque : le site du client. */
const FENETRE = "M3 5h18v14H3zM3 9.5h18M6 7.3h.01M8.6 7.3h.01";

/** Le logo d'un outil, dans un carré blanc arrondi, comme une icône d'application. Son nom est écrit dessous. */
export function LogoOutil({ nom }: { nom: string }) {
  const logo = LOGOS[nom];
  return (
    <span className="sy-nom-outil-logo">
      {logo ? (
        <Image src={`/images/outils/${logo[0]}`} alt="" width={64} height={64} unoptimized style={{ width: `${logo[1]}%`, height: `${logo[1]}%` }} />
      ) : (
        <Icone trace={FENETRE} taille={34} epaisseur={1.6} />
      )}
    </span>
  );
}
