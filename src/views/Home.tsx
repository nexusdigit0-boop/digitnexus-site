import Link from "next/link";
import Image from "next/image";
import { getServices } from "@/lib/services";
import { accounts } from "@/lib/accounts";
import { heroVideoFor, images, imgAlt } from "@/lib/images";
import { type Lang, pick, withLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { HeroVideo } from "@/components/HeroVideo";
import { clients, communityFor, communityLinkFor, homeFaqFor, siteText, statsFor, whatsappLinkFor } from "@/lib/site";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { ServiceCard } from "@/components/ServiceCard";
import { Faq } from "@/components/Faq";
import { ContactSection } from "@/components/ContactSection";
import { SectionHeading } from "@/components/ui";

const marqueeItems = {
  fr: [
    "Stratégie digitale", "Réseaux sociaux", "Meta Ads", "Google Ads", "Sites vitrines", "E-commerce",
    "Mobile Money", "Landing pages", "Branding", "Création de contenu", "Monétisation", "Formations",
    "Intelligence artificielle", "Networking",
  ],
  en: [
    "Digital strategy", "Social media", "Meta Ads", "Google Ads", "Showcase sites", "E-commerce",
    "Mobile Money", "Landing pages", "Branding", "Content creation", "Monetisation", "Training",
    "Artificial intelligence", "Networking",
  ],
};

const steps = {
  fr: [
    { title: "On écoute", text: "Votre besoin et budget." },
    { title: "On propose", text: "Un plan et des maquettes." },
    { title: "On réalise", text: "Vous suivez l'avancement." },
    { title: "On livre", text: "Formation et suivi." },
  ],
  en: [
    { title: "We listen", text: "Your need and budget." },
    { title: "We propose", text: "A plan and mock-ups." },
    { title: "We build", text: "You follow the progress." },
    { title: "We deliver", text: "Training and follow-up." },
  ],
};

const secteurs = {
  fr: [
    { key: "pme", title: "Entreprises", text: "Gagnez plus de clients." },
    { key: "commerce", title: "Commerçants", text: "Vendez sur WhatsApp, payé par MoMo." },
    { key: "startups", title: "Start-ups", text: "Lancez votre produit." },
    { key: "createurs", title: "Créateurs", text: "Gagnez avec votre audience." },
    { key: "ecoles", title: "Écoles", text: "Recrutez et formez en ligne." },
    { key: "porteurs", title: "Porteurs de projet", text: "De l'idée à l'activité." },
  ],
  en: [
    { key: "pme", title: "Businesses", text: "Win more customers." },
    { key: "commerce", title: "Traders", text: "Sell on WhatsApp, paid by MoMo." },
    { key: "startups", title: "Start-ups", text: "Launch your product." },
    { key: "createurs", title: "Creators", text: "Earn with your audience." },
    { key: "ecoles", title: "Schools", text: "Recruit and train online." },
    { key: "porteurs", title: "Project founders", text: "From idea to business." },
  ],
};

const pillars = {
  fr: [
    { icon: "cap", title: "Apprendre", text: "Vidéos et certificats." },
    { icon: "money", title: "Vendre", text: "Boutique et Mobile Money." },
    { icon: "rocket", title: "Entreprendre", text: "Dropshipping facile." },
    { icon: "users", title: "Se connecter", text: "Une communauté active." },
  ],
  en: [
    { icon: "cap", title: "Learn", text: "Videos and certificates." },
    { icon: "money", title: "Sell", text: "Shop and Mobile Money." },
    { icon: "rocket", title: "Start a business", text: "Easy dropshipping." },
    { icon: "users", title: "Connect", text: "An active community." },
  ],
};

export const homeMeta = (lang: Lang) =>
  pageMeta(lang, "/", {
    title: pick(lang, "Agence digitale au Cameroun : sites web, réseaux sociaux, publicité", "Digital agency in Cameroon: websites, social media, advertising"),
    description: siteText.hero[lang],
    extra: { title: { absolute: pick(lang, "Digit Nexus : agence digitale au Cameroun, sites web et publicité", "Digit Nexus: digital agency in Cameroon, websites and ads") } },
  });

export function HomeView({ lang }: { lang: Lang }) {
  const t = <T,>(fr: T, en: T) => pick(lang, fr, en);
  const services = getServices(lang);
  const stats = statsFor(lang);
  const community = communityFor(lang);
  const homeFaq = homeFaqFor(lang);
  const wa = (fr?: string, en?: string) => whatsappLinkFor(lang, fr === undefined ? undefined : t(fr, en as string));
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="hero hero--photo">
        <Image className="hero__bg" src={images.accueilFond.src} alt="" fill priority sizes="100vw" />
        <HeroVideo {...heroVideoFor(lang)} />
        <div className="hero__grid-bg" aria-hidden="true" />
        <div className="hero__glow" aria-hidden="true" />
        <div className="container hero__inner">
          <div className="hero__center">
            <span className="pill" data-reveal>
              <b>Digit Nexus</b> {t("Agence digitale au Cameroun", "Digital agency in Cameroon")}
            </span>
            <h1 data-reveal data-delay="1">
              {t(<>Nous rendons votre projet <span className="text-grad">visible, attractif et rentable</span> grâce au digital.</>, <>We make your project <span className="text-grad">visible, attractive and profitable</span> through digital.</>)}
            </h1>
            <p className="hero__lead" data-reveal data-delay="2">
              {t("Site web, réseaux sociaux, publicité, logo et formation : on s'occupe de tout, au Cameroun et en Afrique.", "Website, social media, advertising, logo and training: we take care of everything, in Cameroon and across Africa.")}
            </p>
            <div className="hero__actions" data-reveal data-delay="3">
              <a className="btn btn--primary" href={wa()} target="_blank" rel="noopener">
                {t("Devis gratuit", "Free quote")} <Icon name="arrow" size={18} />
              </a>
              <Link className="btn btn--ghost-light" href={withLang(lang, "/services/")}>
                {t("Découvrir nos services", "Discover our services")}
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
                <strong>{t("Une idée. Une activité. Une entreprise.", "An idea. An activity. A business.")}</strong>
                <br />
                {t("Votre réussite est notre mission.", "Your success is our mission.")}
              </p>
            </div>
          </div>

          {/* Cartes animées, de part et d'autre du texte (grands écrans) */}
          <div className="hero__cards" aria-hidden="true">
            <div className="hcard hcard--chart">
              <strong>{t("Visibilité en ligne", "Online visibility")}</strong>
              {t("Portée de vos campagnes", "Reach of your campaigns")}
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
                  <strong>{t("Nouveau client", "New customer")}</strong>
                  <span className="dot-live" />{t("« Je veux un devis »", "“I want a quote”")}
                </div>
              </div>
            </div>
            <div className="hcard hcard--score">
              <div className="score-wrap">
                <div className="score-ring" />
                <span>A+</span>
              </div>
              <div>
                <strong>Performance</strong>
                {t("SEO & vitesse", "SEO & speed")}
              </div>
            </div>
          </div>
        </div>

        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[...marqueeItems[lang], ...marqueeItems[lang]].map((item, i) => (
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
      <section className="section drop-banner-wrap">
        <div className="container">
          <div className="drop-banner" data-reveal>
            <Image className="drop-banner__img" src="/images/photos/drop-vendre.webp" alt={t("Jeune femme en tenue wax qui présente ses articles en appel vidéo", "Young woman in wax print presenting her items on a video call")} width={960} height={640} sizes="(max-width: 860px) 100vw, 45vw" />
            <div className="drop-banner__body">
              <span className="eyebrow">{t("Nouveau", "New")}</span>
              <h2>{t("Vendez sans acheter de stock", "Sell without buying stock")}</h2>
              <p>{t("Avec le dropshipping, le fournisseur envoie le produit à votre client et vous gardez votre marge. Apprenez, vendez ou fournissez avec nous.", "With dropshipping, the supplier sends the product to your customer and you keep your margin. Learn, sell or supply with us.")}</p>
              <div className="hero__actions">
                <Link className="btn btn--primary" href={withLang(lang, "/dropshipping/")}>
                  {t("Découvrir le dropshipping", "Discover dropshipping")} <Icon name="arrow" size={18} />
                </Link>
                <Link className="btn btn--outline" href={`${withLang(lang, "/dropshipping/")}#inscription`}>{t("Je m'inscris", "Sign me up")}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about">
          <div className="about__media">
            <div className="photo-frame" data-reveal>
              <Image src={images.accueilApropos.src} alt={imgAlt(images.accueilApropos, lang)} width={1600} height={1067} sizes="(max-width: 960px) 100vw, 560px" />
              <div className="about__badge">
                <Icon name="spark" size={22} />
                <span>
                  <strong>{t("Entrepreneuriat digital", "Digital entrepreneurship")}</strong>
                  <br />{t("& connexion", "& connection")}
                </span>
              </div>
            </div>
            {/* Lien vers la communauté (à renseigner dans src/lib/site.ts → community.url) */}
            <a className="community-card" href={communityLinkFor(lang)} target="_blank" rel="noopener" data-reveal>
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
            <span className="eyebrow" data-reveal>{t("Qui sommes-nous", "Who we are")}</span>
            <h2 data-reveal>{t("On fait grandir votre activité.", "We help your business grow.")}</h2>
            <p data-reveal>
              {t("Digit Nexus est une agence digitale au Cameroun : création de sites web, community management, publicité Facebook, création de logo et formation au marketing digital, à Douala, Yaoundé et à distance.", "Digit Nexus is a digital agency in Cameroon: website creation, community management, Facebook advertising, logo design and digital marketing training, in Douala, Yaoundé and remotely.")}
            </p>
            <Link className="btn btn--outline" href={withLang(lang, "/a-propos/")} data-reveal>
              {t("Qui nous sommes", "Who we are")} <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            eyebrow={t("Nos services", "Our services")}
            title={t("Ce qu'on fait pour vous", "What we do for you")}
          />
          <div className="services-grid">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} delay={(i % 3) + 1} withImage compact lang={lang} />
            ))}
            <div className="service-card service-card--cta" data-reveal data-delay="2">
              <h3>{t("Un besoin particulier ?", "A special need?")}</h3>
              <p>{t("Dites-le nous, on s'adapte à votre budget.", "Tell us, we adapt to your budget.")}</p>
              <a className="btn btn--white" href={wa("Bonjour Digit Nexus, j'ai un besoin particulier :", "Hello Digit Nexus, I have a special need:")} target="_blank" rel="noopener">
                {t("Parlons-en", "Let's talk")} <Icon name="arrow" size={18} />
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
            eyebrow={t("Pour qui", "Who for")}
            title={t("Pour qui ?", "Who is it for?")}
          />
          <div className="sector-grid">
            {secteurs[lang].map((s, i) => {
              const img = images.secteurs[s.key];
              return (
                <article className="sector-card" key={s.key} data-reveal data-delay={(i % 3) + 1}>
                  <Image src={img.src} alt={imgAlt(img, lang)} width={800} height={600} sizes="(max-width: 640px) 100vw, 33vw" />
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
            <span className="eyebrow eyebrow--light" data-reveal>{t("Bientôt disponible", "Coming soon")}</span>
            <h2 data-reveal style={{ fontSize: "clamp(28px, 4vw, 44px)", margin: "14px 0 18px" }}>
              {t(<>La plateforme DigitNexus : <span className="text-grad">apprendre, vendre, entreprendre.</span></>, <>The DigitNexus platform: <span className="text-grad">learn, sell, start a business.</span></>)}
            </h2>
            <p data-reveal style={{ color: "#c7d6e6", fontSize: 17 }}>
              {t("Formations, boutique et dropshipping sur une seule plateforme.", "Training, shop and dropshipping on a single platform.")}
            </p>
            <span className="badge-soon" data-reveal>{t("En développement — V1", "In development — V1")}</span>
          </div>
          <div className="platform__pillars">
            {pillars[lang].map((p, i) => (
              <div className="pillar" key={p.title} data-reveal data-delay={i + 1}>
                <Icon name={p.icon as "cap"} size={28} />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= MÉTHODE ================= */}
      <section className="section section--soft">
        <div className="container">
          <SectionHeading center eyebrow={t("Notre méthode", "Our method")} title={t("4 étapes simples", "4 simple steps")} />
          <ol className="steps">
            {steps[lang].map((s, i) => (
              <li className="step" key={s.title} data-reveal data-delay={i + 1}>
                <div className="step__num">0{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= COMPTES ================= */}
      <section className="section">
        <div className="container">
          <SectionHeading center eyebrow={t("Ils sont visibles avec nous", "They are visible with us")} title={t("Des pages que nous animons", "Pages we run")} />
          <div className="logo-row" data-reveal>
            {accounts.map((a) => (
              <Link key={a.slug} href={withLang(lang, `/comptes/${a.slug}/`)}>
                {a.logo && <img src={a.logo} alt="" width={72} height={72} loading="lazy" />}
                <span>{a.name}</span>
              </Link>
            ))}
            <a className="logo-row__you" href={wa("Bonjour Digit Nexus, je veux que mon entreprise soit visible sur votre site.", "Hello Digit Nexus, I would like my business to be visible on your site.")} target="_blank" rel="noopener">
              <Icon name="rocket" size={30} />
              <span>{t("Votre entreprise ici", "Your business here")}</span>
            </a>
          </div>
          <div className="center">
            <Link className="btn btn--outline" href={withLang(lang, "/realisations/")}>
              {t("Voir toutes les réalisations", "See all our work")} <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= CLIENTS (s'affiche quand la liste n'est pas vide) ================= */}
      {clients.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <SectionHeading center eyebrow="Clients" title={t("Ils nous font confiance", "They trust us")} />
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
          <SectionHeading eyebrow={t("Questions fréquentes", "Frequently asked questions")} title={t("Vos questions", "Your questions")} />
          <Faq items={homeFaq} />
        </div>
      </section>

      <ContactSection lang={lang} />
    </>
  );
}
