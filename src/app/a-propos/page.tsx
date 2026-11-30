import type { Metadata } from "next";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "À propos : un collectif d'ingénieurs et passionnés du digital",
  description:
    "Digit Nexus est un collectif d'étudiants ingénieurs et de passionnés du digital qui accompagne entreprises, professionnels et créateurs dans leur croissance en ligne.",
  alternates: { canonical: "/a-propos/" },
};

const values = [
  { icon: "bolt", title: "Innovation", text: "IA, data, UX : nous utilisons les outils de pointe au service de vos résultats." },
  { icon: "target", title: "Résultats", text: "Chaque action a un objectif mesurable et un suivi des indicateurs." },
  { icon: "shield", title: "Transparence", text: "Cahier des charges, contrat et étapes de validation clairs." },
  { icon: "users", title: "Communauté", text: "Ensemble, on va plus loin : apprendre, échanger, avancer." },
] as const;

const pillars = [
  "Business & monétisation de comptes",
  "Stratégie digitale",
  "Conception et développement de sites web",
  "Branding, contenu et réseaux sociaux",
  "Formations, coaching et accompagnement",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title={<>Votre <span className="text-grad">partenaire digital</span></>}
        text="Un collectif d'étudiants ingénieurs et de passionnés du digital, au service de la croissance des entreprises, des professionnels et des créateurs."
      />

      <section className="section">
        <div className="container about">
          <div>
            <span className="eyebrow" data-reveal>Notre mission</span>
            <h2 data-reveal>Transformer vos idées en succès commerciaux.</h2>
            <p data-reveal>
              Notre mission est de transformer vos idées en succès commerciaux grâce à la puissance des
              technologies numériques, du design et des stratégies de monétisation modernes.
            </p>
            <p data-reveal>
              Alliant rigueur académique, créativité et maîtrise des derniers outils technologiques, nous apportons
              une vision fraîche, dynamique et axée sur les résultats pour propulser votre activité en ligne.
            </p>
            <ul className="checklist" data-reveal>
              {pillars.map((p) => (
                <li key={p}>
                  <Icon name="check" size={20} /> {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="about__visual" data-reveal>
            <div className="hero__glow" aria-hidden="true" />
            <Image src="/images/logo-mark.png" alt="Emblème Digit Nexus" width={512} height={512} style={{ borderRadius: 0 }} />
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
        <div className="container">
          <SectionHeading
            center
            eyebrow="Notre vision"
            title="Une plateforme pour apprendre, vendre et entreprendre"
            text="Au-delà de l'agence, nous construisons la plateforme DigitNexus : formation en ligne, boutique et dropshipping, puis des outils pour les entreprises, les opportunités et les freelances."
          />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
