import type { Metadata } from "next";
import { site, whatsappLink } from "@/lib/site";
import { images } from "@/lib/images";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Carrières : rejoindre Digit Nexus",
  description:
    "Marketeurs, designers, développeurs, créateurs de contenu : rejoignez l'équipe Digit Nexus et la communauté d'entrepreneurs digitaux.",
  alternates: { canonical: "/carrieres/" },
};

const profiles = [
  { icon: "megaphone", title: "Marketing & réseaux sociaux", text: "Community managers, spécialistes de la publicité Meta et Google." },
  { icon: "pen", title: "Design & création", text: "Graphistes, monteurs vidéo, créateurs de contenu." },
  { icon: "code", title: "Développement", text: "Développeurs web (React, Next.js, NestJS) et mobile." },
  { icon: "users", title: "Commercial & relation client", text: "Profils à l'aise avec la prospection et le conseil." },
] as const;

export default function CareersPage() {
  const message = "Bonjour Digit Nexus, je souhaite rejoindre l'équipe. Voici mon profil :";
  return (
    <>
      <PageHero
        eyebrow="Carrières"
        title={<>Rejoignez <span className="text-grad">l&apos;aventure</span> Digit Nexus</>}
        text="Nous sommes toujours intéressés par des talents motivés : marketeurs, designers, développeurs et commerciaux."
        photo={images.accueilPlateforme}
      />
      <section className="section">
        <div className="container">
          <SectionHeading center eyebrow="Profils recherchés" title="Les talents qui nous intéressent" />
          <div className="jobs">
            {profiles.map((p, i) => (
              <div className="why-card" key={p.title} data-reveal data-delay={(i % 2) + 1}>
                <div className="why-card__icon"><Icon name={p.icon} size={24} /></div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
          <div className="cta-band" style={{ marginTop: 50 }} data-reveal>
            <h2>Comment postuler ?</h2>
            <p>
              Aucun poste précis n&apos;est ouvert pour le moment. Envoyez votre CV et vos réalisations à{" "}
              <a href={`mailto:${site.email}`} style={{ color: "#7fe3df" }}>{site.email}</a> en indiquant le rôle qui vous
              intéresse : nous vous contacterons dès qu&apos;une place correspond à votre profil.
            </p>
            <div className="cta-band__actions">
              <a className="btn btn--white" href={`mailto:${site.email}?subject=${encodeURIComponent("Candidature Digit Nexus")}`}>
                <Icon name="mail" size={20} /> Envoyer mon CV
              </a>
              <a className="btn btn--ghost-light" href={whatsappLink(message)} target="_blank" rel="noopener">
                <WhatsAppIcon size={20} /> Nous écrire
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
