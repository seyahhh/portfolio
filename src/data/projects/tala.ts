import type { Project } from "@/lib/types";

export const tala: Project = {
  slug: "tala",
  title: "Tala",
  summary:
    "A CV and resume maker that walks applicants through each step with a live preview, on phone or laptop. Nothing is kept after you export.",
  categories: ["Web Development", "Productivity"],
  status: "In Progress",
  technologies: ["HTML", "CSS", "JavaScript", "Vercel"],
  overview:
    "Tala: CV & Resume Maker helps applicants make their own resume or CV, one step at a time, with a live preview beside the form. It's built with HCI and accessibility in mind, works on phone and laptop browsers, and keeps nothing: your data is wiped as soon as you export.",
  features: [
    "Step-by-step wizard with a live preview",
    "Resume and CV as separate document types (Academic CV and Philippine-style CV), chosen first and switchable anytime",
    "At least 10 formats each for resumes and CVs",
    "Sections companies commonly ask for, including Philippine-style personal details and a certification statement with signature",
    "Export to PDF (print or one click) or image, in the paper size you choose",
    "Every field flags missing or incorrect input, with a “Not applicable” option",
    "Dashboard with progress, quick actions, a checklist, a template gallery, and a first-visit tutorial",
    "Works on phone and laptop browsers",
  ],
  workflow: ["Home", "Dashboard", "Builder", "Export", "Data wiped"],
  todo: [
    "Your role (solo project?) and the year",
    "Repository link, or mark it private",
    "Live link and screenshots once it's on Vercel",
  ],
};
