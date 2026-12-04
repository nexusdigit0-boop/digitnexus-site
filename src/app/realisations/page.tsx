import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/ui";
import { images } from "@/lib/images";
import { Portfolio } from "./Portfolio";

export const metadata: Metadata = {
  title: "Réalisations : développement, design, campagnes, vidéos et IA",
  description:
    "Découvrez les réalisations de Digit Nexus : développement web et plateforme, design de logos et flyers, campagnes sur les réseaux sociaux, vidéos et développement avec l'IA.",
  alternates: { canonical: "/realisations/" },
};

export default function RealisationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Réalisations"
        title={<>Des créations qui <span className="text-grad">marquent les esprits</span></>}
        text="Développement, design, campagnes, vidéos et intelligence artificielle : choisissez une section pour découvrir nos travaux."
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
