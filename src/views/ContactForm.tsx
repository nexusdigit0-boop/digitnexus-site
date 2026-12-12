"use client";

import { type FormEvent } from "react";
import { getServices } from "@/lib/services";
import { pick } from "@/lib/i18n";
import { useLang } from "@/components/LangProvider";
import { sendMessage, submitVia } from "@/lib/send";
import { SendButtons } from "@/components/SendButtons";

const budgets = {
  fr: ["Moins de 100 000 FCFA", "100 000 – 300 000 FCFA", "300 000 – 1 000 000 FCFA", "Plus de 1 000 000 FCFA", "Je ne sais pas encore"],
  en: ["Less than 100,000 FCFA", "100,000 – 300,000 FCFA", "300,000 – 1,000,000 FCFA", "More than 1,000,000 FCFA", "I don't know yet"],
};

/**
 * Formulaire sans serveur : le visiteur choisit d'envoyer son message
 * par WhatsApp OU par Gmail. Le message s'ouvre déjà rédigé dans l'application
 * choisie. Aucun coût, aucune base de données, rien à maintenir.
 */
export function ContactForm() {
  const lang = useLang();
  const services = getServices(lang);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const lines = (
      lang === "en"
        ? [
            "Hello Digit Nexus, I would like to discuss a project.",
            "",
            `Name: ${get("name")}`,
            get("company") && `Company: ${get("company")}`,
            `Phone: ${get("phone")}`,
            get("email") && `Email: ${get("email")}`,
            `Service: ${get("service")}`,
            get("budget") && `Budget: ${get("budget")}`,
            get("details") && `\nProject: ${get("details")}`,
          ]
        : [
            "Bonjour Digit Nexus, je souhaite discuter d'un projet.",
            "",
            `Nom : ${get("name")}`,
            get("company") && `Entreprise : ${get("company")}`,
            `Téléphone : ${get("phone")}`,
            get("email") && `E-mail : ${get("email")}`,
            `Service : ${get("service")}`,
            get("budget") && `Budget : ${get("budget")}`,
            get("details") && `\nProjet : ${get("details")}`,
          ]
    ).filter(Boolean);
    sendMessage(
      submitVia(e),
      pick(lang, `Demande de projet – ${get("service")} – ${get("name")}`, `Project request – ${get("service")} – ${get("name")}`),
      lines.join("\n"),
      lang,
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} data-reveal>
      <h2>{pick(lang, "Parlez-nous de votre projet", "Tell us about your project")}</h2>
      <p>{pick(lang, "Les champs marqués * sont obligatoires.", "Fields marked * are required.")}</p>
      <div className="form__grid">
        <div className="field">
          <label htmlFor="name">{pick(lang, "Nom complet *", "Full name *")}</label>
          <input id="name" name="name" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="company">{pick(lang, "Entreprise", "Company")}</label>
          <input id="company" name="company" autoComplete="organization" />
        </div>
        <div className="field">
          <label htmlFor="phone">{pick(lang, "Téléphone / WhatsApp *", "Phone / WhatsApp *")}</label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="+237 …" />
        </div>
        <div className="field">
          <label htmlFor="email">{pick(lang, "E-mail", "Email")}</label>
          <input id="email" name="email" type="email" autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="service">{pick(lang, "Service souhaité *", "Service needed *")}</label>
          <select id="service" name="service" required defaultValue="">
            <option value="" disabled>{pick(lang, "Choisir un service", "Choose a service")}</option>
            {services.map((s) => (
              <option key={s.slug}>{s.title}</option>
            ))}
            <option>{pick(lang, "Autre", "Other")}</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="budget">Budget</label>
          <select id="budget" name="budget" defaultValue="">
            <option value="">{pick(lang, "Choisir un budget", "Choose a budget")}</option>
            {budgets[lang].map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
        <div className="field field--full">
          <label htmlFor="details">{pick(lang, "Votre projet", "Your project")}</label>
          <textarea id="details" name="details" placeholder={pick(lang, "Objectifs, délais, idées…", "Goals, deadlines, ideas…")} />
        </div>
      </div>
      <SendButtons />
    </form>
  );
}
