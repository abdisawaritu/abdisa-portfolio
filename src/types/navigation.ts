/** Anchor ids of the page sections, in page order (docs/DESIGN.md, section 9). */
export type SectionId =
  | "hero"
  | "about"
  | "skills"
  | "projects"
  | "feature"
  | "education"
  | "contact";

/** A link in the navbar and footer that scrolls to a section. */
export type NavItem = {
  label: string;
  sectionId: SectionId;
};

/** A `NavItem` with its address, as the navbar and its menu draw it. */
export type NavLink = NavItem & { href: string };
