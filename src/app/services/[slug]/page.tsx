import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getService, services } from "@/lib/services";
import { serviceDetails } from "@/lib/serviceDetails";
import { images } from "@/lib/images";
import { site, whatsappLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { Faq } from "@/components/Faq";
import { ProblemForm } from "@/components/ProblemForm";
import { ServiceBody } from "@/components/ServiceBlocks";
import { JsonLd, SectionHeading } from "@/components/ui";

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

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const detail = serviceDetails[service.slug];
  const img = images.services[service.slug];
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
            <h1 data-reveal>{detail.headline}</h1>
            <p data-reveal>{detail.purpose}</p>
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

      <ServiceBody service={service} />

      <section className="section">
        <div className="container faq-wrap">
          <div>
            <SectionHeading eyebrow="Questions" title={detail.faqTitle} />
            <ul className="next-links" data-reveal>
              {detail.next.map((n) => {
                const other = getService(n.slug)!;
                return (
                  <li key={n.slug}>
                    <Link href={`/services/${n.slug}/`}>
                      <Icon name={other.icon} size={20} />
                      <span><strong>{other.title}</strong> {n.why}</span>
                      <Icon name="arrow" size={16} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <Faq items={detail.faq} />
        </div>
      </section>

      <ProblemForm topic={service.title} title={detail.formTitle} ideas={detail.ideas} />
      <JsonLd data={ld} />
    </>
  );
}
