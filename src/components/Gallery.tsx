"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { useLang } from "./LangProvider";
import { pick } from "@/lib/i18n";

type Item = { label: string; image: string; thumb?: string };

/** Affiches et photos d'un compte : un clic les ouvre en grand, sans quitter la page. */
export function Gallery({ items, owner }: { items: Item[]; owner: string }) {
  const lang = useLang();
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = open === null ? null : items[open];

  useEffect(() => {
    if (open !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [open]);

  const move = (step: number) => setOpen((i) => (i === null ? i : (i + step + items.length) % items.length));

  return (
    <>
      <div className="gallery">
        {items.map((c, i) => (
          <button type="button" key={c.image} onClick={() => setOpen(i)} aria-label={`${pick(lang, "Agrandir", "Enlarge")} : ${c.label}`}>
            <img src={c.thumb ?? c.image} alt={`${owner} : ${c.label}`} loading="lazy" />
            <span>{c.label}</span>
            <em>{pick(lang, "Voir en grand", "View larger")}</em>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="viewer"
        aria-label={current?.label}
        onClose={() => setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        {current && (
          <>
            <div className="viewer__bar">
              <button type="button" className="viewer__close" onClick={() => dialog.current?.close()}>
                <Icon name="close" size={20} /> {pick(lang, "Fermer", "Close")}
              </button>
              {items.length > 1 && (
                <button type="button" onClick={() => move(1)}>
                  {pick(lang, "Suivante", "Next")} <Icon name="arrow" size={18} />
                </button>
              )}
            </div>
            <img src={current.image} alt={`${owner} : ${current.label}`} />
          </>
        )}
      </dialog>
    </>
  );
}
