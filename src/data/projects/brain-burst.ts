import type { Project } from "@/lib/types";

export const brainBurst: Project = {
  slug: "brain-burst",
  title: "Brain Burst Game",
  summary: "A math game I first built in C#, now being rebuilt as a web game and math reviewer.",
  categories: ["Applications", "Experimental"],
  status: "In Progress",
  technologies: ["C#"],
  repoUrl: "https://github.com/seyahhh/Brain-Burst-Game",
  overview:
    "Brain Burst started as a simple math game I programmed in C#. I'm now turning it into a web game and a more engaging math reviewer, covering everything from basic arithmetic up to master's-level math.",
  futureImprovements: [
    "A web version you can play in the browser",
    "Review Mode with exam tracks: Civil Service Exam numerical reasoning, LET math major, Engineering board exam math, and college entrance exams like UPCAT",
    "Math topics from basic arithmetic up to master's level",
  ],
  todo: [
    "How the game works and the year you first made it",
    "Tech stack for the web version, once you've picked it",
    "Screenshots or a short gameplay GIF",
    "Live link once the web version is up",
  ],
};
