"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { images } from "@/lib/images";
import { aiSteps, videoKinds, projects, sections, type Project, type SectionId } from "@/lib/projects";
import { whatsappLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { WorkCard } from "@/components/WorkCard";
import { Accounts } from "@/components/Accounts";
import { ProjectCards } from "@/components/ProjectCards";
import { accounts } from "@/lib/accounts";

const countOf = (id: SectionId) => projects.filter((p) => p.section === id).length;

/**
 * Réalisations par sections : un clic sur une section ouvre tous ses travaux.
 * L'adresse suit la section (/realisations/#videos), pour pouvoir la partager.
 */
export function Portfolio() {
  const [active, setActive] = useState<SectionId>("design");
  const [zoom, setZoom] = useState<number | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Images agrandissables de la section ouverte.
  const gallery: Project[] = projects.filter((p) => p.section === active && p.image && !p.video && !p.youtube);

  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1) as SectionId;
      if (sections.some((s) => s.id === id)) setActive(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (zoom !== null && !d.open) d.showModal();
    if (zoom === null && d.open) d.close();
  }, [zoom]);

  function open(id: SectionId) {
    setActive(id);
    setZoom(null);
    window.history.replaceState(null, "", `#${id}`);
    requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  const move = (step: number) => setZoom((z) => (z === null ? z : (z + step + gallery.length) % gallery.length));
  const current = zoom !== null ? gallery[zoom] : null;

  return (
    <>
      <div className="section-tabs" role="tablist" aria-label="Sections des réalisations">
        {sections.map((s) => {
          const n = countOf(s.id);
          const label =
            s.id === "ia" ? "Notre méthode"
            : s.id === "design" ? `${n} projets`
            : s.id === "reseaux" ? (accounts.length ? `${accounts.length} compte${accounts.length > 1 ? "s" : ""}` : "Bientôt")
            : n === 0 ? "Bientôt" : `${n} réalisation${n > 1 ? "s" : ""}`;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              id={`tab-${s.id}`}
              aria-controls={`panel-${s.id}`}
              aria-selected={active === s.id}
              className={`section-tab ${active === s.id ? "is-active" : ""}`}
              onClick={() => open(s.id)}
            >
              <span className="section-tab__icon"><Icon name={s.icon} size={24} /></span>
              <strong>{s.title}</strong>
              <small>{s.short}</small>
              <span className="section-tab__count">{label}</span>
            </button>
          );
        })}
      </div>

      {/* Tous les panneaux sont dans la page (lisibles par Google) ; seul le panneau choisi est affiché. */}
      <div ref={panelRef} className="section-anchor">
        {sections.map((s) => {
          const list = projects.filter((p) => p.section === s.id);
          return (
            <div key={s.id} role="tabpanel" id={`panel-${s.id}`} aria-labelledby={`tab-${s.id}`} hidden={active !== s.id} className="section-panel">
              <div className="section-panel__head">
                <h2>{s.title}</h2>
                <p>{s.intro}</p>
              </div>

              {s.id === "reseaux" && <Accounts />}

              {s.id === "ia" && (
                <ol className="ai-steps">
                  {aiSteps.map((step, i) => (
                    <li key={step.title} className="why-card ai-card">
                      <Image src={images.etapesIa[i].src} alt={images.etapesIa[i].alt} width={960} height={600} sizes="(max-width: 640px) 100vw, 33vw" />
                      <div>
                        <span className="ai-steps__num">0{i + 1}</span>
                        <h3>{step.title}</h3>
                        <p>{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              )}

              {s.id === "design" && <ProjectCards />}

              {s.id !== "design" && list.length > 0 && (
                <div className={`work-grid ${s.id === "videos" ? "work-grid--video" : ""}`}>
                  {list.map((p) => {
                    const index = gallery.findIndex((g) => g.title === p.title);
                    return (
                      <WorkCard key={p.title} project={p} reveal={false} onZoom={index >= 0 ? () => setZoom(index) : undefined} />
                    );
                  })}
                </div>
              )}

              {list.length === 0 && s.empty && (
                <div className="section-empty">
                  <span className="section-tab__icon"><Icon name={s.icon} size={28} /></span>
                  <p>{s.empty}</p>
                  <a className="btn btn--primary" href={whatsappLink(`Bonjour Digit Nexus, je souhaite voir vos réalisations : ${s.title}.`)} target="_blank" rel="noopener">
                    <WhatsAppIcon size={20} /> Nous écrire
                  </a>
                </div>
              )}

              {s.id === "videos" && (
                <div className="kinds">
                  <h3>Ce que nous pouvons filmer pour vous</h3>
                  <ul>
                    {videoKinds.map((k) => (
                      <li key={k.title}>
                        <img src={`/images/photos/${k.image}.webp`} alt={k.title} loading="lazy" width={480} height={300} />
                        <strong>{k.title}</strong>
                        <span>{k.text}</span>
                      </li>
                    ))}
                  </ul>
                  <a className="btn btn--primary" href={whatsappLink("Bonjour Digit Nexus, je veux une vidéo pour mon activité.")} target="_blank" rel="noopener">
                    <WhatsAppIcon size={20} /> Je veux une vidéo
                  </a>
                </div>
              )}

              {s.note && <p className="section-note">{s.note}</p>}
            </div>
          );
        })}
      </div>

      {/* Visionneuse plein écran */}
      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current?.title}
        onClose={() => setZoom(null)}
        onClick={(e) => e.target === e.currentTarget && setZoom(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        {current && (
          <figure>
            <button type="button" className="lightbox__close" onClick={() => setZoom(null)} aria-label="Fermer">
              <Icon name="close" size={22} />
            </button>
            <img src={current.image} alt={current.title} />
            <figcaption>
              {gallery.length > 1 && (
                <button type="button" onClick={() => move(-1)} aria-label="Visuel précédent" className="lightbox__prev">
                  <Icon name="arrow" size={20} />
                </button>
              )}
              <span>{current.title}</span>
              {gallery.length > 1 && (
                <button type="button" onClick={() => move(1)} aria-label="Visuel suivant">
                  <Icon name="arrow" size={20} />
                </button>
              )}
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
