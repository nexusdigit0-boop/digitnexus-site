import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { designProjects, getDesignProject } from "@/lib/designProjects";
import { site, whatsappLink } from "@/lib/site";
import { orderLink } from "@/lib/reactions";
import { Comments } from "@/components/Comments";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { LikeButton } from "@/components/LikeButton";
import { BackBar } from "@/components/BackBar";
import { ProjectCards } from "@/components/ProjectCards";
import { OpinionForm } from "@/components/OpinionForm";
import { Carousel } from "./Carousel";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return designProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getDesignProject((await params).slug);
  if (!p) return {};
  return {
    title: `${p.title} — projet design`,
    description: `${p.summary} ${p.tag} : voyez les visuels, commentez ou demandez le même à Digit Nexus au Cameroun.`,
    alternates: { canonical: `/projets/${p.slug}/` },
    openGraph: { title: `${p.title} | ${site.name}`, description: p.summary, url: `/projets/${p.slug}/`, images: [{ url: p.cover }] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const p = getDesignProject((await params).slug);
  if (!p) notFound();
  const url = `${site.url}/projets/${p.slug}/`;
  const next = designProjects[(designProjects.indexOf(p) + 1) % designProjects.length];

  return (
    <>
      <BackBar back="/realisations/#design" label="Retour aux projets" next={{ href: `/projets/${next.slug}/`, name: next.title }} />
      <section className="page-hero project-hero">
        <div className="hero__glow" aria-hidden="true" />
        <div className="container page-hero__inner">
          <span className="pill"><b>{p.concept ? "Projet concept" : "Projet"}</b> {p.tag}</span>
          <h1>{p.title}</h1>
          <p>{p.summary}</p>
        </div>
      </section>

      <section className="section">
        <div className="container project">
          <div className="project__main">
            <Carousel slides={p.slides} />
            {p.story && (
              <div className="project__story">
                <h2>L'idée derrière</h2>
                {p.story.map((t) => <p key={t}>{t}</p>)}
                {p.concept && <small>Marque imaginée par Digit Nexus pour montrer notre façon de travailler.</small>}
              </div>
            )}
          </div>
          <aside className="project__side">
            <ol className="project__brief">
              {p.brief.map((b, i) => (
                <li key={b.title}>
                  <span>0{i + 1}</span>
                  <div><strong>{b.title}</strong><p>{b.text}</p></div>
                </li>
              ))}
            </ol>
            <div className="project__react">
              <strong>Ce projet vous plaît ?</strong>
              <LikeButton slug={p.slug} />
              <a className="btn btn--primary" href={orderLink(p.title, url)} target="_blank" rel="noopener">
                <WhatsAppIcon size={20} /> Je veux ce produit
              </a>
              <a className="btn btn--outline" href="#avis">Commenter</a>
              <a className="btn btn--outline" href={whatsappLink(`Bonjour Digit Nexus, je veux parler du projet « ${p.title} ».\n${url}`)} target="_blank" rel="noopener">
                <WhatsAppIcon size={20} /> En parler avec vous
              </a>
              <a className="btn btn--outline" href={`https://wa.me/?text=${encodeURIComponent(`${p.title} — ${url}`)}`} target="_blank" rel="noopener">
                Partager <Icon name="arrow" size={16} />
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="section" id="avis">
        <div className="container signup">
          <div className="heading heading--center">
            <span className="eyebrow">Votre regard compte</span>
            <h2>Qu'en pensez-vous ?</h2>
            <p>Appréciez, commentez ou demandez ce produit.</p>
          </div>
          <Comments slug={p.slug} />
          <OpinionForm slug={p.slug} title={p.title} url={url} />
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="heading heading--center"><h2>Autres projets</h2></div>
          <ProjectCards exclude={p.slug} />
        </div>
      </section>
    </>
  );
}
