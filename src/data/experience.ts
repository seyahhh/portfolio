import type { TimelineEntry } from "@/lib/types";

/**
 * EXPERIENCE & EDUCATION — rendered top to bottom as a vertical timeline.
 * Periods are free text; fill in exact dates when you have them.
 * Add certifications and training here as new entries when you have them.
 */
export const timeline: TimelineEntry[] = [
  {
    id: "bscs",
    kind: "Education",
    title: "BS Computer Science — Intelligent Systems",
    organization: "Laguna State Polytechnic University – San Pablo City Campus",
    period: "Currently 4th year · A.Y. 2026–2027",
    description:
      "Coursework across software engineering, human-computer interaction, robotics, and perception and computer vision.",
    highlights: [
      "Undergraduate thesis: CheckMuna, an on-device compliance screening system for food supplements",
    ],
  },
  {
    id: "va",
    kind: "Experience",
    title: "Virtual Assistant",
    organization: "Real estate coordination & photography production management",
    description:
      "Supported real estate coordination tasks and managed photography productions remotely.",
  },
  {
    id: "comelec",
    kind: "Leadership",
    title: "Chairperson (3rd–4th year) · Public Information Officer (1st–2nd year)",
    organization: "LSPU San Pablo COMELEC",
    description: "Led the campus commission on elections after two years handling its public information.",
  },
  {
    id: "federal-comelec",
    kind: "Leadership",
    title: "Finance Manager",
    organization: "LSPU Federal COMELEC",
    period: "3rd–4th year",
  },
  {
    id: "octa-algo-comelec",
    kind: "Leadership",
    title: "COMELEC Chairperson",
    organization: "OCTA and ALGO",
    period: "3rd–4th year",
  },
  {
    id: "class-rep",
    kind: "Organization",
    title: "Class Representative",
    organization: "OCTA and ALGO",
    period: "2nd–4th year",
    description: "Represented BSCS 2A, 3IS1, and 4IS1.",
  },
  {
    id: "semicolon",
    kind: "Organization",
    title: "Photographer",
    organization: "Semicolon Club, LSPU San Pablo",
    period: "S.Y. 2023–2024",
  },
  {
    id: "computer-club",
    kind: "Organization",
    title: "BSCS 1A Representative",
    organization: "LSPU San Pablo Computer Club",
    period: "1st year",
  },
];
