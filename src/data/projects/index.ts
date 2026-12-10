import type { Project } from "@/lib/types";
import { checkmuna } from "./checkmuna";
import { communikasyon } from "./communikasyon";
import { brainBurst } from "./brain-burst";
import { untoldDiaries } from "./untold-diaries";
import { resumeBuilder } from "./resume-builder";
import { comingSoonProjects } from "./coming-soon";

/**
 * PROJECTS — one file per project in this folder, listed here in display order.
 * To add a project: copy an existing file, rename it, fill it in, and add it below.
 * The gallery, filters, search, and /projects/[slug] page update automatically.
 *
 * Rules these files follow:
 *  - Only details you have stated. Nothing invented.
 *  - No screenshots or repo links until you provide real ones.
 *  - `draft: true` hides a project in production until it's filled in.
 *  - `todo` lists what's missing; it shows only in `npm run dev`.
 */
export const projects: Project[] = [
  checkmuna,
  communikasyon,
  brainBurst,
  untoldDiaries,
  resumeBuilder,
  ...comingSoonProjects,
];

/** Projects visible in the current build. Drafts show only in development. */
export function getVisibleProjects(): Project[] {
  const showDrafts = process.env.NODE_ENV !== "production";
  return projects.filter((p) => showDrafts || !p.draft);
}

export function getProject(slug: string): Project | undefined {
  return getVisibleProjects().find((p) => p.slug === slug);
}

export function getFeaturedProject(): Project | undefined {
  return getVisibleProjects().find((p) => p.featured);
}
