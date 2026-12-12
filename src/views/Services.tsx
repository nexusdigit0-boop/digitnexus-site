import Link from "next/link";
import Image from "next/image";
import { getServices } from "@/lib/services";
import { images } from "@/lib/images";
import { type Lang, pick, withLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { Icon } from "@/components/Icon";
import { CtaBand, PageHero } from "@/components/ui";

export const servicesMeta = (lang: Lang) =>
  pageMeta(lang, "/services/", {
    title: pick(lang, "Services : site web, publicité, formation", "Services: websites, advertising, training"),
    description: pick(
      lang,
      "Site web, community management, publicité Facebook, logo, monétisation, formation et accompagnement au Cameroun. Choisissez selon votre objectif.",
      "Website, community management, Facebook ads, logo, monetisation, training and support in Cameroon. Choose according to your goal.",
    ),
  });

const goals: Record<string, { fr: string; en: string }> = {
  "visibilite-360": { fr: "Je veux être connu", en: "I want to be known" },
  "sites-web": { fr: "Je veux vendre en ligne", en: "I want to sell online" },
  monetisation: { fr: "Je veux gagner avec mon audience", en: "I want to earn from my audience" },
  "formations-coaching": { fr: "Je veux apprendre", en: "I want to learn" },
  "accompagnement-business": { fr: "Je veux lancer mon projet", en: "I want to launch my project" },
};

export function ServicesView({ lang }: { lang: Lang }) {
  const services = getServices(lang);
  return (
    <>
      <PageHero
        title={pick(lang, <>Par quoi <span className="text-grad">commencer</span> ?</>, <>Where to <span className="text-grad">start</span>?</>)}
        text={pick(lang, "Partez de ce que vous voulez obtenir.", "Start from what you want to achieve.")}
        photo={images.services["visibilite-360"]}
      />
      <section className="section">
        <div className="container goals">
          {services.map((s) => {
            const img = images.services[s.slug];
            return (
              <article className="goal" key={s.slug} data-reveal>
                {img && (
                  <div className="goal__media">
                    <Image src={img.src} alt={img.alt} width={800} height={500} sizes="(max-width: 860px) 100vw, 280px" />
                  </div>
                )}
                <div>
                  <span className="eyebrow">{goals[s.slug][lang]}</span>
                  <h2>{s.title}</h2>
                  <p>{pick(lang, "Pour : ", "For: ")}{s.forWho}</p>
                  <ul>
                    {s.deliverables.map((d) => (
                      <li key={d}><Icon name="check" size={16} /> {d}</li>
                    ))}
                  </ul>
                </div>
                <Link className="btn btn--outline" href={withLang(lang, `/services/${s.slug}/`)}>
                  {pick(lang, "Voir", "View")} <Icon name="arrow" size={16} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>
      <CtaBand
        lang={lang}
        eyebrow={pick(lang, "Vous hésitez ?", "Not sure?")}
        title={pick(lang, "Décrivez votre situation", "Describe your situation")}
        text={pick(
          lang,
          "Nous vous disons par quel service commencer, ou s'il n'en faut aucun pour l'instant.",
          "We will tell you which service to start with, or whether you need none for now.",
        )}
      />
    </>
  );
}
