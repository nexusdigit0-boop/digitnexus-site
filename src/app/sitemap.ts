import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { posts } from "@/lib/blog";
import { designProjects } from "@/lib/designProjects";
import { accounts } from "@/lib/accounts";

export const dynamic = "force-static";

/** Génère /sitemap.xml : la liste des pages à envoyer dans Google Search Console. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    { path: "/", priority: 1 },
    { path: "/services/", priority: 0.9 },
    { path: "/realisations/", priority: 0.8 },
    { path: "/dropshipping/", priority: 0.7 },
    { path: "/a-propos/", priority: 0.7 },
    { path: "/contact/", priority: 0.8 },
    { path: "/blog/", priority: 0.7 },
    { path: "/carrieres/", priority: 0.4 },
    { path: "/mentions-legales/", priority: 0.2 },
    { path: "/confidentialite/", priority: 0.2 },
  ];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p.path}`, lastModified: now, priority: p.priority })),
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}/`, lastModified: now, priority: 0.85 })),
    ...accounts.map((a) => ({ url: `${site.url}/comptes/${a.slug}/`, lastModified: now, priority: 0.6 })),
    ...designProjects.map((p) => ({ url: `${site.url}/projets/${p.slug}/`, lastModified: now, priority: 0.6 })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}/`, lastModified: new Date(p.date), priority: 0.6 })),
  ];
}
