import { Icon, WhatsAppIcon } from "./Icon";

/** Les boutons d'envoi communs à tous les formulaires. */
export function SendButtons() {
  return (
    <>
      <div className="form__actions">
        <button type="submit" value="whatsapp" className="btn btn--primary">
          <WhatsAppIcon size={20} /> Envoyer via WhatsApp
        </button>
        <button type="submit" value="gmail" className="btn btn--primary">
          <Icon name="mail" size={20} /> Envoyer par Gmail
        </button>
      </div>
      <p className="form__note">
        <button type="submit" value="mail" className="link-btn">Utiliser une autre messagerie</button>
      </p>
    </>
  );
}
