"use client";

import { type FormEvent } from "react";
import { services } from "@/lib/services";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/Icon";

const budgets = [
  "Moins de 100 000 FCFA",
  "100 000 – 300 000 FCFA",
  "300 000 – 1 000 000 FCFA",
  "Plus de 1 000 000 FCFA",
  "Je ne sais pas encore",
];

/**
 * Formulaire sans serveur : à l'envoi, il ouvre WhatsApp avec le message
 * déjà rédigé. Aucun coût, aucune base de données, rien à maintenir.
 */
export function ContactForm() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const lines = [
      "Bonjour Digit Nexus, je souhaite discuter d'un projet.",
      "",
      `Nom : ${get("name")}`,
      get("company") && `Entreprise : ${get("company")}`,
      `Téléphone : ${get("phone")}`,
      get("email") && `E-mail : ${get("email")}`,
      `Service : ${get("service")}`,
      get("budget") && `Budget : ${get("budget")}`,
      get("details") && `\nProjet : ${get("details")}`,
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener");
  }

  return (
    <form className="form" onSubmit={onSubmit} data-reveal>
      <h2>Parlez-nous de votre projet</h2>
      <p>Les champs marqués * sont obligatoires.</p>
      <div className="form__grid">
        <div className="field">
          <label htmlFor="name">Nom complet *</label>
          <input id="name" name="name" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="company">Entreprise</label>
          <input id="company" name="company" autoComplete="organization" />
        </div>
        <div className="field">
          <label htmlFor="phone">Téléphone / WhatsApp *</label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="+237 …" />
        </div>
        <div className="field">
          <label htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="service">Service souhaité *</label>
          <select id="service" name="service" required defaultValue="">
            <option value="" disabled>Choisir un service</option>
            {services.map((s) => (
              <option key={s.slug}>{s.title}</option>
            ))}
            <option>Autre</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="budget">Budget</label>
          <select id="budget" name="budget" defaultValue="">
            <option value="">Choisir un budget</option>
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
        <div className="field field--full">
          <label htmlFor="details">Votre projet</label>
          <textarea id="details" name="details" placeholder="Objectifs, délais, idées…" />
        </div>
      </div>
      <button type="submit" className="btn btn--primary form__submit">
        <WhatsAppIcon size={20} /> Envoyer via WhatsApp
      </button>
      <p className="form__note">Votre message s&apos;ouvre dans WhatsApp, prêt à être envoyé. Vos informations ne sont jamais partagées.</p>
    </form>
  );
}
