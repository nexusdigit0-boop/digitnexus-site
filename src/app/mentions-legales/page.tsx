import type { Metadata } from "next";
import { site } from "@/lib/site";
import { PageHero } from "@/components/ui";
import { allCredits } from "@/lib/images";

export const metadata: Metadata = {
  title: "Mentions légales et confidentialité",
  description:
    "Éditeur, hébergement, propriété intellectuelle, données personnelles et crédits des photos du site Digit Nexus.",
  alternates: { canonical: "/mentions-legales/" },
};

// TODO : compléter avec les informations officielles (forme juridique, RCCM, adresse, hébergeur).
export default function LegalPage() {
  return (
    <>
      <PageHero eyebrow="Informations" title="Mentions légales" text="Informations légales et politique de confidentialité." />
      <section className="section">
        <div className="container prose">
          <h2>Éditeur du site</h2>
          <p>
            {site.legalName} — {site.country}
            <br />
            E-mail : {site.email}
            <br />
            Téléphone : {site.phoneDisplay}
          </p>

          <h2>Hébergement</h2>
          <p>À compléter selon l&apos;hébergeur retenu (par exemple Vercel, Netlify ou Cloudflare Pages).</p>

          <h2>Propriété intellectuelle</h2>
          <p>
            Le logo, les visuels, les textes et l&apos;ensemble des éléments de ce site sont la propriété de{" "}
            {site.legalName}. Toute reproduction sans autorisation écrite est interdite.
          </p>

          <h2>Données personnelles</h2>
          <p>
            Ce site ne collecte aucune donnée via un formulaire stocké sur un serveur. Lorsque vous utilisez le
            formulaire de contact, votre message est ouvert dans WhatsApp et n&apos;est envoyé qu&apos;à votre
            initiative. Les informations que vous nous transmettez servent uniquement à répondre à votre demande et
            ne sont jamais revendues ni partagées.
          </p>

          <h2>Cookies</h2>
          <p>
            Ce site n&apos;utilise pas de cookies publicitaires. Voir la <a href="/confidentialite/">politique de confidentialité</a>.
          </p>

          <h2>Crédits photos</h2>
          <p>
            Certaines photos proviennent d&apos;Unsplash et sont utilisées selon la{" "}
            <a href="https://unsplash.com/fr/licence" target="_blank" rel="noopener">licence Unsplash</a> (usage commercial
            autorisé). Merci à leurs photographes :
          </p>
          <ul>
            {allCredits().map((c) => (
              <li key={c.src}>
                <a href={c.credit!} target="_blank" rel="noopener">{c.alt}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
