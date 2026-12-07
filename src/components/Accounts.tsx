import Link from "next/link";
import { accounts, monthLabel, type Account } from "@/lib/accounts";
import { networks } from "@/lib/social";
import { slugify } from "@/lib/reactions";
import { site } from "@/lib/site";
import { Icon } from "./Icon";
import { Reactions } from "./Reactions";
import { NetworkIcon } from "./NetworkIcon";

const nf = (n: number) => n.toLocaleString("fr-FR");

/** Courbe simple de l'évolution des abonnés. */
function Growth({ history }: { history: Account["history"] }) {
  if (history.length < 2) return null;
  const max = Math.max(...history.map((h) => h.followers), 1);
  const pts = history.map((h, i) => [(i / (history.length - 1)) * 300, 100 - (h.followers / max) * 90]);
  const line = pts.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ");
  return (
    <>
      <svg className="growth" viewBox="0 0 300 100" preserveAspectRatio="none" role="img" aria-label="Évolution des abonnés">
        <polygon points={`0,100 ${line} 300,100`} />
        <polyline points={line} />
      </svg>
      <ol className="growth__steps">
        {history.map((h) => (
          <li key={h.month}>
            <small>{monthLabel(h.month)}</small>
            <strong>{nf(h.followers)}</strong>
          </li>
        ))}
      </ol>
    </>
  );
}

function AccountCard({ a }: { a: Account }) {
  const net = networks.find((n) => n.id === a.network)!;
  const first = a.history[0];
  const last = a.history[a.history.length - 1];
  const gain = first && last ? last.followers - first.followers : 0;
  return (
    <article className="account">
      <header>
        {a.logo ? <img className="account__logo" src={a.logo} alt={`Logo ${a.name}`} width={64} height={64} loading="lazy" /> : <span className="account__logo" style={{ background: net.color }}><NetworkIcon id={a.network} /></span>}
        <div>
          <h3>{a.name}</h3>
          <span className="account__net" style={{ color: net.color === "#111827" ? "inherit" : net.color }}><NetworkIcon id={a.network} size={15} /> {net.name}</span>
        </div>
      </header>
      {a.about && <p className="account__about">{a.about}</p>}
      {last && (
        <p className="account__total">
          <strong>{nf(last.followers)}</strong> abonnés
          {gain > 0 && <span>+{nf(gain)} depuis {monthLabel(first.month)}</span>}
        </p>
      )}
      <Growth history={a.history} />
      {a.captures && (
        <div className="account__captures">
          {a.captures.map((c) => (
            <a key={c.image} href={c.image} target="_blank" rel="noopener">
              <img src={c.image} alt={`${a.name} — ${c.label}`} loading="lazy" />
              <small>{c.label}</small>
            </a>
          ))}
        </div>
      )}
      <div className="account__actions">
        {a.url && <a className="btn btn--primary" href={a.url} target="_blank" rel="noopener"><NetworkIcon id={a.network} size={18} /> Entrer sur la page {net.name}</a>}
        </div>
      <Reactions slug={slugify(`${a.network} ${a.name}`)} title={`${a.name} (${net.name})`} url={`${site.url}/realisations/#reseaux`} />
    </article>
  );
}

export function Accounts() {
  if (accounts.length > 0)
    return <div className="accounts">{accounts.map((a) => <AccountCard key={a.network + a.name} a={a} />)}</div>;
  return (
    <div className="section-empty">
      <div className="net-row">
        {networks.map((n) => (
          <span key={n.id} className="net-tab__icon" style={{ background: n.color }} title={n.name}><NetworkIcon id={n.id} /></span>
        ))}
      </div>
      <p>Nos comptes et leur évolution arrivent bientôt.</p>
      <Link className="btn btn--primary" href="/contact/">Faire grandir mon compte <Icon name="arrow" size={18} /></Link>
    </div>
  );
}
