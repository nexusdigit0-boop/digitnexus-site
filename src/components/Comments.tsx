"use client";

import { useEffect, useState } from "react";
import { fetchComments, opinionLabel, opinions, type Comment } from "@/lib/comments";
import { pick } from "@/lib/i18n";
import { useLang } from "./LangProvider";

/** Appréciations et commentaires validés. Rien ne s'affiche tant qu'il n'y en a pas. */
export function Comments({ slug }: { slug: string }) {
  const lang = useLang();
  const [list, setList] = useState<Comment[]>([]);

  useEffect(() => {
    let alive = true;
    fetchComments(slug).then((c) => alive && setList(c));
    return () => {
      alive = false;
    };
  }, [slug]);

  if (!list.length) return null;
  return (
    <div className="comments">
      <h3>{pick(lang, "Ce qu'ils en disent", "What people say")}</h3>
      <p className="comments__summary">
        {opinions.map((o) => [o, list.filter((c) => c.rating === o).length] as const).filter(([, n]) => n).map(([o, n]) => <span key={o}>{opinionLabel(o, lang)} <b>{n}</b></span>)}
      </p>
      <ul>
        {list.map((c) => (
          <li key={c.id}>
            <header><strong>{c.name}</strong><small>{opinionLabel(c.rating, lang)} · {new Date(c.created_at).toLocaleDateString(lang === "en" ? "en-GB" : "fr-FR")}</small></header>
            <p>{c.message}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
