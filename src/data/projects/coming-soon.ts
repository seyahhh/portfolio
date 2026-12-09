import type { Project } from "@/lib/types";

/**
 * COMING SOON — placeholder cards for projects in the works.
 * They show as "Coming soon", can't be clicked, and have no detail page.
 * When a real project is ready, give it its own file and delete one of these.
 */
const comingSoon = (slug: string, title: string, category: Project["categories"][number]): Project => ({
  slug,
  title,
  summary: "In the works. Check back soon.",
  categories: [category],
  status: "Planning",
  technologies: [],
  comingSoon: true,
});

export const comingSoonProjects: Project[] = [
  comingSoon("coming-soon-ai-01", "AI / ML Project 01", "AI / Machine Learning"),
  comingSoon("coming-soon-ai-02", "AI / ML Project 02", "AI / Machine Learning"),
  comingSoon("coming-soon-data-01", "Data Analysis Project 01", "Data Analysis"),
  comingSoon("coming-soon-data-02", "Data Analysis Project 02", "Data Analysis"),
];
