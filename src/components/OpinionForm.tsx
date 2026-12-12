"use client";

import { useId, useState, type FormEvent } from "react";
import { opinionLabel, opinions, postComment } from "@/lib/comments";
import { pick } from "@/lib/i18n";
import { useLang } from "./LangProvider";
import { sendMessage, submitVia } from "@/lib/send";
import { supabaseEnabled } from "@/lib/supabase";
import { SendButtons } from "./SendButtons";

const defaultNexts = {
  fr: ["Juste donner mon avis", "Je veux ce produit", "Parler du projet avec vous"],
  en: ["Just give my opinion", "I want this product", "Talk about the project with you"],
};

export function Choices({ legend, name, options, value, onChange, labels }: { legend: string; name: string; options: string[]; value: string; onChange: (v: string) => void; labels?: (o: string) => string }) {
  return (
    <fieldset className="choices">
      <legend>{legend}</legend>
      {options.map((o) => (
        <label key={o}>
          <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} required />
          <span>{labels ? labels(o) : o}</span>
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
export function OpinionForm({ slug, title, url, nexts: nextsProp }: Target & { nexts?: { fr: string[]; en: string[] } }) {
  const lang = useLang();
  const nexts = (nextsProp ?? defaultNexts)[lang];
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
      if (get("name").length < 2 || get("idea").length < 3) return setStatus(pick(lang, "Écrivez votre nom et votre commentaire.", "Please write your name and your comment."));
      setSending(true);
      const ok = await postComment(slug, get("name"), opinion, get("idea"));
      setSending(false);
      if (ok) (form.elements.namedItem("idea") as HTMLTextAreaElement).value = "";
      return setStatus(
        ok
          ? pick(lang, "Merci ! Votre commentaire s'affichera après vérification.", "Thank you! Your comment will appear after review.")
          : pick(lang, "Envoi impossible pour le moment. Écrivez-nous par WhatsApp.", "Unable to send right now. Please write to us on WhatsApp."),
      );
    }

    const op = opinionLabel(opinion, lang);
    const text = (
      lang === "en"
        ? [
            `Hello Digit Nexus, here is my opinion on: ${title}.`,
            "",
            `My opinion: ${op}`,
            get("idea") && `My comment: ${get("idea")}`,
            `I would like to: ${next}`,
            `Name: ${get("name")}`,
            get("phone") && `WhatsApp: ${get("phone")}`,
            url,
          ]
        : [
            `Bonjour Digit Nexus, voici mon avis sur : ${title}.`,
            "",
            `Mon avis : ${op}`,
            get("idea") && `Mon commentaire : ${get("idea")}`,
            `Je souhaite : ${next}`,
            `Nom : ${get("name")}`,
            get("phone") && `WhatsApp : ${get("phone")}`,
            url,
          ]
    ).filter((line, i) => i === 1 || line).join("\n");
    sendMessage(via, pick(lang, `Avis – ${title} – ${get("name")}`, `Opinion – ${title} – ${get("name")}`), text);
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <Choices legend={pick(lang, "Votre avis *", "Your opinion *")} name={`${id}opinion`} options={opinions} value={opinion} onChange={setOpinion} labels={(o) => opinionLabel(o, lang)} />
      <Choices legend={pick(lang, "Et ensuite ?", "What next?")} name={`${id}next`} options={nexts} value={next} onChange={setNext} />
      <div className="form__grid">
        <div className="field field--full">
          <label htmlFor={`${id}idea`}>{pick(lang, "Votre commentaire", "Your comment")}</label>
          <textarea id={`${id}idea`} name="idea" maxLength={500} placeholder={pick(lang, "Ex. : j'aime les couleurs, je changerais l'affiche…", "E.g. I like the colours, I would change the poster…")} />
        </div>
        <div className="field">
          <label htmlFor={`${id}name`}>{pick(lang, "Nom *", "Name *")}</label>
          <input id={`${id}name`} name="name" required maxLength={40} autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor={`${id}phone`}>WhatsApp{contact ? " *" : pick(lang, " (facultatif)", " (optional)")}</label>
          <input id={`${id}phone`} name="phone" type="tel" required={contact} autoComplete="tel" placeholder="+237 …" />
        </div>
      </div>
      {supabaseEnabled && !contact && (
        <div className="form__actions form__actions--public">
          <button type="submit" value="public" className="btn btn--outline" disabled={sending}>{pick(lang, "Publier mon commentaire sur le site", "Post my comment on the site")}</button>
        </div>
      )}
      <p className="form__status" role="status">{status}</p>
      <SendButtons />
    </form>
  );
}
