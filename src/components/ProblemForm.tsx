"use client";

import { useState, type FormEvent } from "react";
import { sendMessage, submitVia } from "@/lib/send";
import { pick } from "@/lib/i18n";
import { useLang } from "./LangProvider";
import { SendButtons } from "./SendButtons";

/** Le client décrit son propre problème et l'envoie par WhatsApp ou Gmail. */
export function ProblemForm({ topic, ideas = [], title }: { topic: string; ideas?: string[]; title?: string }) {
  const lang = useLang();
  title = title ?? pick(lang, "Quel est votre problème ?", "What is your problem?");
  const [problem, setProblem] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const text = (
      lang === "en"
        ? ["Hello Digit Nexus, here is my problem.", "", `Name: ${get("name")}`, `Phone: ${get("phone")}`, `Topic: ${topic}`, `Problem: ${problem.trim()}`]
        : ["Bonjour Digit Nexus, voici mon problème.", "", `Nom : ${get("name")}`, `Téléphone : ${get("phone")}`, `Sujet : ${topic}`, `Problème : ${problem.trim()}`]
    ).join("\n");
    sendMessage(submitVia(e), pick(lang, `Mon problème – ${topic} – ${get("name")}`, `My problem – ${topic} – ${get("name")}`), text);
  }

  return (
    <section className="section" id="probleme">
      <div className="container signup">
        <div className="heading heading--center">
          <span className="eyebrow">{pick(lang, "À vous de parler", "Over to you")}</span>
          <h2>{title}</h2>
          <p>{pick(lang, "Dites-le avec vos mots, on vous répond.", "Say it in your own words, we will reply.")}</p>
        </div>
        <form className="form" onSubmit={onSubmit}>
          {ideas.length > 0 && (
            <div className="idea-chips" aria-label={pick(lang, "Exemples", "Examples")}>
              {ideas.map((i) => (
                <button type="button" key={i} onClick={() => setProblem(i)} className={problem === i ? "is-active" : undefined}>
                  {i}
                </button>
              ))}
            </div>
          )}
          <div className="form__grid">
            <div className="field field--full">
              <label htmlFor="p-problem">{pick(lang, "Votre problème *", "Your problem *")}</label>
              <textarea id="p-problem" required value={problem} onChange={(e) => setProblem(e.target.value)} placeholder={pick(lang, "Ex. : je n'arrive pas à trouver des clients…", "E.g. I can't find customers…")} />
            </div>
            <div className="field">
              <label htmlFor="p-name">{pick(lang, "Nom *", "Name *")}</label>
              <input id="p-name" name="name" required autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="p-phone">WhatsApp *</label>
              <input id="p-phone" name="phone" type="tel" required autoComplete="tel" placeholder="+237 …" />
            </div>
          </div>
          <SendButtons />
        </form>
      </div>
    </section>
  );
}
