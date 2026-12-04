import Link from "next/link";
import Image from "next/image";
import { nav, site, whatsappLink } from "@/lib/site";
import { services } from "@/lib/services";
import { Icon, WhatsAppIcon } from "./Icon";

export function Footer() {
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
            Plus qu&apos;une présence, une performance au service de votre croissance. Stratégie, création,
            technologie et accompagnement pour entrepreneurs et entreprises.
          </p>
          <a className="footer__cta" href={whatsappLink()} target="_blank" rel="noopener">
            <WhatsAppIcon size={18} /> Discutons de votre projet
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
          <h3 className="footer__title">Navigation</h3>
          <ul className="footer__list">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/carrieres/">Carrières</Link>
            </li>
            <li>
              <Link href="/agence-digitale-cameroun/">Agence digitale au Cameroun</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="footer__title">Services</h3>
          <ul className="footer__list">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer__title">Contact</h3>
          <ul className="footer__list footer__contact">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener">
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
                {site.country}
              </span>
            </li>
            {site.hours && <li className="footer__muted">{site.hours}</li>}
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          © {year} {site.legalName}. Tous droits réservés.
        </p>
        <span style={{ display: "flex", gap: 20 }}>
          <Link href="/mentions-legales/">Mentions légales</Link>
          <Link href="/confidentialite/">Confidentialité</Link>
        </span>
      </div>
    </footer>
  );
}
