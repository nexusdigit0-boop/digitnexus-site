"use client";

import { useState, type FormEvent } from "react";
import { sendMessage, submitVia } from "@/lib/send";
import { Choices } from "./OpinionForm";
import { SendButtons } from "./SendButtons";

const profiles = ["Apprendre le dropshipping", "Vendre des produits", "Fournir des produits"];

/** Pré-inscription : le visiteur dit ce qui l'intéresse, le message part par WhatsApp ou Gmail. */
export function DropshippingForm() {
  const [profile, setProfile] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const text = [
      "Bonjour Digit Nexus, le dropshipping m'intéresse.",
      "",
      `Je veux : ${profile}`,
      get("products") && `Produits qui m'intéressent : ${get("products")}`,
      get("city") && `Ville : ${get("city")}`,
      `Nom : ${get("name")}`,
      `WhatsApp : ${get("phone")}`,
    ].filter(Boolean).join("\n");
    sendMessage(submitVia(e), `Dropshipping – ${profile} – ${get("name")}`, text);
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <Choices legend="Je veux *" name="profile" options={profiles} value={profile} onChange={setProfile} />
      <div className="form__grid">
        <div className="field field--full">
          <label htmlFor="d-products">Produits qui vous intéressent</label>
          <textarea id="d-products" name="products" maxLength={400} placeholder="Ex. : vêtements, cosmétiques, accessoires de téléphone…" />
        </div>
        <div className="field">
          <label htmlFor="d-name">Nom *</label>
          <input id="d-name" name="name" required maxLength={60} autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="d-phone">WhatsApp *</label>
          <input id="d-phone" name="phone" type="tel" required autoComplete="tel" placeholder="+237 …" />
        </div>
        <div className="field">
          <label htmlFor="d-city">Ville</label>
          <input id="d-city" name="city" autoComplete="address-level2" />
        </div>
      </div>
      <SendButtons />
    </form>
  );
}
