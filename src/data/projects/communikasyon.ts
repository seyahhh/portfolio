import type { Project } from "@/lib/types";

export const communikasyon: Project = {
  slug: "communikasyon",
  title: "CommuniKasyon",
  summary:
    "A Filipino Alphabet Sign Language translator for Windows that turns hand signs into written letters using an ordinary webcam.",
  categories: ["AI / Machine Learning", "Applications", "Academic"],
  status: "Completed",
  thumbnail: { src: "/images/projects/communikasyon/cover.webp", alt: "CommuniKasyon title in glowing pixel letters over a night city, with a hand-sign icon" },
  role: "Frontend developer and designer",
  team: ["Freesia Mae Masakayan", "Ricci Zasha S. Gandia", "Mhartin Jhamal E. Tolentino"],
  context: "Academic project · Human-Computer Interaction · LSPU-SPCC College of Computer Studies",
  year: "2026",
  technologies: ["Python", "CustomTkinter", "MediaPipe Hands", "TensorFlow / Keras", "PIL", "Figma"],
  overview:
    "CommuniKasyon: Filipino Alphabet Sign Language Translator is a Windows desktop app that recognizes static Filipino Sign Language (FSL) letters from a standard webcam and shows them as written text, almost in real time. MediaPipe tracks 21 points on the hand, and a convolutional neural network (CNN) reads those points to predict the letter. We built it as a team of three; I designed and built the interface.",
  problem:
    "According to the World Health Organization, over 430 million people live with disabling hearing loss. In the Philippines, few hearing people know Filipino Sign Language, which keeps Deaf and hard-of-hearing people out of everyday conversations at school, in public services, and at work. Most sign language tools are built for American Sign Language and leave out FSL's own letters, such as Ñ and NG.",
  solution:
    "A localized, low-cost translator that runs on a regular consumer webcam, with no depth camera or sensor gloves. The interface keeps the camera feed, a zoomed-in view of the hand, and the translated letter in separate panels, so users always see what the system sees and what it decided.",
  targetUsers: [
    "Special education (SPED) teachers communicating with Deaf students",
    "Hearing students and peers learning the FSL alphabet",
    "Healthcare frontliners spelling out names and symptoms when no interpreter is available",
    "Family members and close friends of Deaf individuals",
    "Deaf and hard-of-hearing users checking their hand shapes against the tracked hand skeleton",
  ],
  features: [
    "Camera panel that outlines the tracked hand and labels it with the predicted letter and confidence",
    "Hand Focus panel that crops and enlarges the detected hand",
    "Translation panel with the predicted letter and a live confidence bar",
    "Built-in FSL alphabet reference strip, including Ñ and NG",
    "Alphabet split into four modes (for example, Mode 1 covers A to H), so letters with similar hand shapes are never compared against each other",
    "Adjustable per-model weights within a mode, applied with one button",
    "Light, Dark, and X-Ray themes, switched from the sidebar",
    "Camera selector for computers with more than one webcam",
    "Theme-aware logo and reference sheet, tinted with PIL to match each theme",
  ],
  workflow: ["Webcam frame", "MediaPipe: 21 hand landmarks", "63-value vector", "CNN for the selected mode", "Letter + confidence"],
  process: [
    "Sketched a low-fidelity wireframe in Figma: a sidebar plus camera, hand focus, translation, and alphabet panels",
    "Built the high-fidelity interface in CustomTkinter, with a left-docked sidebar for themes, modes, and camera",
    "Applied UI principles throughout: one grid and one set of color tokens for consistency, separate panels for visibility, a live hand skeleton and confidence for feedback, and letter modes for error prevention",
    "Designed accessible themes with clear sans-serif type and generous button spacing for users with limited motor control",
    "Wrote the HCI documentation: target users, interaction styles, design principles, and prototypes",
  ],
  challenges: [
    {
      challenge: "Many FSL letters have nearly the same hand shape, which confuses a single classifier.",
      solution: "Split the alphabet into four user-selected modes so look-alike letters never share a group.",
    },
    {
      challenge: "Users who aren't technical needed to control the app without commands or settings files.",
      solution:
        "Grouped every control into a sidebar of single-click buttons and dropdowns, and kept the model details out of sight.",
    },
  ],
  todo: ["Screenshots (the HCI PDF has some, but they show your face)", "Repository link, or mark it private"],
};
