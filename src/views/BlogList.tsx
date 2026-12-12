"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { formatDate, type Post } from "@/lib/blog";
import { images, imgAlt } from "@/lib/images";
import { pick, withLang } from "@/lib/i18n";
import { useLang } from "@/components/LangProvider";

/** Liste des articles avec recherche et filtre par catégorie. */
export function BlogList({ posts }: { posts: Post[] }) {
  const lang = useLang();
  const all = pick(lang, "Tous", "All");
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState(all);
  const categories = [all, ...Array.from(new Set(posts.map((p) => p.category)))];
  const q = query.trim().toLowerCase();
  const list = posts.filter(
    (p) => (cat === all || p.category === cat) && (!q || (p.title + " " + p.excerpt).toLowerCase().includes(q)),
  );

  return (
    <>
      <div className="field" style={{ maxWidth: 460, margin: "0 auto 22px" }}>
        <label htmlFor="search" className="sr-only">{pick(lang, "Rechercher un article", "Search for an article")}</label>
        <input id="search" type="search" placeholder={pick(lang, "Rechercher un article…", "Search for an article…")} value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <div className="filters" role="tablist" aria-label={pick(lang, "Catégories", "Categories")}>
        {categories.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? "is-active" : undefined} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="blog-grid">
        {list.map((p) => {
          const img = images.blog[p.slug];
          return (
            <Link href={withLang(lang, `/blog/${p.slug}/`)} className="post-card" key={p.slug}>
              {img && (
                <div className="post-card__media">
                  <Image src={img.src} alt={imgAlt(img, lang)} width={800} height={450} sizes="(max-width: 640px) 100vw, 33vw" />
                </div>
              )}
              <div className="post-card__body">
                <div className="post-meta">
                  <b>{p.category}</b>
                  <span>{formatDate(p.date, lang)}</span>
                  <span>{p.readingMinutes} {pick(lang, "min de lecture", "min read")}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
              </div>
            </Link>
          );
        })}
      </div>
      {list.length === 0 && <p className="center" style={{ color: "var(--muted)" }}>{pick(lang, "Aucun article ne correspond pour l'instant.", "No article matches for now.")}</p>}
    </>
  );
}
