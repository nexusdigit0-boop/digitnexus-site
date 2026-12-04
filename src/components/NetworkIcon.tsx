import type { NetworkId } from "@/lib/social";
import { WhatsAppIcon } from "./Icon";

/** Pictogrammes simples des réseaux sociaux. */
export function NetworkIcon({ id, size = 24 }: { id: NetworkId; size?: number }) {
  if (id === "whatsapp") return <WhatsAppIcon size={size} />;
  const common = { width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": true } as const;
  if (id === "facebook")
    return (
      <svg {...common} fill="currentColor"><path d="M14 8.5V7c0-.8.4-1.2 1.3-1.2H17V2.6C16.4 2.5 15.5 2.4 14.4 2.4 12 2.4 10.4 3.9 10.4 6.5v2H7.8V12h2.6v9.6H14V12h2.7l.4-3.5z" /></svg>
    );
  if (id === "instagram")
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.9"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r=".9" fill="currentColor" /></svg>
    );
  if (id === "tiktok")
    return (
      <svg {...common} fill="currentColor"><path d="M14 3h3c.2 2.1 1.6 3.7 3.8 3.9v3a7.5 7.5 0 0 1-3.8-1.2v6a6 6 0 1 1-6-6h.5v3.1a2.9 2.9 0 1 0 2.5 2.9z" /></svg>
    );
  if (id === "youtube")
    return (
      <svg {...common} fill="currentColor"><path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8l5.4 3.2z" /></svg>
    );
  return (
    <svg {...common} fill="currentColor"><path d="M5 3.8a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8zM3.4 9h3.2v11H3.4zM9 9h3v1.5c.5-.9 1.7-1.8 3.4-1.8 3 0 3.8 2 3.8 4.6V20H16v-5.9c0-1.4-.3-2.5-1.8-2.5s-2.1 1.1-2.1 2.6V20H9z" /></svg>
  );
}
