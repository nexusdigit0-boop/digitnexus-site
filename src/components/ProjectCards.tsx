"use client";

import Link from "next/link";
import Image from "next/image";
import { designProjects, type DesignProject } from "@/lib/designProjects";
import { Icon } from "./Icon";
import { Reactions } from "./Reactions";
import { site } from "@/lib/site";

function Card({ p }: { p: DesignProject }) {
  const behind = p.slides.filter((s): s is Extract<typeof s, { image: string }> => "image" in s && s.image !== p.cover).slice(0, 2);
  return (
    <article className="pcard">
      <Link href={`/projets/${p.slug}/`} className="pcard__stack" aria-label={`Ouvrir le projet ${p.title}`}>
        {behind.map((s) => (
          <span className="pcard__sheet" key={s.image}><Image src={s.image} alt="" width={480} height={480} sizes="33vw" /></span>
        ))}
        <span className="pcard__sheet pcard__sheet--top"><Image src={p.cover} alt={p.title} width={800} height={800} sizes="(max-width: 760px) 100vw, 33vw" /></span>
      </Link>
      <div className="pcard__body">
        <span className="work-card__platform">{p.tag}</span>
        <h3><Link href={`/projets/${p.slug}/`}>{p.title}</Link></h3>
        <Link className="service-card__link" href={`/projets/${p.slug}/`}>
          Voir les {p.slides.length} modèles <Icon name="arrow" size={16} />
        </Link>
        <Reactions slug={p.slug} title={p.title} url={`${site.url}/projets/${p.slug}/`} />
      </div>
    </article>
  );
}

export function ProjectCards({ exclude }: { exclude?: string }) {
  return (
    <div className="pcard-grid">
      {designProjects.filter((p) => p.slug !== exclude).map((p) => <Card key={p.slug} p={p} />)}
    </div>
  );
}
