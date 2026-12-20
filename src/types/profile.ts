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
  /** Text of the About section, one string per paragraph. */
  about: Pending<string[]>;
  languages: Language[];
  links: SocialLinks;
  email: Pending<string>;
  /**
   * Phone number with its country code, as it is shown. The link to call it
   * drops the spaces. `null` hides the card.
   */
  phone: Pending<string>;
  /**
   * Address of the owner's current résumé or CV (a PDF): a path under `public/`
   * (starting with a slash) or a full URL. It is behind the Hero's "Download My
   * CV" button and the Contact section's "View résumé" button, and `null` hides
   * both. A browser saves a download under the Hero's file name only for a file
   * on this site, so prefer `public/`.
   */
  resumeUrl: Pending<string>;
};
