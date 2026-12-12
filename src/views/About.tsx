import Image from "next/image";
import { images, imgAlt } from "@/lib/images";
import { missionFor } from "@/lib/site";
import { type Lang, pick } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { Icon } from "@/components/Icon";
import { TechStack } from "@/components/TechStack";
import { Faq } from "@/components/Faq";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";

export const aboutMeta = (lang: Lang) =>
  pageMeta(lang, "/a-propos/", {
    title: pick(lang, "Agence digitale au Cameroun : qui sommes-nous", "Digital agency in Cameroon: who we are"),
    description: pick(
      lang,
      "Agence digitale camerounaise menée par des ingénieurs : sites web, réseaux sociaux, publicité, logo et formation, à Douala, Yaoundé et à distance.",
      "Cameroonian digital agency led by engineers: websites, social media, advertising, logo and training, in Douala, Yaoundé and remotely.",
    ),
  });

const values = [
  { icon: "bolt", fr: ["Innovation", "IA et outils modernes."], en: ["Innovation", "AI and modern tools."] },
  { icon: "target", fr: ["Résultats", "Des objectifs clairs."], en: ["Results", "Clear goals."] },
  { icon: "shield", fr: ["Transparence", "Contrat et étapes claires."], en: ["Transparency", "A contract and clear steps."] },
  { icon: "users", fr: ["Communauté", "On avance ensemble."], en: ["Community", "We move forward together."] },
] as const;

const faq = {
  fr: [
    { q: "Quelle différence avec une entreprise informatique ?", a: "Une entreprise informatique s'occupe surtout du matériel et des réseaux. Une agence digitale vous aide à trouver des clients en ligne. Nous créons aussi les sites et applications web." },
    { q: "Pouvez-vous intégrer Orange Money et MTN Mobile Money ?", a: "Oui, sur les boutiques et les pages de vente, avec la carte bancaire si besoin." },
    { q: "Travaillez-vous hors de Douala et Yaoundé ?", a: "Oui, partout au Cameroun et en Afrique francophone, par WhatsApp, appel vidéo et e-mail." },
  ],
  en: [
    { q: "What is the difference from an IT company?", a: "An IT company mostly deals with hardware and networks. A digital agency helps you find customers online. We also build websites and web applications." },
    { q: "Can you integrate Orange Money and MTN Mobile Money?", a: "Yes, on shops and sales pages, with bank card too if needed." },
    { q: "Do you work outside Douala and Yaoundé?", a: "Yes, everywhere in Cameroon and French-speaking Africa, by WhatsApp, video call and email." },
  ],
};

// Notre parcours : complétez avec vos vraies dates et étapes.
const journey = {
  fr: [
    { step: "Les débuts", text: "Des ingénieurs passionnés se réunissent." },
    { step: "L'agence", text: "Lancement de nos services." },
    { step: "La communauté", text: "Réunions et entraide." },
    { step: "La plateforme", text: "Formation, boutique, dropshipping." },
  ],
  en: [
    { step: "The beginnings", text: "Passionate engineers come together." },
    { step: "The agency", text: "Launch of our services." },
    { step: "The community", text: "Meetings and mutual help." },
    { step: "The platform", text: "Training, shop, dropshipping." },
  ],
};

export function AboutView({ lang }: { lang: Lang }) {
  const t = <T,>(fr: T, en: T) => pick(lang, fr, en);
  const mission = missionFor(lang);
  return (
    <>
      <PageHero
        title={t(<>Votre <span className="text-grad">partenaire digital</span> en Afrique</>, <>Your <span className="text-grad">digital partner</span> in Africa</>)}
        text={t("Une agence digitale camerounaise menée par des ingénieurs.", "A Cameroonian digital agency led by engineers.")}
        photo={images.aproposHero}
      />

      <section className="section">
        <div className="container about">
          <div>
            <span className="eyebrow" data-reveal>{t("Notre histoire", "Our story")}</span>
            <h2 data-reveal>{t("Transformer vos idées en revenus.", "Turning your ideas into income.")}</h2>
            <p data-reveal>{t("Technologie, design et marketing réunis, avec les habitudes d'ici : WhatsApp et Mobile Money.", "Technology, design and marketing together, with local habits: WhatsApp and Mobile Money.")}</p>
            <div className="mv-grid" data-reveal>
              <div className="mv-card">
                <span className="mv-card__label"><Icon name="target" size={18} /> Mission</span>
                <p>{mission.mission}</p>
              </div>
              <div className="mv-card">
                <span className="mv-card__label"><Icon name="compass" size={18} /> Vision</span>
                <p>{mission.vision}</p>
              </div>
            </div>
          </div>
          <div className="photo-frame" data-reveal>
            <Image src={images.aproposMission.src} alt={imgAlt(images.aproposMission, lang)} width={1600} height={1068} sizes="(max-width: 960px) 100vw, 560px" />
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading center eyebrow={t("Nos valeurs", "Our values")} title={t("Ce qui nous guide au quotidien", "What guides us every day")} />
          <div className="values">
            {values.map((v, i) => (
              <div className="why-card" key={v.fr[0]} data-reveal data-delay={i + 1}>
                <div className="why-card__icon"><Icon name={v.icon} size={24} /></div>
                <h3>{v[lang][0]}</h3>
                <p>{v[lang][1]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about">
          <div className="photo-frame" data-reveal>
            <Image src={images.aproposVision.src} alt={imgAlt(images.aproposVision, lang)} width={1290} height={1600} sizes="(max-width: 960px) 100vw, 560px" />
          </div>
          <div>
            <span className="eyebrow" data-reveal>{t("Notre parcours", "Our journey")}</span>
            <h2 data-reveal>{t("D'une équipe d'ingénieurs à une plateforme", "From a team of engineers to a platform")}</h2>
            <ol className="timeline" data-reveal>
              {journey[lang].map((j) => (
                <li key={j.step}>
                  <b>{j.step}</b>
                  <p>{j.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading center eyebrow={t("Nos outils", "Our tools")} title={t("Avec quoi nous travaillons", "What we work with")} />
          <TechStack />
        </div>
      </section>

      <section className="section">
        <div className="container faq-wrap">
          <SectionHeading eyebrow={t("Au Cameroun", "In Cameroon")} title={t("Ce qu'on nous demande sur place", "What people ask us locally")} />
          <Faq items={faq[lang]} />
        </div>
      </section>

      <CtaBand
        lang={lang}
        eyebrow={t("Rejoindre", "Join us")}
        title={t("Envie de travailler avec nous ?", "Want to work with us?")}
        text={t("Comme client, partenaire ou membre de l'équipe.", "As a client, partner or team member.")}
      />
    </>
  );
}
