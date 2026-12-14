import type { Project } from "@/lib/types";

export const checkmuna: Project = {
  slug: "checkmuna",
  title: "CheckMuna",
  summary:
    "A lightweight multimodal vision system that screens food supplement packaging for FDA compliance, on an Android phone, offline.",
  categories: ["Academic", "AI / Machine Learning", "Applications"],
  status: "Completed",
  thumbnail: { src: "/images/projects/checkmuna/cover.webp", alt: "CheckMuna title in glowing pixel letters over a figure in a hoodie facing a wall of monitors" },
  role: "Project lead · Mobile UI/UX design · Flutter development · Dataset collection and annotation · Model training and evaluation · Web dashboard · Research writing",
  team: ["Freesia Mae Masakayan", "Ricci Zasha S. Gandia", "Mhartin Jhamal E. Tolentino"],
  adviser: "Reymar V. Manaloto",
  context: "Undergraduate thesis (CMSC 501–502) · LSPU-SPCC · BSCS Intelligent Systems · Defended October 2026",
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
    "CheckMuna (\"Check first\") is our undergraduate thesis, built by a team of three: “CheckMuna: A Lightweight Multimodal Vision System for Over-the-Counter Food Supplement Compliance Classification.” A pharmacy worker, inspector, or consumer points a phone at a food supplement package and gets one of three standardized results: Compliant, Non-Compliant, or Warning, based on FDA advisories, the printed label, and the physical condition of the packaging.",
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
    "Screenshots of the app screens, no real product data (put them in /public/images/projects/checkmuna/)",
    "Repository, APK and dashboard links, or mark them private",
    "No accuracy numbers until the journal paper is published",
  ],
};
