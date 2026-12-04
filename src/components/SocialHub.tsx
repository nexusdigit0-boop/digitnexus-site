"use client";

import Image from "next/image";
import { images } from "@/lib/images";
import { useRef, useState, type FormEvent } from "react";
import { networks, priceLabel, type NetworkId } from "@/lib/social";
import { communityLink, site, whatsappLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "./Icon";
import { NetworkIcon } from "./NetworkIcon";

/** Un espace par réseau social (offres) + formulaire d'inscription. */
export function SocialHub() {
  const [active, setActive] = useState<NetworkId>("whatsapp");
  const [offer, setOffer] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const network = networks.find((n) => n.id === active)!;
  const pageUrl = active === "whatsapp" ? communityLink() : (site.socials as Record<string, string>)[active];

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
    const text = [
      "Bonjour Digit Nexus, je veux m'inscrire.",
      "",
      `Nom : ${get("name")}`,
      `WhatsApp : ${get("phone")}`,
      get("city") && `Ville : ${get("city")}`,
      `Réseau : ${network.name}`,
      `Offre : ${get("offer")}`,
      get("details") && `Message : ${get("details")}`,
    ].filter(Boolean).join("\n");
    const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value;
    if (via === "email") {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Inscription – ${get("offer")}`)}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(whatsappLink(text), "_blank", "noopener");
    }
  }

  return (
    <>
      <section className="section">
        <div className="container">
          <div className="heading heading--center">
            <span className="eyebrow">Choisissez votre réseau</span>
            <h2>Formations et créations</h2>
          </div>

          <div className="net-tabs" role="tablist" aria-label="Réseaux sociaux">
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
              <h3>{network.promise}</h3>
              {pageUrl && (
                <a className="btn btn--outline" href={pageUrl} target="_blank" rel="noopener">
                  Se connecter <Icon name="arrow" size={16} />
                </a>
              )}
            </div>
            <div className="offer-grid">
              {network.offers.map((o) => (
                <article className="offer-card" key={o.title}>
                  {images.offres[o.title] && (
                    <div className="offer-card__media">
                      <Image src={images.offres[o.title].src} alt={images.offres[o.title].alt} width={960} height={600} sizes="(max-width: 760px) 100vw, 33vw" />
                    </div>
                  )}
                  <span className={`offer-card__kind offer-card__kind--${o.kind}`}>
                    <Icon name={o.kind === "formation" ? "cap" : "spark"} size={15} />
                    {o.kind === "formation" ? "Formation" : "Création"}
                  </span>
                  <h4>{o.title}</h4>
                  <p>{o.text}</p>
                  <div className="offer-card__tags">
                    {o.duration && <span>{o.duration}</span>}
                    <span>{priceLabel(o.price)}</span>
                  </div>
                  <button type="button" className="btn btn--primary" onClick={() => join(o.title)}>
                    Je m&apos;inscris
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft" id="inscription">
        <div className="container signup">
          <div className="heading heading--center">
            <span className="eyebrow">Inscription</span>
            <h2>Rejoignez-nous</h2>
            <p>Remplissez, envoyez, on vous répond.</p>
          </div>
          <form className="form" ref={formRef} onSubmit={onSubmit}>
            <div className="form__grid">
              <div className="field">
                <label htmlFor="s-name">Nom *</label>
                <input id="s-name" name="name" required autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="s-phone">WhatsApp *</label>
                <input id="s-phone" name="phone" type="tel" required placeholder="+237 …" autoComplete="tel" />
              </div>
              <div className="field">
                <label htmlFor="s-city">Ville</label>
                <input id="s-city" name="city" autoComplete="address-level2" />
              </div>
              <div className="field">
                <label htmlFor="s-net">Réseau</label>
                <select id="s-net" value={active} onChange={(e) => select(e.target.value as NetworkId)}>
                  {networks.map((n) => (
                    <option key={n.id} value={n.id}>{n.name}</option>
                  ))}
                </select>
              </div>
              <div className="field field--full">
                <label htmlFor="s-offer">Formation ou création *</label>
                <select id="s-offer" name="offer" required value={offer} onChange={(e) => setOffer(e.target.value)}>
                  <option value="" disabled>Choisir</option>
                  {network.offers.map((o) => (
                    <option key={o.title} value={o.title}>{o.title}</option>
                  ))}
                  <option value="Autre">Autre</option>
                </select>
              </div>
              <div className="field field--full">
                <label htmlFor="s-details">Message</label>
                <textarea id="s-details" name="details" />
              </div>
            </div>
            <div className="form__actions">
              <button type="submit" value="whatsapp" className="btn btn--primary">
                <WhatsAppIcon size={20} /> Envoyer via WhatsApp
              </button>
              <button type="submit" value="email" className="btn btn--primary">
                <Icon name="mail" size={20} /> Envoyer par e-mail
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
