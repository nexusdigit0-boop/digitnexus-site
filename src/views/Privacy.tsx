import { site } from "@/lib/site";
import { PageHero } from "@/components/ui";
import { type Lang, pick } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const privacyMeta = (lang: Lang) =>
  pageMeta(lang, "/confidentialite/", {
    title: pick(lang, "Politique de confidentialité", "Privacy policy"),
    description: pick(
      lang,
      "Comment Digit Nexus traite vos données : formulaires, mesure d'audience, J'aime, commentaires et liens vers les services externes.",
      "How Digit Nexus handles your data: forms, audience measurement, likes, comments and links to external services.",
    ),
  });

// À faire relire par un juriste avant de considérer ce texte comme définitif.
export function PrivacyView({ lang }: { lang: Lang }) {
  const t = <T,>(fr: T, en: T) => pick(lang, fr, en);
  return (
    <>
      <PageHero
        title={t("Politique de confidentialité", "Privacy policy")}
        text={t("Vos données vous appartiennent. Voici comment nous les traitons.", "Your data belongs to you. Here is how we handle it.")}
      />
      <section className="section">
        <div className="container prose">
          <h2>{t("Données collectées", "Data collected")}</h2>
          <p>
            {t(
              "Ce site ne stocke aucune donnée sur un serveur. Lorsque vous remplissez le formulaire de contact, votre message s'ouvre dans WhatsApp et n'est envoyé qu'à votre initiative. Lorsque vous nous écrivez par e-mail ou WhatsApp, nous recevons les informations que vous choisissez de partager (nom, téléphone, e-mail, projet).",
              "This site does not store any data on a server. When you fill in the contact form, your message opens in WhatsApp and is only sent at your initiative. When you write to us by email or WhatsApp, we receive the information you choose to share (name, phone, email, project).",
            )}
          </p>

          <h2>{t("Utilisation", "Use")}</h2>
          <p>{t("Ces informations servent uniquement à :", "This information is used only to:")}</p>
          <ul>
            <li>{t("répondre à votre demande et vous envoyer un devis ;", "answer your request and send you a quote;")}</li>
            <li>{t("assurer le suivi de votre projet si vous devenez client.", "follow up on your project if you become a customer.")}</li>
          </ul>
          <p>{t("Elles ne sont jamais vendues, louées ni partagées à des fins commerciales.", "It is never sold, rented or shared for commercial purposes.")}</p>

          <h2>{t("Durée de conservation", "Retention period")}</h2>
          <p>{t("Vos échanges sont conservés le temps nécessaire au traitement de votre demande et au suivi de la relation commerciale.", "Your exchanges are kept for as long as needed to handle your request and follow up the business relationship.")}</p>

          <h2>{t("Vos droits", "Your rights")}</h2>
          <p>
            {t(
              "Vous pouvez demander à consulter, corriger ou supprimer vos données à tout moment en écrivant à ",
              "You can ask to view, correct or delete your data at any time by writing to ",
            )}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>

          <h2>{t("Cookies et mesure d'audience", "Cookies and audience measurement")}</h2>
          <p>
            {t(
              "Ce site n'utilise pas de cookies publicitaires. Pour mesurer sa fréquentation et sa vitesse, nous utilisons Vercel Web Analytics et Vercel Speed Insights : ces outils ne déposent aucun cookie et ne collectent que des statistiques anonymes et agrégées (pages vues, pays, type d'appareil, temps de chargement), sans identifier les visiteurs.",
              "This site does not use advertising cookies. To measure its traffic and speed, we use Vercel Web Analytics and Vercel Speed Insights: these tools set no cookies and only collect anonymous, aggregated statistics (page views, country, device type, loading time), without identifying visitors.",
            )}
          </p>

          <h2>{t("Bouton « J'aime »", "“Like” button")}</h2>
          <p>
            {t(
              "Votre choix est mémorisé dans votre navigateur. Si un compteur public est affiché, nous enregistrons uniquement le nombre total de « J'aime » par projet, sans nom ni identifiant. Le service d'hébergement de ce compteur (Supabase) traite techniquement l'adresse IP de la requête.",
              "Your choice is remembered in your browser. If a public counter is shown, we only record the total number of likes per project, with no name or identifier. The service hosting this counter (Supabase) technically processes the IP address of the request.",
            )}
          </p>

          <h2>{t("Commentaires", "Comments")}</h2>
          <p>
            {t(
              "Si vous publiez un commentaire, nous enregistrons votre nom, votre appréciation et votre texte. Il ne s'affiche qu'après vérification. Votre numéro WhatsApp n'est jamais publié. Écrivez-nous pour le faire retirer.",
              "If you post a comment, we record your name, your rating and your text. It only appears after review. Your WhatsApp number is never published. Write to us to have it removed.",
            )}
          </p>

          <h2>{t("Liens externes", "External links")}</h2>
          <p>
            {t(
              "Les boutons WhatsApp, Facebook et LinkedIn vous dirigent vers ces services, qui appliquent leurs propres politiques de confidentialité.",
              "The WhatsApp, Facebook and LinkedIn buttons take you to those services, which apply their own privacy policies.",
            )}
          </p>
        </div>
      </section>
    </>
  );
}
