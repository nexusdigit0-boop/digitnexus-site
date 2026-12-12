import Image from "next/image";
import type { Slide } from "@/lib/designProjects";
import { site } from "@/lib/site";
import { type Lang, pick } from "@/lib/i18n";

/** Un modèle du carrousel : image, ou maquette dessinée avec la charte. */
export function SlideView({ slide, thumb = false, lang = "fr" }: { slide: Slide; thumb?: boolean; lang?: Lang }) {
  if ("image" in slide)
    return <Image src={slide.image} alt={thumb ? "" : slide.label} width={thumb ? 160 : 1000} height={thumb ? 160 : 1000} sizes={thumb ? "100px" : "(max-width: 960px) 100vw, 700px"} />;
  if (slide.mockup === "palette")
    return (
      <div className="mock mock--palette">
        {[["#1fb5b0", "Turquoise"], ["#0a6fb8", pick(lang, "Bleu", "Blue")], ["#0b1f3a", pick(lang, "Bleu nuit", "Midnight blue")], ["#f3f7fb", pick(lang, "Blanc doux", "Soft white")]].map(([c, n]) => (
          <div key={c} style={{ background: c, color: c === "#f3f7fb" ? "#0b1f3a" : "#fff" }}>
            <strong>{n}</strong>
            <small>{c}</small>
          </div>
        ))}
        <p>Aa <span>Poppins</span></p>
      </div>
    );
  if (slide.mockup === "carte")
    return (
      <div className="mock mock--carte">
        <div className="mock-card mock-card--back"><img src="/images/logo-clair.webp" alt="" /></div>
        <div className="mock-card mock-card--front">
          <img src="/images/logo.webp" alt="" />
          <span>{site.phoneDisplay}<br />{site.email}</span>
        </div>
      </div>
    );
  if (slide.mockup === "sombre")
    return <div className="mock mock--sombre"><img src="/images/logo-clair.webp" alt={thumb ? "" : slide.label} /></div>;
  return (
    <div className="mock mock--app">
      <div className="mock-phone">
        <div className="mock-icon"><img src="/images/logo-mark.webp" alt={thumb ? "" : slide.label} /></div>
        <span>Digit Nexus</span>
      </div>
    </div>
  );
}
