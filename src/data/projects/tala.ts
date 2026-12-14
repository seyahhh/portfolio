import type { Project } from "@/lib/types";

export const tala: Project = {
  slug: "tala",
  title: "Tala",
  summary:
    "A free, private CV and resume maker: choose a resume, academic CV, or Philippine-style CV, fill it in step by step with a live preview, and download it. Nothing leaves your browser.",
  categories: ["Web Development", "Productivity"],
  status: "In Progress",
  thumbnail: { src: "/images/projects/tala/cover.webp", alt: "Tala title in glowing pixel letters in a starry sky above a night city" },
  role: "Solo project · Design and development",
  year: "2026",
  technologies: ["HTML", "CSS", "JavaScript (ES modules)", "jsPDF", "html2canvas", "Playwright", "Vercel"],
  repoUrl: "https://github.com/seyahhh/tala-cv-resume",
  demoUrl: "https://tala-cv-resume.vercel.app/",
  overview:
    "Tala: CV & Resume Maker (“Your record, your way.”) helps applicants build a resume or CV in about 15 minutes. “Tala” is Filipino for both “record” and “star.” You pick a document type, fill in one step at a time while a live preview updates beside the form, choose one of 20 formats and a paper size, and download the result. It's free, with no sign-up, no watermark, and nothing stored.",
  problem:
    "A resume holds personal details like your address, phone number, and birth date, yet online builders often ask for an account and keep that data on their servers. Filipino applicants also need different documents for different jobs: a short resume, an academic CV, or a formal Philippine-style CV with a 2×2 photo, full personal information, and a signed certification.",
  solution:
    "A browser-only builder with no backend. Your details stay in session storage, so they survive a refresh but disappear when you close the tab, and Tala offers to clear them right after you download. The site's security policy blocks every outgoing request, so the page can't send your data anywhere, even by mistake.",
  targetUsers: [
    "Fresh graduates and job seekers making their first resume",
    "Students and researchers who need an academic CV",
    "Applicants who need a formal Philippine-style CV with a 2×2 photo and signed certification",
  ],
  features: [
    "Three document types, chosen first and switchable anytime: Resume (1 to 2 pages, photo optional), Academic CV (no page limit), and Philippine-style CV (2×2 photo, full personal information, trainings, references, and a signed certification)",
    "Step-by-step wizard whose steps follow each document's printed order, from personal details to the certification statement and signature",
    "Live preview with a page count, beside the form on laptops and behind an Edit / Preview switch on phones",
    "20 formats from one layout engine: 10 for resumes (such as Plain ATS, Classic professional, Timeline, and Dark sidebar) and 10 for CVs (4 academic, 6 Philippine-style)",
    "Real text in every format, so applicant tracking systems and screen readers can read it",
    "Paper sizes: A4, short bond, long bond, and US Legal",
    "Export by printing, as a one-click PDF, or as a PNG image",
    "Every field flags missing or incorrect input, with a “Not applicable” option",
    "Dashboard with progress, quick actions, a checklist, a template gallery, and a captioned tutorial video",
    "Slide tutorial offered on first visit, with an Exit button on every slide",
    "Keyboard and screen reader support, dark mode, and layouts for phones and laptops",
    "Photos are resized to 600 px in the browser, which also strips most photo metadata such as location",
  ],
  workflow: ["Choose resume or CV", "Pick a format", "Fill in each step", "Live preview", "Download", "Clear details"],
  process: [
    "Set the HCI targets first: WCAG 2.2 Level AA and Nielsen's 10 usability heuristics, with every decision logged per build step",
    "Built the foundation: the wizard, session storage, live preview, and paper sizes",
    "Redesigned with a green design system, a landing page, and responsive phone and laptop layouts",
    "Added the dashboard, slide tutorial, captioned tutorial video, and field-level error messages",
    "Added the three document types, then a layout engine that draws all 20 formats from short configurations",
    "Automated the tutorial video and the format thumbnails with Playwright scripts",
  ],
  challenges: [
    {
      challenge: "Keeping personal data private without a server.",
      solution:
        "All processing stays in the browser, data lives only in session storage, and a Content Security Policy blocks every outgoing request.",
    },
    {
      challenge: "Offering 20 formats without maintaining 20 separate templates.",
      solution:
        "Wrote one layout engine that draws any format from a short configuration: layout, header, photo shape, heading style, colors, and fonts.",
    },
  ],
  futureImprovements: [
    "Reordering, showing, and hiding sections per document",
    "Full customization: colors with a live contrast check, fonts, font size, and spacing",
    "A final accessibility and usability audit with keyboard and screen reader testing",
  ],
  todo: ["Screenshots (Claude can take them from the live site)"],
};
