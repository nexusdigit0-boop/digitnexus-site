import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { formatDate, getPost, posts, slugify } from "@/lib/blog";
import { images } from "@/lib/images";
import { site } from "@/lib/site";
import { Faq } from "@/components/Faq";
import { CtaBand, JsonLd } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const img = images.blog[post.slug];
  return {
    title: post.seoTitle ?? post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}/`,
      publishedTime: post.date,
      ...(img ? { images: [{ url: img.src, alt: img.alt }] } : {}),
    },
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const img = images.blog[post.slug];
  const url = `${site.url}/blog/${post.slug}/`;
  const share = encodeURIComponent(`${post.title} ${url}`);

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      dateModified: post.date,
      inLanguage: "fr",
      mainEntityOfPage: url,
      ...(img ? { image: `${site.url}${img.src}` } : {}),
      author: { "@id": `${site.url}/#organisation` },
      publisher: { "@id": `${site.url}/#organisation` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog/` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];

  const Share = () => (
    <div className="share">
      Partager :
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
          <nav className="breadcrumb" aria-label="Fil d'Ariane" data-reveal>
            <Link href="/">Accueil</Link> / <Link href="/blog/">Blog</Link> / <span>{post.category}</span>
          </nav>
          <span className="pill" data-reveal>
            <b>{post.category}</b> {formatDate(post.date)} · {post.readingMinutes} min de lecture
          </span>
          <h1 data-reveal>{post.title}</h1>
          <p data-reveal>{post.excerpt}</p>
        </div>
      </section>

      <section className="section">
        <div className="container article">
          <nav className="toc" aria-label="Sommaire">
            <strong>Sommaire</strong>
            <ol>
              {post.sections.map((s) => (
                <li key={s.title}>
                  <a href={`#${slugify(s.title)}`}>{s.title}</a>
                </li>
              ))}
              {post.faq && <li><a href="#faq">Questions fréquentes</a></li>}
            </ol>
          </nav>
          <article>
            {img && (
              <div className="article__cover">
                <Image src={img.src} alt={img.alt} fill priority sizes="(max-width: 960px) 100vw, 760px" />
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
                  <h2 id="faq">Questions fréquentes</h2>
                  <Faq items={post.faq} />
                </>
              )}
            </div>
            <Share />
          </article>
        </div>
      </section>

      <CtaBand eyebrow="Aller plus loin" title="Appliquer ces conseils à votre activité ?" text="Nous regardons votre situation avec vous." />
      <JsonLd data={ld} />
    </>
  );
}
