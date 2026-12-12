"use client";

/**
 * Bouton thème clair / sombre.
 * - Par défaut : suit le réglage du téléphone ou de l'ordinateur du visiteur.
 * - Après un clic : le choix est mémorisé dans le navigateur (localStorage).
 * Le thème est appliqué avant l'affichage par le script de src/lib/theme.ts.
 */
import { THEME_KEY } from "@/lib/theme";
import { pick } from "@/lib/i18n";
import { useLang } from "./LangProvider";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const lang = useLang();
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.classList.add("theme-anim");
    root.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* navigation privée : le choix ne sera simplement pas mémorisé */
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#061428" : "#ffffff");
    window.setTimeout(() => root.classList.remove("theme-anim"), 400);
  }

  return (
    <button type="button" className={`theme-toggle ${className}`} onClick={toggle} aria-label={pick(lang, "Changer de thème (clair / sombre)", "Switch theme (light / dark)")} title={pick(lang, "Thème clair / sombre", "Light / dark theme")}>
      {/* Lune : affichée en thème clair */}
      <svg className="icon-moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
      {/* Soleil : affiché en thème sombre */}
      <svg className="icon-sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4.5" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}
