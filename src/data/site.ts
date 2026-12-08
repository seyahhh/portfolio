import { notesEnabled } from "./notes";

/** Section ids double as nav anchors. Notes appear only once posts exist. */
export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "credentials", label: "Badges" },
  { id: "beyond", label: "Beyond" },
  ...(notesEnabled ? [{ id: "notes", label: "Notes" }] : []),
  { id: "contact", label: "Contact" },
];
