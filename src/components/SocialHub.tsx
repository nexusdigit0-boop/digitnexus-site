"use client";

import Image from "next/image";
import { images, imgAlt } from "@/lib/images";
import { useRef, useState, type FormEvent } from "react";
import { networks, offerText, priceLabel, promiseText, type NetworkId } from "@/lib/social";
import { communityLinkFor, site } from "@/lib/site";
import { pick } from "@/lib/i18n";
import { useLang } from "./LangProvider";
import { sendMessage, submitVia } from "@/lib/send";
import { Icon } from "./Icon";
import { SendButtons } from "./SendButtons";
import { NetworkIcon } from "./NetworkIcon";

/** Un espace par réseau social (offres) + formulaire d'inscription. */
export function SocialHub() {
  const lang = useLang();
  const [active, setActive] = useState<NetworkId>("whatsapp");
  const [offer, setOffer] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const network = networks.find((n) => n.id === active)!;
  const pageUrl = active === "whatsapp" ? communityLinkFor(lang) : (site.socials as Record<string, string>)[active];

  function select(id: NetworkId) {
    setActive(id);
    setOffer("");
  }

  function join(title: string) {
    setOffer(title);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    formRef.current?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const text = (
      lang === "en"
        ? [
            "Hello Digit Nexus, I would like to sign up.",
            "",
            `Name: ${get("name")}`,
            `WhatsApp: ${get("phone")}`,
            get("city") && `City: ${get("city")}`,
            `Network: ${network.name}`,
            `Offer: ${get("offer")}`,
            get("details") && `Message: ${get("details")}`,
          ]
        : [
            "Bonjour Digit Nexus, je veux m'inscrire.",
            "",
            `Nom : ${get("name")}`,
            `WhatsApp : ${get("phone")}`,
            get("city") && `Ville : ${get("city")}`,
            `Réseau : ${network.name}`,
            `Offre : ${get("offer")}`,
            get("details") && `Message : ${get("details")}`,
          ]
    ).filter(Boolean).join("\n");
    sendMessage(submitVia(e), pick(lang, `Inscription – ${get("offer")}`, `Sign-up – ${get("offer")}`), text);
  }

  return (
    <>
      <section className="section">
        <div className="container">
          <div className="heading heading--center">
            <span className="eyebrow">{pick(lang, "Choisissez votre réseau", "Choose your network")}</span>
            <h2>{pick(lang, "Formations et créations", "Training and creations")}</h2>
          </div>

          <div className="net-tabs" role="tablist" aria-label={pick(lang, "Réseaux sociaux", "Social networks")}>
            {networks.map((n) => (
              <button
                key={n.id}
                type="button"
                role="tab"
                aria-selected={active === n.id}
                className={`net-tab ${active === n.id ? "is-active" : ""}`}
                onClick={() => select(n.id)}
              >
                <span className="net-tab__icon" style={{ background: n.color }}><NetworkIcon id={n.id} /></span>
                {n.name}
              </button>
            ))}
          </div>

          <div className="net-panel" key={network.id}>
            <div className="net-panel__head">
              <h3>{promiseText(network, lang)}</h3>
              {pageUrl && (
                <a className="btn btn--outline" href={pageUrl} target="_blank" rel="noopener">
                  {pick(lang, "Se connecter", "Visit the page")} <Icon name="arrow" size={16} />
                </a>
              )}
            </div>
            <div className="offer-grid">
              {network.offers.map((o) => {
                const ot = offerText(o, lang);
                return (
                <article className="offer-card" key={o.title}>
                  {images.offres[o.title] && (
                    <div className="offer-card__media">
                      <Image src={images.offres[o.title].src} alt={imgAlt(images.offres[o.title], lang)} width={960} height={600} sizes="(max-width: 760px) 100vw, 33vw" />
                    </div>
                  )}
                  <span className={`offer-card__kind offer-card__kind--${o.kind}`}>
                    <Icon name={o.kind === "formation" ? "cap" : "spark"} size={15} />
                    {o.kind === "formation" ? pick(lang, "Formation", "Training") : pick(lang, "Création", "Creation")}
                  </span>
                  <h4>{ot.title}</h4>
                  <p>{ot.text}</p>
                  <div className="offer-card__tags">
                    {ot.duration && <span>{ot.duration}</span>}
                    <span>{priceLabel(o.price, lang)}</span>
                  </div>
                  <button type="button" className="btn btn--primary" onClick={() => join(ot.title)}>
                    {pick(lang, "Je m'inscris", "Sign me up")}
                  </button>
                </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft" id="inscription">
        <div className="container signup">
          <div className="heading heading--center">
            <span className="eyebrow">{pick(lang, "Inscription", "Sign-up")}</span>
            <h2>{pick(lang, "Rejoignez-nous", "Join us")}</h2>
            <p>{pick(lang, "Remplissez, envoyez, on vous répond.", "Fill in, send, we will reply.")}</p>
          </div>
          <form className="form" ref={formRef} onSubmit={onSubmit}>
            <div className="form__grid">
              <div className="field">
                <label htmlFor="s-name">{pick(lang, "Nom *", "Name *")}</label>
                <input id="s-name" name="name" required autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="s-phone">WhatsApp *</label>
                <input id="s-phone" name="phone" type="tel" required placeholder="+237 …" autoComplete="tel" />
              </div>
              <div className="field">
                <label htmlFor="s-city">{pick(lang, "Ville", "City")}</label>
                <input id="s-city" name="city" autoComplete="address-level2" />
              </div>
              <div className="field">
                <label htmlFor="s-net">{pick(lang, "Réseau", "Network")}</label>
                <select id="s-net" value={active} onChange={(e) => select(e.target.value as NetworkId)}>
                  {networks.map((n) => (
                    <option key={n.id} value={n.id}>{n.name}</option>
                  ))}
                </select>
              </div>
              <div className="field field--full">
                <label htmlFor="s-offer">{pick(lang, "Formation ou création *", "Training or creation *")}</label>
                <select id="s-offer" name="offer" required value={offer} onChange={(e) => setOffer(e.target.value)}>
                  <option value="" disabled>{pick(lang, "Choisir", "Choose")}</option>
                  {network.offers.map((o) => (
                    <option key={o.title} value={offerText(o, lang).title}>{offerText(o, lang).title}</option>
                  ))}
                  <option value={pick(lang, "Autre", "Other")}>{pick(lang, "Autre", "Other")}</option>
                </select>
              </div>
              <div className="field field--full">
                <label htmlFor="s-details">Message</label>
                <textarea id="s-details" name="details" />
              </div>
            </div>
            <SendButtons />
          </form>
        </div>
      </section>
    </>
  );
}
