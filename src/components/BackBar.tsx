import Link from "next/link";
import { Icon } from "./Icon";

/** Barre toujours visible sous le menu : revenir à la liste, ou passer à l'élément suivant. */
export function BackBar({ back, label, next }: { back: string; label: string; next?: { href: string; name: string } }) {
  return (
    <nav className="backbar" aria-label="Navigation de retour">
      <div className="container">
        <Link className="backbar__back" href={back}>
          <span className="backbar__arrow"><Icon name="arrow" size={18} /></span> {label}
        </Link>
        {next && (
          <Link className="backbar__next" href={next.href} aria-label={`Suivant : ${next.name}`}>
            <span>Suivant<em> : {next.name}</em></span> <Icon name="arrow" size={18} />
          </Link>
        )}
      </div>
    </nav>
  );
}
