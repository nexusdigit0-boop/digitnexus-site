"use client";

import { useEffect, useState } from "react";

type Connection = { saveData?: boolean; effectiveType?: string };
type Chapter = { at: number; title: string; text: string };

/**
 * Vidéo muette en boucle derrière le titre, avec le nom du service montré à chaque scène.
 * Elle n'est chargée qu'après le reste de la page, et pas du tout en économie de données,
 * sur connexion très lente ou si les animations sont réduites.
 */
export function HeroVideo({ src, chapters }: { src: string; chapters: Chapter[] }) {
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const [current, setCurrent] = useState(0);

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
  const chapter = chapters[current];
  return (
    <>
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
        onTimeUpdate={(e) => {
          const t = e.currentTarget.currentTime;
          setCurrent(Math.max(0, chapters.findLastIndex((c) => t >= c.at)));
        }}
      />
      {ready && chapter && (
        <div className="hero__chapter" aria-hidden="true">
          <div key={chapter.title}>
            <strong>{chapter.title}</strong>
            <span>{chapter.text}</span>
          </div>
          <ol>
            {chapters.map((c, i) => (
              <li key={c.title} className={i === current ? "is-on" : undefined} />
            ))}
          </ol>
        </div>
      )}
    </>
  );
}
