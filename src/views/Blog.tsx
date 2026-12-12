import { getPosts } from "@/lib/blog";
import { CtaBand, PageHero } from "@/components/ui";
import { images } from "@/lib/images";
import { type Lang, pick } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { BlogList } from "./BlogList";

export const blogMeta = (lang: Lang) =>
  pageMeta(lang, "/blog/", {
    title: pick(lang, "Blog : marketing digital et sites web", "Blog: digital marketing and websites"),
    description: pick(
      lang,
      "Conseils simples pour trouver des clients au Cameroun : site web, WhatsApp, réseaux sociaux, Mobile Money et formation au marketing digital.",
      "Simple advice to find customers in Cameroon: website, WhatsApp, social media, Mobile Money and digital marketing training.",
    ),
  });

export function BlogView({ lang }: { lang: Lang }) {
  return (
    <>
      <PageHero
        title={pick(lang, <>Conseils pour <span className="text-grad">grandir en ligne</span></>, <>Advice to <span className="text-grad">grow online</span></>)}
        text={pick(
          lang,
          "Des idées pratiques sur le marketing digital, les réseaux sociaux, les sites web, l'IA et l'entrepreneuriat.",
          "Practical ideas on digital marketing, social media, websites, AI and entrepreneurship.",
        )}
        photo={images.blogHero}
      />
      <section className="section">
        <div className="container">
          <BlogList posts={getPosts(lang)} />
        </div>
      </section>
      <CtaBand
        lang={lang}
        eyebrow={pick(lang, "Un sujet manque ?", "Missing a topic?")}
        title={pick(lang, "Posez-nous votre question", "Ask us your question")}
        text={pick(lang, "Elle peut devenir le prochain article.", "It could become the next article.")}
      />
    </>
  );
}
