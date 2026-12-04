/**
 * Base de données Supabase (J'aime et commentaires).
 * Elle s'active quand ces deux variables existent dans Vercel (Settings → Environment Variables) :
 *   NEXT_PUBLIC_SUPABASE_URL       ex. https://xxxx.supabase.co
 *   NEXT_PUBLIC_SUPABASE_ANON_KEY  la clé publique « anon » / « publishable » (JAMAIS la clé secrète)
 * Mise en place : supabase/likes.sql (voir README).
 */
export const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/$/, "");
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabaseEnabled = Boolean(supabaseUrl && key);

export const supabaseHeaders: Record<string, string> = {
  apikey: key,
  "Content-Type": "application/json",
  ...(key.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : {}),
};
