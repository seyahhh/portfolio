import type { TimelineEntry } from "@/lib/types";

/**
 * EXPERIENCE & EDUCATION — rendered top to bottom as a vertical timeline.
 * Periods are free text. Each organization role is its own entry.
 * The VA entry stays a one-liner on purpose (no dates or details).
 */
export const timeline: TimelineEntry[] = [
  {
    id: "bscs",
    kind: "Education",
    title: "BS Computer Science — Intelligent Systems",
    organization: "Laguna State Polytechnic University – San Pablo City Campus",
    period: "Currently 4th year · Expected graduation: 2027",
    description:
      "Coursework across software engineering, human-computer interaction, robotics, and perception and computer vision.",
    highlights: [
      "Undergraduate thesis: CheckMuna, an on-device compliance screening system for food supplements",
    ],
  },
  {
    id: "internship",
    kind: "Experience",
    title: "HR Data Analyst Intern",
    organization: "Confidential",
    period: "Jan 2027 – Apr 2027 · Upcoming",
    description: "Details coming soon.",
  },
  {
    id: "va",
    kind: "Experience",
    title: "Virtual Assistant",
    organization: "Real estate coordination & photography production management",
  },
  {
    id: "comelec-chair",
    kind: "Leadership",
    title: "Chairperson",
    organization: "LSPU San Pablo COMELEC",
    period: "2025–2027",
  },
  {
    id: "comelec-pio",
    kind: "Leadership",
    title: "Public Information Officer",
    organization: "LSPU San Pablo COMELEC",
    period: "2023–2025",
  },
  {
    id: "federal-comelec",
    kind: "Leadership",
    title: "Finance Manager",
    organization: "LSPU Federal COMELEC",
    period: "2025–2027",
  },
  {
    id: "octa-algo-comelec",
    kind: "Leadership",
    title: "Chairperson",
    organization: "OCTA & ALGO COMELEC",
    period: "2025–2027",
  },
  {
    id: "octa-rep",
    kind: "Organization",
    title: "Class Representative",
    organization: "OCTA",
    period: "2024–2027",
    description: "BSCS 2A, 3IS1, and 4IS1.",
  },
  {
    id: "algo-rep",
    kind: "Organization",
    title: "Class Representative",
    organization: "ALGO",
    period: "2024–2027",
    description: "BSCS 2A, 3IS1, and 4IS1.",
  },
  {
    id: "computer-club",
    kind: "Organization",
    title: "BSCS 1A Representative",
    organization: "LSPU San Pablo Computer Club",
    period: "2023–2024",
  },
  {
    id: "semicolon",
    kind: "Organization",
    title: "Photographer",
    organization: "Semicolon Club, LSPU San Pablo",
    period: "S.Y. 2023–2024",
  },
];
