import type { BeyondItem } from "@/lib/types";

/**
 * BEYOND TECHNOLOGY — the personal side of the portfolio.
 * Add `images` (files under /public/images/beyond/) to turn any card into
 * a small gallery. Cards without images show a pixel-art panel instead.
 */
export const beyondItems: BeyondItem[] = [
  {
    id: "photography",
    title: "Photography",
    icon: "camera",
    description:
      "I've shot events as the Semicolon Club photographer and managed photography productions as a virtual assistant. Behind the camera is where I learned to care about framing, light, and timing.",
  },
  {
    id: "editing",
    title: "Photo Editing & Design",
    icon: "palette",
    description:
      "Editing, layouts, and visual design, from presentation decks to the interfaces of the apps I build.",
  },
  {
    id: "real-estate",
    title: "Real Estate",
    icon: "home",
    description:
      "Coordinating real estate tasks as a virtual assistant gave me a look at how listings, schedules, and clients actually move, and where software could help.",
  },
  {
    id: "badminton",
    title: "Badminton & Organizing",
    icon: "trophy",
    description:
      "I'm part of a badminton club community and helped organize the documentation for one of its tournaments.",
  },
  {
    id: "experiments",
    title: "Experiments",
    icon: "flask",
    description:
      "Small builds that start as \"what if?\": a C# math game, an Arduino robot car, and whatever comes next.",
    relatedProjects: ["brain-burst"],
  },
];
