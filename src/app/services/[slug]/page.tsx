import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, services } from "@/lib/services";
import { site, whatsappLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { ServiceCard } from "@/components/ServiceCard";
import { CtaBand, JsonLd } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

// Une page HTML est générée pour chaque service au moment du build.
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}/` },
    openGraph: { title: `${service.title} | ${site.name}`, description: service.seoDescription, url: `/services/${service.slug}/` },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);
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
      <section className="page-hero">
        <div className="hero__glow" aria-hidden="true" />
        <div className="container page-hero__inner">
          <nav className="breadcrumb" aria-label="Fil d'Ariane" data-reveal>
            <Link href="/">Accueil</Link> / <Link href="/services/">Services</Link> / <span>{service.title}</span>
          </nav>
          <span className="pill" data-reveal>
            <b>{service.number}</b> Service Digit Nexus
          </span>
          <h1 data-reveal>{service.title}</h1>
          <p data-reveal>{service.short}</p>
        </div>
      </section>

      <section className="section">
        <div className="container service-detail">
          <div>
            <h2 data-reveal>Ce que nous faisons pour vous</h2>
            <p data-reveal>{service.intro}</p>

            <h2 data-reveal>Nos prestations</h2>
            <div className="feature-grid">
              {service.points.map((p, i) => (
                <div className="feature" key={p} data-reveal data-delay={(i % 2) + 1}>
                  <Icon name="check" size={20} /> {p}
                </div>
              ))}
            </div>

            <h2 data-reveal>Pour qui ?</h2>
            <p data-reveal>{service.forWho}</p>
          </div>

          <aside className="aside-card" data-reveal>
            <h3>Ce que vous recevez</h3>
            <ul>
              {service.deliverables.map((d) => (
                <li key={d}>
                  <Icon name="check" size={18} /> {d}
                </li>
              ))}
            </ul>
            <a className="btn btn--primary" href={whatsappLink(message)} target="_blank" rel="noopener">
              <WhatsAppIcon size={20} /> Demander un devis
            </a>
            <Link className="btn btn--ghost-light" href="/contact/">
              Formulaire de contact
            </Link>
          </aside>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="heading" data-reveal>
            <span className="eyebrow">Autres services</span>
            <h2>Allez plus loin avec Digit Nexus</h2>
          </div>
          <div className="related">
            {others.map((s, i) => (
              <ServiceCard key={s.slug} service={s} delay={i + 1} compact />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={ld} />
    </>
  );
}
