import { site, whatsappLink } from "@/lib/site";
import { images } from "@/lib/images";
import { type Lang, pick } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { PageHero, SectionHeading } from "@/components/ui";

export const careersMeta = (lang: Lang) =>
  pageMeta(lang, "/carrieres/", {
    title: pick(lang, "Carrières : rejoindre Digit Nexus", "Careers: join Digit Nexus"),
    description: pick(
      lang,
      "Marketeurs, designers, développeurs, créateurs de contenu : rejoignez l'équipe Digit Nexus et la communauté d'entrepreneurs digitaux.",
      "Marketers, designers, developers, content creators: join the Digit Nexus team and the community of digital entrepreneurs.",
    ),
  });

const profiles = [
  {
    icon: "megaphone",
    fr: { title: "Marketing & réseaux sociaux", text: "Community managers, spécialistes de la publicité Meta et Google." },
    en: { title: "Marketing & social media", text: "Community managers, Meta and Google advertising specialists." },
  },
  {
    icon: "pen",
    fr: { title: "Design & création", text: "Graphistes, monteurs vidéo, créateurs de contenu." },
    en: { title: "Design & creation", text: "Graphic designers, video editors, content creators." },
  },
  {
    icon: "code",
    fr: { title: "Développement", text: "Développeurs web (React, Next.js, NestJS) et mobile." },
    en: { title: "Development", text: "Web (React, Next.js, NestJS) and mobile developers." },
  },
  {
    icon: "users",
    fr: { title: "Commercial & relation client", text: "Profils à l'aise avec la prospection et le conseil." },
    en: { title: "Sales & customer relations", text: "People who are comfortable with prospecting and advising." },
  },
] as const;

export function CareersView({ lang }: { lang: Lang }) {
  const message = pick(lang, "Bonjour Digit Nexus, je souhaite rejoindre l'équipe. Voici mon profil :", "Hello Digit Nexus, I would like to join the team. Here is my profile:");
  return (
    <>
      <PageHero
        title={pick(lang, <>Rejoignez <span className="text-grad">l&apos;aventure</span> Digit Nexus</>, <>Join the <span className="text-grad">Digit Nexus</span> adventure</>)}
        text={pick(
          lang,
          "Nous sommes toujours intéressés par des talents motivés : marketeurs, designers, développeurs et commerciaux.",
          "We are always interested in motivated talent: marketers, designers, developers and sales people.",
        )}
        photo={images.accueilPlateforme}
      />
      <section className="section">
        <div className="container">
          <SectionHeading center eyebrow={pick(lang, "Profils recherchés", "Profiles we look for")} title={pick(lang, "Les talents qui nous intéressent", "The talent we are interested in")} />
          <div className="jobs">
            {profiles.map((p, i) => (
              <div className="why-card" key={p.fr.title} data-reveal data-delay={(i % 2) + 1}>
                <div className="why-card__icon"><Icon name={p.icon} size={24} /></div>
                <h3>{p[lang].title}</h3>
                <p>{p[lang].text}</p>
              </div>
            ))}
          </div>
          <div className="cta-band" style={{ marginTop: 50 }} data-reveal>
            <h2>{pick(lang, "Comment postuler ?", "How to apply?")}</h2>
            <p>
              {pick(
                lang,
                <>Aucun poste précis n&apos;est ouvert pour le moment. Envoyez votre CV et vos réalisations à{" "}
                <a href={`mailto:${site.email}`} style={{ color: "#7fe3df" }}>{site.email}</a> en indiquant le rôle qui vous
                intéresse : nous vous contacterons dès qu&apos;une place correspond à votre profil.</>,
                <>No specific position is open at the moment. Send your CV and your work to{" "}
                <a href={`mailto:${site.email}`} style={{ color: "#7fe3df" }}>{site.email}</a>, saying which role interests
                you: we will contact you as soon as a place matches your profile.</>,
              )}
            </p>
            <div className="cta-band__actions">
              <a className="btn btn--white" href={`mailto:${site.email}?subject=${encodeURIComponent(pick(lang, "Candidature Digit Nexus", "Digit Nexus application"))}`}>
                <Icon name="mail" size={20} /> {pick(lang, "Envoyer mon CV", "Send my CV")}
              </a>
              <a className="btn btn--ghost-light" href={whatsappLink(message)} target="_blank" rel="noopener">
                <WhatsAppIcon size={20} /> {pick(lang, "Nous écrire", "Write to us")}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
