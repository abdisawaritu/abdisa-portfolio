/** Anchor ids of the page sections, in page order (docs/DESIGN.md, section 9). */
export type SectionId =
  | "hero"
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "education"
  | "contact";

/** A link in the navbar and footer that scrolls to a section. */
export type NavItem = {
  label: string;
  sectionId: SectionId;
};
