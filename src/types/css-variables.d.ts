import "react";

/* Les réglages de la feuille de style (`--min`, `--i`, `--d`…) s'écrivent
   dans l'attribut `style` comme les autres propriétés. */
declare module "react" {
  interface CSSProperties {
    [variable: `--${string}`]: string | number | undefined;
  }
}
