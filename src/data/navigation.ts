import type { NavItem } from "@/types";

/**
 * Section links shown in the navbar and footer, in page order
 * (docs/DESIGN.md, section 8). "Home" is the Hero; the navbar's brand leads
 * there too.
 */
export const navigation: NavItem[] = [
  { label: "Home", sectionId: "hero" },
  { label: "About", sectionId: "about" },
  { label: "Skills", sectionId: "skills" },
  { label: "Projects", sectionId: "projects" },
  { label: "Experience", sectionId: "experience" },
  { label: "Education", sectionId: "education" },
  { label: "Contact", sectionId: "contact" },
];
