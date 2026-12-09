/**
 * Shared content types. Every section of the site reads from the files in
 * src/data, which follow these shapes. Add content there, not in components.
 */

export type ProjectCategory =
  | "Academic"
  | "Web Development"
  | "Applications"
  | "Real Estate"
  | "Photography"
  | "AI / Machine Learning"
  | "Data Analysis"
  | "Productivity"
  | "Experimental";

export type ProjectStatus = "Concept" | "Planning" | "In Progress" | "Completed";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectImage {
  /** Path under /public, e.g. "/images/projects/checkmuna/home.png" */
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectSection {
  heading: string;
  body: string;
}

export interface Project {
  /** URL-safe id, used for /projects/[slug] */
  slug: string;
  title: string;
  /** One or two sentences for the card. */
  summary: string;
  /** First category is the primary one shown on the card. */
  categories: ProjectCategory[];
  status: ProjectStatus;
  /** Your role(s) on the project, as you would state them. */
  role?: string;
  /** Everyone credited on the project, your own name included. */
  team?: string[];
  /** Adviser or supervisor, for academic projects. */
  adviser?: string;
  /** Short context line, e.g. "Undergraduate thesis · LSPU-SPCC". */
  context?: string;
  year?: string;
  technologies: string[];
  /** Highlight on the home page hero. Only one project should be featured. */
  featured?: boolean;
  /**
   * Drafts are visible in `npm run dev` (with a DRAFT badge) but hidden
   * in production builds. Use this while details are still missing.
   */
  draft?: boolean;
  /**
   * Placeholder card for a project that's in the works. Shows as
   * "Coming soon", can't be clicked, and has no detail page.
   */
  comingSoon?: boolean;
  thumbnail?: ProjectImage;
  repoUrl?: string;
  demoUrl?: string;
  links?: ProjectLink[];

  // Detail page content. Any field left empty is simply not rendered.
  overview?: string;
  problem?: string;
  solution?: string;
  targetUsers?: string[];
  features?: string[];
  process?: string[];
  /** Plain-text workflow steps; rendered as a pipeline diagram. */
  workflow?: string[];
  screenshots?: ProjectImage[];
  challenges?: { challenge: string; solution: string }[];
  futureImprovements?: string[];
  /** Notes for yourself listing what still needs to be supplied. Dev-only. */
  todo?: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  icon: "code" | "chart" | "brain" | "palette" | "briefcase" | "users";
  skills: Skill[];
}

export interface Skill {
  name: string;
  /**
   * Optional 1–5 self-assessed level. Leave undefined until you decide;
   * no level bar is drawn without it.
   */
  level?: 1 | 2 | 3 | 4 | 5;
  /** Where you used it, shown as a tooltip line. */
  usedIn?: string;
}

export type TimelineKind =
  | "Education"
  | "Experience"
  | "Leadership"
  | "Organization"
  | "Training"
  | "Certification";

export interface TimelineEntry {
  id: string;
  kind: TimelineKind;
  title: string;
  organization: string;
  /** Free text so you can write "1st–2nd year" or "Jan 2025 – Present". */
  period?: string;
  description?: string;
  highlights?: string[];
}

export interface BeyondItem {
  id: string;
  title: string;
  icon: "camera" | "image" | "palette" | "home" | "app" | "calendar" | "flask" | "trophy";
  description: string;
  /** Optional gallery images under /public. */
  images?: ProjectImage[];
  /** Related project slugs to cross-link. */
  relatedProjects?: string[];
}

export interface NotePost {
  slug: string;
  title: string;
  date: string; // ISO yyyy-mm-dd
  summary: string;
  tags: string[];
  body: string; // plain paragraphs separated by blank lines
}

export interface SocialLink {
  label: "Email" | "LinkedIn" | "GitHub" | "Behance" | "Instagram" | "Facebook" | "Website";
  href: string;
  handle?: string;
}

export type CredentialField =
  | "AI & Machine Learning"
  | "Data & Cloud"
  | "Design & UX"
  | "Project Management"
  | "Programming"
  | "IT & Digital Foundations";

export interface Credential {
  /** Credly badge id; the verify link is https://www.credly.com/badges/<id> */
  id: string;
  name: string;
  issuer: string;
  issued: string; // ISO yyyy-mm-dd
  expires?: string;
  field: CredentialField;
  /** Credly's own type label, when it gives one. */
  kind?: "Certification" | "Validation" | "Learning";
  level?: "Foundational" | "Intermediate";
  /** Badge image URL from Credly. Missing images fall back to a monogram. */
  image?: string;
  /** Cleaned from Credly's skill tags (internal codes and exam-coverage tags removed). */
  skills: string[];
  summary: string;
  note?: string;
  /** Shown large at the top of the sheet. */
  featured?: boolean;
}
