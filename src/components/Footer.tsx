import Link from "next/link";
import Image from "next/image";
import { navFor, site, siteText, whatsappLinkFor } from "@/lib/site";
import { getServices } from "@/lib/services";
import { type Lang, pick, withLang } from "@/lib/i18n";
import { Icon, WhatsAppIcon } from "./Icon";

export function Footer({ lang }: { lang: Lang }) {
  const nav = navFor(lang);
  const services = getServices(lang);
  const socials = Object.entries(site.socials).filter(([, url]) => url);
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__glow" aria-hidden="true" />
      <div className="container footer__grid">
        <div className="footer__brand">
          {/* Version claire du logo, faite pour les fonds sombres */}
          <Image src="/images/logo-clair.webp" alt="Digit Nexus" width={438} height={121} className="footer__logo" />
          <p>
            {pick(
              lang,
              "Plus qu'une présence, une performance au service de votre croissance. Stratégie, création, technologie et accompagnement pour entrepreneurs et entreprises.",
              "More than a presence, performance at the service of your growth. Strategy, creation, technology and support for entrepreneurs and businesses.",
            )}
          </p>
          <a className="footer__cta" href={whatsappLinkFor(lang)} target="_blank" rel="noopener">
            <WhatsAppIcon size={18} /> {pick(lang, "Discutons de votre projet", "Let's talk about your project")}
          </a>
          {socials.length > 0 && (
            <ul className="footer__socials">
              {socials.map(([name, url]) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noopener" className="footer__social">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h3 className="footer__title">{pick(lang, "Navigation", "Navigation")}</h3>
          <ul className="footer__list">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={withLang(lang, item.href)}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href={withLang(lang, "/carrieres/")}>{pick(lang, "Carrières", "Careers")}</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="footer__title">Services</h3>
          <ul className="footer__list">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={withLang(lang, `/services/${s.slug}/`)}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer__title">Contact</h3>
          <ul className="footer__list footer__contact">
            <li>
              <a href={whatsappLinkFor(lang)} target="_blank" rel="noopener">
                <WhatsAppIcon size={18} /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>
                <Icon name="mail" size={18} /> {site.email}
              </a>
            </li>
            <li>
              <span>
                <Icon name="globe" size={18} /> {site.city ? `${site.city}, ` : ""}
                {siteText.country[lang]}
              </span>
            </li>
            {site.hours && <li className="footer__muted">{site.hours}</li>}
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          © {year} {site.legalName}. {pick(lang, "Tous droits réservés.", "All rights reserved.")}
        </p>
        <span style={{ display: "flex", gap: 20 }}>
          <Link href={withLang(lang, "/mentions-legales/")}>{pick(lang, "Mentions légales", "Legal notice")}</Link>
          <Link href={withLang(lang, "/confidentialite/")}>{pick(lang, "Confidentialité", "Privacy")}</Link>
        </span>
      </div>
    </footer>
  );
}
