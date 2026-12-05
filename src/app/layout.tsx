import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Effects } from "@/components/Effects";
import { Monitoring } from "@/components/Monitoring";
import { JsonLd, WhatsAppFloat } from "@/components/ui";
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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Agence digitale au Cameroun : sites web et pub | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Digit Nexus, agence digitale au Cameroun : création de sites web, réseaux sociaux, publicité en ligne, logo et formation. Devis gratuit.",
  keywords: [
    "agence digitale Cameroun",
    "entreprise du numérique Cameroun",
    "entreprise informatique Cameroun",
    "agence web Douala",
    "agence web Yaoundé",
    "community manager Douala",
    "création de logo Cameroun",
    "boutique en ligne Mobile Money",
    "formation marketing digital Cameroun",
    "vendre sur WhatsApp Cameroun",
    "agence de communication digitale",
    "agence de marketing digital",
    "création site web Cameroun",
    "développeur web Cameroun",
    "site e-commerce Mobile Money",
    "gestion réseaux sociaux",
    "community manager Cameroun",
    "publicité Facebook Instagram",
    "référencement Google",
    "création de logo",
    "identité visuelle",
    "transformation digitale",
    "formation marketing digital",
    "accompagnement entrepreneurs Afrique",
    "Digit Nexus",
  ],
  category: "Agence digitale",
  formatDetection: { telephone: true, email: true },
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
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  // Codes de vérification : Google Search Console et Bing Webmaster Tools (Bing alimente aussi ChatGPT).
  // Collez-les dans les variables d'environnement Vercel, ou directement ici.
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION } : {}),
    ...(process.env.NEXT_PUBLIC_BING_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } } : {}),
  },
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
  alternateName: site.alternateNames,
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
  areaServed: site.areaServed.map((name) => ({ "@type": "Place", name })),
  knowsAbout: site.knowsAbout,
  knowsLanguage: ["fr"], // ajoutez "en" si vous servez aussi vos clients en anglais
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: site.phone,
    email: site.email,
    availableLanguage: ["French"],
    areaServed: site.countryCode,
  },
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
    <html lang="fr" className={`${inter.variable} ${poppins.variable}`} data-theme="light" suppressHydrationWarning>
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
        <Monitoring />
        <JsonLd data={organizationLd} />
        <JsonLd data={websiteLd} />
      </body>
    </html>
  );
}
