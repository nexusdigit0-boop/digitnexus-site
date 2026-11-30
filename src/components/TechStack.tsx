"use client";

import { useState } from "react";
import { techStack } from "@/lib/site";

const categories = ["Tous", ...Array.from(new Set(techStack.map((t) => t.category)))];

/** Grille des outils et technologies, filtrable par catégorie. */
export function TechStack() {
  const [active, setActive] = useState("Tous");
  const list = active === "Tous" ? techStack : techStack.filter((t) => t.category === active);
  return (
    <>
      <div className="filters" role="tablist" aria-label="Filtrer les technologies">
        {categories.map((c) => (
          <button key={c} role="tab" aria-selected={active === c} className={active === c ? "is-active" : undefined} onClick={() => setActive(c)}>
            {c}
            <small>{c === "Tous" ? techStack.length : techStack.filter((t) => t.category === c).length}</small>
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
