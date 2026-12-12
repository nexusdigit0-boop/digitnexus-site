import Link from "next/link";
import { site, siteText } from "@/lib/site";
import { PageHero } from "@/components/ui";
import { allCredits, imgAlt } from "@/lib/images";
import { type Lang, pick, withLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const legalMeta = (lang: Lang) =>
  pageMeta(lang, "/mentions-legales/", {
    title: pick(lang, "Mentions légales et confidentialité", "Legal notice and privacy"),
    description: pick(
      lang,
      "Éditeur, hébergement, propriété intellectuelle, données personnelles et crédits des photos du site Digit Nexus.",
      "Publisher, hosting, intellectual property, personal data and photo credits of the Digit Nexus website.",
    ),
  });

// TODO : compléter avec les informations officielles (forme juridique, RCCM, adresse, hébergeur).
export function LegalView({ lang }: { lang: Lang }) {
  const t = <T,>(fr: T, en: T) => pick(lang, fr, en);
  return (
    <>
      <PageHero
        title={t("Mentions légales", "Legal notice")}
        text={t("Informations légales et politique de confidentialité.", "Legal information and privacy policy.")}
      />
      <section className="section">
        <div className="container prose">
          <h2>{t("Éditeur du site", "Website publisher")}</h2>
          <p>
            {site.legalName} — {siteText.country[lang]}
            <br />
            {t("E-mail", "Email")} : {site.email}
            <br />
            {t("Téléphone", "Phone")} : {site.phoneDisplay}
          </p>

          <h2>{t("Hébergement", "Hosting")}</h2>
          <p>{t("À compléter selon l'hébergeur retenu (par exemple Vercel, Netlify ou Cloudflare Pages).", "To be completed according to the chosen host (for example Vercel, Netlify or Cloudflare Pages).")}</p>

          <h2>{t("Propriété intellectuelle", "Intellectual property")}</h2>
          <p>
            {t(
              `Le logo, les visuels, les textes et l'ensemble des éléments de ce site sont la propriété de ${site.legalName}. Toute reproduction sans autorisation écrite est interdite.`,
              `The logo, visuals, texts and all elements of this site are the property of ${site.legalName}. Any reproduction without written permission is prohibited.`,
            )}
          </p>

          <h2>{t("Données personnelles", "Personal data")}</h2>
          <p>
            {t(
              "Ce site ne collecte aucune donnée via un formulaire stocké sur un serveur. Lorsque vous utilisez le formulaire de contact, votre message est ouvert dans WhatsApp et n'est envoyé qu'à votre initiative. Les informations que vous nous transmettez servent uniquement à répondre à votre demande et ne sont jamais revendues ni partagées.",
              "This site does not collect any data through a form stored on a server. When you use the contact form, your message opens in WhatsApp and is only sent at your initiative. The information you send us is used only to answer your request and is never resold or shared.",
            )}
          </p>

          <h2>Cookies</h2>
          <p>
            {t("Ce site n'utilise pas de cookies publicitaires. Voir la ", "This site does not use advertising cookies. See the ")}
            <Link href={withLang(lang, "/confidentialite/")}>{t("politique de confidentialité", "privacy policy")}</Link>.
          </p>

          <h2>{t("Crédits photos", "Photo credits")}</h2>
          <p>
            {t("Certaines photos proviennent d'Unsplash et sont utilisées selon la ", "Some photos come from Unsplash and are used under the ")}
            <a href="https://unsplash.com/fr/licence" target="_blank" rel="noopener">{t("licence Unsplash", "Unsplash licence")}</a>
            {t(" (usage commercial autorisé). Merci à leurs photographes :", " (commercial use allowed). Thanks to their photographers:")}
          </p>
          <ul>
            {allCredits().map((c) => (
              <li key={c.src}>
                <a href={c.credit!} target="_blank" rel="noopener">{imgAlt(c, lang)}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
