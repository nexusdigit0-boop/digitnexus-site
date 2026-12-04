"use client";

import { useState, type FormEvent } from "react";
import { sendMessage, submitVia } from "@/lib/send";
import { SendButtons } from "./SendButtons";

/** Le client décrit son propre problème et l'envoie par WhatsApp ou Gmail. */
export function ProblemForm({ topic, ideas = [], title = "Quel est votre problème ?" }: { topic: string; ideas?: string[]; title?: string }) {
  const [problem, setProblem] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const text = [
      "Bonjour Digit Nexus, voici mon problème.",
      "",
      `Nom : ${get("name")}`,
      `Téléphone : ${get("phone")}`,
      `Sujet : ${topic}`,
      `Problème : ${problem.trim()}`,
    ].join("\n");
    sendMessage(submitVia(e), `Mon problème – ${topic} – ${get("name")}`, text);
  }

  return (
    <section className="section" id="probleme">
      <div className="container signup">
        <div className="heading heading--center">
          <span className="eyebrow">À vous de parler</span>
          <h2>{title}</h2>
          <p>Dites-le avec vos mots, on vous répond.</p>
        </div>
        <form className="form" onSubmit={onSubmit}>
          {ideas.length > 0 && (
            <div className="idea-chips" aria-label="Exemples">
              {ideas.map((i) => (
                <button type="button" key={i} onClick={() => setProblem(i)} className={problem === i ? "is-active" : undefined}>
                  {i}
                </button>
              ))}
            </div>
          )}
          <div className="form__grid">
            <div className="field field--full">
              <label htmlFor="p-problem">Votre problème *</label>
              <textarea id="p-problem" required value={problem} onChange={(e) => setProblem(e.target.value)} placeholder="Ex. : je n'arrive pas à trouver des clients…" />
            </div>
            <div className="field">
              <label htmlFor="p-name">Nom *</label>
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
