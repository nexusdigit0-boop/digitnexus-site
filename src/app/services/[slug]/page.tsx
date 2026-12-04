import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getService, services } from "@/lib/services";
import { serviceDetails } from "@/lib/serviceDetails";
import { images } from "@/lib/images";
import { site, whatsappLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { ServiceCard } from "@/components/ServiceCard";
import { Faq } from "@/components/Faq";
import { SocialHub } from "@/components/SocialHub";
import { FormationPrices } from "@/components/FormationPrices";
import { Poles } from "@/components/Poles";
import { ProblemForm } from "@/components/ProblemForm";
import { CtaBand, JsonLd, SectionHeading } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

// Une page HTML est générée pour chaque service au moment du build.
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  const img = images.services[service.slug];
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}/` },
    openGraph: {
      title: `${service.title} | ${site.name}`,
      description: service.seoDescription,
      url: `/services/${service.slug}/`,
      ...(img ? { images: [{ url: img.src, alt: img.alt }] } : {}),
    },
  };
}

const steps = [
  { title: "Écoute", text: "Vos objectifs, votre cible, votre budget." },
  { title: "Proposition", text: "Stratégie et maquettes à valider." },
  { title: "Réalisation", text: "Création avec points d'étape réguliers." },
  { title: "Livraison & suivi", text: "Formation, mise en ligne et suivi des résultats." },
];

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const detail = serviceDetails[service.slug];
  const img = images.services[service.slug];
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const isSocial = service.slug === "visibilite-360";
  const message = `Bonjour Digit Nexus, je suis intéressé(e) par votre service « ${service.title} ».`;

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.seoDescription,
      serviceType: service.title,
      provider: { "@id": `${site.url}/#organisation` },
      areaServed: { "@type": "Country", name: site.country },
      url: `${site.url}/services/${service.slug}/`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services/` },
        { "@type": "ListItem", position: 3, name: service.title, item: `${site.url}/services/${service.slug}/` },
      ],
    },
  ];

  return (
    <>
      {/* En-tête avec photo */}
      <section className="page-hero">
        <div className="hero__glow" aria-hidden="true" />
        <div className="container service-hero">
          <div className="page-hero__inner">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" data-reveal>
              <Link href="/">Accueil</Link> / <Link href="/services/">Services</Link> / <span>{service.title}</span>
            </nav>
            <span className="pill" data-reveal>
              <b>{service.number}</b> {service.title}
            </span>
            <h1 data-reveal>{detail?.headline ?? service.title}</h1>
            <p data-reveal>{service.intro}</p>
            <div className="service-hero__actions" data-reveal>
              <a className="btn btn--primary" href={whatsappLink(message)} target="_blank" rel="noopener">
                <WhatsAppIcon size={20} /> Demander un devis
              </a>
              <a className="btn btn--ghost-light" href="#probleme">
                Poser mon problème
              </a>
            </div>
          </div>
          {img && (
            <div className="service-hero__photo" data-reveal>
              <Image src={img.src} alt={img.alt} fill priority sizes="(max-width: 960px) 100vw, 520px" />
            </div>
          )}
        </div>
      </section>

      {service.poles && <Poles poles={service.poles} />}
      {isSocial && <SocialHub />}
      {service.slug === "formations-coaching" && <FormationPrices />}

      {/* Problèmes */}
      {detail && !isSocial && (
        <section className="section section--soft">
          <div className="container">
            <SectionHeading center eyebrow="Ça vous parle ?" title="Les problèmes que nous réglons" />
            <div className="pain-grid">
              {detail.problems.map((p, i) => (
                <div className="pain-card" key={p.title} data-reveal data-delay={(i % 4) + 1}>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Ce qui est inclus */}
      {detail && !isSocial && (
        <section className="section">
          <div className="container">
            <SectionHeading
              center
              eyebrow="Ce qui est inclus"
              title={`${service.title} : notre prestation`}
              text={`Pour qui ? ${service.forWho}`}
            />
            <div className="included-grid">
              {detail.included.map((f, i) => (
                <div className="included-card" key={f.title} data-reveal data-delay={(i % 3) + 1}>
                  <span className="included-card__num">0{i + 1}</span>
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Livrables + outils */}
      {!isSocial && <section className="section section--soft">
        <div className="container service-detail">
          <div>
            <h2 data-reveal>Ce que vous recevez</h2>
            <div className="feature-grid">
              {service.deliverables.map((d, i) => (
                <div className="feature" key={d} data-reveal data-delay={(i % 2) + 1} style={{ background: "#fff" }}>
                  <Icon name="check" size={20} /> {d}
                </div>
              ))}
            </div>
            {detail && (
              <>
                <h2 data-reveal>Outils et plateformes</h2>
                <ul className="tools" style={{ justifyContent: "flex-start" }} data-reveal>
                  {detail.tools.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <aside className="aside-card" data-reveal>
            <h3>Comment nous travaillons</h3>
            <ul>
              {steps.map((s, i) => (
                <li key={s.title}>
                  <Icon name="check" size={18} />
                  <span><strong style={{ color: "#fff" }}>0{i + 1}. {s.title}</strong> — {s.text}</span>
                </li>
              ))}
            </ul>
            <a className="btn btn--primary" href={whatsappLink(message)} target="_blank" rel="noopener">
              <WhatsAppIcon size={20} /> Démarrer ce projet
            </a>
          </aside>
        </div>
      </section>}

      {/* FAQ */}
      {detail && (
        <section className="section">
          <div className="container faq-wrap">
            <SectionHeading eyebrow="Questions fréquentes" title={`Tout savoir sur : ${service.title}`} />
            <Faq items={detail.faq} />
          </div>
        </section>
      )}

      {/* Autres services */}
      <section className="section section--soft">
        <div className="container">
          <div className="heading" data-reveal>
            <span className="eyebrow">Autres services</span>
            <h2>Allez plus loin avec Digit Nexus</h2>
          </div>
          <div className="related">
            {others.map((s, i) => (
              <ServiceCard key={s.slug} service={s} delay={i + 1} compact withImage />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
      <ProblemForm topic={service.title} ideas={detail?.problems.map((p) => p.title)} />
      <JsonLd data={ld} />
    </>
  );
}
