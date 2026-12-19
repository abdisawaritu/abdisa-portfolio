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
  /**
   * The phrases of the rotating introduction, in the order they are shown.
   * The role is written exactly as "Full-Stack AI Developer" (O9).
   */
  phrases: string[];
  primaryAction: Pending<HeroAction>;
  cvDownload: CvDownload;
  /** The owner's photo, shown in columns 9 to 12. */
  photo: Pending<ImageAsset>;
};
