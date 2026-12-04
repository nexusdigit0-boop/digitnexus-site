"use client";

import { useEffect, useState } from "react";
import { fetchComments, opinions, type Comment } from "@/lib/comments";

/** Appréciations et commentaires validés. Rien ne s'affiche tant qu'il n'y en a pas. */
export function Comments({ slug }: { slug: string }) {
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
      <h3>Ce qu'ils en disent</h3>
      <p className="comments__summary">
        {opinions.map((o) => [o, list.filter((c) => c.rating === o).length] as const).filter(([, n]) => n).map(([o, n]) => <span key={o}>{o} <b>{n}</b></span>)}
      </p>
      <ul>
        {list.map((c) => (
          <li key={c.id}>
            <header><strong>{c.name}</strong><small>{c.rating} · {new Date(c.created_at).toLocaleDateString("fr-FR")}</small></header>
            <p>{c.message}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
