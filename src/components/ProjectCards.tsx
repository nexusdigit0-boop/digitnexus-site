"use client";

import Link from "next/link";
import Image from "next/image";
import { designProjects, localizeDesignProject, type DesignProject } from "@/lib/designProjects";
import { pick, withLang } from "@/lib/i18n";
import { useLang } from "./LangProvider";
import { Icon } from "./Icon";
import { Reactions } from "./Reactions";
import { site } from "@/lib/site";

function Card({ p: fr }: { p: DesignProject }) {
  const lang = useLang();
  const p = localizeDesignProject(fr, lang);
  const href = withLang(lang, `/projets/${p.slug}/`);
  const behind = p.slides.filter((s): s is Extract<typeof s, { image: string }> => "image" in s && s.image !== p.cover).slice(0, 2);
  return (
    <article className="pcard">
      <Link href={href} className="pcard__stack" aria-label={`${pick(lang, "Ouvrir le projet", "Open the project")} ${p.title}`}>
        {behind.map((s) => (
          <span className="pcard__sheet" key={s.image}><Image src={s.image} alt="" width={480} height={480} sizes="33vw" /></span>
        ))}
        <span className="pcard__sheet pcard__sheet--top"><Image src={p.cover} alt={p.title} width={800} height={800} sizes="(max-width: 760px) 100vw, 33vw" /></span>
      </Link>
      <div className="pcard__body">
        <span className="work-card__platform">{p.tag}</span>
        <h3><Link href={href}>{p.title}</Link></h3>
        <Link className="service-card__link" href={href}>
          {pick(lang, `Voir les ${p.slides.length} modèles`, `See the ${p.slides.length} designs`)} <Icon name="arrow" size={16} />
        </Link>
        <Reactions slug={p.slug} title={p.title} url={`${site.url}${href}`} />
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
