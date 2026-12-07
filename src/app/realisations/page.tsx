import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/ui";
import { images } from "@/lib/images";
import { Portfolio } from "./Portfolio";

export const metadata: Metadata = {
  title: "Réalisations : sites web, logos, publicités",
  description:
    "Nos travaux : sites web, logos, affiches, pages sur les réseaux sociaux et projets de marque. Aimez, commentez ou demandez le même.",
  alternates: { canonical: "/realisations/" },
};

export default function RealisationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Réalisations"
        title={<>Des créations qui <span className="text-grad">marquent les esprits</span></>}
        text="Développement, design, réseaux sociaux, vidéos et intelligence artificielle : choisissez une section pour découvrir nos travaux."
        photo={images.realisationsHero}
      />
      <section className="section">
        <div className="container">
          <Portfolio />
        </div>
      </section>
      <CtaBand eyebrow="Votre tour" title="Un travail vous a parlé ?" text="Dites-nous lequel : nous partirons de là pour le vôtre." />
    </>
  );
}
