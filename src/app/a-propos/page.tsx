import type { Metadata } from "next";
import Image from "next/image";
import { images } from "@/lib/images";
import { mission } from "@/lib/site";
import { services } from "@/lib/services";
import { Icon } from "@/components/Icon";
import { TechStack } from "@/components/TechStack";
import { ContactSection } from "@/components/ContactSection";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "À propos : un collectif d'ingénieurs et passionnés du digital",
  description:
    "Digit Nexus est un collectif d'étudiants ingénieurs et de passionnés du digital qui accompagne entreprises, professionnels et créateurs dans leur croissance en ligne au Cameroun et en Afrique.",
  alternates: { canonical: "/a-propos/" },
};

const values = [
  { icon: "bolt", title: "Innovation", text: "IA, data, UX : nous utilisons les outils de pointe au service de vos résultats." },
  { icon: "target", title: "Résultats", text: "Chaque action a un objectif mesurable et un suivi des indicateurs." },
  { icon: "shield", title: "Transparence", text: "Cahier des charges, contrat et étapes de validation clairs." },
  { icon: "users", title: "Communauté", text: "Ensemble, on va plus loin : apprendre, échanger, avancer." },
] as const;

// Notre parcours : complétez avec vos vraies dates et étapes.
const journey = [
  { step: "Les débuts", text: "Un collectif d'étudiants ingénieurs et de passionnés du digital se réunit autour d'une idée : rendre le digital rentable pour les entrepreneurs africains." },
  { step: "L'agence", text: "Lancement des services : stratégie digitale, réseaux sociaux, sites web, branding, monétisation et formations." },
  { step: "La communauté", text: "Réunions hebdomadaires, échanges et entraide entre entrepreneurs au sein de la communauté Digit Nexus." },
  { step: "La plateforme", text: "Développement de la plateforme DigitNexus : formation en ligne, boutique et dropshipping." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title={<>Votre <span className="text-grad">partenaire digital</span> en Afrique</>}
        text="Un collectif d'étudiants ingénieurs et de passionnés du digital, au service de la croissance des entreprises, des professionnels et des créateurs."
        photo={images.aproposHero}
      />

      <section className="section">
        <div className="container about">
          <div>
            <span className="eyebrow" data-reveal>Notre histoire</span>
            <h2 data-reveal>Transformer vos idées en succès commerciaux.</h2>
            <p data-reveal>
              Notre mission est de transformer vos idées en succès commerciaux grâce à la puissance des technologies
              numériques, du design et des stratégies de monétisation modernes.
            </p>
            <p data-reveal>
              Alliant rigueur académique, créativité et maîtrise des derniers outils technologiques, nous apportons une
              vision fraîche, dynamique et axée sur les résultats pour propulser votre activité en ligne.
            </p>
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
            <h2 data-reveal>D&apos;un collectif d&apos;étudiants à une plateforme</h2>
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
          <SectionHeading
            center
            eyebrow="Nos compétences"
            title={`${services.length} domaines d'expertise réunis`}
            text="Stratégie, création, technologie et accompagnement : une seule équipe pour tout votre digital."
          />
          <TechStack />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            center
            eyebrow="L'équipe"
            title="Les personnes derrière le travail"
            text="Stratèges, designers, développeurs et marketeurs travaillent comme une seule équipe. Les profils de l'équipe seront bientôt publiés ici."
          />
        </div>
      </section>

      <CtaBand />
      <ContactSection />
    </>
  );
}
