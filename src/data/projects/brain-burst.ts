import type { Project } from "@/lib/types";

export const brainBurst: Project = {
  slug: "brain-burst",
  title: "Brain Burst Game",
  summary: "A math quiz game I first wrote in C#, now playable in the browser, with a Review Mode for Philippine exams.",
  categories: ["Applications", "Web Development", "Experimental"],
  status: "In Progress",
  thumbnail: { src: "/images/projects/brain-burst/cover.webp", alt: "Brain Burst title screen in glowing pixel letters" },
  year: "2024 · web version 2026",
  technologies: ["C#", ".NET", "Blazor WebAssembly", "Vercel"],
  repoUrl: "https://github.com/seyahhh/Brain-Burst-Game",
  demoUrl: "https://brain-burst-bame.vercel.app/",
  overview:
    "Brain Burst is a math quiz game I first wrote in C# as a console game. I rebuilt it for the browser with Blazor WebAssembly, so the same C# questions and rules run in both versions, and added a Review Mode with practice sets for Philippine exams.",
  features: [
    "Three levels: Easy (30 multiple-choice questions), Moderate (35 identification), and Hard (35 word problems)",
    "Review Mode with four exam tracks: Civil Service Exam numerical reasoning, LET Math Major, Engineering Board Math, and College Entrance Exams (UPCAT-style)",
    "A worked solution after every review answer, with the choices shuffled each round",
    "Forgiving answer checking: capital letters, spaces, and the $ sign don't matter, and word problems accept the answer with or without its unit",
    "Runs in the browser with no server; the original console version still runs from the same code",
    "All review questions are original practice items written in each exam's style, not actual exam questions",
  ],
  process: [
    "Moved the questions, answer checking, and game rules into a shared core library used by both versions",
    "Rebuilt the interface for the browser with Blazor WebAssembly",
    "Added Review Mode with worked solutions",
    "Set up deployment to Vercel, plus a GitHub Actions workflow for GitHub Pages",
  ],
  futureImprovements: ["Math topics from basic arithmetic up to master's level"],
  todo: ["Screenshots or a short gameplay GIF"],
};
