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
import { TechStack } from "@/components/TechStack";
import { ContactSection } from "@/components/ContactSection";
import { CtaBand, SectionHeading } from "@/components/ui";

const marqueeItems = [
  "Stratégie digitale", "Réseaux sociaux", "Meta Ads", "Google Ads", "Sites vitrines", "E-commerce",
  "Mobile Money", "Landing pages", "Branding", "Création de contenu", "Monétisation", "Formations",
  "Intelligence artificielle", "Networking",
];

const why = [
  { icon: "bolt", title: "L'innovation au cœur", text: "Ingénieurs et passionnés de tech, nous maîtrisons l'IA, la data et l'UX pour vous donner une longueur d'avance." },
  { icon: "spark", title: "Flexibles et agiles", text: "Une structure jeune qui s'adapte rapidement à vos besoins et aux évolutions du marché." },
  { icon: "money", title: "Rapport qualité / prix", text: "Des solutions de niveau professionnel à des tarifs adaptés aux PME, start-ups et entrepreneurs." },
  { icon: "target", title: "Orientés résultats", text: "Objectifs chiffrés, suivi des indicateurs et ajustements : nous mesurons ce que nous faisons." },
  { icon: "shield", title: "Cadre clair et sécurisé", text: "Cahier des charges validé, contrat, étapes de validation : vous savez toujours où en est votre projet." },
  { icon: "users", title: "Formation et suivi", text: "Nous formons vos équipes à la prise en main et restons à vos côtés après la livraison." },
] as const;

const steps = [
  { title: "Écoute & briefing", text: "Nous comprenons vos objectifs, contraintes, budget et cible." },
  { title: "Stratégie & design", text: "Nous vous proposons une stratégie claire et des maquettes à valider." },
  { title: "Développement", text: "Création, rédaction, configuration, avec des points d'étape réguliers." },
  { title: "Livraison & suivi", text: "Transfert des outils, formation de vos équipes et suivi des résultats." },
];

const secteurs = [
  { key: "pme", title: "PME & entreprises", text: "Structurer et développer votre présence digitale pour gagner des clients." },
  { key: "commerce", title: "Commerces & marchés", text: "Attirer du monde, vendre sur WhatsApp et en ligne, encaisser par Mobile Money." },
  { key: "startups", title: "Start-ups", text: "Lancer un produit, une marque ou un MVP et convaincre vos premiers clients." },
  { key: "createurs", title: "Créateurs & influenceurs", text: "Transformer votre audience en revenus réguliers." },
  { key: "ecoles", title: "Écoles & formateurs", text: "Recruter des apprenants, communiquer et former en ligne." },
  { key: "porteurs", title: "Porteurs de projets", text: "Passer de l'idée à une activité qui tourne, accompagné pas à pas." },
];

const trust = [
  { icon: "check", title: "Des outils modernes et durables", text: "Des technologies populaires, maintenues sur le long terme : pas d'impasse technique." },
  { icon: "shield", title: "Sécurisé et sauvegardé", text: "HTTPS, accès protégés, sauvegardes et suivi font partie de chaque projet." },
  { icon: "code", title: "Le code vous appartient", text: "Fichiers sources et comptes vous sont remis une fois le projet payé." },
] as const;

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
              Entreprise du numérique, nous créons vos sites web, gérons vos réseaux sociaux et votre publicité, concevons
              votre image de marque et formons vos équipes : un seul partenaire pour faire grandir votre activité, au
              Cameroun et partout en Afrique.
            </p>
            <div className="hero__actions" data-reveal data-delay="3">
              <a className="btn btn--primary" href={whatsappLink()} target="_blank" rel="noopener">
                Consultation gratuite <Icon name="arrow" size={18} />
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
            <h2 data-reveal>Plus qu&apos;une présence, une performance au service de votre croissance.</h2>
            <p data-reveal>
              Digit Nexus est une équipe d&apos;ingénieurs et de passionnés du digital. Nous accompagnons
              entreprises, professionnels et créateurs de contenu pour transformer leurs idées en succès commerciaux.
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
            title="Tout ce dont votre business a besoin pour grandir en ligne"
            text="Stratégie, création, technologie et accompagnement, réunis chez un seul partenaire digital. Choisissez un service pour voir comment nous travaillons."
          />
          <div className="services-grid">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} delay={(i % 3) + 1} withImage />
            ))}
            <div className="service-card service-card--cta" data-reveal data-delay="2">
              <h3>Un besoin particulier ?</h3>
              <p>Décrivez-nous votre projet, nous construisons une offre adaptée à votre budget.</p>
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
            title="Nous accompagnons celles et ceux qui font avancer l'Afrique"
            text="Des commerçants aux start-ups, des créateurs aux écoles : chaque secteur a ses codes, nous les connaissons."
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
              Nous construisons une plateforme qui réunit formation en ligne, e-business et dropshipping pour aider
              chacun à développer ses compétences et ses revenus. Plus qu&apos;une idée : une communauté.
            </p>
            <span className="badge-soon" data-reveal>En développement — V1</span>
          </div>
          <div className="platform__pillars">
            {[
              { icon: "cap", title: "Apprendre", text: "Formations en ligne, vidéos, quiz et certificats." },
              { icon: "money", title: "Vendre", text: "Boutique, paiement Mobile Money et cartes." },
              { icon: "rocket", title: "Entreprendre", text: "Dropshipping : fournisseurs, revendeurs, catalogue partagé." },
              { icon: "users", title: "Se connecter", text: "Une communauté pour plus d'opportunités." },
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
            title="Un partenaire, toutes les compétences digitales"
            text="La plupart des entreprises jonglent entre plusieurs prestataires. Nous réunissons tout, pour que rien ne se perde entre les équipes."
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
          <SectionHeading center eyebrow="Notre méthode" title="Un processus rigoureux en 4 étapes" />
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
          <SectionHeading center eyebrow="Réalisations" title="Nos dernières créations" text="Identité visuelle, campagnes pour les réseaux sociaux et projets digitaux." />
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

      {/* ================= TECHNOLOGIES ================= */}
      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            center
            eyebrow="Nos outils"
            title="Les technologies derrière notre travail"
            text="Des outils modernes et éprouvés, choisis pour leur fiabilité, leur vitesse et leur durée de vie."
          />
          <TechStack />
          <div className="trust-grid">
            {trust.map((t, i) => (
              <div className="trust-item" key={t.title} data-reveal data-delay={i + 1}>
                <Icon name={t.icon} size={22} />
                <div>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="section">
        <div className="container faq-wrap">
          <SectionHeading eyebrow="Questions fréquentes" title="Vous vous posez sûrement ces questions" />
          <Faq items={homeFaq} />
        </div>
      </section>

      <CtaBand />
      <ContactSection />
    </>
  );
}
