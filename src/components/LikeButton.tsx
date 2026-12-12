"use client";

import { useEffect, useRef, useState } from "react";
import { fetchCounts, sendLike } from "@/lib/likes";
import { Icon } from "./Icon";
import { useLang } from "./LangProvider";

const key = (slug: string) => `dn-like-${slug}`;

/**
 * « J'aime » : le choix du visiteur est mémorisé sur son appareil ; le total commun
 * vient de la base de données quand elle est configurée (sinon aucun chiffre n'est affiché).
 */
export function useLike(slug: string) {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState<number | null>(null);
  const busy = useRef(false);

  useEffect(() => {
    let alive = true;
    const read = () => {
      try {
        setLiked(localStorage.getItem(key(slug)) === "1");
      } catch {}
      fetchCounts().then((all) => alive && setCount(all[slug] ?? null));
    };
    read();
    window.addEventListener("dn-like", read);
    return () => {
      alive = false;
      window.removeEventListener("dn-like", read);
    };
  }, [slug]);

  async function toggle() {
    if (busy.current) return; // évite les doubles clics
    busy.current = true;
    const next = !liked;
    setLiked(next);
    try {
      localStorage.setItem(key(slug), next ? "1" : "0");
    } catch {}
    const total = await sendLike(slug, next ? 1 : -1);
    if (total !== null) setCount(total);
    window.dispatchEvent(new Event("dn-like"));
    busy.current = false;
  }

  return [liked, toggle, count] as const;
}

/** « 12 personnes aiment » — rien tant que personne n'a aimé. */
export const likesText = (n: number | null, lang: "fr" | "en" = "fr") =>
  n ? (lang === "en" ? `${n} ${n > 1 ? "people like this" : "person likes this"}` : `${n} ${n > 1 ? "personnes aiment" : "personne aime"}`) : "";

export function LikeButton({ slug }: { slug: string }) {
  const lang = useLang();
  const [liked, toggle, count] = useLike(slug);
  return (
    <>
      <button type="button" className={`like-btn ${liked ? "is-liked" : ""}`} aria-pressed={liked} onClick={toggle}>
        <Icon name="heart" size={22} /> {lang === "en" ? (liked ? "You like this" : "Like") : liked ? "Vous aimez" : "J'aime"}
      </button>
      <small className="like-count" aria-live="polite">{likesText(count, lang)}</small>
    </>
  );
}
