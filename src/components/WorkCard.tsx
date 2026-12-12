"use client";

import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { projectTarget } from "@/lib/reactions";
import { pick, withLang } from "@/lib/i18n";
import { localizeProject } from "@/lib/projects";
import { useLang } from "./LangProvider";
import { Icon } from "./Icon";
import { Reactions } from "./Reactions";

export function WorkCard({
  project: frProject,
  delay = 0,
  reveal = true,
  onZoom,
}: {
  project: Project;
  delay?: number;
  reveal?: boolean;
  /** Si fourni, un clic sur l'image l'ouvre en grand. */
  onZoom?: () => void;
}) {
  const lang = useLang();
  const project = localizeProject(frProject, lang);
  const picture = project.image ? (
    <Image src={project.image} alt={project.title} width={800} height={600} loading="lazy" />
  ) : (
    <div className="work-card__placeholder">
      <Image src="/images/logo-mark.webp" alt="" width={200} height={200} />
    </div>
  );

  return (
    <article className="work-card" data-reveal={reveal ? "" : undefined} data-delay={reveal ? delay : undefined}>
      <div className="work-card__media">
        {project.video ? (
          <video src={project.video} poster={project.image} controls preload="metadata" playsInline />
        ) : project.youtube ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${project.youtube}`}
            title={project.title}
            loading="lazy"
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : onZoom && project.image ? (
          <button type="button" className="work-card__zoom" onClick={onZoom} aria-label={`${pick(lang, "Agrandir", "Enlarge")} : ${project.title}`}>
            {picture}
          </button>
        ) : (
          picture
        )}
        {!project.video && !project.youtube && <span className="work-card__tag">{project.category}</span>}
        {project.status && <span className="work-card__status">{project.status}</span>}
      </div>
      <div className="work-card__body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {project.platform && <span className="work-card__platform">{project.platform}</span>}
        {project.link && (
          <Link className="service-card__link" href={withLang(lang, project.link)} style={{ marginTop: 14 }}>
            {pick(lang, "Voir", "See")} <Icon name="arrow" size={16} />
          </Link>
        )}
        <Reactions {...projectTarget(frProject)} title={project.title} />
      </div>
    </article>
  );
}
