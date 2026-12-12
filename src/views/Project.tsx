import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { designProjects, getDesignProject, localizeDesignProject } from "@/lib/designProjects";
import { type Lang, pick, withLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";
import { orderLink } from "@/lib/reactions";
import { Comments } from "@/components/Comments";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { LikeButton } from "@/components/LikeButton";
import { BackBar } from "@/components/BackBar";
import { ProjectCards } from "@/components/ProjectCards";
import { OpinionForm } from "@/components/OpinionForm";
import { Carousel } from "./Carousel";

export const projectParams = () => designProjects.map((p) => ({ slug: p.slug }));

export function projectMeta(lang: Lang, slug: string): Metadata {
  const found = getDesignProject(slug);
  if (!found) return {};
  const p = localizeDesignProject(found, lang);
  const path = `/projets/${p.slug}/`;
  return pageMeta(lang, path, {
    title: pick(lang, `${p.title} — projet design`, `${p.title} — design project`),
    description: pick(
      lang,
      `${p.summary} ${p.tag} : voyez les visuels, commentez ou demandez le même à Digit Nexus au Cameroun.`,
      `${p.summary} ${p.tag}: see the visuals, comment or ask Digit Nexus in Cameroon for the same.`,
    ),
    extra: { openGraph: { title: `${p.title} | ${site.name}`, description: p.summary, url: withLang(lang, path), images: [{ url: p.cover }] } },
  });
}

export function ProjectView({ lang, slug }: { lang: Lang; slug: string }) {
  const t = <T,>(fr: T, en: T) => pick(lang, fr, en);
  const base = getDesignProject(slug);
  if (!base) notFound();
  const p = localizeDesignProject(base, lang);
  const here = (x: { slug: string }) => withLang(lang, `/projets/${x.slug}/`);
  const url = `${site.url}${here(p)}`;
  const next = localizeDesignProject(designProjects[(designProjects.indexOf(base) + 1) % designProjects.length], lang);

  return (
    <>
      <BackBar lang={lang} back={`${withLang(lang, "/realisations/")}#design`} label={t("Retour aux projets", "Back to projects")} next={{ href: here(next), name: next.title }} />
      <section className="page-hero project-hero">
        <div className="hero__glow" aria-hidden="true" />
        <div className="container page-hero__inner">
          <span className="pill"><b>{p.concept ? t("Projet concept", "Concept project") : t("Projet", "Project")}</b> {p.tag}</span>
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
                <h2>{t("L'idée derrière", "The idea behind it")}</h2>
                {p.story.map((t) => <p key={t}>{t}</p>)}
                {p.concept && <small>{t("Marque imaginée par Digit Nexus pour montrer notre façon de travailler.", "Brand imagined by Digit Nexus to show how we work.")}</small>}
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
              <strong>{t("Ce projet vous plaît ?", "Do you like this project?")}</strong>
              <LikeButton slug={p.slug} />
              <a className="btn btn--primary" href={orderLink(p.title, url, lang)} target="_blank" rel="noopener">
                <WhatsAppIcon size={20} /> {t("Je veux ce produit", "I want this product")}
              </a>
              <a className="btn btn--outline" href="#avis">{t("Commenter", "Comment")}</a>
              <a className="btn btn--outline" href={whatsappLink(t(`Bonjour Digit Nexus, je veux parler du projet « ${p.title} ».\n${url}`, `Hello Digit Nexus, I would like to talk about the project "${p.title}".\n${url}`))} target="_blank" rel="noopener">
                <WhatsAppIcon size={20} /> {t("En parler avec vous", "Talk to you about it")}
              </a>
              <a className="btn btn--outline" href={`https://wa.me/?text=${encodeURIComponent(`${p.title} — ${url}`)}`} target="_blank" rel="noopener">
                {t("Partager", "Share")} <Icon name="arrow" size={16} />
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="section" id="avis">
        <div className="container signup">
          <div className="heading heading--center">
            <span className="eyebrow">{t("Votre regard compte", "Your view matters")}</span>
            <h2>{t("Qu'en pensez-vous ?", "What do you think?")}</h2>
            <p>{t("Appréciez, commentez ou demandez ce produit.", "Like, comment or ask for this product.")}</p>
          </div>
          <Comments slug={p.slug} />
          <OpinionForm slug={p.slug} title={p.title} url={url} />
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="heading heading--center"><h2>{t("Autres projets", "Other projects")}</h2></div>
          <ProjectCards exclude={p.slug} />
        </div>
      </section>
    </>
  );
}
