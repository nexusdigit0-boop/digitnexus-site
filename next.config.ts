import type { NextConfig } from "next";

/**
 * Export statique : `npm run build` produit le dossier `out/`
 * (HTML + CSS + JS simples) hébergeable PARTOUT :
 * Vercel, Netlify, Cloudflare Pages, cPanel, VPS Nginx/Apache…
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    // Chargeur maison : sert la version 480 / 960 / 1600 px adaptée à l'écran (voir src/lib/imageLoader.ts)
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts",
    deviceSizes: [480, 960, 1600],
    imageSizes: [240],
  },
  poweredByHeader: false,
  // Deux layouts racine (français / anglais) : la page 404 est alors globale.
  experimental: { globalNotFound: true },
};

export default nextConfig;
