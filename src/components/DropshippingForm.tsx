"use client";

import { useState, type FormEvent } from "react";
import { sendMessage, submitVia } from "@/lib/send";
import { pick } from "@/lib/i18n";
import { Choices } from "./OpinionForm";
import { SendButtons } from "./SendButtons";
import { useLang } from "./LangProvider";

const profiles = {
  fr: ["Apprendre le dropshipping", "Vendre des produits", "Fournir des produits"],
  en: ["Learn dropshipping", "Sell products", "Supply products"],
};

/** Pré-inscription : le visiteur dit ce qui l'intéresse, le message part par WhatsApp ou Gmail. */
export function DropshippingForm() {
  const lang = useLang();
  const [profile, setProfile] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const text = (
      lang === "en"
        ? [
            "Hello Digit Nexus, I am interested in dropshipping.",
            "",
            `I want to: ${profile}`,
            get("products") && `Products I am interested in: ${get("products")}`,
            get("city") && `City: ${get("city")}`,
            `Name: ${get("name")}`,
            `WhatsApp: ${get("phone")}`,
          ]
        : [
            "Bonjour Digit Nexus, le dropshipping m'intéresse.",
            "",
            `Je veux : ${profile}`,
            get("products") && `Produits qui m'intéressent : ${get("products")}`,
            get("city") && `Ville : ${get("city")}`,
            `Nom : ${get("name")}`,
            `WhatsApp : ${get("phone")}`,
          ]
    ).filter(Boolean).join("\n");
    sendMessage(submitVia(e), `Dropshipping – ${profile} – ${get("name")}`, text);
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <Choices legend={pick(lang, "Je veux *", "I want to *")} name="profile" options={profiles[lang]} value={profile} onChange={setProfile} />
      <div className="form__grid">
        <div className="field field--full">
          <label htmlFor="d-products">{pick(lang, "Produits qui vous intéressent", "Products that interest you")}</label>
          <textarea id="d-products" name="products" maxLength={400} placeholder={pick(lang, "Ex. : vêtements, cosmétiques, accessoires de téléphone…", "E.g. clothes, cosmetics, phone accessories…")} />
        </div>
        <div className="field">
          <label htmlFor="d-name">{pick(lang, "Nom *", "Name *")}</label>
          <input id="d-name" name="name" required maxLength={60} autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="d-phone">WhatsApp *</label>
          <input id="d-phone" name="phone" type="tel" required autoComplete="tel" placeholder="+237 …" />
        </div>
        <div className="field">
          <label htmlFor="d-city">{pick(lang, "Ville", "City")}</label>
          <input id="d-city" name="city" autoComplete="address-level2" />
        </div>
      </div>
      <SendButtons />
    </form>
  );
}
