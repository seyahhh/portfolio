import type { MetadataRoute } from "next";
import { getVisibleProjects } from "@/data/projects";
import { SITE_URL } from "@/lib/siteUrl";

/** Every public page, so search engines can find them. Notes stays out (it's hidden). */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/projects", "/experience", "/credentials", "/creative", "/contact"];
  const caseStudies = getVisibleProjects()
    .filter((p) => !p.comingSoon)
    .map((p) => `/projects/${p.slug}`);
  const now = new Date();
  return [...pages, ...caseStudies].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path.startsWith("/projects/") ? 0.7 : 0.8,
  }));
}
