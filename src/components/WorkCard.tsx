import Image from "next/image";
import type { Project } from "@/lib/projects";

export function WorkCard({ project, delay = 0, reveal = true }: { project: Project; delay?: number; reveal?: boolean }) {
  return (
    <article className="work-card" data-reveal={reveal ? "" : undefined} data-delay={reveal ? delay : undefined}>
      <div className="work-card__media">
        {project.image ? (
          <Image src={project.image} alt={project.title} width={800} height={600} loading="lazy" />
        ) : (
          <div className="work-card__placeholder">
            <Image src="/images/logo-mark.png" alt="" width={200} height={200} />
          </div>
        )}
        <span className="work-card__tag">{project.category}</span>
        {project.status && <span className="work-card__status">{project.status}</span>}
      </div>
      <div className="work-card__body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </article>
  );
}
