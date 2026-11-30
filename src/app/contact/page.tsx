import type { Metadata } from "next";
import { homeFaq } from "@/lib/site";
import { images } from "@/lib/images";
import { Faq } from "@/components/Faq";
import { ContactSection } from "@/components/ContactSection";
import { PageHero, SectionHeading } from "@/components/ui";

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
        photo={images.bandeauAction}
      />
      <ContactSection heading={false} />
      <section className="section">
        <div className="container faq-wrap">
          <SectionHeading eyebrow="Questions fréquentes" title="Avant de nous écrire" />
          <Faq items={homeFaq} />
        </div>
      </section>
    </>
  );
}
