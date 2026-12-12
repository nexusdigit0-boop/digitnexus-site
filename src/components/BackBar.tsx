import Link from "next/link";
import { type Lang, pick } from "@/lib/i18n";
import { Icon } from "./Icon";

/** Barre toujours visible sous le menu : revenir à la liste, ou passer à l'élément suivant. */
export function BackBar({ back, label, next, lang = "fr" }: { back: string; label: string; next?: { href: string; name: string }; lang?: Lang }) {
  return (
    <nav className="backbar" aria-label={pick(lang, "Navigation de retour", "Back navigation")}>
      <div className="container">
        <Link className="backbar__back" href={back}>
          <span className="backbar__arrow"><Icon name="arrow" size={18} /></span> {label}
        </Link>
        {next && (
          <Link className="backbar__next" href={next.href} aria-label={`${pick(lang, "Suivant", "Next")} : ${next.name}`}>
            <span>{pick(lang, "Suivant", "Next")}<em> : {next.name}</em></span> <Icon name="arrow" size={18} />
          </Link>
        )}
      </div>
    </nav>
  );
}
