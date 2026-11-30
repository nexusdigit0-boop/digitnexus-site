"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, whatsappLink } from "@/lib/site";
import { Icon } from "./Icon";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Ferme le menu mobile à chaque changement de page.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container header__inner">
        <Link href="/" className="header__logo" aria-label="Digit Nexus — accueil">
          <Image src="/images/logo.png" alt="Digit Nexus" width={438} height={121} priority />
        </Link>

        <nav className={`nav ${open ? "is-open" : ""}`} aria-label="Navigation principale">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={isActive(item.href) ? "is-active" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a className="btn btn--primary nav__cta" href={whatsappLink()} target="_blank" rel="noopener">
            Démarrer un projet <Icon name="arrow" size={18} />
          </a>
        </nav>

        <button
          className="header__burger"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} size={24} />
        </button>
      </div>
    </header>
  );
}
