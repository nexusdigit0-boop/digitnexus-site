import { site, whatsappLink } from "./site";
import type { Lang } from "./i18n";

export type Via = "whatsapp" | "gmail" | "mail";

/** Ouvre WhatsApp, Gmail ou la messagerie de l'appareil avec le message déjà rédigé. */
export function sendMessage(via: Via, subject: string, text: string, _lang: Lang = "fr") {
  const s = encodeURIComponent(subject);
  const b = encodeURIComponent(text);
  if (via === "whatsapp") window.open(whatsappLink(text), "_blank", "noopener");
  else if (via === "gmail") window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}&su=${s}&body=${b}`, "_blank", "noopener");
  else window.location.href = `mailto:${site.email}?subject=${s}&body=${b}`;
}

/** Bouton cliqué lors de l'envoi d'un formulaire. */
export const submitVia = (e: { nativeEvent: Event }): Via =>
  (((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value as Via) || "whatsapp";
