import { site, siteText, whatsappLinkFor } from "@/lib/site";
import { type Lang, pick } from "@/lib/i18n";
import { ContactForm } from "@/views/ContactForm";
import { Icon, WhatsAppIcon } from "./Icon";
import { SectionHeading } from "./ui";

/** Bloc contact complet (coordonnées + formulaire), affiché en bas des pages importantes. */
export function ContactSection({ lang = "fr", id = "contact", heading = true }: { lang?: Lang; id?: string; heading?: boolean }) {
  return (
    <section className="section section--soft" id={id}>
      <div className="container">
        {heading && (
          <SectionHeading
            eyebrow="Contact"
            title={pick(lang, "Construisons quelque chose de grand ensemble", "Let's build something great together")}
            text={pick(
              lang,
              "Partagez quelques informations : nous vous proposons une consultation gratuite pour comprendre vos objectifs et vous recommander la bonne approche.",
              "Share a few details: we offer a free consultation to understand your goals and recommend the right approach.",
            )}
          />
        )}
        <div className="contact">
          <div className="contact__cards">
            <a className="contact-card" href={whatsappLinkFor(lang)} target="_blank" rel="noopener" data-reveal>
              <span className="contact-card__icon"><WhatsAppIcon size={24} /></span>
              <span><small>WhatsApp</small><strong>{pick(lang, "Discuter avec nous", "Chat with us")}</strong></span>
            </a>
            <a className="contact-card" href={`tel:${site.phone}`} data-reveal data-delay="1">
              <span className="contact-card__icon"><Icon name="phone" size={22} /></span>
              <span><small>{pick(lang, "Téléphone", "Phone")}</small><strong>{site.phoneDisplay}</strong></span>
            </a>
            <a className="contact-card" href={`mailto:${site.email}`} data-reveal data-delay="2">
              <span className="contact-card__icon"><Icon name="mail" size={22} /></span>
              <span><small>E-mail</small><strong>{site.email}</strong></span>
            </a>
            <div className="contact-card" data-reveal data-delay="3">
              <span className="contact-card__icon"><Icon name="globe" size={22} /></span>
              <span>
                <small>{pick(lang, "Localisation", "Location")}</small>
                <strong>{site.city ? `${site.city}, ` : ""}{siteText.country[lang]}</strong>
                {site.hours && <small>{site.hours}</small>}
              </span>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
