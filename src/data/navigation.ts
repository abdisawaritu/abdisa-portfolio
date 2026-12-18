import type { NavItem } from "@/types";

/**
 * Section links shown in the navbar and footer, in page order
 * (docs/DESIGN.md, section 8). The brand links to the top of the page, so the
 * Hero has no link here.
 */
export const navigation: NavItem[] = [
  { label: "About", sectionId: "about" },
  { label: "Skills", sectionId: "skills" },
  { label: "Projects", sectionId: "projects" },
  { label: "Experience", sectionId: "experience" },
  { label: "Education", sectionId: "education" },
  { label: "Contact", sectionId: "contact" },
];
