import type { Pending } from "./common";

/** A spoken language and the owner's level, shown in the About section. */
export type Language = {
  name: string;
  /** For example "Native"; written as the owner states it. */
  level: string;
};

/** Profile links shown in the Hero, the Contact section and the footer. */
export type SocialLinks = {
  github: Pending<string>;
  linkedin: Pending<string>;
  telegram: Pending<string>;
  /** X (formerly Twitter). */
  x: Pending<string>;
};

export type Profile = {
  name: string;
  /** Written exactly as "Full-Stack AI Developer" (docs/DESIGN.md, O9). */
  role: string;
  location: string;
  /** Short introduction shown in the Hero. */
  summary: Pending<string>;
  /** Text of the About section, one string per paragraph. */
  about: Pending<string[]>;
  languages: Language[];
  links: SocialLinks;
  email: Pending<string>;
  /**
   * Address of the owner's current résumé (a PDF), shown as a button in the
   * Contact section: a path under `public/` (starting with a slash) or a full
   * URL. `null` hides the button.
   */
  resumeUrl: Pending<string>;
};
