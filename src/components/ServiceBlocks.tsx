import Link from "next/link";
import { whatsappLink } from "@/lib/site";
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

function Visibility({ service }: { service: Service }) {
  return (
    <>
      {service.poles && <Poles poles={service.poles} />}
      <SocialHub />
      <section className="section">
        <div className="container">
          <SectionHeading center eyebrow="Transparence" title="Où va votre argent ?" />
          <Cards cols="why-grid" items={[
            { icon: "users", title: "Notre travail", text: "Plan, contenus, visuels et réponses : vous le payez à Digit Nexus, sur devis." },
            { icon: "megaphone", title: "Le budget publicité", text: "Il va à Meta ou Google. Vous le fixez, et vous pouvez l'arrêter." },
            { icon: "money", title: "Vos ventes", text: "Elles restent à vous. On compare chaque mois ce qui est dépensé et ce qui rentre." },
          ]} />
        </div>
      </section>
    </>
  );
}

function Websites() {
  return (
    <>
      <section className="section">
        <div className="container">
          <SectionHeading center eyebrow="Choisir" title="Quel site pour quel but ?" />
          <Table
            head={["Type", "Il sert à", "Il contient", "Il se rentabilise par"]}
            rows={[
              ["Site vitrine", "Rassurer et être trouvé", "Présentation, offres, contact WhatsApp", "Les demandes de clients"],
              ["Boutique en ligne", "Vendre sans être au comptoir", "Catalogue, panier, paiement Mobile Money et carte", "Chaque commande"],
              ["Page de vente", "Lancer une seule offre", "Argumentaire, preuves, bouton d'achat", "La publicité qui y conduit"],
              ["Application web", "Gérer une activité", "Comptes, tableau de bord, rôles", "Le temps gagné ou l'abonnement"],
            ]}
          />
        </div>
      </section>
      <section className="section section--soft">
        <div className="container about">
          <div>
            <span className="eyebrow" data-reveal>Le chantier</span>
            <h2 data-reveal>De 2 à 8 semaines, sans surprise</h2>
            <ol className="timeline" data-reveal>
              <li><b>Cadrage</b><p>Vous donnez textes et photos, nous fixons le périmètre. Acompte de 40 %.</p></li>
              <li><b>Maquettes</b><p>Rien n'est programmé avant votre accord.</p></li>
              <li><b>Développement</b><p>Vous suivez l'avancement sur une adresse de test.</p></li>
              <li><b>Mise en ligne</b><p>Solde de 60 %, domaine, HTTPS et déclaration à Google.</p></li>
            </ol>
          </div>
          <aside className="aside-card" data-reveal>
            <h3>Les frais qui reviennent</h3>
            <ul>
              <li><Icon name="globe" size={18} /><span>Nom de domaine : chaque année</span></li>
              <li><Icon name="shield" size={18} /><span>Hébergement et entretien : selon le site</span></li>
              <li><Icon name="money" size={18} /><span>Paiement en ligne : une commission du prestataire sur chaque vente</span></li>
            </ul>
            <a className="btn btn--primary" href={whatsappLink("Bonjour Digit Nexus, je veux un devis pour un site.")} target="_blank" rel="noopener">
              <WhatsAppIcon size={20} /> Chiffrer mon site
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}

function Monetisation() {
  return (
    <>
      <section className="section">
        <div className="container">
          <SectionHeading center eyebrow="Le circuit" title="Comment l'argent arrive" />
          <ol className="steps">
            {[
              ["Contenu", "Vos publications attirent."],
              ["Confiance", "Vos preuves rassurent."],
              ["Offre", "Une page ou un message propose."],
              ["Paiement", "Mobile Money ou carte, puis relance."],
            ].map(([t, d], i) => (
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
          <SectionHeading center eyebrow="Sources de revenus" title="Quatre chemins possibles" />
          <Table
            head={["Chemin", "Qui vous paie", "Il vous faut", "Nous préparons"]}
            rows={[
              ["Produit digital", "Vos abonnés", "Un savoir utile", "Le produit, le prix, la page"],
              ["Prestation ou coaching", "Un client à la fois", "Une compétence prouvée", "L'offre et la prise de rendez-vous"],
              ["Affiliation", "Le vendeur, en commission", "Un public qui vous écoute", "Le choix des produits et le suivi"],
              ["Partenariat de marque", "L'entreprise", "Des chiffres présentables", "Votre dossier et la négociation"],
            ]}
          />
          <p className="section-note">
            La rémunération directe par les plateformes (publicités sur les vidéos) n&apos;est pas ouverte partout, notamment au
            Cameroun selon les cas : nous construisons des revenus qui n&apos;en dépendent pas.
          </p>
        </div>
      </section>
    </>
  );
}

function Training() {
  return (
    <>
      <FormationPrices />
      <section className="section section--soft">
        <div className="container">
          <SectionHeading center eyebrow="Après la formation" title="Ce que la compétence permet" />
          <Table
            head={["Vous apprenez", "Vous pouvez proposer", "Qui achète"]}
            rows={[
              ["WhatsApp Business", "Catalogue et relances", "Boutiques et restaurants"],
              ["Publicité Meta", "Campagnes gérées au mois", "Petites entreprises"],
              ["Vidéo au téléphone", "Vidéos courtes", "Marques et événements"],
              ["Pack complet", "Gestion de présence en ligne", "Entreprises sans équipe dédiée"],
            ]}
          />
          <p className="section-note">Les revenus dépendent de votre travail et de votre marché : aucun montant n&apos;est promis.</p>
          <div className="center">
            <Link className="btn btn--primary" href="/dropshipping/">
              Le dropshipping vous intéresse ? <Icon name="arrow" size={18} />
            </Link>
            <Link className="btn btn--outline" href="/blog/reseaux-sociaux-clients/" style={{ marginLeft: 12 }}>
              Lire gratuitement : transformer ses abonnés en clients <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Support() {
  return (
    <>
      <section className="section">
        <div className="container about">
          <div>
            <span className="eyebrow" data-reveal>Feuille de route</span>
            <h2 data-reveal>Une étape, un résultat concret</h2>
            <ol className="timeline" data-reveal>
              <li><b>Idée</b><p>Vous repartez avec le problème et le client visé, écrits noir sur blanc.</p></li>
              <li><b>Offre</b><p>Un prix, un coût de revient et une marge calculés.</p></li>
              <li><b>Essai</b><p>Les premières personnes testent avant la grosse dépense.</p></li>
              <li><b>Lancement</b><p>Un calendrier, des supports et des contacts à relancer.</p></li>
              <li><b>Suivi</b><p>Les chiffres des premières semaines, puis les corrections.</p></li>
            </ol>
          </div>
          <aside className="aside-card" data-reveal>
            <h3>Qui fait quoi</h3>
            <ul>
              <li><Icon name="rocket" size={18} /><span>Vous : décider, vendre, tenir le rythme.</span></li>
              <li><Icon name="compass" size={18} /><span>Nous : structurer, relire, corriger.</span></li>
              <li><Icon name="users" size={18} /><span>La communauté : avis, entraide, mises en relation.</span></li>
            </ul>
            <a className="btn btn--primary" href={whatsappLink("Bonjour Digit Nexus, je veux être accompagné sur mon projet.")} target="_blank" rel="noopener">
              <WhatsAppIcon size={20} /> Faire le point
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}

export function ServiceBody({ service }: { service: Service }) {
  switch (service.slug) {
    case "visibilite-360": return <Visibility service={service} />;
    case "sites-web": return <Websites />;
    case "monetisation": return <Monetisation />;
    case "formations-coaching": return <Training />;
    default: return <Support />;
  }
}
