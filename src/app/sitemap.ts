import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { posts } from "@/lib/blog";
import { designProjects } from "@/lib/designProjects";
import { accounts } from "@/lib/accounts";
import { withLang } from "@/lib/i18n";

export const dynamic = "force-static";

/** Génère /sitemap.xml : chaque page en français et en anglais, reliées entre elles (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    { path: "/", priority: 1, date: now },
    { path: "/services/", priority: 0.9, date: now },
    { path: "/realisations/", priority: 0.8, date: now },
    { path: "/dropshipping/", priority: 0.7, date: now },
    { path: "/a-propos/", priority: 0.7, date: now },
    { path: "/contact/", priority: 0.8, date: now },
    { path: "/blog/", priority: 0.7, date: now },
    { path: "/carrieres/", priority: 0.4, date: now },
    { path: "/mentions-legales/", priority: 0.2, date: now },
    { path: "/confidentialite/", priority: 0.2, date: now },
    ...services.map((s) => ({ path: `/services/${s.slug}/`, priority: 0.85, date: now })),
    ...accounts.map((a) => ({ path: `/comptes/${a.slug}/`, priority: 0.6, date: now })),
    ...designProjects.map((p) => ({ path: `/projets/${p.slug}/`, priority: 0.6, date: now })),
    ...posts.map((p) => ({ path: `/blog/${p.slug}/`, priority: 0.6, date: new Date(p.date) })),
  ];
  return pages.flatMap((p) => {
    const languages = { fr: `${site.url}${withLang("fr", p.path)}`, en: `${site.url}${withLang("en", p.path)}` };
    return (["fr", "en"] as const).map((lang) => ({
      url: languages[lang],
      lastModified: p.date,
      priority: p.priority,
      alternates: { languages },
    }));
  });
}
