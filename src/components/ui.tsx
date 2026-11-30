import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { images, type SiteImage } from "@/lib/images";
import { whatsappLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "./Icon";

export function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
  light = false,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`heading ${center ? "heading--center" : ""} ${light ? "heading--light" : ""}`} data-reveal>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  photo,
}: {
  eyebrow: string;
  title: ReactNode;
  text: string;
  /** Photo de fond optionnelle (voir src/lib/images.ts). */
  photo?: SiteImage;
}) {
  return (
    <section className={`page-hero ${photo ? "page-hero--photo" : ""}`}>
      {photo && <Image className="section__bg" src={photo.src} alt="" fill priority sizes="100vw" />}
      <div className="hero__glow" aria-hidden="true" />
      <div className="container page-hero__inner">
        <span className="pill" data-reveal>
          {eyebrow}
        </span>
        <h1 data-reveal>{title}</h1>
        <p data-reveal>{text}</p>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-band" data-reveal>
          <Image className="cta-band__bg" src={images.bandeauAction.src} alt="" fill sizes="(max-width: 1200px) 100vw, 1160px" />
          <div className="cta-band__glow" aria-hidden="true" />
          <span className="eyebrow eyebrow--light">Passons à l&apos;action</span>
          <h2>Prêt à propulser votre business dans l&apos;ère digitale ?</h2>
          <p>
            Parlez-nous de votre projet. Nous vous répondons rapidement avec une proposition claire, adaptée à
            vos objectifs et à votre budget.
          </p>
          <div className="cta-band__actions">
            <a className="btn btn--white" href={whatsappLink()} target="_blank" rel="noopener">
              <WhatsAppIcon size={20} /> Discuter sur WhatsApp
            </a>
            <Link className="btn btn--ghost-light" href="/contact/">
              Demander un devis <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhatsAppFloat() {
  return (
    <a className="wa-float" href={whatsappLink()} target="_blank" rel="noopener" aria-label="Discuter avec nous sur WhatsApp">
      <WhatsAppIcon size={26} />
      <span>Discutons</span>
    </a>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
