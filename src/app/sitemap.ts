import type { MetadataRoute } from "next";
import { projects, projectPath } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL.href }, ...projects.map(({ slug }) => ({ url: new URL(projectPath(slug), SITE_URL).href }))];
}
