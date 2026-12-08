import type { SkillGroup } from "@/lib/types";

/**
 * SKILLS — only tools and areas you have actually used in listed work.
 * `level` is intentionally unset everywhere: add 1–5 when you've decided,
 * and a small pixel meter appears next to that skill.
 * `usedIn` shows where the skill came from, so claims stay traceable.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "dev",
    title: "Programming & Development",
    description: "Languages and frameworks used in my apps and coursework.",
    icon: "code",
    skills: [
      { name: "Flutter", usedIn: "CheckMuna Android app" },
      { name: "Python", usedIn: "CommuniKasyon, model training" },
      { name: "C#", usedIn: "Brain Burst Game" },
      { name: "CustomTkinter", usedIn: "CommuniKasyon desktop UI" },
      { name: "Arduino", usedIn: "Robotics coursework" },
    ],
  },
  {
    id: "data",
    title: "Data & Analytics",
    description: "Working with real datasets end to end.",
    icon: "chart",
    skills: [
      { name: "Data cleaning pipelines", usedIn: "FDA advisory dataset for CheckMuna" },
      { name: "Dataset annotation", usedIn: "Roboflow, CVAT" },
      { name: "Statistical evaluation", usedIn: "SUS, ANOVA, kappa in thesis" },
    ],
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    description: "Vision models that run on the device in your hand.",
    icon: "brain",
    skills: [
      { name: "YOLO (Ultralytics)", usedIn: "Packaging damage detection" },
      { name: "TensorFlow / Keras", usedIn: "CommuniKasyon CNN" },
      { name: "MediaPipe Hands", usedIn: "Hand landmark extraction" },
      { name: "ONNX Runtime + INT8", usedIn: "On-device inference" },
      { name: "Google ML Kit OCR", usedIn: "Label text recognition" },
      { name: "Google Colab", usedIn: "Training notebooks" },
    ],
  },
  {
    id: "design",
    title: "Design & Creative Tools",
    description: "Interfaces, visuals, and photographs.",
    icon: "palette",
    skills: [
      { name: "UI design & theming", usedIn: "CommuniKasyon, CheckMuna" },
      { name: "Canva", usedIn: "Presentations" },
      { name: "Photography", usedIn: "Semicolon Club, productions" },
      { name: "Photo editing" },
    ],
  },
  {
    id: "business",
    title: "Business & Documentation",
    description: "Turning work into documents people can act on.",
    icon: "briefcase",
    skills: [
      { name: "Technical & research writing", usedIn: "Thesis, journal manuscript" },
      { name: "HCI documentation", usedIn: "CommuniKasyon" },
      { name: "Software engineering docs", usedIn: "CMSC 311 activities" },
      { name: "Real estate coordination", usedIn: "Virtual assistant work" },
    ],
  },
  {
    id: "people",
    title: "Communication & Leadership",
    description: "Roles where people relied on me to keep things running.",
    icon: "users",
    skills: [
      { name: "Election administration", usedIn: "COMELEC Chairperson" },
      { name: "Event organizing", usedIn: "Badminton tournament" },
      { name: "Public information", usedIn: "COMELEC PIO" },
      { name: "Class representation", usedIn: "OCTA, ALGO" },
    ],
  },
];
