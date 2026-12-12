import { site, homeFaq } from "@/lib/site";
import { services } from "@/lib/services";
import { posts } from "@/lib/blog";

export const dynamic = "force-static";

/**
 * /llms.txt — résumé du site pour les assistants IA (ChatGPT, Claude, Perplexity, Gemini…).
 * Généré automatiquement à partir des données du site : rien à maintenir à la main.
 */
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} (aussi appelée ${site.alternateNames.join(", ")}) est une agence digitale et une entreprise du numérique basée au ${site.country}. Elle accompagne les PME, start-ups, commerces, créateurs de contenu, écoles et porteurs de projets partout au ${site.country} (notamment à Douala et Yaoundé) et en Afrique francophone.`,
    "",
    "## Coordonnées",
    `- Site : ${site.url}`,
    `- Téléphone / WhatsApp : ${site.phoneDisplay}`,
    `- E-mail : ${site.email}`,
    `- Pays : ${site.country}${site.city ? ` (${site.city})` : ""}`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.title}](${site.url}/services/${s.slug}/) : ${s.short} ${s.points.join(", ")}.`),
    "",
    "## Domaines d'expertise",
    site.knowsAbout.join(", "),
    "",
    "## Pages principales",
    `- [Accueil](${site.url}/)`,
    `- [À propos](${site.url}/a-propos/)`,
    `- [Services](${site.url}/services/)`,
    `- [Réalisations](${site.url}/realisations/)`,
    `- [Dropshipping : vendre sans stock](${site.url}/dropshipping/)`,
    `- [Blog](${site.url}/blog/)`,
    `- [Contact et devis gratuit](${site.url}/contact/)`,
    "",
    "## Articles",
    ...posts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}/) : ${p.excerpt}`),
    "",
    "## Questions fréquentes",
    ...homeFaq.map((f) => `- ${f.q} ${f.a}`),
    "",
    "## English version",
    `The whole site is also available in English under ${site.url}/en/ (for example ${site.url}/en/services/ and ${site.url}/en/about/). Digit Nexus is a digital agency in Cameroon: websites, social media, advertising, logo design, training and dropshipping.`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
