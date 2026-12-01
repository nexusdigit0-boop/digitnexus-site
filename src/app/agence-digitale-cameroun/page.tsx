import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { services } from "@/lib/services";
import { images } from "@/lib/images";
import { site, whatsappLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { Faq } from "@/components/Faq";
import { ContactSection } from "@/components/ContactSection";
import { CtaBand, JsonLd, PageHero, SectionHeading } from "@/components/ui";

/**
 * Page « pilier » pour le référencement : elle répond aux recherches du type
 * « agence digitale Cameroun », « entreprise du numérique », « entreprise informatique
 * qui crée des sites web », « agence de communication digitale à Douala / Yaoundé ».
 */
export const metadata: Metadata = {
  title: "Agence digitale et entreprise du numérique au Cameroun",
  description:
    "Vous cherchez une entreprise du numérique au Cameroun ? Digit Nexus crée des sites web, gère vos réseaux sociaux et votre publicité, conçoit votre identité visuelle et forme vos équipes. Devis gratuit.",
  alternates: { canonical: "/agence-digitale-cameroun/" },
  openGraph: {
    title: "Digit Nexus — Agence digitale et entreprise du numérique au Cameroun",
    url: "/agence-digitale-cameroun/",
  },
};

const faq = [
  {
    q: "Quelle entreprise contacter pour digitaliser mon activité au Cameroun ?",
    a: "Digit Nexus est une agence digitale camerounaise qui réunit stratégie, création de sites web, réseaux sociaux, publicité en ligne, branding et formation. Un seul interlocuteur s'occupe de toute votre présence numérique.",
  },
  {
    q: "Quelle est la différence entre une agence digitale et une entreprise informatique ?",
    a: "Une entreprise informatique s'occupe surtout du matériel, des réseaux et des logiciels. Une agence digitale aide à gagner des clients en ligne : site web, réseaux sociaux, publicité, contenu et référencement. Digit Nexus couvre la partie web et logiciel (sites, boutiques, applications web) et toute la partie marketing.",
  },
  {
    q: "Combien coûte la création d'un site web au Cameroun ?",
    a: "Le prix dépend du nombre de pages et des fonctionnalités : site vitrine, boutique avec paiement Mobile Money, espace client… Nous établissons un devis gratuit et détaillé après un premier échange.",
  },
  {
    q: "Pouvez-vous intégrer Orange Money et MTN Mobile Money sur mon site ?",
    a: "Oui. Nous intégrons des solutions de paiement par Mobile Money et par carte bancaire sur les boutiques en ligne et les pages de vente.",
  },
  {
    q: "Travaillez-vous avec des clients en dehors de Douala et Yaoundé ?",
    a: "Oui. Nous travaillons à distance avec des clients partout au Cameroun et en Afrique francophone : les échanges se font par WhatsApp, appel vidéo et e-mail.",
  },
  {
    q: "Mon site sera-t-il visible sur Google ?",
    a: "Chaque site est construit avec les bases du référencement : pages rapides, structure claire, données structurées, plan du site, déclaration dans Google Search Console. Le classement dépend ensuite de la concurrence et du contenu publié régulièrement.",
  },
];

const reasons = [
  { icon: "globe", title: "Nous connaissons le marché local", text: "Habitudes d'achat, WhatsApp, Mobile Money, réseaux sociaux les plus utilisés : nos solutions sont pensées pour vos clients." },
  { icon: "users", title: "Un seul interlocuteur", text: "Site web, réseaux sociaux, publicité, design et formation : plus besoin de coordonner plusieurs prestataires." },
  { icon: "money", title: "Des tarifs adaptés", text: "Des solutions professionnelles accessibles aux PME, start-ups, commerçants et entrepreneurs qui se lancent." },
  { icon: "bolt", title: "Des outils modernes", text: "Sites rapides et sécurisés, intelligence artificielle, automatisations : les technologies actuelles au service de votre activité." },
] as const;

export default function AgencePage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Agence digitale et entreprise du numérique au Cameroun",
    url: `${site.url}/agence-digitale-cameroun/`,
    inLanguage: "fr",
    about: { "@id": `${site.url}/#organisation` },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Agence digitale au Cameroun", item: `${site.url}/agence-digitale-cameroun/` },
      ],
    },
  };

  return (
    <>
      <PageHero
        eyebrow="Agence digitale · Cameroun"
        title={<>Agence digitale et <span className="text-grad">entreprise du numérique</span> au Cameroun</>}
        text="Création de sites web, réseaux sociaux, publicité en ligne, branding, formations : Digit Nexus aide les entreprises et les entrepreneurs camerounais à se développer grâce au numérique."
        photo={images.bandeauAction}
      />

      <section className="section">
        <div className="container about">
          <div>
            <span className="eyebrow" data-reveal>Qui sommes-nous</span>
            <h2 data-reveal>Une entreprise du numérique au service des entrepreneurs africains</h2>
            <p data-reveal>
              Vous cherchez une <strong>agence digitale</strong>, une <strong>agence web</strong> ou une{" "}
              <strong>entreprise informatique</strong> capable de créer votre site, de gérer votre communication et de vous
              trouver des clients en ligne ? Digit Nexus réunit ces compétences dans une seule équipe.
            </p>
            <p data-reveal>
              Nous concevons des <strong>sites vitrines</strong>, des <strong>boutiques en ligne avec paiement Mobile Money</strong>{" "}
              et des <strong>landing pages</strong>. Nous gérons vos <strong>pages Facebook, Instagram, TikTok et LinkedIn</strong>,
              lançons vos <strong>campagnes publicitaires</strong>, créons votre <strong>logo et votre identité visuelle</strong>{" "}
              et formons vos équipes au <strong>marketing digital</strong> et à l&apos;<strong>intelligence artificielle</strong>.
            </p>
            <p data-reveal>
              Nous travaillons avec des clients à {site.areaServed.slice(1, 3).join(", ")} et partout au {site.country}, ainsi
              qu&apos;en Afrique francophone, en présentiel ou à distance.
            </p>
            <div className="service-hero__actions" data-reveal>
              <a className="btn btn--primary" href={whatsappLink("Bonjour Digit Nexus, je cherche une agence digitale pour mon projet.")} target="_blank" rel="noopener">
                <WhatsAppIcon size={20} /> Demander un devis gratuit
              </a>
              <Link className="btn btn--outline" href="/services/">
                Voir nos services <Icon name="arrow" size={18} />
              </Link>
            </div>
          </div>
          <div className="photo-frame" data-reveal>
            <Image src={images.accueilApropos.src} alt={images.accueilApropos.alt} width={1600} height={1067} sizes="(max-width: 960px) 100vw, 560px" />
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            center
            eyebrow="Ce que nous faisons"
            title="Tous les services numériques d'une agence digitale complète"
          />
          <div className="included-grid">
            {services.map((s, i) => (
              <Link href={`/services/${s.slug}/`} className="included-card" key={s.slug} data-reveal data-delay={(i % 3) + 1}>
                <span className="included-card__num">{s.number}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.short}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            center
            eyebrow="Pourquoi nous choisir"
            title="Pourquoi choisir une agence digitale camerounaise ?"
          />
          <div className="values">
            {reasons.map((r, i) => (
              <div className="why-card" key={r.title} data-reveal data-delay={i + 1}>
                <div className="why-card__icon"><Icon name={r.icon} size={24} /></div>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container faq-wrap">
          <SectionHeading eyebrow="Questions fréquentes" title="Vos questions sur le numérique au Cameroun" />
          <Faq items={faq} />
        </div>
      </section>

      <CtaBand />
      <ContactSection />
      <JsonLd data={ld} />
    </>
  );
}
