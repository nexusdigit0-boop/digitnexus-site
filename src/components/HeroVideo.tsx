"use client";

import { useEffect, useRef, useState } from "react";

type Connection = { saveData?: boolean; effectiveType?: string };
type Chapter = { at: number; title: string; text: string };

/**
 * Vidéo muette en boucle derrière le titre, avec le nom du service montré à chaque scène.
 * Elle n'est chargée qu'après le reste de la page, et pas du tout en économie de données,
 * sur connexion très lente ou si les animations sont réduites.
 */
export function HeroVideo({ src, mobileSrc, chapters }: { src: string; mobileSrc?: string; chapters: Chapter[] }) {
  const [file, setFile] = useState("");
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const net = (navigator as Navigator & { connection?: Connection }).connection;
    if (!src || net?.saveData || /2g/.test(net?.effectiveType ?? "")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Sur téléphone, une version trois fois plus légère.
    const start = () => setFile(mobileSrc && window.matchMedia("(max-width: 760px)").matches ? mobileSrc : src);
    if (document.readyState === "complete") {
      const t = setTimeout(start, 0);
      return () => clearTimeout(t);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [src, mobileSrc]);

  // La vidéo s'arrête quand elle n'est plus à l'écran : le reste de la page reste fluide.
  useEffect(() => {
    const el = video.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [file]);

  if (!file) return null;
  const chapter = chapters[current];
  return (
    <>
      <video
        ref={video}
        className={`hero__bg hero__video ${ready ? "is-ready" : ""}`}
        src={file}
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
