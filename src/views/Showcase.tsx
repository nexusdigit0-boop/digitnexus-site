import { CtaBand, PageHero } from "@/components/ui";
import { images } from "@/lib/images";
import { type Lang, pick } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { Portfolio } from "./Portfolio";

export const showcaseMeta = (lang: Lang) =>
  pageMeta(lang, "/realisations/", {
    title: pick(lang, "Réalisations : sites web, logos, publicités", "Our work: websites, logos, adverts"),
    description: pick(
      lang,
      "Nos travaux : sites web, logos, affiches, pages sur les réseaux sociaux et projets de marque. Aimez, commentez ou demandez le même.",
      "Our work: websites, logos, posters, social media pages and brand projects. Like, comment or ask for the same.",
    ),
  });

export function ShowcaseView({ lang }: { lang: Lang }) {
  return (
    <>
      <PageHero
        title={pick(lang, <>Des créations qui <span className="text-grad">marquent les esprits</span></>, <>Creations that <span className="text-grad">leave a mark</span></>)}
        text={pick(
          lang,
          "Développement, design, réseaux sociaux, vidéos et intelligence artificielle : choisissez une section pour découvrir nos travaux.",
          "Development, design, social media, videos and artificial intelligence: pick a section to discover our work.",
        )}
        photo={images.realisationsHero}
      />
      <section className="section">
        <div className="container">
          <Portfolio />
        </div>
      </section>
      <CtaBand
        lang={lang}
        eyebrow={pick(lang, "Votre tour", "Your turn")}
        title={pick(lang, "Un travail vous a parlé ?", "Did one of our projects speak to you?")}
        text={pick(lang, "Dites-nous lequel : nous partirons de là pour le vôtre.", "Tell us which one: we will start from there for yours.")}
      />
    </>
  );
}
