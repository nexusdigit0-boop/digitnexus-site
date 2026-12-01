/**
 * Prévient Bing, Yandex, Seznam… (protocole IndexNow) que les pages du site ont changé.
 * Bing alimente aussi la recherche de ChatGPT et Copilot.
 *
 * Utilisation, APRÈS que Vercel a fini de déployer :
 *     npm run indexnow
 * Avec votre futur domaine :
 *     set NEXT_PUBLIC_SITE_URL=https://votre-domaine.com && npm run indexnow
 */
const KEY = "39fd1fcb61953bc38a286a09c73a6a10"; // fichier de preuve : public/39fd1fcb61953bc38a286a09c73a6a10.txt
const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://digitnexus-site.vercel.app").replace(/\/$/, "");

const xml = await (await fetch(site + "/sitemap.xml")).text();
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error("Aucune URL trouvée dans le sitemap : le site est-il bien en ligne ?");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(site).host, key: KEY, keyLocation: site + "/" + KEY + ".txt", urlList }),
});
console.log(res.ok || res.status === 202 ? "OK : " + urlList.length + " pages signalées aux moteurs." : "Réponse " + res.status + " : " + (await res.text()));
