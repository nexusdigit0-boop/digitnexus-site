import { site, whatsappLink } from "./site";
import type { Project } from "./projects";

/** Identifiant d'un travail pour les J'aime et les commentaires. */
export const slugify = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);

export function projectTarget(p: Project) {
  const page = p.link?.match(/^\/projets\/([^/]+)\//)?.[1];
  return {
    slug: page ?? slugify(p.title),
    title: p.title,
    url: page ? `${site.url}/projets/${page}/` : `${site.url}/realisations/#${p.section}`,
  };
}

export const orderLink = (title: string, url: string, lang: "fr" | "en" = "fr") =>
  whatsappLink(lang === "en" ? `Hello Digit Nexus, I want this product: ${title}.\n${url}` : `Bonjour Digit Nexus, je veux ce produit : ${title}.\n${url}`);
