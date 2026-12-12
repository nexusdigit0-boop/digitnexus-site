import { homeFaqFor } from "@/lib/site";
import { images } from "@/lib/images";
import { type Lang, pick } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { Faq } from "@/components/Faq";
import { ContactSection } from "@/components/ContactSection";
import { PageHero, SectionHeading } from "@/components/ui";

export const contactMeta = (lang: Lang) =>
  pageMeta(lang, "/contact/", {
    title: pick(lang, "Contact et devis gratuit au Cameroun", "Contact and free quote in Cameroon"),
    description: pick(
      lang,
      "Contactez Digit Nexus par WhatsApp, téléphone ou e-mail pour discuter de votre projet digital et recevoir un devis gratuit.",
      "Contact Digit Nexus by WhatsApp, phone or email to discuss your digital project and get a free quote.",
    ),
  });

export function ContactView({ lang }: { lang: Lang }) {
  return (
    <>
      <PageHero
        title={pick(lang, <>Construisons quelque chose de <span className="text-grad">grand ensemble</span></>, <>Let&apos;s build something <span className="text-grad">great together</span></>)}
        text={pick(
          lang,
          "Partagez quelques informations sur votre projet. Nous revenons vers vous pour une consultation gratuite et une proposition adaptée.",
          "Share a few details about your project. We will get back to you for a free consultation and a tailored proposal.",
        )}
        photo={images.bandeauAction}
      />
      <ContactSection lang={lang} heading={false} />
      <section className="section">
        <div className="container faq-wrap">
          <SectionHeading eyebrow={pick(lang, "Questions fréquentes", "Frequently asked questions")} title={pick(lang, "Avant de nous écrire", "Before you write to us")} />
          <Faq items={homeFaqFor(lang)} />
        </div>
      </section>
    </>
  );
}
