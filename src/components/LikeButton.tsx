"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";

const key = (slug: string) => `dn-like-${slug}`;

/** Le « J'aime » est mémorisé sur l'appareil du visiteur. Aucun faux compteur. */
export function useLike(slug: string) {
  const [liked, setLiked] = useState(false);
  useEffect(() => {
    const read = () => {
      try {
        setLiked(localStorage.getItem(key(slug)) === "1");
      } catch {}
    };
    read();
    window.addEventListener("dn-like", read);
    return () => window.removeEventListener("dn-like", read);
  }, [slug]);
  function toggle() {
    const next = !liked;
    setLiked(next);
    try {
      localStorage.setItem(key(slug), next ? "1" : "0");
    } catch {}
    window.dispatchEvent(new Event("dn-like"));
  }
  return [liked, toggle] as const;
}

export function LikeButton({ slug }: { slug: string }) {
  const [liked, toggle] = useLike(slug);
  return (
    <button type="button" className={`like-btn ${liked ? "is-liked" : ""}`} aria-pressed={liked} onClick={toggle}>
      <Icon name="heart" size={22} /> {liked ? "Vous aimez" : "J'aime"}
    </button>
  );
}
