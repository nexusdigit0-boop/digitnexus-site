"use client";

import { useState, type FormEvent } from "react";
import { sendMessage, submitVia } from "@/lib/send";
import { SendButtons } from "./SendButtons";

const opinions = ["J'adore", "C'est bien", "À améliorer"];
const nexts = ["Juste donner mon avis", "Recevoir le projet", "Parler du projet avec vous"];

function Choices({ legend, name, options, value, onChange }: { legend: string; name: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset className="choices">
      <legend>{legend}</legend>
      {options.map((o) => (
        <label key={o}>
          <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} required />
          <span>{o}</span>
        </label>
      ))}
    </fieldset>
  );
}

/** Le visiteur apprécie un projet, suggère, ou demande à en parler. Envoi par WhatsApp ou Gmail. */
export function OpinionForm({ title, url }: { title: string; url: string }) {
  const [opinion, setOpinion] = useState("");
  const [next, setNext] = useState(nexts[0]);
  const contact = next !== nexts[0];

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const text = [
      `Bonjour Digit Nexus, voici mon avis sur le projet « ${title} ».`,
      "",
      `Mon avis : ${opinion}`,
      get("idea") && `Ma suggestion : ${get("idea")}`,
      `Je souhaite : ${next}`,
      `Nom : ${get("name")}`,
      get("phone") && `WhatsApp : ${get("phone")}`,
      url,
    ].filter((l, i) => i === 1 || l).join("\n");
    sendMessage(submitVia(e), `Avis – ${title} – ${get("name")}`, text);
  }

  return (
    <section className="section" id="avis">
      <div className="container signup">
        <div className="heading heading--center">
          <span className="eyebrow">Votre regard compte</span>
          <h2>Qu'en pensez-vous ?</h2>
          <p>Votre message nous arrive directement, il n'est pas affiché sur le site.</p>
        </div>
        <form className="form" onSubmit={onSubmit}>
          <Choices legend="Votre avis *" name="opinion" options={opinions} value={opinion} onChange={setOpinion} />
          <Choices legend="Et ensuite ?" name="next" options={nexts} value={next} onChange={setNext} />
          <div className="form__grid">
            <div className="field field--full">
              <label htmlFor="o-idea">Votre suggestion</label>
              <textarea id="o-idea" name="idea" placeholder="Ex. : j'aime les couleurs, je changerais l'affiche…" />
            </div>
            <div className="field">
              <label htmlFor="o-name">Nom *</label>
              <input id="o-name" name="name" required autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="o-phone">WhatsApp{contact ? " *" : " (facultatif)"}</label>
              <input id="o-phone" name="phone" type="tel" required={contact} autoComplete="tel" placeholder="+237 …" />
            </div>
          </div>
          <SendButtons />
        </form>
      </div>
    </section>
  );
}
