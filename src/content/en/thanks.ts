import type { SiteContent } from "../types";

/** The thank-you page in English, shown after the form is sent (`/en/thanks`, not indexed). */
export const thanks = {
  metaTitle: "Message received",
  titre: "Your message has *been received.*",
  texte: "We’ve saved it. Here’s what happens next.",
  etapes: [
    {
      titre: "An acknowledgement",
      texte: "A confirmation email is on its way to the address you gave.",
    },
    {
      titre: "Our reply",
      texte: "We’ll read your enquiry and get back to you as soon as possible.",
    },
    {
      titre: "If it’s urgent",
      texte: "Call us on {telephone}. You can also book a call directly.",
    },
  ],
} as const satisfies SiteContent["thanks"];
