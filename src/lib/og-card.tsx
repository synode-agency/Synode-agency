/**
 * L'IMAGE DE PARTAGE : son format.
 *
 * C'est ce qui s'affiche quand on colle un lien du site dans LinkedIn,
 * WhatsApp, Slack ou un message. Sans elle, le lien sort nu : un titre, une
 * adresse, et un grand vide à la place de l'aperçu. Les images elles-mêmes
 * et leur texte alternatif : voir `@/lib/og-image`.
 *
 * 1200 × 630 est le format attendu par les aperçus de LinkedIn, Facebook,
 * X, Slack et WhatsApp. En dessous de 1200 de large, LinkedIn rétrograde
 * l'aperçu en vignette carrée.
 */

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/jpeg";
