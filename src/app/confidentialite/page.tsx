import type { Metadata } from "next";
import { site } from "@/lib/site";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Comment Digit Nexus traite vos données : formulaires, mesure d'audience, J'aime, commentaires et liens vers les services externes.",
  alternates: { canonical: "/confidentialite/" },
};

// À faire relire par un juriste avant de considérer ce texte comme définitif.
export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Informations" title="Politique de confidentialité" text="Vos données vous appartiennent. Voici comment nous les traitons." />
      <section className="section">
        <div className="container prose">
          <h2>Données collectées</h2>
          <p>
            Ce site ne stocke aucune donnée sur un serveur. Lorsque vous remplissez le formulaire de contact, votre message
            s&apos;ouvre dans WhatsApp et n&apos;est envoyé qu&apos;à votre initiative. Lorsque vous nous écrivez par e-mail ou
            WhatsApp, nous recevons les informations que vous choisissez de partager (nom, téléphone, e-mail, projet).
          </p>

          <h2>Utilisation</h2>
          <p>Ces informations servent uniquement à :</p>
          <ul>
            <li>répondre à votre demande et vous envoyer un devis ;</li>
            <li>assurer le suivi de votre projet si vous devenez client.</li>
          </ul>
          <p>Elles ne sont jamais vendues, louées ni partagées à des fins commerciales.</p>

          <h2>Durée de conservation</h2>
          <p>Vos échanges sont conservés le temps nécessaire au traitement de votre demande et au suivi de la relation commerciale.</p>

          <h2>Vos droits</h2>
          <p>
            Vous pouvez demander à consulter, corriger ou supprimer vos données à tout moment en écrivant à{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>

          <h2>Cookies et mesure d&apos;audience</h2>
          <p>
            Ce site n&apos;utilise pas de cookies publicitaires. Pour mesurer sa fréquentation et sa vitesse, nous utilisons
            Vercel Web Analytics et Vercel Speed Insights : ces outils ne déposent aucun cookie et ne collectent que des
            statistiques anonymes et agrégées (pages vues, pays, type d&apos;appareil, temps de chargement), sans identifier
            les visiteurs.
          </p>

          <h2>Bouton « J&apos;aime »</h2>
          <p>
            Votre choix est mémorisé dans votre navigateur. Si un compteur public est affiché, nous enregistrons
            uniquement le nombre total de « J&apos;aime » par projet, sans nom ni identifiant. Le service d&apos;hébergement
            de ce compteur (Supabase) traite techniquement l&apos;adresse IP de la requête.
          </p>

          <h2>Commentaires</h2>
          <p>
            Si vous publiez un commentaire, nous enregistrons votre nom, votre appréciation et votre texte. Il ne s&apos;affiche
            qu&apos;après vérification. Votre numéro WhatsApp n&apos;est jamais publié. Écrivez-nous pour le faire retirer.
          </p>

          <h2>Liens externes</h2>
          <p>
            Les boutons WhatsApp, Facebook et LinkedIn vous dirigent vers ces services, qui appliquent leurs propres politiques
            de confidentialité.
          </p>
        </div>
      </section>
    </>
  );
}
