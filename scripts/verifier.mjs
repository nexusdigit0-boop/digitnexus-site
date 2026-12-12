/**
 * Contrôle du site construit (dossier out/) avant mise en ligne : npm run verifier
 * Liens cassés, titres et descriptions, un seul titre principal par page, images décrites.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const out = "out";
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
if (!existsSync(out)) { console.error("Lancez d'abord : npm run build"); process.exit(1); }

const errors = [], warnings = [], seen = new Map();
const decode = (s) => s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const exists = (url) => { const p = join(out, decodeURI(url)); return (existsSync(p) && statSync(p).isFile()) || existsSync(join(p, "index.html")); };

const pages = walk(out).filter((f) => f.endsWith("index.html") && !/404|not-found/.test(f));
for (const file of pages) {
  const html = readFileSync(file, "utf8");
  const page = "/" + relative(out, file).replaceAll("\\", "/").replace(/index\.html$/, "");
  const title = decode(html.match(/<title>(.*?)<\/title>/)?.[1] ?? "");
  const desc = decode(html.match(/<meta name="description" content="(.*?)"/)?.[1] ?? "");
  if (!title || title.length > 65) warnings.push(`${page} : titre de ${title.length} caractères (65 maximum conseillé)`);
  if (desc.length < 70 || desc.length > 165) warnings.push(`${page} : description de ${desc.length} caractères (70 à 165 conseillé)`);
  for (const k of [title, desc]) { if (seen.has(k)) errors.push(`${page} : titre ou description identique à ${seen.get(k)}`); seen.set(k, page); }
  if ((html.match(/<h1[ >]/g) ?? []).length !== 1) errors.push(`${page} : il faut exactement un titre principal (h1)`);
  if (!/rel="canonical"/.test(html)) errors.push(`${page} : adresse officielle (canonical) absente`);
  const isEn = page === "/en/" || page.startsWith("/en/");
  if (!new RegExp(`<html lang="${isEn ? "en" : "fr"}"`).test(html)) errors.push(`${page} : attribut lang incorrect`);
  if (!/hreflang="fr"/i.test(html) || !/hreflang="en"/i.test(html)) errors.push(`${page} : liens hreflang fr/en absents`);
  if ((html.match(/<img [^>]*>/g) ?? []).some((i) => !/ alt=/.test(i))) errors.push(`${page} : image sans description (alt)`);
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) if (!url.startsWith("//") && !exists(url)) errors.push(`${page} : lien cassé ${url}`);
}
console.log(`${pages.length} pages vérifiées.`);
warnings.forEach((w) => console.log("  à améliorer :", w));
errors.forEach((e) => console.error("  ERREUR :", e));
console.log(errors.length ? `${errors.length} erreur(s).` : "Aucune erreur.");
process.exit(errors.length ? 1 : 0);
