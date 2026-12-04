/**
 * Compteur « J'aime » partagé (base de données Supabase).
 * Il s'active quand ces deux variables existent dans Vercel (Settings → Environment Variables) :
 *   NEXT_PUBLIC_SUPABASE_URL       ex. https://xxxx.supabase.co
 *   NEXT_PUBLIC_SUPABASE_ANON_KEY  la clé publique « anon » / « publishable » (JAMAIS la clé secrète)
 * Sans elles, le bouton « J'aime » fonctionne quand même, sans compteur.
 * Mise en place : supabase/likes.sql (voir README).
 */
const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/$/, "");
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const likesEnabled = Boolean(url && key);

const headers: Record<string, string> = {
  apikey: key,
  "Content-Type": "application/json",
  ...(key.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : {}),
};

let cache: Promise<Record<string, number>> | null = null;

/** Lit tous les compteurs (une seule requête par page). */
export function fetchCounts() {
  if (!likesEnabled) return Promise.resolve<Record<string, number>>({});
  cache ??= fetch(`${url}/rest/v1/project_likes?select=slug,count`, { headers })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((rows: { slug: string; count: number }[]) => Object.fromEntries(rows.map((x) => [x.slug, x.count])))
    .catch(() => {
      cache = null;
      return {};
    });
  return cache;
}

/** Ajoute ou retire un « J'aime » et renvoie le nouveau total (null si indisponible). */
export async function sendLike(slug: string, delta: 1 | -1): Promise<number | null> {
  if (!likesEnabled) return null;
  try {
    const r = await fetch(`${url}/rest/v1/rpc/like_project`, {
      method: "POST",
      headers,
      body: JSON.stringify({ p_slug: slug, p_delta: delta }),
    });
    if (!r.ok) return null;
    const n = await r.json();
    if (typeof n !== "number") return null;
    const all = await fetchCounts();
    all[slug] = n;
    return n;
  } catch {
    return null;
  }
}
