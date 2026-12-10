import type { Project } from "@/lib/types";

export const resumeBuilder: Project = {
  slug: "resume-builder",
  title: "Resume Builder",
  summary:
    "A website that walks applicants through making their own resume or CV, step by step, with a live preview. Nothing is kept after you export.",
  categories: ["Web Development", "Productivity"],
  status: "In Progress",
  technologies: ["HTML", "CSS", "JavaScript", "Vercel"],
  overview:
    "Resume Builder helps applicants make their own resume or CV, one step at a time, with a live preview beside the form. It's built with HCI and accessibility in mind, and it keeps nothing: your data is wiped as soon as you export.",
  features: [
    "Step-by-step wizard with a live preview",
    "Resume and CV as separate document types (Academic CV and Philippine-style CV), each with its own templates, switchable anytime",
    "Four resume templates: dark sidebar with photo, plain ATS/Harvard, Filipino photo header, and minimal two-column",
    "Sections companies commonly ask for, including Philippine-style personal details and a certification statement with signature",
    "Export to PDF (print or one click) or image, in the paper size you choose",
    "Every field flags missing or incorrect input, with a “Not applicable” option",
    "Dashboard with progress, quick actions, a checklist, a template gallery, and a first-visit tutorial",
  ],
  workflow: ["Home", "Dashboard", "Builder", "Export", "Data wiped"],
  todo: [
    "Your role (solo project?) and the year",
    "Final name, if it isn't “Resume Builder”",
    "Repository link, or mark it private",
    "Live link and screenshots once it's on Vercel",
  ],
};
