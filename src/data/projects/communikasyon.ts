import type { Project } from "@/lib/types";

export const communikasyon: Project = {
  slug: "communikasyon",
  title: "CommuniKasyon",
  summary:
    "A Filipino Sign Language recognition desktop app that reads hand landmarks from camera input and classifies signs with a CNN.",
  categories: ["AI / Machine Learning", "Applications", "Academic"],
  status: "Completed",
  role: "Frontend developer and designer",
  technologies: ["Python", "CustomTkinter", "MediaPipe Hands", "TensorFlow / Keras", "PIL"],
  overview:
    "CommuniKasyon recognizes Filipino Sign Language (FSL) from camera input. MediaPipe Hands extracts 21 hand landmarks per frame, flattened into a 63-value vector, and a convolutional neural network classifies the sign.",
  problem:
    "Most people who don't sign have no easy way to understand Filipino Sign Language, which makes everyday communication with Deaf signers harder.",
  solution:
    "A desktop app that recognizes signs and presents results in an accessible interface, with an FSL reference sheet built in.",
  features: [
    "Hand landmark tracking with MediaPipe Hands",
    "CNN classifier trained on 63-element landmark vectors",
    "Light, dark, and high-contrast themes",
    "Theme-aware FSL reference sheet and logo, tinted with PIL",
  ],
  workflow: ["Camera frame", "MediaPipe hand landmarks", "63-value vector", "CNN classifier", "Predicted FSL sign"],
  process: [
    "Designed and built the CustomTkinter interface",
    "Iterated on theming for accessibility, including a high-contrast mode",
    "Produced full HCI documentation and a design justification with references",
  ],
  todo: [
    "Confirm status is 'Completed'",
    "Review the problem/solution wording (drafted from your description)",
    "Year / course",
    "Screenshots",
    "Repository link, if public",
  ],
};
