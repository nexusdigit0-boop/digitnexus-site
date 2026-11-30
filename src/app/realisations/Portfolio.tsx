"use client";

import { useState } from "react";
import { projects } from "@/lib/projects";
import { WorkCard } from "@/components/WorkCard";

const categories = ["Tous", ...Array.from(new Set(projects.map((p) => p.category)))];

export function Portfolio() {
  const [active, setActive] = useState("Tous");
  const list = active === "Tous" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div className="filters" role="tablist" aria-label="Filtrer les réalisations">
        {categories.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={active === c}
            className={active === c ? "is-active" : undefined}
            onClick={() => setActive(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="work-grid">
        {list.map((p) => (
          <WorkCard key={p.title} project={p} reveal={false} />
        ))}
      </div>
    </>
  );
}
