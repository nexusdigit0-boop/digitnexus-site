/**
 * Langues du site : français (par défaut, à la racine) et anglais (sous /en/).
 * Les adresses (slugs) sont identiques dans les deux langues : /services/sites-web/ ↔ /en/services/sites-web/.
 */
export type Lang = "fr" | "en";
export const langs: Lang[] = ["fr", "en"];

/** Un texte dans les deux langues. */
export type L<T = string> = { fr: T; en: T };

/** Choisit le texte de la langue courante : pick(lang, "Bonjour", "Hello"). */
export function pick<T>(lang: Lang, fr: T, en: T): T {
  return lang === "en" ? en : fr;
}

/** Lit une valeur bilingue : loc(lang, { fr: "…", en: "…" }). */
export function loc<T>(lang: Lang, v: L<T>): T {
  return v[lang];
}

/** Premier segment d'adresse : français → anglais (les autres segments restent identiques). */
const enSegments: Record<string, string> = {
  "a-propos": "about",
  carrieres: "careers",
  confidentialite: "privacy",
  "mentions-legales": "legal-notice",
  realisations: "our-work",
  comptes: "accounts",
  projets: "projects",
};
const frSegments = Object.fromEntries(Object.entries(enSegments).map(([fr, en]) => [en, fr]));

/** Adresse d'une page dans une langue : withLang("en", "/a-propos/") → "/en/about/". Part toujours d'une adresse française. */
export function withLang(lang: Lang, path: string): string {
  if (lang === "fr") return path;
  if (path === "/") return "/en/";
  const [first, ...rest] = path.replace(/^\//, "").split("/");
  return `/en/${[enSegments[first] ?? first, ...rest].join("/")}`;
}

/** Langue d'une adresse (« /en/… » = anglais). */
export function langOf(pathname: string): Lang {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";
}

/** Adresse française d'une adresse (retire /en et remet le segment français). */
export function frPath(pathname: string): string {
  if (langOf(pathname) === "fr") return pathname;
  const rest = pathname.replace(/^\/en\/?/, "");
  if (!rest) return "/";
  const [first, ...others] = rest.split("/");
  return `/${[frSegments[first] ?? first, ...others].join("/")}`;
}

/** La même page dans l'autre langue. */
export function switchPath(pathname: string, to: Lang): string {
  const fr = frPath(pathname);
  return withLang(to, fr.endsWith("/") ? fr : `${fr}/`);
}
