"use client";

import { useRef, useState } from "react";
import type { Slide } from "@/lib/designProjects";
import { Icon } from "@/components/Icon";
import { SlideView } from "@/components/Slide";
import { useLang } from "@/components/LangProvider";
import { pick } from "@/lib/i18n";

export function Carousel({ slides }: { slides: Slide[] }) {
  const lang = useLang();
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const go = (i: number) => setIndex((i + slides.length) % slides.length);

  return (
    <div
      className="carousel"
      tabIndex={0}
      aria-roledescription={pick(lang, "carrousel", "carousel")}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
    >
      <div
        className="carousel__stage"
        onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (startX.current === null) return;
          const dx = e.changedTouches[0].clientX - startX.current;
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
          startX.current = null;
        }}
      >
        <div className="carousel__track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {slides.map((s, i) => (
            <figure key={s.label} aria-hidden={i !== index}>
              <SlideView slide={s} lang={lang} />
            </figure>
          ))}
        </div>
        <button type="button" className="carousel__nav carousel__nav--prev" onClick={() => go(index - 1)} aria-label={pick(lang, "Modèle précédent", "Previous design")}>
          <Icon name="arrow" size={20} />
        </button>
        <button type="button" className="carousel__nav carousel__nav--next" onClick={() => go(index + 1)} aria-label={pick(lang, "Modèle suivant", "Next design")}>
          <Icon name="arrow" size={20} />
        </button>
      </div>
      <p className="carousel__caption" aria-live="polite">
        <strong>{slides[index].label}</strong> · {index + 1}/{slides.length}
      </p>
      <div className="carousel__thumbs">
        {slides.map((s, i) => (
          <button type="button" key={s.label} className={i === index ? "is-active" : undefined} onClick={() => go(i)} aria-label={s.label}>
            <SlideView slide={s} thumb lang={lang} />
          </button>
        ))}
      </div>
    </div>
  );
}
