import Link from "next/link";
import { whatsappLink } from "@/lib/site";
import { type Lang, pick, withLang } from "@/lib/i18n";
import { Icon, WhatsAppIcon, type IconName } from "./Icon";
import { Poles } from "./Poles";
import { SocialHub } from "./SocialHub";
import { FormationPrices } from "./FormationPrices";
import { SectionHeading } from "./ui";
import type { Service } from "@/lib/services";

/**
 * Chaque service a SA mise en page : on y répond à ses propres questions
 * (à quoi ça sert, ce que ça contient, qui paie quoi, comment cela rapporte).
 */

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="compare" data-reveal>
      <table>
        <thead>
          <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              <th scope="row">{r[0]}</th>
              {r.slice(1).map((c, i) => <td key={c} data-label={head[i + 1]}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Cards({ items, cols = "values" }: { items: { icon: IconName; title: string; text: string }[]; cols?: "values" | "why-grid" }) {
  return (
    <div className={cols}>
      {items.map((c, i) => (
        <div className="why-card" key={c.title} data-reveal data-delay={i + 1}>
          <div className="why-card__icon"><Icon name={c.icon} size={24} /></div>
          <h3>{c.title}</h3>
          <p>{c.text}</p>
        </div>
      ))}
    </div>
  );
}

function Visibility({ service, lang }: { service: Service; lang: Lang }) {
  const t = <T,>(fr: T, en: T) => pick(lang, fr, en);
  return (
    <>
      {service.poles && <Poles poles={service.poles} lang={lang} />}
      <SocialHub />
      <section className="section">
        <div className="container">
          <SectionHeading center eyebrow={t("Transparence", "Transparency")} title={t("Où va votre argent ?", "Where does your money go?")} />
          <Cards cols="why-grid" items={[
            { icon: "users", title: t("Notre travail", "Our work"), text: t("Plan, contenus, visuels et réponses : vous le payez à Digit Nexus, sur devis.", "Plan, content, visuals and replies: you pay Digit Nexus for it, on a quote.") },
            { icon: "megaphone", title: t("Le budget publicité", "The ad budget"), text: t("Il va à Meta ou Google. Vous le fixez, et vous pouvez l'arrêter.", "It goes to Meta or Google. You set it, and you can stop it.") },
            { icon: "money", title: t("Vos ventes", "Your sales"), text: t("Elles restent à vous. On compare chaque mois ce qui est dépensé et ce qui rentre.", "They stay yours. Each month we compare what is spent and what comes in.") },
          ]} />
        </div>
      </section>
    </>
  );
}

function Websites({ lang }: { lang: Lang }) {
  const t = <T,>(fr: T, en: T) => pick(lang, fr, en);
  return (
    <>
      <section className="section">
        <div className="container">
          <SectionHeading center eyebrow={t("Choisir", "Choose")} title={t("Quel site pour quel but ?", "Which site for which goal?")} />
          <Table
            head={t(["Type", "Il sert à", "Il contient", "Il se rentabilise par"], ["Type", "What it is for", "What it contains", "How it pays off"])}
            rows={t(
              [
                ["Site vitrine", "Rassurer et être trouvé", "Présentation, offres, contact WhatsApp", "Les demandes de clients"],
                ["Boutique en ligne", "Vendre sans être au comptoir", "Catalogue, panier, paiement Mobile Money et carte", "Chaque commande"],
                ["Page de vente", "Lancer une seule offre", "Argumentaire, preuves, bouton d'achat", "La publicité qui y conduit"],
                ["Application web", "Gérer une activité", "Comptes, tableau de bord, rôles", "Le temps gagné ou l'abonnement"],
              ],
              [
                ["Showcase site", "Reassure and be found", "Presentation, offers, WhatsApp contact", "Customer enquiries"],
                ["Online shop", "Sell without being at the counter", "Catalogue, basket, Mobile Money and card payment", "Every order"],
                ["Sales page", "Launch a single offer", "Pitch, proof, buy button", "The advertising that leads to it"],
                ["Web application", "Run an activity", "Accounts, dashboard, roles", "The time saved or the subscription"],
              ],
            )}
          />
        </div>
      </section>
      <section className="section section--soft">
        <div className="container about">
          <div>
            <span className="eyebrow" data-reveal>{t("Le chantier", "The project")}</span>
            <h2 data-reveal>{t("De 2 à 8 semaines, sans surprise", "From 2 to 8 weeks, no surprises")}</h2>
            <ol className="timeline" data-reveal>
              <li><b>{t("Cadrage", "Scoping")}</b><p>{t("Vous donnez textes et photos, nous fixons le périmètre. Acompte de 40 %.", "You provide texts and photos, we set the scope. 40% deposit.")}</p></li>
              <li><b>{t("Maquettes", "Mock-ups")}</b><p>{t("Rien n'est programmé avant votre accord.", "Nothing is built before you approve.")}</p></li>
              <li><b>{t("Développement", "Development")}</b><p>{t("Vous suivez l'avancement sur une adresse de test.", "You follow progress on a test address.")}</p></li>
              <li><b>{t("Mise en ligne", "Launch")}</b><p>{t("Solde de 60 %, domaine, HTTPS et déclaration à Google.", "60% balance, domain, HTTPS and registration with Google.")}</p></li>
            </ol>
          </div>
          <aside className="aside-card" data-reveal>
            <h3>{t("Les frais qui reviennent", "Recurring costs")}</h3>
            <ul>
              <li><Icon name="globe" size={18} /><span>{t("Nom de domaine : chaque année", "Domain name: every year")}</span></li>
              <li><Icon name="shield" size={18} /><span>{t("Hébergement et entretien : selon le site", "Hosting and upkeep: depends on the site")}</span></li>
              <li><Icon name="money" size={18} /><span>{t("Paiement en ligne : une commission du prestataire sur chaque vente", "Online payment: a commission from the provider on each sale")}</span></li>
            </ul>
            <a className="btn btn--primary" href={whatsappLink(t("Bonjour Digit Nexus, je veux un devis pour un site.", "Hello Digit Nexus, I would like a quote for a website."))} target="_blank" rel="noopener">
              <WhatsAppIcon size={20} /> {t("Chiffrer mon site", "Price my website")}
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}

function Monetisation({ lang }: { lang: Lang }) {
  const t = <T,>(fr: T, en: T) => pick(lang, fr, en);
  return (
    <>
      <section className="section">
        <div className="container">
          <SectionHeading center eyebrow={t("Le circuit", "The path")} title={t("Comment l'argent arrive", "How the money arrives")} />
          <ol className="steps">
            {t(
              [
                ["Contenu", "Vos publications attirent."],
                ["Confiance", "Vos preuves rassurent."],
                ["Offre", "Une page ou un message propose."],
                ["Paiement", "Mobile Money ou carte, puis relance."],
              ],
              [
                ["Content", "Your posts attract."],
                ["Trust", "Your proof reassures."],
                ["Offer", "A page or a message makes the offer."],
                ["Payment", "Mobile Money or card, then follow-up."],
              ],
            ).map(([t, d], i) => (
              <li className="step" key={t} data-reveal data-delay={i + 1}>
                <div className="step__num">{i + 1}</div>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section section--soft">
        <div className="container">
          <SectionHeading center eyebrow={t("Sources de revenus", "Sources of income")} title={t("Quatre chemins possibles", "Four possible paths")} />
          <Table
            head={t(["Chemin", "Qui vous paie", "Il vous faut", "Nous préparons"], ["Path", "Who pays you", "What you need", "What we prepare"])}
            rows={t(
              [
                ["Produit digital", "Vos abonnés", "Un savoir utile", "Le produit, le prix, la page"],
                ["Prestation ou coaching", "Un client à la fois", "Une compétence prouvée", "L'offre et la prise de rendez-vous"],
                ["Affiliation", "Le vendeur, en commission", "Un public qui vous écoute", "Le choix des produits et le suivi"],
                ["Partenariat de marque", "L'entreprise", "Des chiffres présentables", "Votre dossier et la négociation"],
              ],
              [
                ["Digital product", "Your followers", "Useful knowledge", "The product, the price, the page"],
                ["Service or coaching", "One customer at a time", "A proven skill", "The offer and appointment booking"],
                ["Affiliate marketing", "The seller, by commission", "An audience that listens to you", "Choosing products and follow-up"],
                ["Brand partnership", "The company", "Presentable figures", "Your file and the negotiation"],
              ],
            )}
          />
          <p className="section-note">
            {t(
              "La rémunération directe par les plateformes (publicités sur les vidéos) n'est pas ouverte partout, notamment au Cameroun selon les cas : nous construisons des revenus qui n'en dépendent pas.",
              "Direct payment by platforms (ads on videos) is not open everywhere, including Cameroon in some cases: we build income that does not depend on it.",
            )}
          </p>
        </div>
      </section>
    </>
  );
}

function Training({ lang }: { lang: Lang }) {
  const t = <T,>(fr: T, en: T) => pick(lang, fr, en);
  return (
    <>
      <FormationPrices lang={lang} />
      <section className="section section--soft">
        <div className="container">
          <SectionHeading center eyebrow={t("Après la formation", "After the training")} title={t("Ce que la compétence permet", "What the skill makes possible")} />
          <Table
            head={t(["Vous apprenez", "Vous pouvez proposer", "Qui achète"], ["You learn", "You can offer", "Who buys"])}
            rows={t(
              [
                ["WhatsApp Business", "Catalogue et relances", "Boutiques et restaurants"],
                ["Publicité Meta", "Campagnes gérées au mois", "Petites entreprises"],
                ["Vidéo au téléphone", "Vidéos courtes", "Marques et événements"],
                ["Pack complet", "Gestion de présence en ligne", "Entreprises sans équipe dédiée"],
              ],
              [
                ["WhatsApp Business", "Catalogue and follow-ups", "Shops and restaurants"],
                ["Meta advertising", "Campaigns managed monthly", "Small businesses"],
                ["Phone video", "Short videos", "Brands and events"],
                ["Full pack", "Online presence management", "Companies without a dedicated team"],
              ],
            )}
          />
          <p className="section-note">{t("Les revenus dépendent de votre travail et de votre marché : aucun montant n'est promis.", "Income depends on your work and your market: no amount is promised.")}</p>
          <div className="center">
            <Link className="btn btn--primary" href={withLang(lang, "/dropshipping/")}>
              {t("Le dropshipping vous intéresse ?", "Interested in dropshipping?")} <Icon name="arrow" size={18} />
            </Link>
            <Link className="btn btn--outline" href={withLang(lang, "/blog/reseaux-sociaux-clients/")} style={{ marginLeft: 12 }}>
              {t("Lire gratuitement : transformer ses abonnés en clients", "Read for free: turning followers into customers")} <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Support({ lang }: { lang: Lang }) {
  const t = <T,>(fr: T, en: T) => pick(lang, fr, en);
  return (
    <>
      <section className="section">
        <div className="container about">
          <div>
            <span className="eyebrow" data-reveal>{t("Feuille de route", "Roadmap")}</span>
            <h2 data-reveal>{t("Une étape, un résultat concret", "One step, one concrete result")}</h2>
            <ol className="timeline" data-reveal>
              <li><b>{t("Idée", "Idea")}</b><p>{t("Vous repartez avec le problème et le client visé, écrits noir sur blanc.", "You leave with the problem and the target customer written down in black and white.")}</p></li>
              <li><b>{t("Offre", "Offer")}</b><p>{t("Un prix, un coût de revient et une marge calculés.", "A price, a cost price and a margin, calculated.")}</p></li>
              <li><b>{t("Essai", "Test")}</b><p>{t("Les premières personnes testent avant la grosse dépense.", "The first people test it before the big spend.")}</p></li>
              <li><b>{t("Lancement", "Launch")}</b><p>{t("Un calendrier, des supports et des contacts à relancer.", "A calendar, materials and contacts to follow up.")}</p></li>
              <li><b>{t("Suivi", "Follow-up")}</b><p>{t("Les chiffres des premières semaines, puis les corrections.", "The figures from the first weeks, then the corrections.")}</p></li>
            </ol>
          </div>
          <aside className="aside-card" data-reveal>
            <h3>{t("Qui fait quoi", "Who does what")}</h3>
            <ul>
              <li><Icon name="rocket" size={18} /><span>{t("Vous : décider, vendre, tenir le rythme.", "You: decide, sell, keep the pace.")}</span></li>
              <li><Icon name="compass" size={18} /><span>{t("Nous : structurer, relire, corriger.", "Us: structure, review, correct.")}</span></li>
              <li><Icon name="users" size={18} /><span>{t("La communauté : avis, entraide, mises en relation.", "The community: feedback, mutual help, introductions.")}</span></li>
            </ul>
            <a className="btn btn--primary" href={whatsappLink(t("Bonjour Digit Nexus, je veux être accompagné sur mon projet.", "Hello Digit Nexus, I would like support with my project."))} target="_blank" rel="noopener">
              <WhatsAppIcon size={20} /> {t("Faire le point", "Review my situation")}
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}

export function ServiceBody({ service, lang = "fr" }: { service: Service; lang?: Lang }) {
  switch (service.slug) {
    case "visibilite-360": return <Visibility service={service} lang={lang} />;
    case "sites-web": return <Websites lang={lang} />;
    case "monetisation": return <Monetisation lang={lang} />;
    case "formations-coaching": return <Training lang={lang} />;
    default: return <Support lang={lang} />;
  }
}
