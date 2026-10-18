import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { routes } from "@/lib/routes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: r.path === "/" ? site.url : `${site.url}${r.path}`,
    lastModified: site.updated,
    changeFrequency: r.path === "/log" ? "weekly" : "monthly",
    priority: r.priority,
  }));
}
