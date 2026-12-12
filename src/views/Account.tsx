import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { accountKey, accounts, getAccount, localizeAccount } from "@/lib/accounts";
import { type Lang, pick, withLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { networks } from "@/lib/social";
import { orderLink } from "@/lib/reactions";
import { imgAlt } from "@/lib/images";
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

export const accountParams = () => accounts.map((a) => ({ slug: a.slug }));

export function accountMeta(lang: Lang, slug: string): Metadata {
  const found = getAccount(slug);
  if (!found) return {};
  const a = localizeAccount(found, lang);
  const description = pick(
    lang,
    `${a.about} Découvrez la page ${a.name}, présentée par Digit Nexus, agence digitale au Cameroun.`,
    `${a.about} Discover the ${a.name} page, presented by Digit Nexus, a digital agency in Cameroon.`,
  ).slice(0, 165);
  return pageMeta(lang, `/comptes/${a.slug}/`, {
    title: pick(lang, `${a.name} : page Facebook`, `${a.name}: Facebook page`),
    description,
    extra: { openGraph: { title: `${a.name} | ${site.name}`, description, url: withLang(lang, `/comptes/${a.slug}/`), ...(a.logo ? { images: [{ url: a.logo }] } : {}) } },
  });
}

export function AccountView({ lang, slug }: { lang: Lang; slug: string }) {
  const t = <T,>(fr: T, en: T) => pick(lang, fr, en);
  const base = getAccount(slug);
  if (!base) notFound();
  const a = localizeAccount(base, lang);
  const net = networks.find((n) => n.id === a.network)!;
  const here = (x: { slug: string }) => withLang(lang, `/comptes/${x.slug}/`);
  const url = `${site.url}${here(a)}`;
  const last = a.history[a.history.length - 1];
  const next = localizeAccount(accounts[(accounts.indexOf(base) + 1) % accounts.length], lang);
  const dateLocale = lang === "en" ? "en-GB" : "fr-FR";

  return (
    <>
      <BackBar lang={lang} back={`${withLang(lang, "/realisations/")}#reseaux`} label={t("Retour aux comptes", "Back to accounts")} next={{ href: here(next), name: next.name }} />
      <section className="page-hero">
        <div className="hero__glow" aria-hidden="true" />
        <div className="container profile">
          {a.logo && <img className="profile__logo" src={a.logo} alt={`${t("Logo", "Logo of")} ${a.name}`} width={160} height={160} />}
          <div>
            <h1>{a.name}</h1>
            <p>{a.about}</p>
            <p className="profile__meta">
              <span><NetworkIcon id={a.network} size={16} /> {t("Page", "Page")} {net.name}</span>
              {a.place && <span><Icon name="globe" size={16} /> {a.place}</span>}
              {last && <span><Icon name="users" size={16} /> {last.followers.toLocaleString(dateLocale)} {t("abonnés", "followers")}</span>}
            </p>
            <div className="service-hero__actions">
              {a.url && (
                <a className="btn btn--primary" href={a.url} target="_blank" rel="noopener">
                  <NetworkIcon id={a.network} size={18} /> {t(`Entrer sur la page ${net.name}`, `Visit the ${net.name} page`)}
                </a>
              )}
              <a className="btn btn--ghost-light" href="#avis">{t("Donner mon avis", "Give my opinion")}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container project">
          <div className="project__main">
            {a.cover && <img className="profile__cover" src={a.cover} alt={t(`Photo de couverture de ${a.name}`, `Cover photo of ${a.name}`)} width={851} height={315} />}

            <div className="profile__block">
              <h2>{t("Publications", "Posts")}</h2>
              {a.captures && a.captures.length > 0 ? (
                <Gallery items={a.captures} owner={a.name} />
              ) : (
                <p className="profile__soon">{t(`La sélection de publications arrive bientôt. En attendant, voyez-les directement sur la page ${net.name}.`, `The selection of posts is coming soon. In the meantime, see them directly on the ${net.name} page.`)}</p>
              )}
            </div>

            {(a.intro || a.category) && (
              <div className="profile__block">
                <h2>{t("La page en bref", "The page at a glance")}</h2>
                <div className="profile__card">
                  {a.intro && <blockquote>{a.intro}</blockquote>}
                  <dl>
                    {a.category && (<><dt>{t("Activité", "Activity")}</dt><dd>{a.category}</dd></>)}
                    {a.place && (<><dt>{t("Lieu", "Location")}</dt><dd>{a.place}</dd></>)}
                    <dt>{t("Réseau", "Network")}</dt><dd>{net.name}</dd>
                  </dl>
                </div>
              </div>
            )}

            <div className="profile__block">
              <h2>{t(`Ce que propose ${a.name}`, `What ${a.name} offers`)}</h2>
              <div className="feature-grid">
                {a.services.map((s) => (
                  <div className="feature" key={s}><Icon name="check" size={20} /> {s}</div>
                ))}
              </div>
            </div>

            {a.news && a.news.length > 0 && (
              <div className="profile__block">
                <h2>{t("Nouveautés", "News")}</h2>
                <ol className="timeline">
                  {[...a.news].sort((x, y) => y.date.localeCompare(x.date)).map((n) => (
                    <li key={n.date + n.text}><b>{new Date(n.date + "T12:00:00").toLocaleDateString(dateLocale, { day: "numeric", month: "long", year: "numeric" })}</b><p>{n.text}</p></li>
                  ))}
                </ol>
              </div>
            )}

            {a.videos && a.videos.length > 0 && (
              <div className="profile__block">
                <h2>{t("Vidéos", "Videos")}</h2>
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
                <h2>{t("À télécharger", "Downloads")}</h2>
                <ul className="downloads">
                  {a.downloads.map((d) => (
                    <li key={d.file}><a className="btn btn--outline" href={d.file} download>{d.label} <Icon name="arrow" size={16} /></a></li>
                  ))}
                </ul>
              </div>
            )}

            {a.history.length > 1 && (
              <div className="profile__block">
                <h2>{t("Évolution des abonnés", "Follower growth")}</h2>
                <Growth history={a.history} />
              </div>
            )}
          </div>

          <aside className="project__side">
            <div className="project__react">
              <strong>{t("Vous aimez cette page ?", "Do you like this page?")}</strong>
              <LikeButton slug={accountKey(a)} />
              <a className="btn btn--outline" href="#avis">{t("Commenter", "Comment")}</a>
              <a className="btn btn--primary" href={orderLink(t(`une page comme ${a.name}`, `a page like ${a.name}`), url, lang)} target="_blank" rel="noopener">
                <WhatsAppIcon size={20} /> {t("Je veux la même chose", "I want the same")}
              </a>
              <a className="btn btn--outline" href={`https://wa.me/?text=${encodeURIComponent(`${a.name} — ${url}`)}`} target="_blank" rel="noopener">
                {t("Partager", "Share")} <Icon name="arrow" size={16} />
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--soft" id="avis">
        <div className="container signup">
          <div className="heading heading--center">
            <span className="eyebrow">{t("Votre regard compte", "Your view matters")}</span>
            <h2>{t(`Que pensez-vous de ${a.name} ?`, `What do you think of ${a.name}?`)}</h2>
          </div>
          <Comments slug={accountKey(a)} />
          <OpinionForm slug={accountKey(a)} title={a.name} url={url} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="heading heading--center"><h2>{t("Les autres comptes", "Other accounts")}</h2></div>
          <div className="logo-row">
            {accounts.filter((x) => x.slug !== a.slug).map((x) => (
              <Link key={x.slug} href={here(x)}>
                {x.logo && <img src={x.logo} alt="" width={72} height={72} loading="lazy" />}
                <span>{x.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        lang={lang}
        eyebrow={t("Votre entreprise", "Your business")}
        title={t("Votre page peut être vue ici", "Your page can be seen here")}
        text={t("Nous créons ou animons votre page, et les visiteurs de notre site la découvrent.", "We create or run your page, and visitors to our site discover it.")}
      />
    </>
  );
}
