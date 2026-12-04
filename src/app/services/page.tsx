import type { Metadata } from "next";
import { services } from "@/lib/services";
import { images } from "@/lib/images";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Nos services : stratégie digitale, réseaux sociaux, sites web, branding",
  description:
    "Découvrez les services de Digit Nexus : stratégie digitale, gestion des réseaux sociaux et publicité, création de sites web et e-commerce, branding, monétisation, formations et accompagnement.",
  alternates: { canonical: "/services/" },
};

const goals: Record<string, string> = {
  "visibilite-360": "Je veux être connu",
  "sites-web": "Je veux vendre en ligne",
  "monetisation": "Je veux gagner avec mon audience",
  "formations-coaching": "Je veux apprendre",
  "accompagnement-business": "Je veux lancer mon projet",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos services"
        title={<>Par quoi <span className="text-grad">commencer</span> ?</>}
        text="Partez de ce que vous voulez obtenir."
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
                  <span className="eyebrow">{goals[s.slug]}</span>
                  <h2>{s.title}</h2>
                  <p>Pour : {s.forWho}</p>
                  <ul>
                    {s.deliverables.map((d) => (
                      <li key={d}><Icon name="check" size={16} /> {d}</li>
                    ))}
                  </ul>
                </div>
                <Link className="btn btn--outline" href={`/services/${s.slug}/`}>
                  Voir <Icon name="arrow" size={16} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>
      <CtaBand eyebrow="Vous hésitez ?" title="Décrivez votre situation" text="Nous vous disons par quel service commencer, ou s'il n'en faut aucun pour l'instant." />
    </>
  );
}
