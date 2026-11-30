import Link from "next/link";
import type { Service } from "@/lib/services";
import { Icon } from "./Icon";

export function ServiceCard({ service, delay = 0, compact = false }: { service: Service; delay?: number; compact?: boolean }) {
  return (
    <Link href={`/services/${service.slug}/`} className="service-card" data-reveal data-delay={delay}>
      <div className="service-card__top">
        <span className="service-card__icon">
          <Icon name={service.icon} size={26} />
        </span>
        <span className="service-card__num">{service.number}</span>
      </div>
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
        En savoir plus <Icon name="arrow" size={18} />
      </span>
    </Link>
  );
}
