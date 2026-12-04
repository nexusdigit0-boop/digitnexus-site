"use client";

import { useEffect, useState } from "react";

type Connection = { saveData?: boolean; effectiveType?: string };

/**
 * Vidéo muette en boucle derrière le titre. Elle n'est chargée qu'après le reste de la page,
 * et pas du tout en économie de données, sur connexion très lente ou si les animations sont réduites.
 */
export function HeroVideo({ src }: { src: string }) {
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const net = (navigator as Navigator & { connection?: Connection }).connection;
    if (!src || net?.saveData || /2g/.test(net?.effectiveType ?? "")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => setLoad(true);
    if (document.readyState === "complete") {
      const t = setTimeout(start, 0);
      return () => clearTimeout(t);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [src]);

  if (!load) return null;
  return (
    <video
      className={`hero__bg hero__video ${ready ? "is-ready" : ""}`}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setReady(true)}
    />
  );
}
