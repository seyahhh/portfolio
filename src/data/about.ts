/**
 * ABOUT — approved copy (Dec 10, 2026). Keep it short: details live on
 * their own pages (Projects, Experience, Skills, Credentials).
 *
 * Links point to a page route once that page exists (/projects, /experience, /credentials);
 * the rest still use Home anchors (/#section) until their pages are built.
 */

const EMAIL = "masakayan.freesia30@gmail.com";

const resumeRequestBody = [
  "Hi Freesia,",
  "",
  "Could you send me your resume?",
  "",
  "Name:",
  "Company / organization:",
  "Role I'm hiring for:",
  "Message:",
  "",
  "Thanks!",
].join("\n");

/** Opens an email to Freesia with the resume request template filled in. */
export const resumeRequestHref = `mailto:${EMAIL}?subject=${encodeURIComponent("Resume request")}&body=${encodeURIComponent(resumeRequestBody)}`;

export const about = {
  /**
   * Your real photo for the About page: put the file in /public/images/
   * and set src, e.g. "/images/freesia.jpg". Until then the pixel portrait shows.
   */
  photo: { src: "", alt: "Photo of Freesia Mae Masakayan" },
  portrait: { src: "/images/portrait-bust.webp", alt: "Pixel-art portrait of Freesia in a navy suit" },

  intro:
    "Hi, I'm Freesia, and that's MingMing, my unofficial project manager. I'm a CS student who builds AI-powered apps and designs the screens around them. He supervises, mostly by napping.",

  quickFacts: [
    { icon: "📍", text: "San Pablo City, Laguna" },
    { icon: "🎓", text: "BSCS Intelligent Systems, LSPU" },
    { icon: "🗓", text: "Graduating 2027" },
    { icon: "💬", text: "English & Filipino" },
  ],

  focus: [
    {
      title: "AI & computer vision",
      line: "Training lightweight vision models that run right on a phone.",
      links: [{ label: "CheckMuna", href: "/projects/checkmuna" }],
    },
    {
      title: "Data analysis",
      line: "Cleaning messy datasets and turning them into answers. HR data internship up next.",
      links: [{ label: "Experience", href: "/experience" }],
    },
    {
      title: "Apps & design",
      line: "Designing interfaces that are easy on the eyes (and the brain).",
      links: [
        { label: "CommuniKasyon", href: "/projects/communikasyon" },
        { label: "Untold Diaries", href: "/projects/untold-diaries" },
      ],
    },
  ],

  highlights: [
    { when: "2026", text: "Completed my thesis, CheckMuna", href: "/projects/checkmuna" },
    { when: "Nov 2026", text: "Certified IT Specialist – Artificial Intelligence (Certiport)", href: "/credentials" },
    { when: "Jan 2027", text: "Starting as an HR Data Analyst Intern", href: "/experience" },
  ],

  headed: "Next up: an AI/ML or data role where I can keep learning and building useful things.",

  nextSteps: [
    { label: "See projects", href: "/projects" },
    { label: "Request resume", href: resumeRequestHref },
    { label: "Say hi", href: "/#contact" },
  ],

  /** MingMing's line for the About page (used when the page is built). */
  mingmingLine: "she's cool, I approve.",
};
