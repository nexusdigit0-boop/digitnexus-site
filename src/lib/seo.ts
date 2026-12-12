import type { Metadata } from "next";
import { site } from "./site";
import { type Lang, withLang } from "./i18n";

/**
 * Métadonnées d'une page : titre, description, adresse canonique,
 * et liens « hreflang » vers l'autre langue (aide Google à servir la bonne version).
 */
export function pageMeta(
  lang: Lang,
  path: string,
  { title, description, extra }: { title: string; description: string; extra?: Metadata },
): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: withLang(lang, path),
      languages: { fr: withLang("fr", path), en: withLang("en", path), "x-default": withLang("fr", path) },
    },
    openGraph: { locale: lang === "en" ? "en_US" : "fr_FR", url: withLang(lang, path), title, description },
    ...extra,
  };
}
