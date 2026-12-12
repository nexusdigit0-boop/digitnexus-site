"use client";

import { useId, useState, type FormEvent } from "react";
import { opinions, postComment } from "@/lib/comments";
import { sendMessage, submitVia } from "@/lib/send";
import { supabaseEnabled } from "@/lib/supabase";
import { SendButtons } from "./SendButtons";

const defaultNexts = ["Juste donner mon avis", "Je veux ce produit", "Parler du projet avec vous"];

export function Choices({ legend, name, options, value, onChange }: { legend: string; name: string; options: string[]; value: string; onChange: (v: string) => void }) {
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

type Target = { slug: string; title: string; url: string };

/**
 * Apprécier, suggérer, commander ou demander à en parler (WhatsApp ou Gmail).
 * Avec la base de données, le visiteur peut aussi publier un commentaire (validé avant affichage).
 */
export function OpinionForm({ slug, title, url, nexts = defaultNexts }: Target & { nexts?: string[] }) {
  const id = useId();
  const [opinion, setOpinion] = useState("");
  const [next, setNext] = useState(nexts[0]);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const contact = next !== nexts[0];

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const via = submitVia(e);

    if ((via as string) === "public") {
      if (get("name").length < 2 || get("idea").length < 3) return setStatus("Écrivez votre nom et votre commentaire.");
      setSending(true);
      const ok = await postComment(slug, get("name"), opinion, get("idea"));
      setSending(false);
      if (ok) (form.elements.namedItem("idea") as HTMLTextAreaElement).value = "";
      return setStatus(ok ? "Merci ! Votre commentaire s'affichera après vérification." : "Envoi impossible pour le moment. Écrivez-nous par WhatsApp.");
    }

    const text = [
      `Bonjour Digit Nexus, voici mon avis sur : ${title}.`,
      "",
      `Mon avis : ${opinion}`,
      get("idea") && `Mon commentaire : ${get("idea")}`,
      `Je souhaite : ${next}`,
      `Nom : ${get("name")}`,
      get("phone") && `WhatsApp : ${get("phone")}`,
      url,
    ].filter((line, i) => i === 1 || line).join("\n");
    sendMessage(via, `Avis – ${title} – ${get("name")}`, text);
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <Choices legend="Votre avis *" name={`${id}opinion`} options={opinions} value={opinion} onChange={setOpinion} />
      <Choices legend="Et ensuite ?" name={`${id}next`} options={nexts} value={next} onChange={setNext} />
      <div className="form__grid">
        <div className="field field--full">
          <label htmlFor={`${id}idea`}>Votre commentaire</label>
          <textarea id={`${id}idea`} name="idea" maxLength={500} placeholder="Ex. : j'aime les couleurs, je changerais l'affiche…" />
        </div>
        <div className="field">
          <label htmlFor={`${id}name`}>Nom *</label>
          <input id={`${id}name`} name="name" required maxLength={40} autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor={`${id}phone`}>WhatsApp{contact ? " *" : " (facultatif)"}</label>
          <input id={`${id}phone`} name="phone" type="tel" required={contact} autoComplete="tel" placeholder="+237 …" />
        </div>
      </div>
      {supabaseEnabled && !contact && (
        <div className="form__actions form__actions--public">
          <button type="submit" value="public" className="btn btn--outline" disabled={sending}>Publier mon commentaire sur le site</button>
        </div>
      )}
      <p className="form__status" role="status">{status}</p>
      <SendButtons />
    </form>
  );
}
