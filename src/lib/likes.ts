import { supabaseEnabled, supabaseHeaders as headers, supabaseUrl as url } from "./supabase";

/**
 * Compteur « J'aime » partagé. Sans base de données (voir supabase.ts),
 * le bouton fonctionne quand même, sans compteur.
 */
let cache: Promise<Record<string, number>> | null = null;

/** Lit tous les compteurs (une seule requête par page). */
export function fetchCounts() {
  if (!supabaseEnabled) return Promise.resolve<Record<string, number>>({});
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
  if (!supabaseEnabled) return null;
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
