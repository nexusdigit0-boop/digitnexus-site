import type { Metadata } from "next";
import { services } from "@/lib/services";
import { images } from "@/lib/images";
import { ServiceCard } from "@/components/ServiceCard";
import { ContactSection } from "@/components/ContactSection";
import { CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Nos services : stratégie digitale, réseaux sociaux, sites web, branding",
  description:
    "Découvrez les services de Digit Nexus : stratégie digitale, gestion des réseaux sociaux et publicité, création de sites web et e-commerce, branding, monétisation, formations et accompagnement.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos services"
        title={<>Tout votre digital, <span className="text-grad">un seul partenaire</span></>}
        text="Sept domaines d'expertise pour rendre votre projet visible, attractif et rentable. Choisissez un service pour voir comment nous travaillons."
        photo={images.services["strategie-digitale"]}
      />
      <section className="section">
        <div className="container services-grid">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} delay={(i % 3) + 1} withImage />
          ))}
        </div>
      </section>
      <CtaBand />
      <ContactSection />
    </>
  );
}
