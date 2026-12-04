import Link from "next/link";
import Image from "next/image";
import { services } from "@/lib/services";
import { projects } from "@/lib/projects";
import { images } from "@/lib/images";
import { clients, community, communityLink, homeFaq, mission, stats, whatsappLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { ServiceCard } from "@/components/ServiceCard";
import { WorkCard } from "@/components/WorkCard";
import { Faq } from "@/components/Faq";
import { ContactSection } from "@/components/ContactSection";
import { CtaBand, SectionHeading } from "@/components/ui";

const marqueeItems = [
  "Stratégie digitale", "Réseaux sociaux", "Meta Ads", "Google Ads", "Sites vitrines", "E-commerce",
  "Mobile Money", "Landing pages", "Branding", "Création de contenu", "Monétisation", "Formations",
  "Intelligence artificielle", "Networking",
];

const why = [
  { icon: "bolt", title: "Innovation", text: "IA et outils modernes." },
  { icon: "spark", title: "Rapide", text: "On s'adapte à votre besoin." },
  { icon: "money", title: "Prix accessible", text: "Pour PME et débutants." },
  { icon: "target", title: "Résultats", text: "Plus de clients, plus de ventes." },
  { icon: "shield", title: "Clair et sûr", text: "Contrat et étapes validées." },
  { icon: "users", title: "Suivi", text: "On vous forme et on reste là." },
] as const;

const steps = [
  { title: "On écoute", text: "Votre besoin et budget." },
  { title: "On propose", text: "Un plan et des maquettes." },
  { title: "On réalise", text: "Vous suivez l'avancement." },
  { title: "On livre", text: "Formation et suivi." },
];

const secteurs = [
  { key: "pme", title: "Entreprises", text: "Gagnez plus de clients." },
  { key: "commerce", title: "Commerçants", text: "Vendez sur WhatsApp, payé par MoMo." },
  { key: "startups", title: "Start-ups", text: "Lancez votre produit." },
  { key: "createurs", title: "Créateurs", text: "Gagnez avec votre audience." },
  { key: "ecoles", title: "Écoles", text: "Recrutez et formez en ligne." },
  { key: "porteurs", title: "Porteurs de projet", text: "De l'idée à l'activité." },
];



export default function HomePage() {
  const hero = images.accueilHero;
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="hero hero--photo">
        <Image className="hero__bg" src={images.accueilFond.src} alt="" fill priority sizes="100vw" />
        <div className="hero__grid-bg" aria-hidden="true" />
        <div className="hero__glow" aria-hidden="true" />
        <div className="container hero__inner">
          <div>
            <span className="pill" data-reveal>
              <b>Digit Nexus</b> Agence digitale au Cameroun
            </span>
            <h1 data-reveal data-delay="1">
              Nous rendons votre projet <span className="text-grad">visible, attractif et rentable</span> grâce au digital.
            </h1>
            <p className="hero__lead" data-reveal data-delay="2">
              Site web, réseaux sociaux, publicité, logo et formation : on s&apos;occupe de tout, au Cameroun et en Afrique.
            </p>
            <div className="hero__actions" data-reveal data-delay="3">
              <a className="btn btn--primary" href={whatsappLink()} target="_blank" rel="noopener">
                Devis gratuit <Icon name="arrow" size={18} />
              </a>
              <Link className="btn btn--ghost-light" href="/services/">
                Découvrir nos services
              </Link>
            </div>
            <div className="hero__trust" data-reveal data-delay="4">
              <div className="hero__trust-icons" aria-hidden="true">
                <span><Icon name="megaphone" size={18} /></span>
                <span><Icon name="code" size={18} /></span>
                <span><Icon name="pen" size={18} /></span>
                <span><Icon name="chart" size={18} /></span>
              </div>
              <p>
                <strong>Une idée. Une activité. Une entreprise.</strong>
                <br />
                Votre réussite est notre mission.
              </p>
            </div>
          </div>

          {/* Photo + cartes animées */}
          <div className="hero-visual" data-reveal data-delay="2">
            <div className="hero-photo">
              <Image src={hero.src} alt={hero.alt} fill priority sizes="(max-width: 960px) 100vw, 560px" />
            </div>
            <div className="hcard hcard--chart" aria-hidden="true">
              <strong>Visibilité en ligne</strong>
              Portée de vos campagnes
              <div className="bars">
                <i style={{ height: "35%" }} /><i style={{ height: "50%" }} /><i style={{ height: "42%" }} />
                <i style={{ height: "65%" }} /><i style={{ height: "58%" }} /><i style={{ height: "80%" }} />
                <i style={{ height: "95%" }} />
              </div>
            </div>
            <div className="hcard hcard--msg" aria-hidden="true">
              <div className="wa">
                <span><WhatsAppIcon size={18} /></span>
                <div>
                  <strong>Nouveau client</strong>
                  <span className="dot-live" />« Je veux un devis »
                </div>
              </div>
            </div>
            <div className="hcard hcard--score" aria-hidden="true">
              <div className="score-wrap">
                <div className="score-ring" />
                <span>A+</span>
              </div>
              <div>
                <strong>Performance</strong>
                SEO & vitesse
              </div>
            </div>
          </div>
        </div>

        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span className="marquee__item" key={i}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CHIFFRES ================= */}
      <section className="stats">
        <div className="container">
          <div className="stats__grid" data-reveal>
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <div className="stat__value">
                  <span data-count={s.value}>{s.value}</span>
                  {s.suffix && <sup>{s.suffix}</sup>}
                </div>
                <p className="stat__label">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= QUI SOMMES-NOUS ================= */}
      <section className="section">
        <div className="container about">
          <div className="about__media">
            <div className="photo-frame" data-reveal>
              <Image src={images.accueilApropos.src} alt={images.accueilApropos.alt} width={1600} height={1067} sizes="(max-width: 960px) 100vw, 560px" />
              <div className="about__badge">
                <Icon name="spark" size={22} />
                <span>
                  <strong>Entrepreneuriat digital</strong>
                  <br />& connexion
                </span>
              </div>
            </div>
            {/* Lien vers la communauté (à renseigner dans src/lib/site.ts → community.url) */}
            <a className="community-card" href={communityLink()} target="_blank" rel="noopener" data-reveal>
              <span className="community-card__icon"><Icon name="users" size={24} /></span>
              <span className="community-card__text">
                <strong>{community.title}</strong>
                <small>{community.text}</small>
              </span>
              <span className="community-card__btn">
                {community.button} <Icon name="arrow" size={16} />
              </span>
            </a>
          </div>
          <div>
            <span className="eyebrow" data-reveal>Qui sommes-nous</span>
            <h2 data-reveal>On fait grandir votre activité.</h2>
            <p data-reveal>
              Une équipe d&apos;ingénieurs et de passionnés du digital.
            </p>
            <div className="mv-grid" data-reveal>
              <div className="mv-card">
                <span className="mv-card__label"><Icon name="target" size={18} /> Mission</span>
                <p>{mission.mission}</p>
              </div>
              <div className="mv-card">
                <span className="mv-card__label"><Icon name="compass" size={18} /> Vision</span>
                <p>{mission.vision}</p>
              </div>
            </div>
            <Link className="btn btn--outline" href="/a-propos/" data-reveal>
              Notre histoire <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            eyebrow="Nos services"
            title="Ce qu'on fait pour vous"
          />
          <div className="services-grid">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} delay={(i % 3) + 1} withImage compact />
            ))}
            <div className="service-card service-card--cta" data-reveal data-delay="2">
              <h3>Un besoin particulier ?</h3>
              <p>Dites-le nous, on s&apos;adapte à votre budget.</p>
              <a className="btn btn--white" href={whatsappLink("Bonjour Digit Nexus, j'ai un besoin particulier :")} target="_blank" rel="noopener">
                Parlons-en <Icon name="arrow" size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTEURS ================= */}
      <section className="section">
        <div className="container">
          <SectionHeading
            center
            eyebrow="Pour qui"
            title="Pour qui ?"
          />
          <div className="sector-grid">
            {secteurs.map((s, i) => {
              const img = images.secteurs[s.key];
              return (
                <article className="sector-card" key={s.key} data-reveal data-delay={(i % 3) + 1}>
                  <Image src={img.src} alt={img.alt} width={800} height={600} sizes="(max-width: 640px) 100vw, 33vw" />
                  <div className="sector-card__body">
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= PLATEFORME ================= */}
      <section className="section section--dark section--photo">
        <Image className="section__bg" src={images.accueilPlateforme.src} alt="" fill sizes="100vw" />
        <div className="container platform" style={{ position: "relative" }}>
          <div>
            <span className="eyebrow eyebrow--light" data-reveal>Bientôt disponible</span>
            <h2 data-reveal style={{ fontSize: "clamp(28px, 4vw, 44px)", margin: "14px 0 18px" }}>
              La plateforme DigitNexus : <span className="text-grad">apprendre, vendre, entreprendre.</span>
            </h2>
            <p data-reveal style={{ color: "#c7d6e6", fontSize: 17 }}>
              Formations, boutique et dropshipping sur une seule plateforme.
            </p>
            <span className="badge-soon" data-reveal>En développement — V1</span>
          </div>
          <div className="platform__pillars">
            {[
              { icon: "cap", title: "Apprendre", text: "Vidéos et certificats." },
              { icon: "money", title: "Vendre", text: "Boutique et Mobile Money." },
              { icon: "rocket", title: "Entreprendre", text: "Dropshipping facile." },
              { icon: "users", title: "Se connecter", text: "Une communauté active." },
            ].map((p, i) => (
              <div className="pillar" key={p.title} data-reveal data-delay={i + 1}>
                <Icon name={p.icon as "cap"} size={28} />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= POURQUOI NOUS ================= */}
      <section className="section">
        <div className="container">
          <SectionHeading
            center
            eyebrow="Pourquoi Digit Nexus"
            title="Pourquoi nous ?"
          />
          <div className="why-grid">
            {why.map((w, i) => (
              <div className="why-card" key={w.title} data-reveal data-delay={(i % 3) + 1}>
                <div className="why-card__icon"><Icon name={w.icon} size={24} /></div>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= MÉTHODE ================= */}
      <section className="section section--soft">
        <div className="container">
          <SectionHeading center eyebrow="Notre méthode" title="4 étapes simples" />
          <ol className="steps">
            {steps.map((s, i) => (
              <li className="step" key={s.title} data-reveal data-delay={i + 1}>
                <div className="step__num">0{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= RÉALISATIONS ================= */}
      <section className="section">
        <div className="container">
          <SectionHeading center eyebrow="Réalisations" title="Nos dernières créations" />
          <div className="work-grid">
            {projects.slice(0, 6).map((p, i) => (
              <WorkCard key={p.title} project={p} delay={(i % 3) + 1} />
            ))}
          </div>
          <div className="center">
            <Link className="btn btn--outline" href="/realisations/">
              Voir toutes les réalisations <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= CLIENTS (s'affiche quand la liste n'est pas vide) ================= */}
      {clients.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <SectionHeading center eyebrow="Clients" title="Ils nous font confiance" />
            <div className="logos-marquee">
              <div className="marquee__track">
                {[...clients, ...clients].map((c, i) => (
                  <img key={i} src={c.logo} alt={c.name} className="client-logo" loading="lazy" />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================= FAQ ================= */}
      <section className="section">
        <div className="container faq-wrap">
          <SectionHeading eyebrow="Questions fréquentes" title="Vos questions" />
          <Faq items={homeFaq} />
        </div>
      </section>

      <CtaBand />
      <ContactSection />
    </>
  );
}
