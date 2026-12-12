import type { Metadata } from "next";
import Image from "next/image";
import { images } from "@/lib/images";
import { site } from "@/lib/site";
import { Comments } from "@/components/Comments";
import { DropshippingForm } from "@/components/DropshippingForm";
import { Icon } from "@/components/Icon";
import { LikeButton } from "@/components/LikeButton";
import { OpinionForm } from "@/components/OpinionForm";
import { JsonLd, PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Dropshipping au Cameroun : vendre sans stock",
  description:
    "Vendez sans acheter de stock : le fournisseur envoie, vous gardez votre marge. Apprenez, vendez ou fournissez avec Digit Nexus. Inscrivez-vous et donnez votre avis.",
  alternates: { canonical: "/dropshipping/" },
};

const steps = [
  { title: "Choisir", text: "Vous prenez un produit chez un fournisseur.", img: "drop-choisir", alt: "Sacs en tissu wax colorés exposés sur un marché africain" },
  { title: "Vendre", text: "Vous le présentez sur WhatsApp ou les réseaux et vous trouvez le client.", img: "drop-vendre", alt: "Jeune femme en tenue wax qui présente ses articles en appel vidéo" },
  { title: "Envoyer", text: "Le fournisseur livre le client : vous n'avez rien à stocker.", img: "drop-envoyer", alt: "Chariot chargé de colis sur une route africaine" },
  { title: "Gagner", text: "Vous gardez la différence entre le prix d'achat et le prix de vente.", img: "drop-gagner", alt: "Vendeur souriant qui porte sa marchandise sur la tête" },
];

const ways = [
  { title: "Apprendre", text: "Une formation pratique : choisir un produit, calculer sa marge, vendre, gérer les commandes.", img: "drop-apprendre", alt: "Jeune entrepreneure africaine qui appelle un fournisseur" },
  { title: "Vendre", text: "Une boutique à vous, avec des produits déjà prêts et des commandes suivies.", img: "drop-boutique", alt: "Étals de tomates et de produits sur un marché africain" },
  { title: "Fournir", text: "Vous avez des produits ? Des vendeurs les présentent et vous les envoyez.", img: "drop-fournir", alt: "Piles de tissus wax prêtes à être expédiées" },
];

const rules = [
  ["Délais", "Un fournisseur proche livre en quelques jours. Un produit venu de loin peut mettre des semaines : on le dit au client avant."],
  ["Marge réelle", "Prix d'achat, livraison, publicité et frais de paiement : on calcule avant de vendre, pas après."],
  ["Produits", "Pas de produits dangereux, contrefaits, ni de promesses de santé ou de guérison."],
  ["Paiement", "Mobile Money ou carte. Le paiement à la livraison demande des règles pour limiter les refus."],
  ["Retours", "Chaque produit a des conditions de retour claires, affichées avant l'achat."],
];

const url = `${site.url}/dropshipping/`;

export default function DropshippingPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Dropshipping au Cameroun",
    url,
    inLanguage: "fr",
    isPartOf: { "@id": `${site.url}/#website` },
  };
  return (
    <>
      <PageHero
        title={<>Dropshipping : <span className="text-grad">vendre sans stock</span></>}
        text="Vous présentez le produit, le fournisseur l'envoie. Vous gardez votre marge."
        photo={images.secteurs.commerce}
      />

      <section className="section">
        <div className="container">
          <SectionHeading center eyebrow="Le principe" title="Comment ça marche" />
          <ol className="steps">
            {steps.map((s, i) => (
              <li className="step" key={s.title} data-reveal data-delay={i + 1}>
                <Image className="drop-photo" src={`/images/photos/${s.img}.webp`} alt={s.alt} width={960} height={640} sizes="(max-width: 760px) 100vw, 50vw" />
                <div className="step__num">{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading center eyebrow="Pour qui" title="Trois façons d'y entrer" />
          <div className="values values--three">
            {ways.map((w, i) => (
              <div className="why-card" key={w.title} data-reveal data-delay={i + 1}>
                <Image className="drop-photo" src={`/images/photos/${w.img}.webp`} alt={w.alt} width={960} height={640} sizes="(max-width: 860px) 100vw, 33vw" />
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about">
          <div>
            <span className="eyebrow" data-reveal>Notre approche</span>
            <h2 data-reveal>D&apos;abord avec des fournisseurs d&apos;ici</h2>
            <p data-reveal>
              Un client qui attend un mois ne revient pas. Nous commençons avec des fournisseurs proches, qui ont déjà le
              stock et livrent vite. Nous testons avec peu de produits, nous vérifions que les clients achètent, puis nous
              grandissons.
            </p>
            <p data-reveal>L&apos;importation de plus loin viendra ensuite, quand les bases tiennent.</p>
          </div>
          <aside className="aside-card" data-reveal>
            <h3>Dans la plateforme à venir</h3>
            <ul>
              <li><Icon name="check" size={18} /><span>Catalogue des fournisseurs</span></li>
              <li><Icon name="check" size={18} /><span>Calcul de la marge</span></li>
              <li><Icon name="check" size={18} /><span>Boutique et suivi des commandes</span></li>
              <li><Icon name="check" size={18} /><span>Paiement Mobile Money et gains du vendeur</span></li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading center eyebrow="Soyons clairs" title="Ce qu'il faut savoir" />
          <div className="compare" data-reveal>
            <table>
              <tbody>
                {rules.map(([k, v]) => (
                  <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="section-note">Aucun revenu n&apos;est promis : il dépend du produit, du prix et de votre travail.</p>
        </div>
      </section>

      <section className="section" id="inscription">
        <div className="container signup">
          <div className="heading heading--center">
            <span className="eyebrow">Pré-inscription</span>
            <h2>Dites-nous ce qui vous intéresse</h2>
            <p>Nous vous écrivons quand le premier groupe démarre.</p>
          </div>
          <DropshippingForm />
        </div>
      </section>

      <section className="section section--soft" id="avis">
        <div className="container signup">
          <div className="heading heading--center">
            <span className="eyebrow">Votre avis</span>
            <h2>Cette idée vous plaît ?</h2>
            <p>Dites-nous ce qui vous aiderait, ce qui vous inquiète, ce que vous voudriez voir.</p>
          </div>
          <div className="react-row">
            <LikeButton slug="dropshipping" />
          </div>
          <Comments slug="dropshipping" />
          <OpinionForm slug="dropshipping" title="Le dropshipping" url={url} nexts={["Juste donner mon avis", "Je veux m'inscrire", "En parler avec vous"]} />
        </div>
      </section>
      <JsonLd data={ld} />
    </>
  );
}
