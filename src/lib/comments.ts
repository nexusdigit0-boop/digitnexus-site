import { supabaseEnabled, supabaseHeaders as headers, supabaseUrl as url } from "./supabase";

export const opinions = ["J'adore", "C'est bien", "À améliorer"];

export type Comment = { id: number; name: string; rating: string; message: string; created_at: string };

/** Commentaires déjà validés par Digit Nexus, les plus récents d'abord. */
export async function fetchComments(slug: string): Promise<Comment[]> {
  if (!supabaseEnabled) return [];
  try {
    const r = await fetch(
      `${url}/rest/v1/project_comments?select=id,name,rating,message,created_at&slug=eq.${slug}&order=created_at.desc&limit=50`,
      { headers },
    );
    return r.ok ? await r.json() : [];
  } catch {
    return [];
  }
}

/** Envoie un commentaire ; il reste caché tant qu'il n'est pas validé. */
export async function postComment(slug: string, name: string, rating: string, message: string): Promise<boolean> {
  if (!supabaseEnabled) return false;
  try {
    const r = await fetch(`${url}/rest/v1/rpc/add_comment`, {
      method: "POST",
      headers,
      body: JSON.stringify({ p_slug: slug, p_name: name, p_rating: rating, p_message: message }),
    });
    return r.ok && (await r.json()) === true;
  } catch {
    return false;
  }
}
