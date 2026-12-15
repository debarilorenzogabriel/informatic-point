import { BUSINESS } from "@/data/site";

/* Funzionalità di contatto: link WhatsApp e mailto precompilati */

export const waLink = (message) =>
  `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const WA_DEFAULT_MESSAGE =
  "Ciao Informatic Point, vorrei maggiori informazioni sui vostri servizi!";

export const WA_DEFAULT = waLink(WA_DEFAULT_MESSAGE);

export const telLink = `tel:${BUSINESS.phoneHref}`;

export const buildFormMessage = (form) =>
  [
    "Ciao Informatic Point, ti scrivo dal sito.",
    "",
    `Nome: ${form.name}`,
    `E-mail: ${form.email}`,
    form.phone ? `Telefono: ${form.phone}` : null,
    `Servizio: ${form.service}`,
    form.price ? `Prezzo indicativo visto sul sito: ${form.price}` : null,
    "",
    `Messaggio: ${form.message}`,
  ]
    .filter(Boolean)
    .join("\n");

export const mailtoLink = ({ subject, body }) =>
  `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const formMailto = (form) =>
  mailtoLink({
    subject: `Richiesta di preventivo — ${form.service}`,
    body: buildFormMessage(form),
  });

/* Endpoint modulo email: vuoto = disattivato, fallback WhatsApp/mailto.
   Quando Lorenzo sceglie un servizio (es. Formspree/Web3Forms/Worker), inserire qui l'URL HTTPS. */
export const CONTACT_ENDPOINT = "";
export const sendContactEmail = async (form) => {
  if (!CONTACT_ENDPOINT) throw new Error("endpoint-not-configured");
  const res = await fetch(CONTACT_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ ...form, subject: `Richiesta di preventivo — ${form.service}`, message: buildFormMessage(form) }) });
  if (!res.ok) throw new Error(`contact-endpoint-${res.status}`);
  return res;
};
