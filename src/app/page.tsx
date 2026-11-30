import Link from "next/link";
import Image from "next/image";
import { services } from "@/lib/services";
import { projects } from "@/lib/projects";
import { whatsappLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { ServiceCard } from "@/components/ServiceCard";
import { WorkCard } from "@/components/WorkCard";
import { CtaBand, SectionHeading } from "@/components/ui";

const marqueeItems = [
  "Stratégie digitale",
  "Réseaux sociaux",
  "Meta Ads",
  "Google Ads",
  "Sites vitrines",
  "E-commerce",
  "Landing pages",
  "Branding",
  "Création de contenu",
  "Monétisation",
  "Formations",
  "Intelligence artificielle",
  "Networking",
];

const stats = [
  { value: 7, suffix: "", label: "Domaines d'expertise" },
  { value: 4, suffix: "", label: "Étapes de méthode claires" },
  { value: 100, suffix: "%", label: "Solutions sur mesure" },
  { value: 1, suffix: "", label: "Interlocuteur pour tout votre digital" },
];

const why = [
  { icon: "bolt", title: "L'innovation au cœur", text: "Étudiants ingénieurs et passionnés de tech, nous maîtrisons l'IA, la data et l'UX pour vous donner une longueur d'avance." },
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

const audience = [
  { icon: "users", title: "PME & entreprises", text: "Structurer et développer votre présence digitale." },
  { icon: "rocket", title: "Start-ups", text: "Lancer un produit, un MVP ou une marque." },
  { icon: "megaphone", title: "Créateurs & influenceurs", text: "Monétiser votre audience durablement." },
  { icon: "money", title: "Commerces", text: "Attirer des clients et vendre en ligne." },
  { icon: "cap", title: "Écoles & formateurs", text: "Recruter, former et communiquer." },
  { icon: "compass", title: "Porteurs de projets", text: "Passer de l'idée à une activité qui tourne." },
] as const;

const pillars = [
  { icon: "cap", title: "Apprendre", text: "Formations en ligne, vidéos, quiz et certificats." },
  { icon: "money", title: "Vendre", text: "Boutique, paiement Mobile Money et cartes." },
  { icon: "rocket", title: "Entreprendre", text: "Dropshipping : fournisseurs, revendeurs, catalogue partagé." },
  { icon: "users", title: "Se connecter", text: "Une communauté pour plus d'opportunités." },
] as const;

export default function HomePage() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="hero">
        <div className="hero__grid-bg" aria-hidden="true" />
        <div className="hero__glow" aria-hidden="true" />
        <div className="container hero__inner">
          <div>
            <span className="pill" data-reveal>
              <b>Digit Nexus</b> Stratégie · Création · Technologie · IA
            </span>
            <h1 data-reveal data-delay="1">
              Nous rendons votre projet <span className="text-grad">visible, attractif et rentable</span> grâce au
              digital.
            </h1>
            <p className="hero__lead" data-reveal data-delay="2">
              Stratégie digitale, réseaux sociaux, sites web, branding, monétisation et formations : un seul
              partenaire pour faire grandir votre activité en ligne.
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

          {/* Illustration animée (décorative) */}
          <div className="hero-visual" aria-hidden="true" data-reveal data-delay="2">
            <Image className="hero-visual__mark" src="/images/logo-mark.png" alt="" width={512} height={512} priority />
            <div className="hcard hcard--chart">
              <strong>Visibilité en ligne</strong>
              Portée de vos campagnes
              <div className="bars">
                <i style={{ height: "35%" }} /><i style={{ height: "50%" }} /><i style={{ height: "42%" }} />
                <i style={{ height: "65%" }} /><i style={{ height: "58%" }} /><i style={{ height: "80%" }} />
                <i style={{ height: "95%" }} />
              </div>
            </div>
            <div className="hcard hcard--msg">
              <div className="wa">
                <span><WhatsAppIcon size={18} /></span>
                <div>
                  <strong>Nouveau client</strong>
                  <span className="dot-live" />« Je veux un devis »
                </div>
              </div>
            </div>
            <div className="hcard hcard--site">
              <strong>votre-entreprise.com</strong>
              Site rapide et bien référencé
              <div className="browser">
                <i />
                <div><b /><b /><b /></div>
              </div>
            </div>
            <div className="hcard hcard--score">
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

        {/* Bandeau défilant */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span className="marquee__item" key={i}>
                {item}
              </span>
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
          <div className="about__visual" data-reveal>
            <div className="hero__glow" aria-hidden="true" />
            <Image src="/images/realisations/logo-rond.webp" alt="Logo Digit Nexus" width={600} height={550} />
            <div className="about__badge">
              <Icon name="spark" size={22} />
              <span>
                <strong>Entrepreneuriat digital</strong>
                <br />& connexion
              </span>
            </div>
          </div>
          <div>
            <span className="eyebrow" data-reveal>Qui sommes-nous</span>
            <h2 data-reveal>Plus qu&apos;une présence, une performance au service de votre croissance.</h2>
            <p data-reveal>
              Digit Nexus est un collectif d&apos;étudiants ingénieurs et de passionnés du digital. Nous accompagnons
              entreprises, professionnels et créateurs de contenu pour transformer leurs idées en succès commerciaux.
            </p>
            <p data-reveal>
              Nous allions rigueur académique, créativité et maîtrise des derniers outils technologiques pour
              apporter une vision fraîche, dynamique et axée sur les résultats.
            </p>
            <ul className="checklist" data-reveal>
              <li><Icon name="check" size={20} /> Stratégie, design, développement et marketing réunis</li>
              <li><Icon name="check" size={20} /> Méthode claire en 4 étapes, avec validation à chaque étape</li>
              <li><Icon name="check" size={20} /> Formation et suivi après la livraison</li>
            </ul>
            <Link className="btn btn--outline" href="/a-propos/" data-reveal>
              En savoir plus sur nous <Icon name="arrow" size={18} />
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
            text="Stratégie, création, technologie et accompagnement, réunis chez un seul partenaire digital."
          />
          <div className="services-grid">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} delay={(i % 3) + 1} />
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

      {/* ================= PLATEFORME ================= */}
      <section className="section section--dark" style={{ position: "relative", overflow: "hidden" }}>
        <div className="hero__glow" aria-hidden="true" style={{ left: -200, right: "auto", top: "auto", bottom: -300 }} />
        <div className="container platform" style={{ position: "relative" }}>
          <div>
            <span className="eyebrow eyebrow--light" data-reveal>Bientôt disponible</span>
            <h2 data-reveal style={{ fontSize: "clamp(28px, 4vw, 44px)", margin: "14px 0 18px" }}>
              La plateforme DigitNexus : <span className="text-grad">apprendre, vendre, entreprendre.</span>
            </h2>
            <p data-reveal style={{ color: "#b6c7da", fontSize: 17 }}>
              Nous construisons une plateforme qui réunit formation en ligne, e-business et dropshipping pour aider
              chacun à développer ses compétences et ses revenus. Plus qu&apos;une idée : une communauté.
            </p>
            <span className="badge-soon" data-reveal>En développement — V1</span>
          </div>
          <div className="platform__pillars">
            {pillars.map((p, i) => (
              <div className="pillar" key={p.title} data-reveal data-delay={i + 1}>
                <Icon name={p.icon} size={28} />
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
          <SectionHeading
            center
            eyebrow="Réalisations"
            title="Nos dernières créations"
            text="Identité visuelle, campagnes pour les réseaux sociaux et projets digitaux."
          />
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

      {/* ================= POUR QUI ================= */}
      <section className="section section--soft">
        <div className="container">
          <SectionHeading center eyebrow="Pour qui" title="Nous accompagnons tous ceux qui veulent avancer" />
          <div className="audience">
            {audience.map((a, i) => (
              <div className="audience__item" key={a.title} data-reveal data-delay={(i % 3) + 1}>
                <Icon name={a.icon} size={26} />
                <div>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
