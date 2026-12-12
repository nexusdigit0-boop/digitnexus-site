import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { images, type SiteImage } from "@/lib/images";
import { whatsappLinkFor } from "@/lib/site";
import { type Lang, pick, withLang } from "@/lib/i18n";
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
  title,
  text,
  photo,
}: {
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
        <h1 data-reveal>{title}</h1>
        <p data-reveal>{text}</p>
      </div>
    </section>
  );
}

export function CtaBand({
  lang = "fr",
  eyebrow = pick(lang, "Passons à l'action", "Let's get moving"),
  title = pick(lang, "Une question avant de vous décider ?", "A question before you decide?"),
  text = pick(lang, "Écrivez-nous en quelques mots, le devis est gratuit.", "Write to us in a few words, the quote is free."),
}: { lang?: Lang; eyebrow?: string; title?: string; text?: string }) {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-band" data-reveal>
          <Image className="cta-band__bg" src={images.bandeauAction.src} alt="" fill sizes="(max-width: 1200px) 100vw, 1160px" />
          <div className="cta-band__glow" aria-hidden="true" />
          <span className="eyebrow eyebrow--light">{eyebrow}</span>
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="cta-band__actions">
            <a className="btn btn--white" href={whatsappLinkFor(lang)} target="_blank" rel="noopener">
              <WhatsAppIcon size={20} /> {pick(lang, "Discuter sur WhatsApp", "Chat on WhatsApp")}
            </a>
            <Link className="btn btn--ghost-light" href={withLang(lang, "/contact/")}>
              {pick(lang, "Demander un devis", "Request a quote")} <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhatsAppFloat({ lang = "fr" }: { lang?: Lang }) {
  return (
    <a className="wa-float" href={whatsappLinkFor(lang)} target="_blank" rel="noopener" aria-label={pick(lang, "Discuter avec nous sur WhatsApp", "Chat with us on WhatsApp")}>
      <WhatsAppIcon size={26} />
      <span>{pick(lang, "Discutons", "Let's chat")}</span>
    </a>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
