import Link from "next/link";
import Image from "next/image";
import type { Service } from "@/lib/services";
import { images, imgAlt } from "@/lib/images";
import { type Lang, pick, withLang } from "@/lib/i18n";
import { Icon } from "./Icon";

export function ServiceCard({
  service,
  delay = 0,
  compact = false,
  withImage = false,
  lang = "fr",
}: {
  service: Service;
  delay?: number;
  compact?: boolean;
  withImage?: boolean;
  lang?: Lang;
}) {
  const img = images.services[service.slug];
  return (
    <Link href={withLang(lang, `/services/${service.slug}/`)} className={`service-card ${withImage && img ? "service-card--media" : ""}`} data-reveal data-delay={delay}>
      {withImage && img && (
        <div className="service-card__media">
          <Image src={img.src} alt={imgAlt(img, lang)} width={800} height={500} sizes="(max-width: 640px) 100vw, 33vw" />
          <span className="service-card__icon service-card__icon--float">
            <Icon name={service.icon} size={24} />
          </span>
        </div>
      )}
      {!withImage && (
        <div className="service-card__top">
          <span className="service-card__icon">
            <Icon name={service.icon} size={26} />
          </span>
          <span className="service-card__num">{service.number}</span>
        </div>
      )}
      <div className="service-card__content">
        <h3>{service.title}</h3>
        <p>{service.short}</p>
        {!compact && (
          <ul>
            {service.points.slice(0, 4).map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        )}
        <span className="service-card__link" style={compact ? { marginTop: 20 } : undefined}>
          {pick(lang, "En savoir plus", "Learn more")} <Icon name="arrow" size={18} />
        </span>
      </div>
    </Link>
  );
}
