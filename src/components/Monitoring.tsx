"use client";

import { useEffect } from "react";

/**
 * MONITORING (gratuit, sans cookies, respectueux de la vie privée)
 *  - Vercel Web Analytics : nombre de visiteurs, pages vues, pays, appareils, sources de trafic
 *  - Vercel Speed Insights : vitesse réelle du site chez vos visiteurs (Core Web Vitals, critère Google)
 *
 * À activer une fois dans Vercel : projet → onglet « Analytics » → Enable,
 * puis onglet « Speed Insights » → Enable. Rien d'autre à faire.
 * Les scripts ne se chargent qu'en ligne (pas sur votre ordinateur en local).
 */
export function Monitoring() {
  useEffect(() => {
    const host = window.location.hostname;
    if (host === "localhost" || host === "127.0.0.1") return;
    const w = window as unknown as { va?: (...a: unknown[]) => void; vaq?: unknown[]; si?: (...a: unknown[]) => void; siq?: unknown[] };
    w.va = w.va || ((...a: unknown[]) => (w.vaq = w.vaq || []).push(a));
    w.si = w.si || ((...a: unknown[]) => (w.siq = w.siq || []).push(a));
    for (const src of ["/_vercel/insights/script.js", "/_vercel/speed-insights/script.js"]) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const s = document.createElement("script");
      s.src = src;
      s.defer = true;
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
