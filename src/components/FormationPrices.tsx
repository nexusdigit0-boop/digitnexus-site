import Image from "next/image";
import { images } from "@/lib/images";
import { fullCourse, networks } from "@/lib/social";
import { whatsappLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "./Icon";
import { SectionHeading } from "./ui";

/** Tarifs des formations (modifiables dans src/lib/social.ts). */
export function FormationPrices() {
  const courses = [
    ...networks.flatMap((n) => n.offers.filter((o) => o.kind === "formation").map((o) => ({ ...o, tag: n.name }))),
    { ...fullCourse, tag: "Complet" },
  ];
  return (
    <section className="section" id="tarifs">
      <div className="container">
        <SectionHeading center eyebrow="Tarifs" title="Nos formations" />
        <div className="offer-grid">
          {courses.map((c) => (
            <article className={`offer-card ${c.tag === "Complet" ? "offer-card--full" : ""}`} key={c.title}>
              {images.offres[c.title] && (
                    <div className="offer-card__media">
                      <Image src={images.offres[c.title].src} alt={images.offres[c.title].alt} width={960} height={600} sizes="(max-width: 760px) 100vw, 33vw" />
                    </div>
                  )}
                  <span className="offer-card__kind">
                <Icon name="cap" size={15} /> {c.tag}
              </span>
              <h4>{c.title}</h4>
              <p>{c.text}</p>
              {c.duration && <div className="offer-card__tags"><span>{c.duration}</span></div>}
              <strong className="offer-card__price">{c.price}</strong>
              <a
                className="btn btn--primary"
                href={whatsappLink(`Bonjour Digit Nexus, je veux m'inscrire à la formation « ${c.title} » (${c.price}).`)}
                target="_blank"
                rel="noopener"
              >
                <WhatsAppIcon size={18} /> Je m&apos;inscris
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
