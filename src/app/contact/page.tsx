import type { Metadata } from "next";
import { site, whatsappLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { PageHero } from "@/components/ui";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact : demandez votre devis gratuit",
  description:
    "Contactez Digit Nexus par WhatsApp, téléphone ou e-mail pour discuter de votre projet digital et recevoir un devis gratuit.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Construisons quelque chose de <span className="text-grad">grand ensemble</span></>}
        text="Partagez quelques informations sur votre projet. Nous revenons vers vous pour une consultation gratuite et une proposition adaptée."
      />
      <section className="section">
        <div className="container contact">
          <div className="contact__cards">
            <a className="contact-card" href={whatsappLink()} target="_blank" rel="noopener" data-reveal>
              <span className="contact-card__icon"><WhatsAppIcon size={24} /></span>
              <span><small>WhatsApp</small><strong>{site.phoneDisplay}</strong></span>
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
      </section>
    </>
  );
}
