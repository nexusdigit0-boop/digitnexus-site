"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { formatDate, type Post } from "@/lib/blog";
import { images } from "@/lib/images";

/** Liste des articles avec recherche et filtre par catégorie. */
export function BlogList({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("Tous");
  const categories = ["Tous", ...Array.from(new Set(posts.map((p) => p.category)))];
  const q = query.trim().toLowerCase();
  const list = posts.filter(
    (p) => (cat === "Tous" || p.category === cat) && (!q || (p.title + " " + p.excerpt).toLowerCase().includes(q)),
  );

  return (
    <>
      <div className="field" style={{ maxWidth: 460, margin: "0 auto 22px" }}>
        <label htmlFor="search" className="sr-only">Rechercher un article</label>
        <input id="search" type="search" placeholder="Rechercher un article…" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <div className="filters" role="tablist" aria-label="Catégories">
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
            <Link href={`/blog/${p.slug}/`} className="post-card" key={p.slug}>
              {img && (
                <div className="post-card__media">
                  <Image src={img.src} alt={img.alt} width={800} height={450} sizes="(max-width: 640px) 100vw, 33vw" />
                </div>
              )}
              <div className="post-card__body">
                <div className="post-meta">
                  <b>{p.category}</b>
                  <span>{formatDate(p.date)}</span>
                  <span>{p.readingMinutes} min de lecture</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
              </div>
            </Link>
          );
        })}
      </div>
      {list.length === 0 && <p className="center" style={{ color: "var(--muted)" }}>Aucun article ne correspond pour l&apos;instant.</p>}
    </>
  );
}
