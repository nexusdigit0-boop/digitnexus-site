import type { Metadata } from "next";
import { site } from "./site";
import type { Lang } from "./i18n";

const keywordsFr = [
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
  ];

const keywordsEn = [
  "digital agency Cameroon",
  "IT company Cameroon",
  "web agency Douala",
  "web agency Yaoundé",
  "community manager Douala",
  "logo design Cameroon",
  "online shop Mobile Money",
  "digital marketing training Cameroon",
  "sell on WhatsApp Cameroon",
  "digital communication agency",
  "digital marketing agency",
  "website creation Cameroon",
  "web developer Cameroon",
  "e-commerce website Mobile Money",
  "social media management",
  "Facebook Instagram advertising",
  "Google SEO",
  "brand identity",
  "digital transformation",
  "support for entrepreneurs in Africa",
  "Digit Nexus",
];

/** Métadonnées générales du site (la page peut les compléter). */
export function siteMetadata(lang: Lang): Metadata {
  const en = lang === "en";
  const description = en
    ? "Digit Nexus, digital agency in Cameroon: website creation, social media, online advertising, logo design and training. Free quote."
    : "Digit Nexus, agence digitale au Cameroun : création de sites web, réseaux sociaux, publicité en ligne, logo et formation. Devis gratuit.";
  const root = en ? "/en/" : "/";
  const siteDescription = en
    ? "Digit Nexus is a digital agency in Cameroon: website creation, digital strategy, social media, online advertising, branding, training and support for entrepreneurs in Africa."
    : site.description;
  const shareTitle = en ? `${site.name} — Your digital partner` : `${site.name} — Votre partenaire digital`;
  return {
    metadataBase: new URL(site.url),
    title: {
      default: en ? `Digital agency in Cameroon: websites and ads | ${site.name}` : `Agence digitale au Cameroun : sites web et pub | ${site.name}`,
      template: `%s | ${site.name}`,
    },
    description,
    keywords: en ? keywordsEn : keywordsFr,
    category: en ? "Digital agency" : "Agence digitale",
    formatDetection: { telephone: true, email: true },
    applicationName: site.name,
    authors: [{ name: site.name }],
    alternates: { canonical: root, languages: { fr: "/", en: "/en/", "x-default": "/" } },
    openGraph: {
      type: "website",
      locale: en ? "en_US" : "fr_FR",
      alternateLocale: en ? "fr_FR" : "en_US",
      siteName: site.name,
      url: root,
      title: shareTitle,
      description: siteDescription,
      images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Digit Nexus — Entrepreneuriat digital | Connection" }],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description: siteDescription, images: ["/images/og.jpg"] },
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
}
