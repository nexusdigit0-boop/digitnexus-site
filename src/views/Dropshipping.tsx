import Image from "next/image";
import { images } from "@/lib/images";
import { site } from "@/lib/site";
import { type Lang, pick, withLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { Comments } from "@/components/Comments";
import { DropshippingForm } from "@/components/DropshippingForm";
import { Icon } from "@/components/Icon";
import { LikeButton } from "@/components/LikeButton";
import { OpinionForm } from "@/components/OpinionForm";
import { JsonLd, PageHero, SectionHeading } from "@/components/ui";

export const dropshippingMeta = (lang: Lang) =>
  pageMeta(lang, "/dropshipping/", {
    title: pick(lang, "Dropshipping au Cameroun : vendre sans stock", "Dropshipping in Cameroon: sell without stock"),
    description: pick(
      lang,
      "Vendez sans acheter de stock : le fournisseur envoie, vous gardez votre marge. Apprenez, vendez ou fournissez avec Digit Nexus. Inscrivez-vous et donnez votre avis.",
      "Sell without buying stock: the supplier ships, you keep your margin. Learn, sell or supply with Digit Nexus. Sign up and give your opinion.",
    ),
  });

const steps = {
  fr: [
    { title: "Choisir", text: "Vous prenez un produit chez un fournisseur.", img: "drop-choisir", alt: "Sacs en tissu wax colorés exposés sur un marché africain" },
    { title: "Vendre", text: "Vous le présentez sur WhatsApp ou les réseaux et vous trouvez le client.", img: "drop-vendre", alt: "Jeune femme en tenue wax qui présente ses articles en appel vidéo" },
    { title: "Envoyer", text: "Le fournisseur livre le client : vous n'avez rien à stocker.", img: "drop-envoyer", alt: "Chariot chargé de colis sur une route africaine" },
    { title: "Gagner", text: "Vous gardez la différence entre le prix d'achat et le prix de vente.", img: "drop-gagner", alt: "Vendeur souriant qui porte sa marchandise sur la tête" },
  ],
  en: [
    { title: "Choose", text: "You pick a product from a supplier.", img: "drop-choisir", alt: "Colourful wax-fabric bags displayed at an African market" },
    { title: "Sell", text: "You present it on WhatsApp or social media and find the customer.", img: "drop-vendre", alt: "Young woman in wax print presenting her items on a video call" },
    { title: "Ship", text: "The supplier delivers to the customer: you have nothing to store.", img: "drop-envoyer", alt: "Cart loaded with parcels on an African road" },
    { title: "Earn", text: "You keep the difference between the purchase price and the selling price.", img: "drop-gagner", alt: "Smiling seller carrying his goods on his head" },
  ],
};

const ways = {
  fr: [
    { title: "Apprendre", text: "Une formation pratique : choisir un produit, calculer sa marge, vendre, gérer les commandes.", img: "drop-apprendre", alt: "Jeune entrepreneure africaine qui appelle un fournisseur" },
    { title: "Vendre", text: "Une boutique à vous, avec des produits déjà prêts et des commandes suivies.", img: "drop-boutique", alt: "Étals de tomates et de produits sur un marché africain" },
    { title: "Fournir", text: "Vous avez des produits ? Des vendeurs les présentent et vous les envoyez.", img: "drop-fournir", alt: "Piles de tissus wax prêtes à être expédiées" },
  ],
  en: [
    { title: "Learn", text: "Practical training: choose a product, calculate your margin, sell, manage orders.", img: "drop-apprendre", alt: "Young African entrepreneur calling a supplier" },
    { title: "Sell", text: "A shop of your own, with ready-to-sell products and tracked orders.", img: "drop-boutique", alt: "Stalls of tomatoes and produce at an African market" },
    { title: "Supply", text: "Do you have products? Sellers present them and you ship them.", img: "drop-fournir", alt: "Piles of wax fabric ready to be shipped" },
  ],
};

const rules = {
  fr: [
    ["Délais", "Un fournisseur proche livre en quelques jours. Un produit venu de loin peut mettre des semaines : on le dit au client avant."],
    ["Marge réelle", "Prix d'achat, livraison, publicité et frais de paiement : on calcule avant de vendre, pas après."],
    ["Produits", "Pas de produits dangereux, contrefaits, ni de promesses de santé ou de guérison."],
    ["Paiement", "Mobile Money ou carte. Le paiement à la livraison demande des règles pour limiter les refus."],
    ["Retours", "Chaque produit a des conditions de retour claires, affichées avant l'achat."],
  ],
  en: [
    ["Delivery times", "A nearby supplier delivers in a few days. A product from far away can take weeks: we tell the customer beforehand."],
    ["Real margin", "Purchase price, delivery, advertising and payment fees: we calculate before selling, not after."],
    ["Products", "No dangerous or counterfeit products, and no health or cure claims."],
    ["Payment", "Mobile Money or card. Cash on delivery needs rules to limit refusals."],
    ["Returns", "Every product has clear return conditions, shown before purchase."],
  ],
};

export function DropshippingView({ lang }: { lang: Lang }) {
  const t = <T,>(fr: T, en: T) => pick(lang, fr, en);
  const url = `${site.url}${withLang(lang, "/dropshipping/")}`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: t("Dropshipping au Cameroun", "Dropshipping in Cameroon"),
    url,
    inLanguage: lang,
    isPartOf: { "@id": `${site.url}/#website` },
  };
  return (
    <>
      <PageHero
        title={t(<>Dropshipping : <span className="text-grad">vendre sans stock</span></>, <>Dropshipping: <span className="text-grad">sell without stock</span></>)}
        text={t("Vous présentez le produit, le fournisseur l'envoie. Vous gardez votre marge.", "You present the product, the supplier ships it. You keep your margin.")}
        photo={images.secteurs.commerce}
      />

      <section className="section">
        <div className="container">
          <SectionHeading center eyebrow={t("Le principe", "The principle")} title={t("Comment ça marche", "How it works")} />
          <ol className="steps">
            {steps[lang].map((s, i) => (
              <li className="step" key={s.img} data-reveal data-delay={i + 1}>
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
          <SectionHeading center eyebrow={t("Pour qui", "Who it is for")} title={t("Trois façons d'y entrer", "Three ways in")} />
          <div className="values values--three">
            {ways[lang].map((w, i) => (
              <div className="why-card" key={w.img} data-reveal data-delay={i + 1}>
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
            <span className="eyebrow" data-reveal>{t("Notre approche", "Our approach")}</span>
            <h2 data-reveal>{t("D'abord avec des fournisseurs d'ici", "First with local suppliers")}</h2>
            <p data-reveal>
              {t(
                "Un client qui attend un mois ne revient pas. Nous commençons avec des fournisseurs proches, qui ont déjà le stock et livrent vite. Nous testons avec peu de produits, nous vérifions que les clients achètent, puis nous grandissons.",
                "A customer who waits a month does not come back. We start with nearby suppliers who already have stock and deliver fast. We test with a few products, check that customers buy, then we grow.",
              )}
            </p>
            <p data-reveal>{t("L'importation de plus loin viendra ensuite, quand les bases tiennent.", "Importing from further away will come later, once the basics hold.")}</p>
          </div>
          <aside className="aside-card" data-reveal>
            <h3>{t("Dans la plateforme à venir", "In the upcoming platform")}</h3>
            <ul>
              <li><Icon name="check" size={18} /><span>{t("Catalogue des fournisseurs", "Supplier catalogue")}</span></li>
              <li><Icon name="check" size={18} /><span>{t("Calcul de la marge", "Margin calculation")}</span></li>
              <li><Icon name="check" size={18} /><span>{t("Boutique et suivi des commandes", "Shop and order tracking")}</span></li>
              <li><Icon name="check" size={18} /><span>{t("Paiement Mobile Money et gains du vendeur", "Mobile Money payment and seller earnings")}</span></li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading center eyebrow={t("Soyons clairs", "Let's be clear")} title={t("Ce qu'il faut savoir", "What you need to know")} />
          <div className="compare" data-reveal>
            <table>
              <tbody>
                {rules[lang].map(([k, v]) => (
                  <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="section-note">{t("Aucun revenu n'est promis : il dépend du produit, du prix et de votre travail.", "No income is promised: it depends on the product, the price and your work.")}</p>
        </div>
      </section>

      <section className="section" id="inscription">
        <div className="container signup">
          <div className="heading heading--center">
            <span className="eyebrow">{t("Pré-inscription", "Pre-registration")}</span>
            <h2>{t("Dites-nous ce qui vous intéresse", "Tell us what interests you")}</h2>
            <p>{t("Nous vous écrivons quand le premier groupe démarre.", "We will write to you when the first group starts.")}</p>
          </div>
          <DropshippingForm />
        </div>
      </section>

      <section className="section section--soft" id="avis">
        <div className="container signup">
          <div className="heading heading--center">
            <span className="eyebrow">{t("Votre avis", "Your opinion")}</span>
            <h2>{t("Cette idée vous plaît ?", "Do you like this idea?")}</h2>
            <p>{t("Dites-nous ce qui vous aiderait, ce qui vous inquiète, ce que vous voudriez voir.", "Tell us what would help you, what worries you, what you would like to see.")}</p>
          </div>
          <div className="react-row">
            <LikeButton slug="dropshipping" />
          </div>
          <Comments slug="dropshipping" />
          <OpinionForm
            slug="dropshipping"
            title={t("Le dropshipping", "Dropshipping")}
            url={url}
            nexts={{ fr: ["Juste donner mon avis", "Je veux m'inscrire", "En parler avec vous"], en: ["Just give my opinion", "I want to sign up", "Talk to you about it"] }}
          />
        </div>
      </section>
      <JsonLd data={ld} />
    </>
  );
}
