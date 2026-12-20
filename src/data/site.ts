import { notesEnabled } from "./notes";

/**
 * Nav items. Items with `page` link to their own page; the rest are
 * sections on Home. Notes appear only once posts exist.
 */
export const navItems = [
  { id: "about", label: "About", page: "/about" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects", page: "/projects" },
  { id: "experience", label: "Experience", page: "/experience" },
  { id: "credentials", label: "Badges", page: "/credentials" },
  { id: "beyond", label: "Creative", page: "/creative" },
  ...(notesEnabled ? [{ id: "notes", label: "Notes" }] : []),
  { id: "contact", label: "Contact", page: "/contact" },
];
