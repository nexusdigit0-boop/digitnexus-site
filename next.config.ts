import type { NextConfig } from "next";

/**
 * Export statique : `npm run build` produit le dossier `out/`
 * (HTML + CSS + JS simples) hébergeable PARTOUT :
 * Vercel, Netlify, Cloudflare Pages, cPanel, VPS Nginx/Apache…
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
