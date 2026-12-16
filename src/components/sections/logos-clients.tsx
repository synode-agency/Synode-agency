import Image from "next/image";
import type { SiteContent } from "@/content";

type Logo = SiteContent["home"]["proof"]["logos"][number];

/**
 * LE BANDEAU DES LOGOS DES CLIENTS (refonte V2) : il défile sans fin (deux
 * séries identiques, la seconde cachée aux lecteurs d'écran), s'arrête au
 * survol, et se range en lignes quand les animations sont réduites. Les
 * logos sont aux 5/6 de leur hauteur de référence (`display`), comme dans
 * la maquette.
 */
export function LogosClients({ logos }: { logos: readonly Logo[] }) {
  const serie = (copie: boolean) => (
    <div className="mq-s" aria-hidden={copie || undefined}>
      {logos.map((logo) => {
        const hauteur = Math.ceil((logo.display * 5) / 6);
        const largeur = Math.ceil((hauteur * logo.width) / logo.height);
        return (
          <Image
            key={logo.src}
            src={logo.src}
            alt={copie ? "" : logo.alt}
            width={logo.width}
            height={logo.height}
            sizes={`${largeur}px`}
            style={{ height: hauteur, width: "auto" }}
          />
        );
      })}
    </div>
  );
  return (
    <div className="mq mq-d">
      <div className="mq-t">
        {serie(false)}
        {serie(true)}
      </div>
    </div>
  );
}
