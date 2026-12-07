import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { accountKey, accounts, getAccount } from "@/lib/accounts";
import { networks } from "@/lib/social";
import { orderLink } from "@/lib/reactions";
import { site } from "@/lib/site";
import { Growth } from "@/components/Accounts";
import { BackBar } from "@/components/BackBar";
import { Comments } from "@/components/Comments";
import { Gallery } from "@/components/Gallery";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { LikeButton } from "@/components/LikeButton";
import { NetworkIcon } from "@/components/NetworkIcon";
import { OpinionForm } from "@/components/OpinionForm";
import { CtaBand } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return accounts.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getAccount((await params).slug);
  if (!a) return {};
  const description = `${a.about} Découvrez la page ${a.name}, présentée par Digit Nexus, agence digitale au Cameroun.`.slice(0, 165);
  return {
    title: `${a.name} : page Facebook`,
    description,
    alternates: { canonical: `/comptes/${a.slug}/` },
    openGraph: { title: `${a.name} | ${site.name}`, description, url: `/comptes/${a.slug}/`, ...(a.logo ? { images: [{ url: a.logo }] } : {}) },
  };
}

export default async function AccountPage({ params }: Props) {
  const a = getAccount((await params).slug);
  if (!a) notFound();
  const net = networks.find((n) => n.id === a.network)!;
  const url = `${site.url}/comptes/${a.slug}/`;
  const last = a.history[a.history.length - 1];
  const next = accounts[(accounts.indexOf(a) + 1) % accounts.length];

  return (
    <>
      <BackBar back="/realisations/#reseaux" label="Retour aux comptes" next={{ href: `/comptes/${next.slug}/`, name: next.name }} />
      <section className="page-hero">
        <div className="hero__glow" aria-hidden="true" />
        <div className="container profile">
          {a.logo && <img className="profile__logo" src={a.logo} alt={`Logo ${a.name}`} width={160} height={160} />}
          <div>
            <h1>{a.name}</h1>
            <p>{a.about}</p>
            <p className="profile__meta">
              <span><NetworkIcon id={a.network} size={16} /> Page {net.name}</span>
              {a.place && <span><Icon name="globe" size={16} /> {a.place}</span>}
              {last && <span><Icon name="users" size={16} /> {last.followers.toLocaleString("fr-FR")} abonnés</span>}
            </p>
            <div className="service-hero__actions">
              {a.url && (
                <a className="btn btn--primary" href={a.url} target="_blank" rel="noopener">
                  <NetworkIcon id={a.network} size={18} /> Entrer sur la page {net.name}
                </a>
              )}
              <a className="btn btn--ghost-light" href="#avis">Donner mon avis</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container project">
          <div className="project__main">
            {a.cover && <img className="profile__cover" src={a.cover} alt={`Photo de couverture de ${a.name}`} width={851} height={315} />}

            <div className="profile__block">
              <h2>Publications</h2>
              {a.captures && a.captures.length > 0 ? (
                <Gallery items={a.captures} owner={a.name} />
              ) : (
                <p className="profile__soon">La sélection de publications arrive bientôt. En attendant, voyez-les directement sur la page {net.name}.</p>
              )}
            </div>

            {(a.intro || a.category) && (
              <div className="profile__block">
                <h2>La page en bref</h2>
                <div className="profile__card">
                  {a.intro && <blockquote>{a.intro}</blockquote>}
                  <dl>
                    {a.category && (<><dt>Activité</dt><dd>{a.category}</dd></>)}
                    {a.place && (<><dt>Lieu</dt><dd>{a.place}</dd></>)}
                    <dt>Réseau</dt><dd>{net.name}</dd>
                  </dl>
                </div>
              </div>
            )}

            <div className="profile__block">
              <h2>Ce que propose {a.name}</h2>
              <div className="feature-grid">
                {a.services.map((s) => (
                  <div className="feature" key={s}><Icon name="check" size={20} /> {s}</div>
                ))}
              </div>
            </div>

            {a.news && a.news.length > 0 && (
              <div className="profile__block">
                <h2>Nouveautés</h2>
                <ol className="timeline">
                  {[...a.news].sort((x, y) => y.date.localeCompare(x.date)).map((n) => (
                    <li key={n.date + n.text}><b>{new Date(n.date + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</b><p>{n.text}</p></li>
                  ))}
                </ol>
              </div>
            )}

            {a.videos && a.videos.length > 0 && (
              <div className="profile__block">
                <h2>Vidéos</h2>
                <div className="gallery gallery--video">
                  {a.videos.map((v) =>
                    v.youtube ? (
                      <iframe key={v.title} src={`https://www.youtube-nocookie.com/embed/${v.youtube}`} title={v.title} loading="lazy" allowFullScreen />
                    ) : (
                      <video key={v.title} src={v.src} poster={v.poster} controls preload="none" playsInline aria-label={v.title} />
                    ),
                  )}
                </div>
              </div>
            )}

            {a.downloads && a.downloads.length > 0 && (
              <div className="profile__block">
                <h2>À télécharger</h2>
                <ul className="downloads">
                  {a.downloads.map((d) => (
                    <li key={d.file}><a className="btn btn--outline" href={d.file} download>{d.label} <Icon name="arrow" size={16} /></a></li>
                  ))}
                </ul>
              </div>
            )}

            {a.history.length > 1 && (
              <div className="profile__block">
                <h2>Évolution des abonnés</h2>
                <Growth history={a.history} />
              </div>
            )}
          </div>

          <aside className="project__side">
            <div className="project__react">
              <strong>Vous aimez cette page ?</strong>
              <LikeButton slug={accountKey(a)} />
              <a className="btn btn--outline" href="#avis">Commenter</a>
              <a className="btn btn--primary" href={orderLink(`une page comme ${a.name}`, url)} target="_blank" rel="noopener">
                <WhatsAppIcon size={20} /> Je veux la même chose
              </a>
              <a className="btn btn--outline" href={`https://wa.me/?text=${encodeURIComponent(`${a.name} — ${url}`)}`} target="_blank" rel="noopener">
                Partager <Icon name="arrow" size={16} />
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--soft" id="avis">
        <div className="container signup">
          <div className="heading heading--center">
            <span className="eyebrow">Votre regard compte</span>
            <h2>Que pensez-vous de {a.name} ?</h2>
          </div>
          <Comments slug={accountKey(a)} />
          <OpinionForm slug={accountKey(a)} title={a.name} url={url} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="heading heading--center"><h2>Les autres comptes</h2></div>
          <div className="logo-row">
            {accounts.filter((x) => x.slug !== a.slug).map((x) => (
              <Link key={x.slug} href={`/comptes/${x.slug}/`}>
                {x.logo && <img src={x.logo} alt="" width={72} height={72} loading="lazy" />}
                <span>{x.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand eyebrow="Votre entreprise" title="Votre page peut être vue ici" text="Nous créons ou animons votre page, et les visiteurs de notre site la découvrent." />
    </>
  );
}
