import type { Metadata } from "next";
import Image from "next/image";
import { images } from "@/lib/images";
import { mission } from "@/lib/site";
import { Icon } from "@/components/Icon";
import { TechStack } from "@/components/TechStack";
import { Faq } from "@/components/Faq";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Agence digitale au Cameroun : qui sommes-nous",
  description:
    "Digit Nexus est une équipe d'ingénieurs et de passionnés du digital qui accompagne entreprises, professionnels et créateurs dans leur croissance en ligne au Cameroun et en Afrique.",
  alternates: { canonical: "/a-propos/" },
};

const values = [
  { icon: "bolt", title: "Innovation", text: "IA et outils modernes." },
  { icon: "target", title: "Résultats", text: "Des objectifs clairs." },
  { icon: "shield", title: "Transparence", text: "Contrat et étapes claires." },
  { icon: "users", title: "Communauté", text: "On avance ensemble." },
] as const;

const faq = [
  { q: "Quelle différence avec une entreprise informatique ?", a: "Une entreprise informatique s'occupe surtout du matériel et des réseaux. Une agence digitale vous aide à trouver des clients en ligne. Nous créons aussi les sites et applications web." },
  { q: "Pouvez-vous intégrer Orange Money et MTN Mobile Money ?", a: "Oui, sur les boutiques et les pages de vente, avec la carte bancaire si besoin." },
  { q: "Travaillez-vous hors de Douala et Yaoundé ?", a: "Oui, partout au Cameroun et en Afrique francophone, par WhatsApp, appel vidéo et e-mail." },
];

// Notre parcours : complétez avec vos vraies dates et étapes.
const journey = [
  { step: "Les débuts", text: "Des ingénieurs passionnés se réunissent." },
  { step: "L'agence", text: "Lancement de nos services." },
  { step: "La communauté", text: "Réunions et entraide." },
  { step: "La plateforme", text: "Formation, boutique, dropshipping." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title={<>Votre <span className="text-grad">partenaire digital</span> en Afrique</>}
        text="Une agence digitale camerounaise menée par des ingénieurs."
        photo={images.aproposHero}
      />

      <section className="section">
        <div className="container about">
          <div>
            <span className="eyebrow" data-reveal>Notre histoire</span>
            <h2 data-reveal>Transformer vos idées en revenus.</h2>
            <p data-reveal>Technologie, design et marketing réunis, avec les habitudes d&apos;ici : WhatsApp et Mobile Money.</p>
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
            <Image src={images.aproposMission.src} alt={images.aproposMission.alt} width={1600} height={1068} sizes="(max-width: 960px) 100vw, 560px" />
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading center eyebrow="Nos valeurs" title="Ce qui nous guide au quotidien" />
          <div className="values">
            {values.map((v, i) => (
              <div className="why-card" key={v.title} data-reveal data-delay={i + 1}>
                <div className="why-card__icon"><Icon name={v.icon} size={24} /></div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about">
          <div className="photo-frame" data-reveal>
            <Image src={images.aproposVision.src} alt={images.aproposVision.alt} width={1290} height={1600} sizes="(max-width: 960px) 100vw, 560px" />
          </div>
          <div>
            <span className="eyebrow" data-reveal>Notre parcours</span>
            <h2 data-reveal>D&apos;une équipe d&apos;ingénieurs à une plateforme</h2>
            <ol className="timeline" data-reveal>
              {journey.map((j) => (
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
          <SectionHeading center eyebrow="Nos outils" title="Avec quoi nous travaillons" />
          <TechStack />
        </div>
      </section>

      <section className="section">
        <div className="container faq-wrap">
          <SectionHeading eyebrow="Au Cameroun" title="Ce qu'on nous demande sur place" />
          <Faq items={faq} />
        </div>
      </section>

      <CtaBand eyebrow="Rejoindre" title="Envie de travailler avec nous ?" text="Comme client, partenaire ou membre de l'équipe." />
    </>
  );
}
