"use client";

import { pick } from "@/lib/i18n";
import { Icon, WhatsAppIcon } from "./Icon";
import { useLang } from "./LangProvider";

/** Les boutons d'envoi communs à tous les formulaires. */
export function SendButtons() {
  const lang = useLang();
  return (
    <>
      <div className="form__actions">
        <button type="submit" value="whatsapp" className="btn btn--primary">
          <WhatsAppIcon size={20} /> {pick(lang, "Envoyer via WhatsApp", "Send via WhatsApp")}
        </button>
        <button type="submit" value="gmail" className="btn btn--primary">
          <Icon name="mail" size={20} /> {pick(lang, "Envoyer par Gmail", "Send by Gmail")}
        </button>
      </div>
      <p className="form__note">
        <button type="submit" value="mail" className="link-btn">{pick(lang, "Utiliser une autre messagerie", "Use another email app")}</button>
      </p>
    </>
  );
}
