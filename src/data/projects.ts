import type { Project } from "@/lib/types";

/**
 * PROJECTS — add a new object to this array and the gallery, filters,
 * search, and /projects/[slug] page update automatically.
 *
 * Rules this file follows:
 *  - Only details you have stated. Nothing invented.
 *  - No screenshots or repo links until you provide real ones.
 *  - `draft: true` hides a project in production until it's filled in.
 *  - `todo` lists what's missing; it shows only in `npm run dev`.
 */
export const projects: Project[] = [
  {
    slug: "checkmuna",
    title: "CheckMuna",
    summary:
      "A lightweight multimodal vision system that screens food supplement packaging for FDA compliance, on an Android phone, offline.",
    categories: ["Academic", "AI / Machine Learning", "Applications"],
    status: "In Progress",
    context: "Undergraduate thesis · LSPU-SPCC · BSCS Intelligent Systems",
    year: "2026",
    featured: true,
    technologies: [
      "Flutter",
      "YOLO (Ultralytics)",
      "Google ML Kit Text Recognition v2",
      "ONNX Runtime (INT8)",
      "Approximate string matching",
      "Google Colab",
      "Roboflow",
      "Web dashboard",
    ],
    overview:
      "CheckMuna (\"Check first\") is my undergraduate thesis: “CheckMuna: A Lightweight Multimodal Vision System for Over-the-Counter Food Supplement Compliance Classification.” A pharmacy worker, inspector, or consumer points a phone at a food supplement package and gets one of three standardized results: Compliant, Non-Compliant, or Warning, based on FDA advisories, the printed label, and the physical condition of the packaging.",
    problem:
      "Checking a food supplement against Philippine FDA advisories and inspecting its label and packaging by hand is slow and easy to get wrong, especially at a busy pharmacy counter. Existing tools look up registration records, but they don't look at the actual package in front of you.",
    solution:
      "An offline-first Android app that combines two kinds of evidence. A YOLO nano detector finds packaging damage, and on-device OCR reads the label. The recognized product name goes through a two-tier matching cascade (exact match, then approximate string matching) against an FDA drug advisories index. A rule-based compliance engine fuses the results into a standardized result statement. A connected web dashboard collects shared records.",
    targetUsers: [
      "Pharmacy staff and owners in San Pablo City",
      "FDA / FROO personnel who inspect products",
      "Consumers checking a supplement before buying",
    ],
    features: [
      "Three scan modes on the home screen: Check Labels, Damage Detection, and Inspection Mode",
      "Packaging damage detection for surface damage (tears, peeling, abrasion, staining) and structural damage (dents, crushing, buckling)",
      "Expiry date reading and validation; ingredient list checked for presence",
      "Matching against the FDA drug advisories index, showing the advisory number and posting date on a match",
      "Standardized result statements instead of a raw model score",
      "User-framed capture crop so detection runs on the package, not the background",
      "Records saved on the phone; photos uploaded (resized) only with data-sharing consent",
    ],
    process: [
      "Cleaned and narrowed a public FDA advisory dataset to the drug advisories relevant to the study",
      "Collected and photographed donated packaging; annotated damage as polygons exported to bounding boxes",
      "Trained and compared four lightweight YOLO variants (YOLOv5n-u, YOLOv8n, YOLOv8s, YOLO11n) in a reproducible Colab harness",
      "Exported to ONNX with static per-channel INT8 quantization for on-device inference",
      "Evaluated usability with the System Usability Scale across consumers, pharmacy staff, and FDA/FROO personnel",
    ],
    workflow: [
      "Capture & crop",
      "Damage detection (YOLO)",
      "Label OCR (ML Kit)",
      "Exact → fuzzy match vs FDA advisories",
      "Rule-based compliance engine",
      "Compliant / Non-Compliant / Warning",
    ],
    challenges: [
      {
        challenge:
          "Structural damage like dents was hard for the model to tell apart from the surrounding packaging.",
        solution:
          "Measured the problem directly and traced it to diffuse lighting in the photos rather than model size or data quantity, then adjusted the damage taxonomy and annotation rules around what is actually visible.",
      },
      {
        challenge:
          "Near-duplicate photos taken seconds apart ended up split across train and test sets, inflating results.",
        solution: "Identified the split leakage and regrouped photographs before partitioning.",
      },
      {
        challenge: "In field tests the detector fired on background architecture.",
        solution: "Added a user-framed capture crop so inference runs only on the package region.",
      },
      {
        challenge: "TFLite INT8 export kept failing across toolchains and Python/TensorFlow versions.",
        solution: "Switched the on-device runtime to ONNX Runtime with INT8 quantization.",
      },
    ],
    futureImprovements: [
      "Broader packaging coverage as more donated samples are collected",
      "Moving remaining server-side steps on-device to strengthen offline use",
    ],
    todo: [
      "Your specific role(s) on the team",
      "Screenshots of the app and dashboard (put them in /public/images/projects/checkmuna/)",
      "Repository and dashboard links, if public",
      "Confirm status (journal manuscript stage → still 'In Progress'?)",
    ],
  },
  {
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
  },
  {
    slug: "brain-burst",
    title: "Brain Burst Game",
    summary: "A simple mathematical game programmed in C#.",
    categories: ["Applications", "Experimental"],
    status: "Completed",
    technologies: ["C#"],
    overview: "Brain Burst is a simple math game I programmed in C#.",
    todo: [
      "Confirm status and category (was it for a course?)",
      "How the game works, your role, and year",
      "Screenshots or a short gameplay GIF",
    ],
  },
  {
    slug: "untold-diaries",
    title: "Untold Diaries",
    summary: "Project where I served as designer.",
    categories: ["Experimental"],
    status: "Completed",
    role: "Designer",
    technologies: [],
    draft: true,
    todo: [
      "What Untold Diaries is, plus category and status",
      "What you designed, and any visuals",
    ],
  },
  {
    slug: "lafvin-robot-car",
    title: "Smart Robot Car",
    summary: "An Arduino robot car built from the LAFVIN kit for robotics coursework.",
    categories: ["Academic", "Experimental"],
    status: "Completed",
    technologies: ["Arduino", "H-bridge motor control", "PWM"],
    draft: true,
    todo: ["Confirm you want this listed", "Status, course, and what the car does", "Photos"],
  },
];

/** Projects visible in the current build. Drafts show only in development. */
export function getVisibleProjects(): Project[] {
  const showDrafts = process.env.NODE_ENV !== "production";
  return projects.filter((p) => showDrafts || !p.draft);
}

export function getProject(slug: string): Project | undefined {
  return getVisibleProjects().find((p) => p.slug === slug);
}

export function getFeaturedProject(): Project | undefined {
  return getVisibleProjects().find((p) => p.featured);
}
