import type { SocialLink } from "@/lib/types";

/**
 * PROFILE — the single source for your personal details.
 *
 * Fields set to "" are treated as "not provided yet": the site hides the
 * related link or button instead of showing a broken one.
 */
export const profile = {
  name: "Freesia Mae Masakayan",
  shortName: "Freesia",
  /** Two letters used in the pixel wordmark. */
  initials: "FM",
  pronounsOrTagline: "",
  location: "San Pablo City, Laguna, Philippines",

  /** One-line title under the name (approved in the Site Brief). */
  title: "Intelligent Systems Student Building Apps, AI, and Visuals",

  headline: "Building ideas into meaningful digital experiences.",
  subheadline: "Technology, creativity, and problem-solving — all in one place.",
  intro:
    "I'm a Computer Science student on the Intelligent Systems track at Laguna State Polytechnic University. I work across computer vision, mobile and desktop apps, interface design, and the occasional photo shoot, and I like projects where those meet.",

  about: [
    "I'm in my fourth year of a BS in Computer Science, specialized in Intelligent Systems, at Laguna State Polytechnic University – San Pablo City Campus. Most of my recent work sits where machine learning meets everyday problems: my thesis, CheckMuna, uses on-device computer vision to help screen food supplement labels against FDA advisories.",
    "I don't stay in one lane. I've been a frontend developer and designer on a sign language recognition app, worked as a virtual assistant coordinating real estate tasks and photography productions, and spent years running student elections as a COMELEC chairperson. Each of those taught me something I bring back to software: clear process, careful documentation, and design that people can actually use.",
  ],

  education: {
    degree: "BS Computer Science — Intelligent Systems",
    school: "Laguna State Polytechnic University – San Pablo City Campus",
    detail: "4th year · A.Y. 2026–2027 · Expected graduation: 2027",
  },

  interests: {
    professional: [
      "Computer vision and on-device ML",
      "Mobile and desktop app development",
      "UI/UX and interface design",
      "Business and data analysis",
      "Real estate technology",
    ],
    personal: ["Photography", "Photo editing", "Creative design", "Badminton"],
  },

  /** Short line in the hero's dialog box. Update it whenever it changes. */
  currentStatus: "Currently: finishing my BS Computer Science",

  /** Shown in the Home hero: what you're open to right now. */
  availability: "Open to: AI/ML and data roles · freelance projects",

  expectedGraduation: "2027",

  careerDirection:
    "I'm looking for internships and early-career roles where I can build useful software, learn from experienced teams, and keep working across technology, design, and business.",

  /** Put your PDF in /public/resume/ and set the path, e.g. "/resume/Freesia-Masakayan-Resume.pdf". */
  resumeUrl: "",

  /** Portrait under /public (illustration or photo). Leave "" to use the pixel avatar. */
  photoUrl: "/images/avatar.webp",
  photoAlt: "Illustrated portrait of Freesia at her desk, wearing glasses, a black hoodie, and headphones",

  email: "masakayan.freesia30@gmail.com",

  /** Add only the ones you want public. Empty hrefs are hidden. */
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/freesia-masakayan/", handle: "in/freesia-masakayan" },
    { label: "GitHub", href: "https://github.com/seyahhh", handle: "@seyahhh" },
  ] satisfies SocialLink[] as SocialLink[],

  /** Shown as small stats in the About section. Keep them factual. */
  quickFacts: [
    { label: "Year level", value: "4th year · grad. 2027" },
    { label: "Track", value: "Intelligent Systems" },
    { label: "Based in", value: "San Pablo City, PH" },
    { label: "Languages", value: "English · Filipino" },
  ],
};

export type Profile = typeof profile;
