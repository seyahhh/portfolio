import { profile } from "./profile";

/**
 * CONTACT — ready-made emails visitors can copy or open, plus the booking link.
 *
 * Email only (no form): each template opens in Gmail or the visitor's email
 * app, or copies to the clipboard. Text in [brackets] is for the sender to fill in.
 */

export type EmailTemplate = {
  id: string;
  title: string;
  /** One line on when to use it. */
  when: string;
  subject: string;
  body: string;
};

export const contactTemplates: EmailTemplate[] = [
  {
    id: "job",
    title: "Job or internship",
    when: "You have a role or internship in mind.",
    subject: "Opportunity: [role] at [company]",
    body: [
      "Hi Freesia,",
      "",
      "I'm [your name], [your role] at [company]. We have an opening I think you'd be a good fit for, and I'd like to talk with you about it.",
      "",
      "Role: [role]",
      "Type: [full-time / part-time / internship / project-based]",
      "Setup: [on-site / hybrid / remote], [location]",
      "Start date: [date]",
      "Job post: [link]",
      "",
      "When are you free for a short call?",
      "",
      "Thanks,",
      "[your name]",
    ].join("\n"),
  },
  {
    id: "freelance",
    title: "Freelance project",
    when: "You need something designed, built, or analyzed.",
    subject: "Project inquiry: [project name]",
    body: [
      "Hi Freesia,",
      "",
      "I'd like to work with you on a project.",
      "",
      "What I need: [UI/UX or layout design / website / Flutter app / AI or computer vision prototype / data analysis or dashboard]",
      "About the project: [a few sentences]",
      "Deadline: [date]",
      "Budget range (optional): [amount]",
      "Links or references: [links]",
      "",
      "Thanks,",
      "[your name]",
    ].join("\n"),
  },
  {
    id: "resume",
    title: "Request resume",
    when: "You'd like my resume for a role.",
    subject: "Resume request",
    body: [
      "Hi Freesia,",
      "",
      "Could you send me your resume?",
      "",
      "Name: [your name]",
      "Company / organization: [company]",
      "Role I'm hiring for: [role]",
      "Message: [optional]",
      "",
      "Thanks!",
    ].join("\n"),
  },
  {
    id: "hello",
    title: "Just saying hi",
    when: "A question about a project, or just hello.",
    subject: "Hello from [your name]",
    body: [
      "Hi Freesia,",
      "",
      "I came across your portfolio and wanted to reach out. [your message]",
      "",
      "Project I'm asking about (if any): [project]",
      "",
      "Thanks,",
      "[your name]",
    ].join("\n"),
  },
];

/** Cal.com or Calendly link for booking a call. Leave "" to hide the button. */
export const bookingUrl = "";

/** Shown beside the location so remote visitors know when you're awake. */
export const timezoneNote = "Philippine time (UTC+8)";

const enc = encodeURIComponent;

/** Opens the template in the visitor's default email app. */
export const mailtoHref = (t: EmailTemplate) => `mailto:${profile.email}?subject=${enc(t.subject)}&body=${enc(t.body)}`;

/** Opens the template in Gmail on the web (handy when no email app is set up). */
export const gmailHref = (t: EmailTemplate) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(profile.email)}&su=${enc(t.subject)}&body=${enc(t.body)}`;

/** Plain text for the clipboard: subject line, then the body. */
export const templateText = (t: EmailTemplate) => `To: ${profile.email}\nSubject: ${t.subject}\n\n${t.body}`;

export const templateById = (id: string) => contactTemplates.find((t) => t.id === id);
