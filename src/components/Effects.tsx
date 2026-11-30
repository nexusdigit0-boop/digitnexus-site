"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Effets globaux, ~1 Ko de JS :
 *  - [data-reveal]  : apparition au défilement (IntersectionObserver)
 *  - [data-count]   : compteur animé quand le chiffre devient visible
 * Respecte le réglage « réduire les animations » du système.
 */
export function Effects() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealEls = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)");
    const countEls = document.querySelectorAll<HTMLElement>("[data-count]");

    if (reduce || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      countEls.forEach((el) => (el.textContent = el.dataset.count ?? ""));
      return;
    }

    const animateCount = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      const duration = 1400;
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          if (el.dataset.count !== undefined) animateCount(el);
          else el.classList.add("is-visible");
          io.unobserve(el);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );

    revealEls.forEach((el) => io.observe(el));
    countEls.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
