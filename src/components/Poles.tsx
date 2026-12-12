import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";
import type { Service } from "@/lib/services";
import { type Lang, pick, withLang } from "@/lib/i18n";
import { imgAlt } from "@/lib/images";
import { Icon } from "./Icon";

/** Les parties d'un grand service, chacune avec sa photo. */
export function Poles({ poles, lang = "fr" }: { poles: NonNullable<Service["poles"]>; lang?: Lang }) {
  return (
    <section className="section">
      <div className="container poles">
        {poles.map((p, i) => {
          const img = images.poles[p.id];
          return (
            <article className="pole" id={p.id} key={p.id} data-reveal>
              {img && (
                <div className="pole__media">
                  <Image src={img.src} alt={imgAlt(img, lang)} width={960} height={640} sizes="(max-width: 860px) 100vw, 50vw" />
                </div>
              )}
              <div className="pole__body">
                <span className="pole__num">0{i + 1}</span>
                <h2>{p.title}</h2>
                <p>{p.short}</p>
                <ul>
                  {p.points.map((pt) => (
                    <li key={pt}><Icon name="check" size={18} /> {pt}</li>
                  ))}
                </ul>
                {p.id === "design" && (
                  <Link className="btn btn--primary" href={`${withLang(lang, "/realisations/")}#design`} style={{ marginTop: 22 }}>
                    {pick(lang, "Voir nos projets design", "See our design projects")} <Icon name="arrow" size={18} />
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
