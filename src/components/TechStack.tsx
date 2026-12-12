"use client";

import { useState } from "react";
import { techStackFor } from "@/lib/site";
import { pick } from "@/lib/i18n";
import { useLang } from "./LangProvider";

/** Grille des outils et technologies, filtrable par catégorie. */
export function TechStack() {
  const lang = useLang();
  const all = pick(lang, "Tous", "All");
  const techStack = techStackFor(lang);
  const categories = [all, ...Array.from(new Set(techStack.map((t) => t.category)))];
  const [active, setActive] = useState(all);
  const list = active === all ? techStack : techStack.filter((t) => t.category === active);
  return (
    <>
      <div className="filters" role="tablist" aria-label={pick(lang, "Filtrer les technologies", "Filter technologies")}>
        {categories.map((c) => (
          <button key={c} role="tab" aria-selected={active === c} className={active === c ? "is-active" : undefined} onClick={() => setActive(c)}>
            {c}
            <small>{c === all ? techStack.length : techStack.filter((t) => t.category === c).length}</small>
          </button>
        ))}
      </div>
      <ul className="stack-grid">
        {list.map((t) => (
          <li key={t.name} className="stack-item">
            <span className="stack-item__badge">{t.name.replace(/[^A-Za-z0-9]/g, "").slice(0, 2)}</span>
            <span>
              <strong>{t.name}</strong>
              <small>{t.category}</small>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
