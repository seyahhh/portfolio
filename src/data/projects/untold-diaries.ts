import type { Project } from "@/lib/types";

export const untoldDiaries: Project = {
  slug: "untold-diaries",
  title: "Untold Diaries",
  summary:
    "An anonymous note-sharing website: write to someone, pair the note with a song, and read what others never got to say.",
  categories: ["Web Development", "Academic"],
  status: "Completed",
  thumbnail: { src: "/images/projects/untold-diaries/cover.webp", alt: "Untold Diaries title in glowing pixel letters over a wall of glowing screens" },
  role: "Layout design",
  team: [
    "Gio Andrew Briones",
    "Nathaniel Segovia",
    "Neil Patrick Pajadan",
    "Jannea May Rosal",
    "Freesia Mae Masakayan",
  ],
  context: "Academic project · Five-person team",
  year: "2025",
  technologies: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Turso (libSQL)",
    "Spotify Web API",
    "Cloudflare Turnstile",
    "Vercel",
  ],
  repoUrl: "https://github.com/nathsuki73/untold-diaries",
  demoUrl: "https://untold-diaries.vercel.app/",
  overview:
    "Untold Diaries is a website for the things people never got to say: a thank-you, an apology, a confession, a goodbye. Visitors write a note to someone, pair it with a song, and share it without an account or a name. Anyone can browse the notes, search by who a note was written for, and open one to read it and play its song. Its tagline: “No names. No judgements. Just untold truths.” I worked on the layout as part of a five-person team.",
  problem:
    "Some messages are hard to say face to face, and posting them on social media attaches your name and invites comments. People need a quiet, private-feeling place to say it and move on.",
  solution:
    "A no-account website where each note reads like a short letter with an optional song. Notes are public by link, every submission passes a verification check to keep out spam, and songs come from Spotify.",
  targetUsers: [
    "Students and young adults who want to say something they couldn't say directly",
    "Readers looking for notes written to them",
    "Schools, organizations, and groups collecting notes under one group tag",
  ],
  features: [
    "Write a note with a recipient, a message, and an optional sender name; no account needed",
    "Pair a note with a song: search Spotify, paste a Spotify link, or pick from the top songs in the Philippines",
    "Add one group tag (up to 60 characters) for the school, organization, or group a note belongs to",
    "Browse all notes, search by recipient, and explore notes by group",
    "Open a single note to read it in full and play its song",
    "Share a note as a 1080 × 1920 Story image, a QR code, or a copyable link",
    "Verification check on every submission to block spam",
    "Light and dark color schemes and a skip-to-content link",
  ],
  workflow: ["Write a note", "Pick a song", "Add a group tag", "Verify and share", "Others read and play it"],
  todo: ["Screenshots (Claude can take them from the live site)"],
};
