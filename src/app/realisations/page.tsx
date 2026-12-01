import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/ui";
import { images } from "@/lib/images";
import { Portfolio } from "./Portfolio";

export const metadata: Metadata = {
  title: "Réalisations : branding, campagnes réseaux sociaux et projets web",
  description:
    "Découvrez les réalisations de Digit Nexus : identité visuelle, campagnes pour les réseaux sociaux, animation de communauté et plateforme digitale.",
  alternates: { canonical: "/realisations/" },
};

export default function RealisationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Réalisations"
        title={<>Des créations qui <span className="text-grad">marquent les esprits</span></>}
        text="Une sélection de nos projets : identité visuelle, campagnes, animation de communauté et plateformes digitales."
        photo={images.realisationsHero}
      />
      <section className="section">
        <div className="container">
          <Portfolio />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
