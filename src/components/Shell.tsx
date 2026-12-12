import type { Viewport } from "next";
import localFont from "next/font/local";
import "../app/globals.css";
import { site, siteText } from "@/lib/site";
import { getServices } from "@/lib/services";
import { type Lang, pick, withLang } from "@/lib/i18n";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Effects } from "@/components/Effects";
import { Monitoring } from "@/components/Monitoring";
import { JsonLd, WhatsAppFloat } from "@/components/ui";
import { LangProvider } from "@/components/LangProvider";
import { themeInitScript } from "@/lib/theme";

// Polices hébergées dans le projet (src/fonts) : aucun appel à Google, ni au build ni chez le visiteur.
// Inter pour le texte, Poppins (la police du logo) pour les titres et les boutons.
const inter = localFont({
  src: "../fonts/inter.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});
const poppins = localFont({
  src: [
    { path: "../fonts/poppins-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/poppins-700.woff2", weight: "700", style: "normal" },
    { path: "../fonts/poppins-800.woff2", weight: "800", style: "normal" },
  ],
  display: "swap",
  variable: "--font-poppins",
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

function organizationLd(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${site.url}/#organisation`,
    name: site.name,
    alternateName: site.alternateNames,
    url: site.url,
    logo: `${site.url}/images/logo-mark.png`,
    image: `${site.url}/images/og.jpg`,
    slogan: site.tagline,
    description: siteText.description[lang],
    email: site.email,
    telephone: site.phone,
    address: {
      "@type": "PostalAddress",
      addressCountry: site.countryCode,
      ...(site.city ? { addressLocality: site.city } : {}),
    },
    areaServed: siteText.areaServed[lang].map((name) => ({ "@type": "Place", name })),
    knowsAbout: site.knowsAbout,
    knowsLanguage: ["fr", "en"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: site.phone,
      email: site.email,
      availableLanguage: ["French", "English"],
      areaServed: site.countryCode,
    },
    sameAs: Object.values(site.socials).filter(Boolean),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: pick(lang, "Services Digit Nexus", "Digit Nexus services"),
      itemListElement: getServices(lang).map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: `${site.url}${withLang(lang, `/services/${s.slug}/`)}` },
      })),
    },
  };
}

function websiteLd(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: lang,
    publisher: { "@id": `${site.url}/#organisation` },
  };
}

/** Page complète (html, en-tête, pied de page) dans la langue demandée. */
export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${inter.variable} ${poppins.variable}`} data-theme="light" suppressHydrationWarning>
      <head>
        {/* Applique le thème (clair/sombre) avant l'affichage : pas de flash blanc. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <LangProvider lang={lang}>
          <a href="#contenu" className="skip-link">
            {pick(lang, "Aller au contenu", "Skip to content")}
          </a>
          <Header />
          <main id="contenu">{children}</main>
          <Footer lang={lang} />
          <WhatsAppFloat lang={lang} />
          <Effects />
          <Monitoring />
          <JsonLd data={organizationLd(lang)} />
          <JsonLd data={websiteLd(lang)} />
        </LangProvider>
      </body>
    </html>
  );
}
