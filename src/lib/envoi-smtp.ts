import "server-only";
import { randomUUID } from "node:crypto";
import tls from "node:tls";

/**
 * ENVOYER UN E-MAIL DEPUIS NOTRE PROPRE BOÎTE (27/12/2026).
 *
 * L'accusé de réception passait par Brevo, qui mesure les ouvertures et les
 * clics, garde l'adresse IP du lecteur, et ne permet pas d'arrêter ce suivi
 * dans son offre gratuite. Il part maintenant de la boîte elle-même, comme un
 * e-mail écrit à la main : rien n'y est ajouté.
 *
 * SMTP est un court dialogue en texte, écrit ici en entier : un paquet de
 * plus à tenir à jour ne se justifiait pas pour un seul e-mail. La connexion
 * est chiffrée dès le premier octet, et Node vérifie le certificat du serveur
 * AVANT que le mot de passe ne parte.
 *
 * ⚠ Ce fichier reçoit le mot de passe de la boîte. Ni lui, ni l'adresse du
 * destinataire ne doivent apparaître dans une erreur : elle finit au journal.
 */

export type Boite = {
  /** « smtp.exemple.be », ou « smtp.exemple.be:465 ». */
  serveur: string;
  nom: string;
  adresse: string;
  motDePasse: string;
};

export type Message = { a: string; sujet: string; texte: string; html: string };

const DELAI_MS = 15_000;
const CRLF = "\r\n";

/* Les seuls signes d'une adresse ordinaire. L'adresse vient d'un formulaire
   public et entre dans une commande : un retour à la ligne, un « > » ou une
   virgule en ferait une autre. */
const ADRESSE = /^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z\d.-]+$/i;

/* Un en-tête n'accepte que de l'ASCII : un texte accentué s'y écrit en
   morceaux encodés, un par ligne, de 76 signes au plus (RFC 2047). */
function entete(texte: string): string {
  if (/^[ -~]*$/.test(texte)) return texte;
  const morceaux = [""];
  for (const signe of texte) {
    if (Buffer.byteLength(morceaux[morceaux.length - 1] + signe) > 39) morceaux.push("");
    morceaux[morceaux.length - 1] += signe;
  }
  return morceaux.map((m) => `=?UTF-8?B?${Buffer.from(m).toString("base64")}?=`).join(`${CRLF} `);
}

/** Le texte et le HTML, dans un seul message : la messagerie choisit. */
function composer(boite: Boite, message: Message): string {
  const separateur = randomUUID();
  /* En base64, aucune ligne ne peut commencer par le point qui, seul, termine
     un message SMTP. */
  const partie = (type: string, contenu: string) => [
    `--${separateur}`,
    `Content-Type: ${type}; charset=utf-8`,
    "Content-Transfer-Encoding: base64",
    "",
    ...(Buffer.from(contenu.replace(/\r?\n/g, CRLF)).toString("base64").match(/.{1,76}/g) ?? []),
  ];
  return [
    `Date: ${new Date().toUTCString().replace("GMT", "+0000")}`,
    `From: ${entete(boite.nom)} <${boite.adresse}>`,
    `To: <${message.a}>`,
    `Subject: ${entete(message.sujet)}`,
    `Message-ID: <${randomUUID()}@${boite.adresse.split("@")[1]}>`,
    /* Dit aux réponses automatiques d'absence de ne pas répondre. */
    "Auto-Submitted: auto-generated",
    "MIME-Version: 1.0",
    "Content-Type: multipart/alternative;",
    ` boundary="${separateur}"`,
    "",
    ...partie("text/plain", message.texte),
    ...partie("text/html", message.html),
    `--${separateur}--`,
    "",
  ].join(CRLF);
}

/** Envoie le message, ou échoue avec la raison donnée par le serveur. */
export function envoyer(boite: Boite, message: Message): Promise<void> {
  if (!ADRESSE.test(message.a)) return Promise.reject(new Error("adresse que l'envoi n'accepte pas"));
  const [host, port = "465"] = boite.serveur.split(":");
  const jeton = Buffer.from(`\0${boite.adresse}\0${boite.motDePasse}`).toString("base64");

  /* Le dialogue, tour par tour : ce que le serveur doit répondre, puis ce
     qu'on lui dit. */
  const tours: [attendu: string, suite: string][] = [
    ["220", "EHLO synode-agency.com"],
    ["250", `AUTH PLAIN ${jeton}`],
    ["235", `MAIL FROM:<${boite.adresse}>`],
    ["250", `RCPT TO:<${message.a}>`],
    ["250", "DATA"],
    ["354", `${composer(boite, message)}.`],
    ["250", "QUIT"],
  ];

  return new Promise((resolve, reject) => {
    const socket = tls.connect({ host, port: Number(port), servername: host });
    const minuteur = setTimeout(() => socket.destroy(new Error("pas de réponse du serveur en 15 s")), DELAI_MS);
    let recu = "";

    socket.setEncoding("utf8");
    socket.on("data", (morceau: string) => {
      recu += morceau;
      const lignes = recu.split(CRLF);
      recu = lignes.pop() ?? "";
      for (const ligne of lignes) {
        /* « 250-… » annonce une autre ligne, « 250 … » est la dernière. */
        if (/^\d{3}-/.test(ligne)) continue;
        const tour = tours.shift();
        if (!tour) {
          socket.end();
          return;
        }
        if (!ligne.startsWith(tour[0])) {
          socket.destroy(new Error(`refus du serveur : ${ligne.replace(/\S+@\S+/g, "…")}`));
          return;
        }
        /* La réponse qui mène à QUIT est celle qui accepte le message. */
        if (!tours.length) resolve();
        socket.write(tour[1] + CRLF);
      }
    });
    socket.on("error", reject);
    socket.on("close", () => {
      clearTimeout(minuteur);
      reject(new Error("connexion coupée par le serveur"));
    });
  });
}
