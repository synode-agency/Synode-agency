import Image from "next/image";
import type { SiteContent } from "@/content";

export type Client = keyof SiteContent["pieces"]["clients"]["noms"];

/* Les logos, avec leur taille réelle et leur hauteur dans le bandeau. */
const LOGOS: Record<Client, { width: number; height: number; bandeau: number }> = {
  behybrid: { width: 900, height: 90, bandeau: 14 },
  betapro: { width: 198, height: 160, bandeau: 50 },
  baert: { width: 434, height: 88, bandeau: 22 },
  picarle: { width: 155, height: 160, bandeau: 48 },
  "group-cleaning": { width: 133, height: 160, bandeau: 50 },
  "glb-coaching": { width: 437, height: 160, bandeau: 30 },
  "batisseurs-espoir": { width: 460, height: 160, bandeau: 34 },
  "meta-unic": { width: 511, height: 395, bandeau: 46 },
};

/**
 * Le logo d'un client, blanc sur fond transparent, à la hauteur voulue
 * (`--logos` la réduit sur un petit téléphone). Ses proportions sont
 * imposées : les copies réduites par Next les arrondissent.
 */
export function LogoClient({ client, nom, hauteur, className, tout = false }: { client: Client; nom: string; hauteur: number; className?: string; tout?: boolean }) {
  const { width, height } = LOGOS[client];
  return (
    <Image
      className={className}
      src={`/clients/${client}.png`}
      alt={nom}
      width={width}
      height={height}
      sizes={`${Math.ceil((hauteur * width) / height)}px`}
      loading={tout ? "eager" : undefined}
      style={{ height: `calc(${hauteur}px * var(--logos, 1))`, aspectRatio: `${width} / ${height}` }}
    />
  );
}

/**
 * LE BANDEAU DES CLIENTS, au bas du héros de l'accueil et dans « Nos
 * métiers » (À propos) : les huit logos défilent sans fin, estompés aux deux
 * bords, et s'arrêtent au survol. La piste porte trois copies de la liste ;
 * les deux dernières sont cachées aux lecteurs d'écran.
 */
export function LogosClients({ textes }: { textes: SiteContent["pieces"]["clients"] }) {
  const clients = Object.keys(LOGOS) as Client[];

  return (
    <div className="sy-bandeau" role="group" aria-label={textes.titre}>
      <div className="sy-bandeau-piste">
        {[false, true, true].map((copie, i) => (
          <div key={i} aria-hidden={copie || undefined}>
            {clients.map((client) => (
              <LogoClient key={client} client={client} nom={copie ? "" : textes.noms[client]} hauteur={LOGOS[client].bandeau} tout />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
