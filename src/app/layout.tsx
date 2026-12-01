import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Effects } from "@/components/Effects";
import { JsonLd, WhatsAppFloat } from "@/components/ui";
import { themeInitScript } from "@/lib/theme";

// Police Poppins hébergée dans le projet (src/fonts) : aucun appel à Google, ni au build ni chez le visiteur.
const poppins = localFont({
  src: [
    { path: "../fonts/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/poppins-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/poppins-700.woff2", weight: "700", style: "normal" },
    { path: "../fonts/poppins-800.woff2", weight: "800", style: "normal" },
  ],
  display: "swap",
  variable: "--font-poppins",
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Agence digitale : stratégie, réseaux sociaux, sites web | Cameroun`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "agence digitale Cameroun",
    "agence de communication digitale",
    "création site web Cameroun",
    "gestion réseaux sociaux",
    "marketing digital",
    "community manager",
    "création de logo",
    "formation marketing digital",
    "Digit Nexus",
  ],
  applicationName: site.name,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.name,
    url: "/",
    title: `${site.name} — Votre partenaire digital`,
    description: site.description,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Digit Nexus — Entrepreneuriat digital | Connection" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Votre partenaire digital`,
    description: site.description,
    images: ["/images/og.jpg"],
  },
  robots: { index: true, follow: true },
  // Après création de la propriété Google Search Console, collez ici le code de vérification :
  // verification: { google: "XXXXXXXX" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

const organizationLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": `${site.url}/#organisation`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/logo-mark.png`,
  image: `${site.url}/images/og.jpg`,
  slogan: site.tagline,
  description: site.description,
  email: site.email,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    addressCountry: site.countryCode,
    ...(site.city ? { addressLocality: site.city } : {}),
  },
  areaServed: { "@type": "Country", name: site.country },
  knowsLanguage: ["fr"],
  sameAs: Object.values(site.socials).filter(Boolean),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services Digit Nexus",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, url: `${site.url}/services/${s.slug}/` },
    })),
  },
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  inLanguage: "fr",
  publisher: { "@id": `${site.url}/#organisation` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={poppins.variable} data-theme="light" suppressHydrationWarning>
      <head>
        {/* Applique le thème (clair/sombre) avant l'affichage : pas de flash blanc. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a href="#contenu" className="skip-link">
          Aller au contenu
        </a>
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <Effects />
        <JsonLd data={organizationLd} />
        <JsonLd data={websiteLd} />
      </body>
    </html>
  );
}
