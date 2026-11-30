import { site, whatsappLink } from "@/lib/site";
import { ContactForm } from "@/app/contact/ContactForm";
import { Icon, WhatsAppIcon } from "./Icon";
import { SectionHeading } from "./ui";

/** Bloc contact complet (coordonnées + formulaire), affiché en bas des pages importantes. */
export function ContactSection({ id = "contact", heading = true }: { id?: string; heading?: boolean }) {
  return (
    <section className="section section--soft" id={id}>
      <div className="container">
        {heading && (
          <SectionHeading
            eyebrow="Contact"
            title="Construisons quelque chose de grand ensemble"
            text="Partagez quelques informations : nous vous proposons une consultation gratuite pour comprendre vos objectifs et vous recommander la bonne approche."
          />
        )}
        <div className="contact">
          <div className="contact__cards">
            <a className="contact-card" href={whatsappLink()} target="_blank" rel="noopener" data-reveal>
              <span className="contact-card__icon"><WhatsAppIcon size={24} /></span>
              <span><small>WhatsApp</small><strong>Discuter avec nous</strong></span>
            </a>
            <a className="contact-card" href={`tel:${site.phone}`} data-reveal data-delay="1">
              <span className="contact-card__icon"><Icon name="phone" size={22} /></span>
              <span><small>Téléphone</small><strong>{site.phoneDisplay}</strong></span>
            </a>
            <a className="contact-card" href={`mailto:${site.email}`} data-reveal data-delay="2">
              <span className="contact-card__icon"><Icon name="mail" size={22} /></span>
              <span><small>E-mail</small><strong>{site.email}</strong></span>
            </a>
            <div className="contact-card" data-reveal data-delay="3">
              <span className="contact-card__icon"><Icon name="globe" size={22} /></span>
              <span>
                <small>Localisation</small>
                <strong>{site.city ? `${site.city}, ` : ""}{site.country}</strong>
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
