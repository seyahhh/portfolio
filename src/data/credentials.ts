import type { Credential, CredentialField } from "@/lib/types";

/**
 * CREDENTIALS — from Freesia's public Credly profile (credly.com/users/xxia.fxr),
 * 18 badges as of December 2026.
 *
 * Skill lists are cleaned from Credly's tags: Credly's internal "PWID-…" codes
 * and exam-coverage tags (AWS, Azure, MTA on the IT Specialist exam) are left
 * out so nothing reads as a claimed skill that wasn't earned. Summaries are
 * short paraphrases of each badge's description.
 *
 * To add a badge: copy an entry, paste the badge id from its Credly URL,
 * and the cat sheet, filters, and counters update automatically.
 */
export const credlyProfileUrl = "https://www.credly.com/users/xxia.fxr";

export const credlyBadgeUrl = (id: string) => `https://www.credly.com/badges/${id}`;

const img = (path: string) => `https://images.credly.com/images/${path}`;

export const credentials: Credential[] = [
  {
    id: "b646fbc6-9f54-4c2e-b445-bb869f5f87d7",
    name: "IT Specialist – Artificial Intelligence",
    issuer: "Certiport, a Pearson VUE business",
    issued: "2026-11-12",
    expires: "2031-11-13",
    field: "AI & Machine Learning",
    kind: "Certification",
    level: "Foundational",
    image: img("d1525a98-084f-4208-adc1-53f5046391c6/ITS-Badges_Art-Intel.png"),
    skills: ["Artificial intelligence", "Machine learning"],
    summary: "Proctored exam validating foundational knowledge of artificial intelligence and machine learning.",
    note: "ACE credit recommendation: 3 college credits.",
    featured: true,
  },
  {
    id: "0b0424ec-993e-410d-ab2c-1b1a0bf56198",
    name: "Create Your First Gemini Enterprise Application",
    issuer: "Google Cloud",
    issued: "2026-11-15",
    field: "AI & Machine Learning",
    kind: "Validation",
    level: "Foundational",
    image: img("3c923d13-42da-4765-995d-59f3030e042a/blob"),
    skills: ["AI agents", "Gemini Enterprise", "Enterprise applications"],
    summary: "Building with Gemini Enterprise: deep-research agents, multi-agent ideation, and NotebookLM analysis.",
  },
  {
    id: "ff38eab2-5745-41a0-a5fb-311ad7161715",
    name: "Orchestrate Multi-agent Workflows with Gemini Enterprise",
    issuer: "Google Cloud",
    issued: "2026-11-15",
    field: "AI & Machine Learning",
    kind: "Validation",
    level: "Foundational",
    image: img("951db2d7-4997-4b2a-89de-1a1297236e77/blob"),
    skills: ["AI agents", "Multi-agent workflows", "Gemini Enterprise"],
    summary: "Agentic assistants that unify data, draft marketing material, and automate business actions.",
  },
  {
    id: "37f5eac2-5e41-4c74-bb3a-1d5463883191",
    name: "Digital Safety and Security Awareness",
    issuer: "Cisco",
    issued: "2026-09-17",
    field: "IT & Digital Foundations",
    kind: "Learning",
    level: "Foundational",
    image: img("92d90000-9c96-4dbd-a37d-8c47bf338bca/blob"),
    skills: ["Device and content protection", "Threat protection", "Online privacy", "Digital well-being"],
    summary: "Everyday practices for staying safe and secure online.",
  },
  {
    id: "e8b5cfe7-eb88-418a-a40e-70a4cc09de41",
    name: "Create Digital Content, Communicate and Collaborate Online",
    issuer: "Cisco",
    issued: "2026-09-08",
    field: "IT & Digital Foundations",
    image: img("af525f6d-70fb-4345-80d4-ca62fca81b45/blob"),
    skills: ["Digital collaboration", "Digital communication", "Document creation", "Digital accessibility", "Remote work tools"],
    summary: "Creating digital content and collaborating with others online.",
  },
  {
    id: "0e0417c8-8db2-47ff-bbbf-63931d030f9b",
    name: "Using Computer and Mobile Devices",
    issuer: "Cisco",
    issued: "2026-08-29",
    field: "IT & Digital Foundations",
    kind: "Learning",
    image: img("9835a120-6adb-492f-88f5-dbf62df300b6/image.png"),
    skills: ["Operating system concepts", "Mobile devices", "Internet connectivity", "IoT awareness", "Generative AI awareness"],
    summary: "Foundational computing, software, and internet concepts.",
  },
  {
    id: "e3c7d063-59fd-4b96-b27a-a3ba0f5cefcc",
    name: "Digital Awareness",
    issuer: "Cisco",
    issued: "2026-08-28",
    field: "IT & Digital Foundations",
    kind: "Learning",
    image: img("29e7c859-4719-4081-a12f-6bdc073a43d2/image.png"),
    skills: ["Digital literacy", "Digital identity", "Web navigation", "Email"],
    summary: "Entry-level digital tools and managing an online presence.",
  },
  {
    id: "046437b0-9645-4b91-80c1-76a5d969f049",
    name: "User Experience Design Fundamentals",
    issuer: "IBM SkillsBuild",
    issued: "2026-05-20",
    field: "Design & UX",
    kind: "Learning",
    level: "Intermediate",
    image: img("255f1178-a3ba-4738-a494-02b046fbec10/image.png"),
    skills: [
      "UX design",
      "UI design",
      "Wireframing",
      "Prototyping",
      "User personas",
      "User flows",
      "Usability testing",
      "Information architecture",
      "Web accessibility",
    ],
    summary: "UX design concepts, process, and tools.",
  },
  {
    id: "769451a1-97b0-4dfd-94ac-8f9b5719ab87",
    name: "Data Fundamentals",
    issuer: "IBM SkillsBuild",
    issued: "2026-05-05",
    field: "Data & Cloud",
    kind: "Learning",
    level: "Intermediate",
    image: img("edaf0f19-2df0-4759-8871-7b1b44687f53/image.png"),
    skills: ["Data analysis", "Data cleaning", "Data visualization", "Databases", "Data science methodology", "IBM Watson Studio"],
    summary: "Data analytics concepts, plus cleaning and visualizing data in IBM Watson Studio.",
  },
  {
    id: "70aa6cfc-9e7e-40ad-8292-0df7dbfcece9",
    name: "Operating Systems Basics",
    issuer: "Cisco",
    issued: "2026-04-03",
    field: "IT & Digital Foundations",
    kind: "Learning",
    level: "Foundational",
    image: img("dcdf1a3c-2594-4f4c-a33a-050b4bca58b5/image.png"),
    skills: ["Windows", "Linux", "Android", "iOS", "Operating system security", "Mobile connectivity"],
    summary: "Operating system basics, security, and mobile connectivity.",
  },
  {
    id: "13da2084-a145-4174-8e05-8b117d5a04ab",
    name: "Project Management Fundamentals",
    issuer: "IBM SkillsBuild",
    issued: "2025-11-24",
    field: "Project Management",
    kind: "Learning",
    level: "Intermediate",
    image: img("a4f13de3-9fc7-4d94-8f31-076999c2d06e/BadgeEmblem_ProjectManagementFundamentals.png"),
    skills: [
      "Project lifecycle",
      "Scheduling",
      "Scope management",
      "Risk management",
      "Stakeholder management",
      "Change management",
      "Communication",
    ],
    summary: "Project management concepts, processes, and lifecycle.",
  },
  {
    id: "9f297731-ba88-490d-848b-376f5205d099",
    name: "Introduction to Modern AI",
    issuer: "Cisco",
    issued: "2025-11-11",
    field: "AI & Machine Learning",
    image: img("e2d12302-10f9-40d4-8ff1-066a7008b61d/blob"),
    skills: ["Machine learning", "Computer vision", "Chatbots", "Machine translation", "Prompting"],
    summary: "Hands-on use of AI features and prompting chatbots.",
  },
  {
    id: "8b08c3ac-4e56-411f-9c75-dabd03db60b9",
    name: "Agile Explorer",
    issuer: "IBM SkillsBuild",
    issued: "2025-10-22",
    field: "Project Management",
    kind: "Learning",
    level: "Foundational",
    image: img("3b7846e2-bdbd-4ed6-8543-182f47502190/image.png"),
    skills: ["Agile", "Kanban", "Iterative design", "User stories", "Retrospectives", "Release planning", "Teamwork"],
    summary: "Agile values, principles, and practices.",
  },
  {
    id: "65dddfe3-02ff-4c89-a1c6-b63878c22957",
    name: "AI Fundamentals with IBM SkillsBuild",
    issuer: "Cisco",
    issued: "2024-11-05",
    field: "AI & Machine Learning",
    kind: "Learning",
    level: "Foundational",
    image: img("26c21273-c0ab-485b-98a7-f1212dcb82b8/image.png"),
    skills: ["AI ethics", "Machine learning", "Deep learning", "Neural networks", "NLP", "Computer vision", "Chatbots"],
    summary: "Basic AI concepts, ethics, and applications.",
  },
  {
    id: "87322f8e-c7b5-4be1-86c2-48a1d611c7b8",
    name: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    issued: "2024-10-08",
    field: "AI & Machine Learning",
    kind: "Learning",
    level: "Intermediate",
    image: img("82b908e1-fdcd-4785-9d32-97f11ccbcf08/image.png"),
    skills: ["AI ethics", "Machine learning", "Deep learning", "Neural networks", "NLP", "Computer vision", "IBM Watson Studio"],
    summary: "AI concepts and ethics, and running an AI model in IBM Watson Studio.",
  },
  {
    id: "6c1c8fcc-0fff-4917-ad75-045c4ad5733a",
    name: "JavaScript Essentials 1",
    issuer: "Cisco",
    issued: "2024-09-26",
    field: "Programming",
    kind: "Learning",
    level: "Intermediate",
    image: img("b93bf373-3da6-4ada-9879-a0c39d6a11f8/image.png"),
    skills: ["JavaScript", "Data types", "Control flow", "Functions", "Recursion", "Debugging", "Exceptions"],
    summary: "Core JavaScript syntax and simple program design.",
  },
  {
    id: "1354cda5-7d9b-42b3-9db6-355daa3fa613",
    name: "Cloud Computing Fundamentals",
    issuer: "IBM SkillsBuild",
    issued: "2024-09-21",
    field: "Data & Cloud",
    kind: "Learning",
    level: "Intermediate",
    image: img("5624b38a-5471-4d5c-a2bd-f4575babaa61/image.png"),
    skills: ["IaaS, PaaS, SaaS", "Hybrid cloud", "Virtualization", "Containers", "Docker", "Cloud security"],
    summary: "Cloud services, deployment models, and cloud security.",
  },
  {
    id: "7e88c11f-9dac-41c6-8a86-1f5faabdf127",
    name: "Fundamentals of Sustainability and Technology",
    issuer: "IBM",
    issued: "2024-09-18",
    field: "Data & Cloud",
    kind: "Learning",
    level: "Intermediate",
    skills: ["Sustainability", "Data analytics", "Artificial intelligence", "Hybrid cloud"],
    summary: "How data analytics, AI, and hybrid cloud can support sustainability work.",
  },
];

/**
 * Basic badges kept in a collapsed "More badges" group so the stronger
 * ones lead. Nothing is hidden for good: one click shows them.
 */
export const MORE_BADGE_IDS = new Set([
  "37f5eac2-5e41-4c74-bb3a-1d5463883191", // Digital Safety and Security Awareness
  "e8b5cfe7-eb88-418a-a40e-70a4cc09de41", // Create Digital Content, Communicate and Collaborate Online
  "0e0417c8-8db2-47ff-bbbf-63931d030f9b", // Using Computer and Mobile Devices
  "e3c7d063-59fd-4b96-b27a-a3ba0f5cefcc", // Digital Awareness
  "70aa6cfc-9e7e-40ad-8292-0df7dbfcece9", // Operating Systems Basics
]);

export const CREDENTIAL_FIELDS: CredentialField[] = [
  "AI & Machine Learning",
  "Data & Cloud",
  "Design & UX",
  "Project Management",
  "Programming",
  "IT & Digital Foundations",
];

/** Featured first, then newest first. */
export function sortedCredentials(): Credential[] {
  return [...credentials].sort((a, b) =>
    a.featured === b.featured ? b.issued.localeCompare(a.issued) : a.featured ? -1 : 1,
  );
}
