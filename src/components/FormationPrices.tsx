import Image from "next/image";
import { images, imgAlt } from "@/lib/images";
import { formatPrice, fullCourse, networks, offerText } from "@/lib/social";
import { whatsappLink } from "@/lib/site";
import { type Lang, pick } from "@/lib/i18n";
import { Icon, WhatsAppIcon } from "./Icon";
import { SectionHeading } from "./ui";

/** Tarifs des formations (modifiables dans src/lib/social.ts). */
export function FormationPrices({ lang = "fr" }: { lang?: Lang }) {
  const courses = [
    ...networks.flatMap((n) => n.offers.filter((o) => o.kind === "formation").map((o) => ({ ...o, tag: n.name }))),
    { ...fullCourse, tag: "Complet" },
  ];
  return (
    <section className="section" id="tarifs">
      <div className="container">
        <SectionHeading center eyebrow={pick(lang, "Tarifs", "Prices")} title={pick(lang, "Nos formations", "Our training courses")} />
        <div className="offer-grid">
          {courses.map((c) => {
            const ct = offerText(c, lang);
            const price = formatPrice(c.price, lang);
            return (
            <article className={`offer-card ${c.tag === "Complet" ? "offer-card--full" : ""}`} key={c.title}>
              {images.offres[c.title] && (
                    <div className="offer-card__media">
                      <Image src={images.offres[c.title].src} alt={imgAlt(images.offres[c.title], lang)} width={960} height={600} sizes="(max-width: 760px) 100vw, 33vw" />
                    </div>
                  )}
                  <span className="offer-card__kind">
                <Icon name="cap" size={15} /> {c.tag === "Complet" ? pick(lang, "Complet", "Complete") : c.tag}
              </span>
              <h4>{ct.title}</h4>
              <p>{ct.text}</p>
              {ct.duration && <div className="offer-card__tags"><span>{ct.duration}</span></div>}
              <strong className="offer-card__price">{price}</strong>
              <a
                className="btn btn--primary"
                href={whatsappLink(pick(lang, `Bonjour Digit Nexus, je veux m'inscrire à la formation « ${c.title} » (${c.price}).`, `Hello Digit Nexus, I would like to enrol in the "${ct.title}" course (${price}).`))}
                target="_blank"
                rel="noopener"
              >
                <WhatsAppIcon size={18} /> {pick(lang, "Je m'inscris", "Enrol me")}
              </a>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
