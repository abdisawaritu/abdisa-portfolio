import type { ImageAsset, Pending } from "./common";

/** A Hero button: the visible label and where the button goes. */
export type HeroAction = {
  label: string;
  /** For a section of this page, for example `#projects`. */
  href: string;
};

/** The Hero's CV download button. The file itself is `profile.resumeUrl`. */
export type CvDownload = {
  label: string;
  /** The name the browser saves the file under. */
  fileName: string;
};

/**
 * Content that belongs to the Hero only (docs/DESIGN.md, section 9). The name,
 * the profile links and the CV's address come from the profile.
 */
export type HeroContent = {
  /** A short label above the H1: the owner's specialization. */
  specialization: string;
  /** Written before the name in the H1, for example "Hello, I am". */
  greeting: string;
  /** Written before each role in the typed line, for example "I'm a". */
  rolePrefix: string;
  /** The roles typed one after another, in this order, the main one first. */
  roles: string[];
  /** One or two sentences under the typed line. */
  intro: string;
  primaryAction: Pending<HeroAction>;
  cvDownload: CvDownload;
  /** The heading over the social links. */
  socialHeading: string;
  /** The owner's photo: columns 9 to 12, and the About section's card. */
  photo: Pending<ImageAsset>;
};
