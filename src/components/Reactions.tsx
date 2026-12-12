"use client";

import { useEffect, useRef, useState } from "react";
import { orderLink } from "@/lib/reactions";
import { pick } from "@/lib/i18n";
import { useLang } from "./LangProvider";
import { Comments } from "./Comments";
import { Icon, WhatsAppIcon } from "./Icon";
import { useLike } from "./LikeButton";
import { OpinionForm } from "./OpinionForm";

/** Sous chaque travail : J'aime, Commenter, Je le veux. La fenêtre n'est créée qu'à l'ouverture. */
export function Reactions({ slug, title, url }: { slug: string; title: string; url: string }) {
  const lang = useLang();
  const [liked, toggle, count] = useLike(slug);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal();
  }, [open]);

  return (
    <div className="reactions">
      <button type="button" className={`like-btn like-btn--small ${liked ? "is-liked" : ""}`} aria-pressed={liked} onClick={toggle}>
        <Icon name="heart" size={18} /> {lang === "en" ? (liked ? "Liked" : "Like") : liked ? "Aimé" : "J'aime"}
        {count ? <b className="like-badge">{count}</b> : null}
      </button>
      <button type="button" className="like-btn like-btn--small" onClick={() => setOpen(true)}>{pick(lang, "Commenter", "Comment")}</button>
      <a className="like-btn like-btn--small reactions__want" href={orderLink(title, url, lang)} target="_blank" rel="noopener">
        <WhatsAppIcon size={17} /> {pick(lang, "Je le veux", "I want this")}
      </a>
      {open && (
        <dialog ref={dialog} className="opinion-dialog" aria-label={`${pick(lang, "Votre avis", "Your opinion")} : ${title}`} onClose={() => setOpen(false)} onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}>
          <div className="opinion-dialog__box">
            <header>
              <h2>{title}</h2>
              <button type="button" onClick={() => dialog.current?.close()} aria-label={pick(lang, "Fermer", "Close")}><Icon name="close" size={20} /></button>
            </header>
            <Comments slug={slug} />
            <OpinionForm slug={slug} title={title} url={url} />
          </div>
        </dialog>
      )}
    </div>
  );
}
