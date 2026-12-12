import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { formatDate, getPost, posts, slugify } from "@/lib/blog";
import { images, imgAlt } from "@/lib/images";
import { site } from "@/lib/site";
import { type Lang, pick, withLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { Faq } from "@/components/Faq";
import { CtaBand, JsonLd } from "@/components/ui";

export const blogPostParams = () => posts.map((p) => ({ slug: p.slug }));

export function blogPostMeta(lang: Lang, slug: string): Metadata {
  const post = getPost(slug, lang);
  if (!post) return {};
  const img = images.blog[post.slug];
  const path = `/blog/${post.slug}/`;
  return pageMeta(lang, path, {
    title: post.seoTitle ?? post.title,
    description: post.excerpt,
    extra: {
      openGraph: {
        type: "article",
        locale: lang === "en" ? "en_US" : "fr_FR",
        title: post.title,
        description: post.excerpt,
        url: withLang(lang, path),
        publishedTime: post.date,
        ...(img ? { images: [{ url: img.src, alt: imgAlt(img, lang) }] } : {}),
      },
    },
  });
}

export function BlogPostView({ lang, slug }: { lang: Lang; slug: string }) {
  const post = getPost(slug, lang);
  if (!post) notFound();
  const img = images.blog[post.slug];
  const url = `${site.url}${withLang(lang, `/blog/${post.slug}/`)}`;
  const faqTitle = pick(lang, "Questions fréquentes", "Frequently asked questions");
  const share = encodeURIComponent(`${post.title} ${url}`);

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      dateModified: post.date,
      inLanguage: lang,
      mainEntityOfPage: url,
      ...(img ? { image: `${site.url}${img.src}` } : {}),
      author: { "@id": `${site.url}/#organisation` },
      publisher: { "@id": `${site.url}/#organisation` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: pick(lang, "Accueil", "Home"), item: `${site.url}${withLang(lang, "/")}` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}${withLang(lang, "/blog/")}` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];

  const Share = () => (
    <div className="share">
      {pick(lang, "Partager :", "Share:")}
      <a href={`https://wa.me/?text=${share}`} target="_blank" rel="noopener">WhatsApp</a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener">Facebook</a>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener">LinkedIn</a>
    </div>
  );

  return (
    <>
      <section className={`page-hero ${img ? "page-hero--photo" : ""}`}>
        {img && <Image className="section__bg" src={img.src} alt="" fill priority sizes="100vw" />}
        <div className="hero__glow" aria-hidden="true" />
        <div className="container page-hero__inner">
          <nav className="breadcrumb" aria-label={pick(lang, "Fil d'Ariane", "Breadcrumb")} data-reveal>
            <Link href={withLang(lang, "/")}>{pick(lang, "Accueil", "Home")}</Link> / <Link href={withLang(lang, "/blog/")}>Blog</Link> / <span>{post.category}</span>
          </nav>
          <span className="pill" data-reveal>
            <b>{post.category}</b> {formatDate(post.date, lang)} · {post.readingMinutes} {pick(lang, "min de lecture", "min read")}
          </span>
          <h1 data-reveal>{post.title}</h1>
          <p data-reveal>{post.excerpt}</p>
        </div>
      </section>

      <section className="section">
        <div className="container article">
          <nav className="toc" aria-label={pick(lang, "Sommaire", "Contents")}>
            <strong>{pick(lang, "Sommaire", "Contents")}</strong>
            <ol>
              {post.sections.map((s) => (
                <li key={s.title}>
                  <a href={`#${slugify(s.title)}`}>{s.title}</a>
                </li>
              ))}
              {post.faq && <li><a href="#faq">{faqTitle}</a></li>}
            </ol>
          </nav>
          <article>
            {img && (
              <div className="article__cover">
                <Image src={img.src} alt={imgAlt(img, lang)} fill priority sizes="(max-width: 960px) 100vw, 760px" />
              </div>
            )}
            <Share />
            <div className="prose">
              {post.sections.map((s) => (
                <section key={s.title}>
                  <h2 id={slugify(s.title)}>{s.title}</h2>
                  {s.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                  {s.list && (
                    <ul>
                      {s.list.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
              {post.faq && (
                <>
                  <h2 id="faq">{faqTitle}</h2>
                  <Faq items={post.faq} />
                </>
              )}
            </div>
            <Share />
          </article>
        </div>
      </section>

      <CtaBand
        lang={lang}
        eyebrow={pick(lang, "Aller plus loin", "Go further")}
        title={pick(lang, "Appliquer ces conseils à votre activité ?", "Apply this advice to your business?")}
        text={pick(lang, "Nous regardons votre situation avec vous.", "We look at your situation with you.")}
      />
      <JsonLd data={ld} />
    </>
  );
}
