"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navFor, whatsappLinkFor } from "@/lib/site";
import { getServices } from "@/lib/services";
import { pick, switchPath, withLang, frPath } from "@/lib/i18n";
import { useLang } from "./LangProvider";
import { Icon } from "./Icon";
import { ThemeToggle } from "./ThemeToggle";

/** Bouton FR | EN : ouvre la même page dans l'autre langue. */
function LangSwitch({ className = "" }: { className?: string }) {
  const lang = useLang();
  const pathname = usePathname();
  const to = lang === "fr" ? "en" : "fr";
  return (
    <Link
      href={switchPath(pathname, to)}
      className={`lang-switch ${className}`}
      hrefLang={to}
      lang={to}
      aria-label={lang === "fr" ? "Read this page in English" : "Lire cette page en français"}
      title={lang === "fr" ? "English" : "Français"}
    >
      <span className={lang === "fr" ? "is-current" : undefined}>FR</span>
      <span aria-hidden="true">|</span>
      <span className={lang === "en" ? "is-current" : undefined}>EN</span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const lang = useLang();
  const nav = navFor(lang);
  const services = getServices(lang);
  const other = lang === "fr" ? "en" : "fr";
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const megaRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Ferme les menus à chaque changement de page.
  useEffect(() => {
    setOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Ferme le menu Services au clic extérieur ou avec Échap.
  useEffect(() => {
    if (!megaOpen) return;
    const onClick = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) setMegaOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMegaOpen(false);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [megaOpen]);

  const isActive = (href: string) => {
    const here = frPath(pathname);
    return href === "/" ? here === "/" : here.startsWith(href);
  };

  return (
    <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container header__inner">
        <Link href={withLang(lang, "/")} className="header__logo" aria-label={pick(lang, "Digit Nexus — accueil", "Digit Nexus — home")}>
          <Image className="logo-for-light" src="/images/logo.webp" alt="Digit Nexus" width={438} height={121} priority />
          <Image className="logo-for-dark" src="/images/logo-clair.webp" alt="Digit Nexus" width={438} height={121} priority />
        </Link>

        <nav className={`nav ${open ? "is-open" : ""}`} aria-label={pick(lang, "Navigation principale", "Main navigation")}>
          <ul>
            {nav.map((item) =>
              item.href === "/services/" ? (
                <li
                  key={item.href}
                  ref={megaRef}
                  className={`nav__item ${megaOpen ? "is-open" : ""}`}
                  onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setMegaOpen(true)}
                  onMouseLeave={() => window.matchMedia("(hover: hover)").matches && setMegaOpen(false)}
                >
                  <button
                    className={`nav__drop-btn ${isActive(item.href) ? "is-active" : ""}`}
                    aria-expanded={megaOpen}
                    aria-controls="menu-services"
                    onClick={() => setMegaOpen((v) => !v)}
                  >
                    {pick(lang, "Services", "Services")}
                    <svg className="nav__chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                  <div className="mega" id="menu-services">
                    {services.map((s) => (
                      <Link key={s.slug} href={withLang(lang, `/services/${s.slug}/`)}>
                        <span className="mega__icon"><Icon name={s.icon} size={20} /></span>
                        <span>
                          <strong>{s.title}</strong>
                          <small>{s.short}</small>
                        </span>
                      </Link>
                    ))}
                    <Link href={withLang(lang, "/dropshipping/")}>
                      <span className="mega__icon"><Icon name="rocket" size={20} /></span>
                      <span>
                        <strong>Dropshipping</strong>
                        <small>{pick(lang, "Vendre sans stock : apprendre, vendre ou fournir.", "Sell without stock: learn, sell or supply.")}</small>
                      </span>
                    </Link>
                    <Link href={withLang(lang, "/services/")} className="mega__all">
                      {pick(lang, "Voir tous les services", "See all services")} <Icon name="arrow" size={16} />
                    </Link>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={withLang(lang, item.href)} className={isActive(item.href) ? "is-active" : undefined}>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          {/* Ordinateur : bouton thème juste après « Contact », avant « Démarrer un projet » */}
          <LangSwitch className="lang-switch--nav" />
          <ThemeToggle className="theme-toggle--nav" />
          <a className="btn btn--primary nav__cta" href={whatsappLinkFor(lang)} target="_blank" rel="noopener">
            {pick(lang, "Démarrer un projet", "Start a project")} <Icon name="arrow" size={18} />
          </a>
        </nav>

        <div className="header__actions">
          {/* Mobile : bouton thème à côté du bouton menu */}
          <LangSwitch className="lang-switch--bar" />
          <ThemeToggle className="theme-toggle--bar" />
          <button
            className="header__burger"
            aria-label={open ? pick(lang, "Fermer le menu", "Close menu") : pick(lang, "Ouvrir le menu", "Open menu")}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
