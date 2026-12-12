import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getService, services } from "@/lib/services";
import { getServiceDetail } from "@/lib/serviceDetails";
import { images, imgAlt } from "@/lib/images";
import { site, siteText, whatsappLink } from "@/lib/site";
import { type Lang, pick, withLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { Faq } from "@/components/Faq";
import { ProblemForm } from "@/components/ProblemForm";
import { ServiceBody } from "@/components/ServiceBlocks";
import { JsonLd, SectionHeading } from "@/components/ui";

// Une page HTML est générée pour chaque service au moment du build.
export const serviceParams = () => services.map((s) => ({ slug: s.slug }));

export function serviceMeta(lang: Lang, slug: string): Metadata {
  const service = getService(slug, lang);
  if (!service) return {};
  const img = images.services[service.slug];
  const path = `/services/${service.slug}/`;
  return pageMeta(lang, path, {
    title: service.seoTitle,
    description: service.seoDescription,
    extra: {
      openGraph: {
        locale: lang === "en" ? "en_US" : "fr_FR",
        title: `${service.title} | ${site.name}`,
        description: service.seoDescription,
        url: withLang(lang, path),
        ...(img ? { images: [{ url: img.src, alt: imgAlt(img, lang) }] } : {}),
      },
    },
  });
}

export function ServiceView({ lang, slug }: { lang: Lang; slug: string }) {
  const service = getService(slug, lang);
  if (!service) notFound();
  const detail = getServiceDetail(service.slug, lang);
  const img = images.services[service.slug];
  const message = pick(
    lang,
    `Bonjour Digit Nexus, je suis intéressé(e) par votre service « ${service.title} ».`,
    `Hello Digit Nexus, I am interested in your "${service.title}" service.`,
  );

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.seoDescription,
      serviceType: service.title,
      provider: { "@id": `${site.url}/#organisation` },
      areaServed: { "@type": "Country", name: siteText.country[lang] },
      url: `${site.url}${withLang(lang, `/services/${service.slug}/`)}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: pick(lang, "Accueil", "Home"), item: `${site.url}${withLang(lang, "/")}` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}${withLang(lang, "/services/")}` },
        { "@type": "ListItem", position: 3, name: service.title, item: `${site.url}${withLang(lang, `/services/${service.slug}/`)}` },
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
            <nav className="breadcrumb" aria-label={pick(lang, "Fil d'Ariane", "Breadcrumb")} data-reveal>
              <Link href={withLang(lang, "/")}>{pick(lang, "Accueil", "Home")}</Link> / <Link href={withLang(lang, "/services/")}>Services</Link> / <span>{service.title}</span>
            </nav>
            <h1 data-reveal>{detail.headline}</h1>
            <p data-reveal>{detail.purpose}</p>
            <div className="service-hero__actions" data-reveal>
              <a className="btn btn--primary" href={whatsappLink(message)} target="_blank" rel="noopener">
                <WhatsAppIcon size={20} /> {pick(lang, "Demander un devis", "Request a quote")}
              </a>
              <a className="btn btn--ghost-light" href="#probleme">
                {pick(lang, "Poser mon problème", "Describe my problem")}
              </a>
            </div>
          </div>
          {img && (
            <div className="service-hero__photo" data-reveal>
              <Image src={img.src} alt={imgAlt(img, lang)} fill priority sizes="(max-width: 960px) 100vw, 520px" />
            </div>
          )}
        </div>
      </section>

      <ServiceBody service={service} lang={lang} />

      <section className="section">
        <div className="container faq-wrap">
          <div>
            <SectionHeading eyebrow={pick(lang, "Questions", "Questions")} title={detail.faqTitle} />
            <ul className="next-links" data-reveal>
              {detail.next.map((n) => {
                const other = getService(n.slug, lang)!;
                return (
                  <li key={n.slug}>
                    <Link href={withLang(lang, `/services/${n.slug}/`)}>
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
